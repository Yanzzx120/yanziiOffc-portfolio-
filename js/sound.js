/* Musik latar + satu tombol musik (kotak kecil, kanan bawah).
   Semua halaman dimuat di dalam app.html (shell) yang memegang pemutar musik, jadi musik tidak putus saat pindah halaman. */
(function(){
  if (window.__yzMusicUI) return; window.__yzMusicUI = true;
  var SH=null; try{ if(window.parent!==window && window.parent.__yzShell) SH=window.parent.__yzShell; }catch(e){}
  if(!SH && window.top===window && !/(^|\/)app\.html$/i.test(location.pathname)){
    var rel=(location.pathname.split('/').pop()||'index.html')+location.search+location.hash;
    location.replace('app.html#'+rel); return;
  }
  if(SH){ /* link ke situs lain dibuka di tab baru agar shell + musik tetap hidup */
    document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a[href]'); if(!a||e.defaultPrevented) return;
      var u; try{ u=new URL(a.href,location.href); }catch(x){ return; }
      if(/^https?:$/.test(u.protocol)&&u.origin!==location.origin&&(!a.target||a.target==='_self'||a.target==='_parent'||a.target==='_top')){ a.target='_blank'; a.rel='noopener'; } },true);
  }
  var KEY='snd_music_v2';
  function get(){ try{ var v=localStorage.getItem(KEY); return v===null?'1':v; }catch(e){ return '1'; } }
  function set(v){ try{ localStorage.setItem(KEY,v); }catch(e){} }
  var musicOn = get()==='1', local=null, armed=false, btn=null;

  function src(){ return new URL((window.SHOP&&SHOP.music)||'sound/musik.mp3',location.href).href; }
  function vol(){ var v=+((window.SHOP&&SHOP.musicVolume)); return isNaN(v)?0.6:Math.min(1,Math.max(0,v)); }
  function isPlaying(){ return SH ? SH.playing : (!!local && !local.paused); }
  function play(){
    var p;
    if(SH){ try{ p=SH.play(src(),vol(),(window.SHOP&&SHOP.musicTitle),(window.SHOP&&SHOP.musicArtist)); }catch(e){} }
    else { if(!local){ local=new Audio(src()); local.loop=true; local.volume=vol(); } p=local.play(); }
    if(p&&p.then) p.then(ui).catch(arm); else ui();
  }
  function stop(){ if(SH) SH.pause(); if(local) local.pause(); ui(); }
  /* jika browser memblokir autoplay: mulai pada interaksi pertama */
  function arm(){ if(armed) return; armed=true; var ev=['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','keydown','click'];
    function go(e){ if(btn&&e&&e.target&&btn.contains(e.target)) return; if(!musicOn) return; if(isPlaying()){ done(); return; } var p; try{ p=SH?SH.play(src(),vol(),(window.SHOP&&SHOP.musicTitle),(window.SHOP&&SHOP.musicArtist)):(local&&local.play()); }catch(x){} if(p&&p.then) p.then(done).catch(function(){}); }
    function done(){ ev.forEach(function(n){ removeEventListener(n,go,true); }); armed=false; ui(); }
    ev.forEach(function(n){ addEventListener(n,go,true); }); }

  /* ---- tombol: kotak kecil kanan bawah ---- */
  var ST='.ym{position:fixed;right:14px;bottom:14px;z-index:9999;width:42px;height:42px;padding:0;border-radius:10px;border:0;background:#181818;color:#b3b3b3;display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.5);-webkit-tap-highlight-color:transparent;transition:transform .15s,background .2s,color .2s}'+
   '.ym:active{transform:scale(.92)}.ym:hover{background:#282828}.ym.on{color:#1ed760}'+
   '.ym .eq{display:flex;gap:3px;align-items:flex-end;height:16px}.ym .eq i{width:3px;height:100%;background:currentColor;border-radius:2px;transform-origin:bottom;transform:scaleY(.3)}'+
   '.ym.on .eq i{animation:ymEq 1s ease-in-out infinite}.ym.on .eq i:nth-child(2){animation-delay:.25s}.ym.on .eq i:nth-child(3){animation-delay:.5s}.ym.on .eq i:nth-child(4){animation-delay:.12s}'+
   '@keyframes ymEq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}@media(prefers-reduced-motion:reduce){.ym.on .eq i{animation:none;transform:scaleY(.8)}}';
  function ui(){ if(!btn) return; var on=musicOn&&isPlaying(); btn.classList.toggle('on',on);
    btn.title=btn.ariaLabel=(musicOn?'Jeda musik':'Putar musik'); btn.setAttribute('aria-pressed',musicOn?'true':'false'); }
  function build(){
    var st=document.createElement('style'); st.textContent=ST; document.head.appendChild(st);
    btn=document.createElement('button'); btn.type='button'; btn.className='ym'; btn.innerHTML='<span class="eq"><i></i><i></i><i></i><i></i></span>';
    btn.onclick=function(){ musicOn=!musicOn; set(musicOn?'1':'0'); musicOn?play():stop(); };
    document.body.appendChild(btn); ui(); setInterval(ui,1500);
  }
  document.addEventListener('visibilitychange',function(){ if(document.hidden){ if(!SH&&local) local.pause(); } else if(musicOn&&!isPlaying()) play(); });
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
  if(musicOn) play();
})();

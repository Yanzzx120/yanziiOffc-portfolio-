/* Efek scroll, status perangkat (jam/internet/baterai pengunjung), tema gelap/terang, kartu ID, form kontak */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s){ return document.querySelector(s); }, $$=function(s){ return [].slice.call(document.querySelectorAll(s)); };
  var cl=function(v,a,b){ return Math.min(b,Math.max(a,v)); };
  var root=document.documentElement, WA=(window.SHOP&&SHOP.wa)||'6285842176747';

  /* ---------- navigasi halus ---------- */
  $$('a[href^="#"]').forEach(function(a){ a.addEventListener('click',function(e){
    var t=document.getElementById(a.getAttribute('href').slice(1)); if(!t) return;
    e.preventDefault(); t.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'}); }); });

  /* ---------- marquee keahlian ---------- */
  var mq=$('#mq');
  if(mq){ var L=['HTML & CSS','JavaScript','React','Node.js','PHP','Python','REST API','MySQL','MongoDB','Git & GitHub','Linux & VPS','Cloudflare Workers','Bot WhatsApp','Bot Telegram','UI / UX'];
    var h=L.map(function(x){ return '<span>'+x.replace('&','&amp;')+'</span>'; }).join(''); mq.innerHTML=h+h; }

  /* ---------- testimoni (data di js/config.js) ---------- */
  var ts=$('#testimoni'), TL=(window.SHOP&&Array.isArray(SHOP.testimoni))?SHOP.testimoni:[
    {n:"Rani A.",r:"Pemilik Toko Online",t:"Website selesai tepat waktu dan tampilannya rapi di HP. Komunikasinya enak, revisi dilayani dengan cepat."},
    {n:"Budi S.",r:"Owner Usaha Kuliner",t:"Bot WhatsApp-nya langsung jalan dan sangat membantu menjawab pelanggan otomatis. Recommended!"},
    {n:"Dina P.",r:"Freelancer",t:"Desain antarmukanya bersih dan mudah dipakai. Pengerjaan cepat dan hasilnya sesuai harapan."},
    {n:"Fajar M.",r:"Mahasiswa",t:"Dibantu setup hosting dan domain sampai website online. Penjelasannya sabar dan mudah dipahami."}];  /* cadangan bila config.js lama masih ter-cache */
  if(ts&&!TL.length) ts.hidden=true;
  if(ts&&TL.length){
    var esc=function(x){ return String(x).replace(/[&<>"]/g,function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]; }); };
    var card=function(x){ var a=x.f?'<img src="'+esc(x.f)+'" alt="'+esc(x.n)+'" loading="lazy">':esc((x.n||'?').trim().charAt(0).toUpperCase());
      return '<figure class="tc"><div class="av">'+a+'</div><div class="who"><b>'+esc(x.n)+'</b><span>'+esc(x.r||'')+'</span></div><p>'+esc(x.t)+'</p></figure>'; };
    var A=TL.filter(function(_,i){ return i%2===0; }), B=TL.filter(function(_,i){ return i%2===1; }); if(!B.length) B=A;
    var rep=function(L){ var h=L.map(card).join(''); return h+h+h+h; };
    $('#t1').innerHTML=rep(A); $('#t2').innerHTML=rep(B);
    $('#tWa').href='https://wa.me/'+WA+'?text='+encodeURIComponent('Halo, saya ingin memberi testimoni: ');
  }

  /* ---------- paragraf muncul kata demi kata ---------- */
  $$('.rv').forEach(function(p){ var w=p.textContent.trim().split(/\s+/); p.innerHTML=''; p._w=w.map(function(x,i){
    var s=document.createElement('span'); s.textContent=x+(i<w.length-1?' ':''); s.style.opacity=RM?1:.18; p.appendChild(s); return s; }); });

  /* ---------- efek scroll ---------- */
  var bigs=$$('.big[data-fill]'), rvs=$$('.rv'), icons=$$('[data-sp]'), recs=$$('[data-rec]'), gal=$('#gal'), hc=$('#hcard'), raf=0;
  function prog(el,a,b){ var r=el.getBoundingClientRect(), vh=innerHeight; return cl((vh*a-r.top)/(vh*(a-b)),0,1); }
  function tick(){ raf=0;
    bigs.forEach(function(el){ el.style.setProperty('--fill',(RM?100:prog(el,.92,.5)*100).toFixed(1)+'%'); });
    if(RM) return;
    rvs.forEach(function(el){ var p=prog(el,.85,.3), w=el._w, n=w.length; w.forEach(function(s,i){ s.style.opacity=(.18+.82*cl(p*n*1.15-i,0,1)).toFixed(2); }); });
    icons.forEach(function(el){ var r=el.parentElement.getBoundingClientRect(), c=r.top+r.height/2-innerHeight/2; el.style.translate='0 '+(-c*parseFloat(el.getAttribute('data-sp'))).toFixed(1)+'px'; });
    recs.forEach(function(el){ var nx=el.nextElementSibling; if(!nx) return; var p=cl(1-nx.getBoundingClientRect().top/innerHeight,0,1); el.style.transform='scale('+(1-.04*p).toFixed(3)+')'; el.style.opacity=(1-.35*p).toFixed(2); });
    if(gal){ var r=gal.parentElement.getBoundingClientRect(), p=cl((innerHeight-r.top)/(innerHeight+r.height),0,1), mx=Math.max(0,gal.scrollWidth-innerWidth+40); gal.style.transform='translateX('+(-mx*p).toFixed(1)+'px)'; }
    if(hc){ var q=cl(scrollY/(innerHeight*.9),0,1); hc.style.transform='translateY('+(-q*90).toFixed(1)+'px) scale('+(1-.12*q).toFixed(3)+')'; hc.style.opacity=(1-.55*q).toFixed(2); }
  }
  function req(){ if(!raf) raf=requestAnimationFrame(tick); }
  var top=$('.top'), ly=0;
  addEventListener('scroll',function(){ var y=scrollY; if(top){ top.classList.toggle('hid',y>ly&&y>120); } ly=y; },{passive:true});
  addEventListener('scroll',req,{passive:true}); addEventListener('resize',req); tick();

  /* ---------- section tertahan (sticky) sampai panel berikutnya menimpa ---------- */
  var pins=$$('[data-pin]');
  function pin(){ pins.forEach(function(el){ el.style.top=Math.min(0,innerHeight-el.offsetHeight)+'px'; }); }
  pin(); addEventListener('resize',pin); addEventListener('load',pin); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(pin);
  if('ResizeObserver' in window) pins.forEach(function(el){ new ResizeObserver(pin).observe(el); });

  /* ---------- blur gerak mengikuti kecepatan scroll ---------- */
  if(!RM){ var ly2=scrollY, vel=0, on=false;
    var vb=function(){ var y=scrollY, d=y-ly2; ly2=y; vel+=(d-vel)*.25; var b=Math.min(Math.abs(vel)*.12,4);
      root.style.setProperty('--vf',b>.15?'blur('+b.toFixed(2)+'px)':'none');
      if(Math.abs(vel)>.05||d!==0) requestAnimationFrame(vb); else { root.style.setProperty('--vf','none'); on=false; } };
    addEventListener('scroll',function(){ if(!on){ on=true; requestAnimationFrame(vb); } },{passive:true}); }

  /* ---------- scroll mulus (inersia) untuk mouse/trackpad; layar sentuh tetap native ---------- */
  if(!RM && matchMedia('(pointer:fine)').matches){
    var cur=scrollY, tgt=scrollY, run=false, own=false, mx=function(){ return document.documentElement.scrollHeight-innerHeight; };
    var step=function(){ cur+=(tgt-cur)*.1; if(Math.abs(tgt-cur)<.5){ cur=tgt; run=false; } own=true; try{ scrollTo({top:cur,behavior:'instant'}); }catch(e){ scrollTo(0,cur); } own=false; if(run) requestAnimationFrame(step); };
    addEventListener('wheel',function(e){ if(e.ctrlKey||e.defaultPrevented) return; e.preventDefault();
      tgt=cl(tgt+e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1),0,mx()); if(!run){ cur=scrollY; run=true; requestAnimationFrame(step); } },{passive:false});
    addEventListener('scroll',function(){ if(!own&&!run){ cur=tgt=scrollY; } },{passive:true});
  }

  /* ---------- muncul saat terlihat (baris layanan, bar skill) ---------- */
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{threshold:.15}):null;
  $$('.rw,.skc').forEach(function(el){ if(io) io.observe(el); else el.classList.add('in'); });

  /* ---------- kartu ID ---------- */
  var as=$('#idAs');
  if(as){
    var qr=$('#idQr'), qb=$('#idQb');
    function flip(e){ if(e&&e.target.closest&&e.target.closest('a')) return; as.classList.toggle('flipped'); }
    as.addEventListener('click',flip); as.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); flip(); } });
    $('#idWa').href='https://wa.me/'+WA;
    qr.onerror=function(){ qb.style.display='none'; };
    qr.src='https://api.qrserver.com/v1/create-qr-code/?size=300x300&data='+encodeURIComponent('https://wa.me/'+WA);
  }

  /* ---------- form kontak -> WhatsApp ---------- */
  var f=$('#cForm');
  if(f) f.addEventListener('submit',function(e){ e.preventDefault(); var g=function(i){ return document.getElementById(i).value.trim(); };
    var t='Halo, saya '+g('fn')+' ('+g('fe')+')\n\n'+g('fm'); window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank'); f.reset(); });

  /* ---------- tema gelap/terang (tersimpan di perangkat) ---------- */
  var tb=$('#thm'), meta=document.querySelector('meta[name="theme-color"]');
  function theme(){ var light=root.getAttribute('data-theme')==='light';
    tb.innerHTML=light?'<i class="ri-sun-line"></i>':'<i class="ri-moon-clear-line"></i>';
    tb.title=tb.ariaLabel=light?'Ganti ke tema gelap':'Ganti ke tema terang';
    if(meta) meta.setAttribute('content',light?'#eef0f2':'#050505'); }
  tb.addEventListener('click',function(){ var n=root.getAttribute('data-theme')==='light'?'dark':'light'; root.setAttribute('data-theme',n); try{ localStorage.setItem('yz_theme',n); }catch(e){} theme(); });
  theme();

  /* ---------- status perangkat: jam, internet, baterai milik pengunjung ---------- */
  function clock(){ var d=new Date(), t; try{ t=d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}); }catch(e){ t=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); } $('#stClk').textContent=t; }
  clock(); setInterval(clock,10000);
  function bars(n,label){ var s='<span class="sig">'; for(var i=1;i<=4;i++) s+='<i'+(i>n?' class="o"':'')+'></i>'; return s+'</span>'+(label?'<span class="tx">'+label+'</span>':''); }
  function net(){ var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection, h;
    if(navigator.onLine===false) h='<i class="ri-wifi-off-line"></i><span class="tx">Offline</span>';
    else if(c&&(c.type==='wifi'||c.type==='ethernet')) h='<i class="ri-wifi-line"></i>';
    else if(c&&c.effectiveType){ var q={'slow-2g':1,'2g':2,'3g':3,'4g':4}[c.effectiveType]||4; h=bars(q,c.type==='cellular'?c.effectiveType.toUpperCase():''); }
    else h='<i class="ri-wifi-line"></i>';
    $('#stNet').innerHTML=h; }
  net(); addEventListener('online',net); addEventListener('offline',net);
  var cn=navigator.connection; if(cn&&cn.addEventListener) cn.addEventListener('change',net);
  if(navigator.getBattery){ navigator.getBattery().then(function(b){
    function bat(){ var p=Math.round(b.level*100), el=$('#stBat'); el.style.display='inline-flex';
      el.innerHTML='<span class="tx">'+p+'%</span><span class="bt"><i style="width:'+p+'%"></i></span>'+(b.charging?'<i class="ri-flashlight-fill" style="font-size:12px"></i>':''); }
    bat(); b.addEventListener('levelchange',bat); b.addEventListener('chargingchange',bat); }).catch(function(){}); }
})();

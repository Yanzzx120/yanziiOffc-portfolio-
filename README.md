# yanziiOffc — Portofolio

Portofolio satu halaman, tema gelap/terang, dengan efek scroll.

- `index.html` — seluruh halaman (hero, marquee + galeri, about, skills, services, work, kontak, footer).
- `css/site.css` — semua gaya. `js/site.js` — efek scroll, status perangkat (jam/internet/baterai pengunjung), tema, kartu ID, form kontak.
- `js/sound.js` — musik latar dan tombolnya. `js/config.js` — nomor WhatsApp dan file musik.
- `app.html` — shell yang menjaga musik tetap menyala. `img/` berisi foto kartu dan galeri.

Nama, info "kerja/asal", dan teks lainnya diedit langsung di `index.html`.

Efek: animasi masuk hero, judul garis-luar yang terisi saat scroll, teks muncul kata demi kata, section yang tertahan saat panel naik menimpa, kartu bertumpuk, blur gerak saat scroll cepat, dan scroll mulus (mouse/trackpad). Semua diatur di `js/site.js` dan `css/site.css`; efek dimatikan otomatis bila perangkat memakai "kurangi gerakan".

Testimoni: edit daftar `testimoni` di `js/config.js` (nama, keterangan, isi, foto opsional). Kosongkan daftar untuk menyembunyikan bagian ini. Isi bawaan hanyalah CONTOH — ganti dengan testimoni asli sebelum dipublikasikan.

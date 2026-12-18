# PantauDana — Midnight Navy Enterprise

PantauDana adalah prototipe frontend untuk portal transparansi desa. Situs ini memperagakan cara warga menemukan informasi anggaran dan proyek, melihat bantuan sosial dengan identitas tersamarkan, mengajukan layanan, serta menyampaikan aspirasi.

> **Penting:** semua angka, warga, proyek, permohonan, dan balasan pada demo adalah data simulasi. Foto proyek adalah foto referensi dari lokasi lain, bukan bukti kondisi proyek demo atau laporan resmi desa.

## Teknologi

- HTML, CSS, dan JavaScript tanpa framework tambahan.
- Node.js `http` server ringan untuk menjalankan versi lokal.
- `localStorage` browser untuk menyimpan perubahan demo.
- Build statis Vercel: skrip `npm run build` menyalin `index.html` dan `assets/` ke `dist/`.
- Tema Midnight Navy Enterprise; animasi mengikuti preferensi `prefers-reduced-motion`.

## Menjalankan lokal

Gunakan Node.js yang tersedia, kemudian:

```powershell
npm run dev
```

Buka `http://localhost:8000`. Untuk membuat build yang sama dengan target Vercel:

```powershell
npm run build
```

Folder `dist/` adalah hasil build dan dibuat ulang oleh skrip build.

## Alur website

1. **Beranda** — ringkasan anggaran, realisasi estimasi, progres fisik, alokasi, dan kartu proyek terbaru. Penghitung KPI berjalan saat halaman dimuat.
2. **Masalah & SDG 16** — menjelaskan masalah akses informasi dan solusi PantauDana, lalu mengaitkannya dengan Target 16.6 (akuntabilitas), 16.7 (partisipasi), dan 16.10 (akses informasi). Dampak yang ditulis adalah tujuan desain, bukan klaim hasil terukur.
3. **Daftar Proyek → Detail proyek** — pilih kartu untuk membaca pagu, realisasi estimasi (`pagu × persentase keuangan`), sisa estimasi, progres fisik, dan perbedaan progres yang perlu diklarifikasi. Tombol “Tanyakan proyek ini” membuka formulir aspirasi.
4. **Bantuan Sosial** — lihat program, nominal, status, dan rincian; nama penerima disamarkan pada tampilan publik.
5. **Layanan Desa** — pilih jenis surat, isi nama demo, lalu simpan untuk mendapat kode `LYN-########`. Masukkan kode tersebut pada bagian pelacakan untuk melihat status lokal.
6. **Forum Warga** — tulis aspirasi dengan nama atau alias, dukung kiriman, dan baca balasan contoh. Kiriman forum hanya tersimpan di browser yang digunakan.
7. **Mode Admin Demo** — tombol pada topbar beralih ke tampilan administrasi untuk demonstrasi. Ini bukan proses login dan tidak menerapkan autentikasi atau otorisasi server.

### Penyimpanan demo

Data awal berada di `assets/app.js`. Perubahan disimpan pada `localStorage` dengan key `pantaudana-vscode`, sehingga hanya tersedia pada browser dan perangkat tempat data dibuat. Menghapus data situs pada browser akan menghapus perubahan demo tersebut. Tidak ada API atau database produksi yang menerima formulir ini.

## Foto proyek dan atribusi

Foto disimpan lokal di `assets/images/projects/` agar tetap tampil saat situs dibuka tanpa mengambil gambar dari CDN pihak ketiga. Setiap foto diberi label **“Foto referensi, bukan bukti proyek”** pada kartu.

| File | Penggunaan | Sumber dan atribusi | Lisensi |
| --- | --- | --- | --- |
| `road-aek-nabara.jpg` | Referensi jalan | [Aek Nabara, Labuhan Batu Utara (12)](https://commons.wikimedia.org/wiki/File:Aek_Nabara,_Labuhan_Batu_Utara_(12).JPG), foto oleh Wagino 20100516 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `drainage-hopeland.jpg` | Referensi saluran drainase | [Drainage canal at Hopeland Road, Western Australia (02)](https://commons.wikimedia.org/wiki/File:Drainage_canal_at_Hopeland_Road,_Western_Australia,_August_2021_02.jpg), foto oleh Calistemon | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `puskesmas-sruweng.jpg` | Referensi fasilitas kesehatan | [Puskesmas Sruweng Kebumen](https://commons.wikimedia.org/wiki/File:Puskesmas_Sruweng_Kebumen.jpg), foto oleh SATELIT BM9 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Foto disimpan sebagai berkas terpisah tanpa retouching. Foto drainase dan Puskesmas menggunakan thumbnail 960 px yang disediakan Commons agar ukuran unduhan lebih ringan. Kartu proyek menautkan kembali ke halaman kredit dan lisensi sumber. Nama lokasi pada sumber dicantumkan agar foto tidak disalahartikan sebagai dokumentasi Desa Sukamaju.

## Deployment Vercel

Vercel menjalankan `npm run build` dan menyajikan isi folder `dist/`. Konfigurasi deployment berada di `vercel.json`. Setelah push ke branch yang terhubung, deployment dapat dipantau melalui Vercel Dashboard.

## Batasan dan penggunaan aman

Ini adalah demo frontend, bukan layanan pemerintah atau sistem pengelolaan data warga. Admin Demo tidak memiliki autentikasi; data disimpan lokal dan tidak disinkronkan antarperangkat. Jangan masukkan nama, alamat, dokumen, kredensial, atau data pribadi sungguhan. Verifikasi realisasi proyek dan penyaluran bantuan tetap memerlukan sumber resmi.
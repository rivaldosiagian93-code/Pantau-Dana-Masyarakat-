# Pantau-Dana-Masyarakat-
# PantauDana – Smart Village Platform

Prototype Emerald Edition yang dapat dijalankan langsung untuk simulasi website publik, portal warga, dan ruang kerja administrasi desa.

## Menjalankan

```powershell
npm run dev
```

Buka `http://localhost:8000`.

## Deployment Vercel

1. Push repository ke GitHub atau GitLab.
2. Impor repository melalui Vercel Dashboard.
3. Vercel akan menjalankan `npm run build` dan memublikasikan folder `dist`.
4. Build lokal dapat diuji dengan:

```powershell
npm run build
```

## Status implementasi

- Dashboard publik dan admin
- Navigasi desktop serta bottom navigation mobile
- Modul penduduk dan kartu keluarga
- Bantuan sosial dengan identitas tersamar
- Daftar dan detail proyek
- Indikator klarifikasi keuangan-fisik
- Permohonan dan pelacakan layanan
- Forum warga, upvote, dan jawaban resmi
- Penyimpanan demo melalui `localStorage`
- Tema terang dan gelap
- Motion dengan dukungan `prefers-reduced-motion`

## Keterbatasan

Versi ini adalah prototype frontend, bukan backend production. Autentikasi, RBAC server, PostgreSQL, 2FA, upload privat, dan audit log belum terimplementasi. Jangan gunakan data penduduk asli atau kredensial sungguhan.
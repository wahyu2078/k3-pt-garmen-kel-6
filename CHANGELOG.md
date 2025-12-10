# CHANGELOG - K3 Garment Website

## [2.0.0] - 2024 (Recent Update)

### ✨ Ditambahkan
- Accordion interaktif pada semua halaman materi K3
- Konten studi kasus perusahaan garment ke halaman keselamatan-kerja
- Materi lengkap APD dengan gambar di halaman keselamatan-kerja
- Data peraturan K3 lengkap di halaman keselamatan-kerja
- Bagian hazard identification dan accident types
- Responsive grid untuk APD cards
- Smooth animations dan hover effects

### 🔄 Diubah
- Navigasi menu: menghapus link pertemuan 3, 6, dan 8
- Header di semua halaman menjadi lebih konsisten
- Banner di index.html mengarah ke landasan-hukum.html
- CTA buttons di keselamatan-kerja mengarah ke halaman yang tepat
- Struktur folder: template files dipindahkan ke folder `archived/`

### ❌ Dihapus
- Link pertemuan-3.html dari semua navigasi
- Link pertemuan-6.html dari semua navigasi
- Link pertemuan-8.html dari semua navigasi
- File CSS: pertemuan3.css, pertemuan6.css, pertemuan8.css
- Left-sidebar.html, right-sidebar.html, no-sidebar.html (dipindahkan ke archived)
- Menu placeholder yang tidak dipakai

### 🎨 UI/UX Improvements
- Warna tema yang lebih konsisten per halaman:
  - Biru/Ungu untuk Landasan Hukum
  - Biru muda untuk Lingkungan Kerja
  - Merah/Pink untuk Keselamatan Kerja
  - Biru/Ungu untuk APD
  - Merah terang untuk P3K
- Accordion dengan max-height 5000px untuk konten yang lebih panjang
- ScrollHeight calculation dengan padding 100px untuk akurasi lebih baik
- Responsive design yang lebih baik di mobile

### 🐛 Bug Fixes
- Accordion content tidak menampilkan sepenuhnya → Fixed dengan max-height 5000px + overflow visible
- ScrollHeight calculation terlalu kecil → Fixed dengan +100px padding
- Navigation links mengarah ke halaman yang tidak ada → Dihapus

### 📚 Dokumentasi
- README.md diperbarui dengan struktur lengkap
- CHANGELOG.md dibuat untuk tracking perubahan

## [1.0.0] - Awal Project

### ✨ Fitur Awal
- Halaman beranda dengan navbar dan hero section
- 5 halaman materi K3 utama
- Tim member showcase
- Footer dengan quick links
- Gallery peraturan dan dokumen

### 📄 Halaman
- index.html (Beranda)
- landasan-hukum.html (Legal Framework)
- lingkungan-kerja-fisik.html (Physical Environment)
- keselamatan-kerja.html (Safety Principles)
- alat-pelindung-diri.html (PPE)
- p3k.html (First Aid)
- visimisi.html (Vision & Mission)
- denah-lokasi.html (Location Map)

---

### Catatan Penting

**Branch**: wahyu
**Owner**: BagasSatriaYn
**Last Update**: 2024

Semua perubahan dirancang untuk meningkatkan user experience, memperjelas navigasi, dan mempresentasikan konten K3 dengan lebih baik. Accordion interaktif memungkinkan pengguna untuk fokus pada topik tertentu tanpa harus scroll panjang.

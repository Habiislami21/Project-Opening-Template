# 🚀 Cyberpunk Event Opening Template

Sebuah template halaman intro/opening bertema futuristik dan cyberpunk, cocok untuk acara teknologi, peluncuran produk, atau *landing page* interaktif. Template ini tidak menggunakan file video sama sekali, melainkan memanfaatkan animasi **CSS murni** dan **HTML5 Canvas** untuk menghasilkan efek sinematik yang sangat halus dan ringan.

## ✨ Fitur Utama

- ⏱️ **Hold-to-Start Button**: Interaksi pengguna dengan menahan tombol selama 3 detik untuk memulai urutan acara.
- 🌧️ **Canvas Matrix Rain**: Efek hujan karakter ikonik bergaya Matrix di latar belakang menggunakan JavaScript murni.
- 🔐 **Text Decryption Effect**: Animasi gaya *hacker* yang mengacak teks sebelum menampilkan pesan asli.
- 💥 **Cinematic Transitions**: Efek *screen shake*, *glow/neon*, dan *shockwave* menggunakan CSS Keyframes.
- ⚡ **Vanilla Stack**: Dibangun 100% menggunakan HTML, CSS, dan JavaScript tanpa *framework* eksternal (sangat cepat dan ringan).
- 📱 **Responsive Design**: Tampilan disesuaikan untuk layar *desktop* maupun *mobile*.

## 📂 Struktur File

Proyek ini telah dipisahkan ke dalam struktur modular agar lebih mudah diedit:

- `eventOpening_Temp.html` - Struktur utama halaman dan *placeholder* teks.
- `style.css` - Semua tata letak, variabel warna neon, dan animasi CSS.
- `script.js` - Logika *sequence* halaman, interaksi kanvas, dan efek ketik.

## 🛠️ Cara Menggunakan & Kustomisasi

1. **Clone / Download** repositori ini ke komputer Anda.
2. Buka file `eventOpening_Temp.html` menggunakan Code Editor (misalnya VS Code).
3. **Ubah Teks & Logo:** Cari komentar `<!-- GANTI ... DI SINI -->` di dalam HTML. Ganti teks *placeholder* dan URL gambar sesuai kebutuhan acara Anda.
4. **Ubah Warna Tema:** Buka file `style.css`. Di bagian atas (`:root`), Anda dapat mengubah variabel warna neon seperti `--pink` dan `--blue` ke kode Hex/RGB pilihan Anda.
5. **Ubah Efek Matrix:** Buka `script.js`. Cari variabel `chars` di dalam fungsi `startMatrix()` untuk menyesuaikan huruf apa yang jatuh di latar belakang.
6. **Ubah Kata Decrypt:** Buka `script.js`. Cari teks `[TEKS DECRYPT ANDA]` dan ganti dengan kata sandi/judul rahasia yang Anda inginkan.

## 💻 Menjalankan Secara Lokal

Karena template ini menggunakan Vanilla Web Technologies, Anda bisa langsung melakukan *Double-Click* pada file `eventOpening_Temp.html` untuk menjalankannya di browser (Google Chrome, Firefox, Edge, Safari).

## 📄 Lisensi

Bebas digunakan dan dimodifikasi untuk proyek pribadi maupun komersial Anda.

---
*Template ini terinspirasi dari desain halaman pembuka HIMASTER Pesona Screen.*

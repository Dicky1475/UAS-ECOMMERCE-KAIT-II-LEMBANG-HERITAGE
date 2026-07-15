# 🥛 Lembang Heritage - Business Overview & E-Commerce Prototype

Selamat datang di repositori Proyek UAS KAIT II - Lembang Heritage. Proyek ini adalah prototipe website e-commerce yang menggabungkan kemampuan teknis *front-end development* (HTML, CSS, JS) dengan strategi bisnis modern untuk memasarkan produk UMKM lokal.

---

## 1. Nama Bisnis, Deskripsi, dan Value Proposition
* **Nama Bisnis:** Lembang Heritage
* **Deskripsi Singkat:** Platform e-commerce premium yang mengurasi dan menjual berbagai produk oleh-oleh khas Lembang, mulai dari olahan susu segar hingga camilan tradisional, langsung dari UMKM lokal.
* **Value Proposition:** - *Autentik & Fresh:* Bekerja sama langsung dengan peternak dan pengrajin lokal Lembang.
  - *Kepraktisan:* Membawa kelezatan khas Lembang langsung ke depan pintu rumah pelanggan tanpa harus repot bepergian atau macet-macetan.
  - *Premium Branding:* Mengangkat derajat produk lokal dengan kemasan dan presentasi visual yang estetik dan higienis.

## 2. Target Market & Segmentasi Pelanggan
* **Demografis:** Pria & Wanita, usia 20–45 tahun (Mahasiswa, pekerja kantoran, dan keluarga muda).
* **Geografis:** Fokus utama pelanggan di area Jabodetabek dan kota-kota besar lainnya yang merupakan target pasar pariwisata Lembang.
* **Psikografis:** Masyarakat urban yang sibuk, memiliki daya beli menengah ke atas, menghargai kepraktisan, dan gemar melakukan wisata kuliner atau kangen dengan cita rasa daerah.

## 3. Analisis Pasar & Kompetitor
* **Analisis Pasar:** Tren belanja *online* produk makanan ringan (*F&B*) terus meningkat. Wisatawan sering kali kehabisan waktu untuk beli oleh-oleh secara langsung.
* **Kompetitor Utama:** Layanan Jastip (Jasa Titip) di media sosial, toko oleh-oleh konvensional, dan *merchant* individu di *marketplace* umum.
* **Keunggulan Lembang Heritage (Competitive Advantage):** Menyediakan platform khusus (spesialisasi) dengan antarmuka pengguna (UI/UX) yang lebih profesional, aman, dan berfokus penuh pada *branding* produk Lembang.

4. Strategi Manajemen Produk & Katalog
* **Kategorisasi Cerdas:** Produk dibagi menjadi "Olahan Susu" dan "Camilan Tradisional" untuk mempermudah navigasi pelanggan.
* **Deskripsi & Visual:** Menggunakan foto produk dengan *tone* warna yang seragam (aesthetic) untuk menaikkan *perceived value*. Penamaan produk dibuat jelas beserta harganya.
* **Manajemen Ketersediaan:** (Rencana ke depan) Menerapkan sistem *pre-order* untuk produk basah/segar agar menghindari *food waste*.

## 5. Model Bisnis & Revenue Stream
* **Model Bisnis:** B2C (*Business to Consumer*) E-Commerce Retailer. Lembang Heritage bertindak sebagai kurator dan distributor utama.
* **Revenue Stream (Sumber Pendapatan):** - Margin profit dari selisih harga beli (grosir/mitra UMKM) dengan harga jual di *website*.
  - (Potensi masa depan) *Bundling package* untuk *hampers* hari raya.

## 6. Strategi Harga, Promosi, dan Diskon
* **Pricing Strategy:** *Value-Based Pricing*. Harga dipatok sedikit lebih premium dibandingkan pasar tradisional karena mengedepankan garansi kualitas, pengemasan eksklusif, dan kepraktisan.
* **Promosi Utama:** Menggunakan pendekatan organik via media sosial (TikTok/Instagram Reels) yang menampilkan keindahan alam Lembang (seperti foto *background* di *website*).
* **Diskon:** Simulasi penawaran "Gratis Ongkir" untuk minimum pembelian tertentu guna meningkatkan *Average Order Value* (AOV).

## 7. Proses Checkout & Simulasi Payment Gateway
* **User Experience (UX) Checkout:** Dirancang dalam satu halaman (*Single Page Application*) yang ringkas. Pengguna dapat melihat daftar keranjang sekaligus mengisi form alamat agar meminimalisir persentase *cart abandonment* (pembatalan).
* **Payment Gateway (Simulasi):** Terintegrasi dengan sistem validasi *JavaScript*. Website ini mensimulasikan penggunaan **Midtrans** (Virtual Account BCA/Mandiri) dan **Xendit** (GoPay/QRIS) dengan sistem *pop-up invoice* otomatis dan pencatatan transaksi ke *dashboard* Admin.

## 8. Rencana SEO, Keamanan, dan Pemeliharaan
* **Search Engine Optimization (SEO):** - Implementasi tag `<meta>` yang relevan.
  - Penggunaan atribut `alt` pada seluruh gambar produk (misal: `alt="Dodol Susu Lembang Premium"`) agar mudah ditemukan di Google Images.
  - Struktur *heading* (H1, H2, H3) yang hierarkis.
* **Keamanan:** Validasi *form* berbasis klien (JS) agar data tidak kosong, dan rencana *deployment* via GitHub Pages (menyediakan SSL/HTTPS gratis).
* **Pemeliharaan:** Menggunakan arsitektur CSS Flexbox/Grid agar *website* tangguh dan otomatis menyesuaikan diri (responsif) di layar mana pun tanpa perlu banyak *maintenance* antarmuka.

## 9. Rencana Penggunaan Data Analytics
Telah disisipkan script *dummy* Google Analytics di dalam `index.html`. Metrik utama yang akan dipantau untuk pengambilan keputusan bisnis:
1. **Conversion Rate:** Mengukur berapa persen pengunjung yang benar-benar melakukan *checkout*. Jika rendah, strategi harga atau desain tombol beli perlu dievaluasi.
2. **Bounce Rate:** Mengukur seberapa cepat pengunjung meninggalkan situs.
3. **Top Performing Products:** Menganalisis produk mana (misal: Dodol vs Bolu Susu) yang paling banyak masuk keranjang, sehingga stok bisa difokuskan pada produk *best-seller* tersebut.

---
*Proyek ini dikembangkan menggunakan murni HTML5, CSS3, dan Vanilla JavaScript sesuai dengan instruksi dan capaian pembelajaran mata kuliah.*
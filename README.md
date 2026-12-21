# Laporan Sales Penjualan

Aplikasi web sederhana untuk mencatat dan memantau transaksi penjualan.

## Fitur
- Ringkasan total penjualan, transaksi, unit terjual, dan rata-rata transaksi.
- Tambah transaksi berisi tanggal, sales, pelanggan, produk, jumlah, dan harga.
- Pencarian data dan filter berdasarkan bulan.
- Hapus transaksi atau seluruh data.
- Ekspor laporan ke CSV.
- Data tersimpan di `localStorage` browser.

## Menjalankan
Buka `index.html` di browser.

## Upload ke GitHub Pages
1. Buat repository GitHub baru (misalnya `laporan-sales-penjualan`).
2. Upload semua file dari folder ini ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses publikasi. Website akan tersedia di `https://USERNAME.github.io/laporan-sales-penjualan/`.

## Catatan penyimpanan
Data disimpan di browser/perangkat yang digunakan. Data tidak otomatis tersinkron ke perangkat lain dan dapat hilang jika data browser dibersihkan. Untuk aplikasi multi-user dengan database online diperlukan backend/database tambahan.

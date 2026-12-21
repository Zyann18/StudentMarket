# StudentMarket Use Case Summary

## Buyer (Pembeli)
- Dashboard with greeting, search bar, categories, featured, recent, and recommended listings
- Cari Produk (search, category filter, price range, availability filter, sorting)
- Lihat Detail Produk (stock, seller verification badge, request demo order, report listing)
- Lihat Profil Penjual (store details, rating, listings)
- Chat Penjual (persistent local chat with simulated reply)
- Beri Rating Produk (5-star rating and review, average rating recalculation)
- Seller Registration application workflow

## Seller (Penjual)
- Dashboard with active products, total stock, incoming orders, and mock completed sales
- Mengelola Produk (add, edit, delete, local image preview)
- Mengelola Stok Produk (increment, decrement, direct edit, prevents negative stock, low-stock and out-of-stock indicators)
- Mengelola Pesanan (filter and advance Pending -> Accepted -> Processing -> Completed / Cancelled)
- Mengelola Profil Toko (edit name, description, pickup location, contact info, image preview)
- Berkomunikasi dengan Pembeli (shared mock chat store with simulated buyer reply)

## Admin
- Dashboard with live-computed stats and Recharts visualizations
- Mengelola Data Penjual & Memverifikasi Penjual (search, status filter, document previews, approve/reject with reason, history)
- Mengelola Data Pengguna (search, role filter, mock restriction toggle)
- Memantau Produk (search, category filter, remove listing)
- Menangani Laporan (filter, update status, add admin notes)

# StudentMarket Application Flow

All workflows run client-side using Zustand + `localStorage`, except credential validation which runs inside the Next.js server-side Route Handler at `/api/demo-login`.

## A. Main Authentication Flow

```mermaid
flowchart TD
    A[Open StudentMarket] --> B[Login Page]
    B --> C[Enter Demo Credentials]
    C --> D[Validate via /api/demo-login]
    D --> E{Valid?}
    E -->|No| F[Display Error]
    F --> B
    E -->|Yes| G[Create Mock Session]
    G --> H{Check Role}
    H -->|Buyer| I[Buyer Dashboard]
    H -->|Seller| J[Seller Dashboard]
    H -->|Admin| K[Admin Dashboard]
```

## B. Buyer Flow

```mermaid
flowchart TD
    A[Buyer Dashboard] --> B[Cari Produk]
    B --> C[Lihat Detail Produk]
    C --> D[Lihat Profil Penjual]
    D --> E[Chat Penjual]
    A --> F[Beri Rating Produk]
```

## C. Seller Flow

```mermaid
flowchart TD
    A[Buyer Account] --> B[Seller Registration]
    B --> C[Submit Application]
    C --> D[Pending Verification]
    D --> E[Admin Review]
    E -->|Approved| F[Seller Dashboard]
    E -->|Rejected| G[Rejection Information]
    F --> H[Mengelola Produk]
    H --> I[Mengelola Stok Produk]
    F --> J[Mengelola Profil Toko]
    J --> K[Mengelola Pesanan]
    J --> L[Berkomunikasi dengan Pembeli]
```

## D. Admin Flow

```mermaid
flowchart TD
    A[Admin Dashboard] --> B[Mengelola Data Penjual]
    B --> C[Memverifikasi Penjual]
    B --> D[Menangani Laporan]
    A --> E[Mengelola Data Pengguna]
    E --> D
    A --> F[Memantau Produk]
    F --> D
```

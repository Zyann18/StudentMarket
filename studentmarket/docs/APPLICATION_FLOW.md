# StudentMarket Application Flow

All flows below run locally inside the Flutter client using mock repositories and Riverpod state. No backend, REST API, or cloud database is connected.

## Authentication Flow

```mermaid
flowchart TD
    A[Open Application] --> B[Splash Screen]
    B --> C[Login Screen]
    C --> D[Select Demo Role]
    D --> E[Enter Credentials]
    E --> F{Valid Credentials?}
    F -->|No| G[Show Error]
    G --> C
    F -->|Yes| H[Create Local Session]
    H --> I{User Role}
    I -->|Buyer| J[Buyer Dashboard]
    I -->|Seller| K[Seller Dashboard]
    I -->|Admin| L[Admin Dashboard]
```

## Buyer Flow

```mermaid
flowchart TD
    A[Buyer Dashboard] --> B[Cari Produk]
    B --> C[Lihat Detail Produk]
    C --> D[Lihat Profil Penjual]
    D --> E[Chat Penjual]
    A --> F[Beri Rating Produk]
```

## Seller Flow

```mermaid
flowchart TD
    A[Buyer Account] --> B[Seller Registration]
    B --> C[Submit Application]
    C --> D[Pending]
    D --> E[Admin Verification]
    E -->|Approved| F[Seller Dashboard]
    E -->|Rejected| G[Rejection Status]
    F --> H[Mengelola Produk]
    H --> I[Mengelola Stok Produk]
    F --> J[Mengelola Profil Toko]
    J --> K[Mengelola Pesanan]
    J --> L[Berkomunikasi dengan Pembeli]
```

## Admin Flow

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

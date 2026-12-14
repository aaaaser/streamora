# Streamora

**Streamora** adalah proyek aplikasi *streaming overlay* ringan untuk **Windows 10** dan **Windows 11**. Repositori ini menggunakan arsitektur **Monorepo** yang memisahkan aplikasi desktop (Rust + Tauri 2 + React + TypeScript), website (React + TypeScript + Vite), serta paket bersama (*shared packages*) untuk tipe data, utilitas, dan internasionalisasi.

> Dokumentasi ini ditujukan khusus bagi pengembang (*developer*), bukan panduan instalasi untuk pengguna akhir.

---

## Prasyarat Pengembangan

Pastikan lingkungan pengembangan lokal Anda memiliki perangkat berikut:

### Umum (Website & Shared Packages)
- **Git** (versi terbaru disarankan)
- **Node.js** versi `20.x` atau `22.x` LTS
- **npm** versi `10.x` atau lebih baru (mendukung *npm workspaces*)

### Khusus Aplikasi Desktop (Windows 10 / Windows 11 — Rust + Tauri 2)
- **Rust & Cargo** (disarankan melalui [rustup](https://rustup.rs/), toolchain `stable-x86_64-pc-windows-msvc`)
- **Microsoft C++ Build Tools** (Visual Studio Build Tools dengan workload *Desktop development with C++*)
- **WebView2 Runtime** (umumnya sudah tersedia secara bawaan di Windows 10/11 terbaru)

Verifikasi instalasi prasyarat melalui terminal:

```bash
node -v
npm -v
rustc --version
cargo --version
```

---

## Instalasi Repositori

Kloning repositori ke perangkat lokal Anda:

```bash
git clone https://github.com/<organisasi-atau-username>/streamora.git
cd streamora
```

---

## Instalasi Dependensi

Jalankan perintah berikut di direktori root monorepo untuk menginstal seluruh dependensi JavaScript/TypeScript serta menautkan seluruh workspace internal (`@streamora/*`):

```bash
npm install
```

Untuk mengunduh dan memverifikasi dependensi Rust (*crates*) pada aplikasi desktop secara lokal:

```bash
cargo fetch --manifest-path apps/desktop/src-tauri/Cargo.toml
```

> **Catatan:** Pada pengembangan pertama aplikasi desktop, jalankan `npm run tauri --workspace=@streamora/desktop -- icon <path-ke-logo.png>` setelah aset ikon tersedia agar file ikon di `apps/desktop/src-tauri/icons/` dapat dihasilkan sebelum proses *bundling*.

---

## Perintah Pengembangan Lokal

Seluruh perintah berikut dapat dijalankan langsung dari direktori root monorepo:

| Perintah | Deskripsi |
| --- | --- |
| `npm run dev:web` | Menjalankan server pengembangan Vite untuk website (`apps/web`) di `http://localhost:5173`. |
| `npm run dev:desktop` | Menjalankan frontend React/Vite aplikasi desktop (`apps/desktop`) di `http://localhost:1420`. |
| `npm run tauri:dev` | Menjalankan aplikasi desktop lengkap dengan Rust + Tauri 2 (membutuhkan Rust toolchain & prasyarat Tauri lokal). |
| `npm run typecheck` | Menjalankan pemeriksaan TypeScript *strict* pada seluruh `packages/*`, `apps/web`, dan `apps/desktop`. |

---

## Petunjuk Build

### Build Website (`apps/web`)

```bash
npm run build:web
```

Hasil build akan tersimpan di `apps/web/dist` dan siap dideploy ke **Vercel** (dengan konfigurasi `apps/web/vercel.json`).

### Build Frontend Desktop (`apps/desktop`)

```bash
npm run build:desktop
```

Hasil build frontend akan tersimpan di `apps/desktop/dist`.

### Build Installer Desktop Windows (Tauri 2)

```bash
npm run tauri:build
```

Perintah ini akan mengompilasi frontend dan binary Rust + Tauri 2 untuk menghasilkan paket Windows (`nsis` / `msi`) di direktori `apps/desktop/src-tauri/target/release/bundle/`.

---

## Struktur Dasar Proyek

```text
streamora/
├── apps/
│   ├── desktop/                 # Aplikasi desktop (React + TypeScript + Rust + Tauri 2)
│   │   ├── src/                 # Kode frontend aplikasi desktop
│   │   └── src-tauri/           # Kode Rust, Cargo.toml, tauri.conf.json, dan capabilities Tauri 2
│   └── web/                     # Website Streamora (React + TypeScript + Vite + CSS, target Vercel)
├── packages/
│   ├── types/                   # @streamora/types — Definisi tipe TypeScript bersama
│   ├── shared/                  # @streamora/shared — Konstanta dan utilitas lintas aplikasi
│   └── i18n/                    # @streamora/i18n — Struktur dan kamus internasionalisasi
├── docs/                        # Dokumentasi arsitektur dan panduan kontribusi developer
├── .github/
│   └── workflows/               # Workflow GitHub Actions (CI & kerangka rilis desktop)
├── Cargo.toml                   # Konfigurasi Cargo workspace di root
├── tsconfig.base.json           # Konfigurasi dasar TypeScript strict untuk monorepo
├── package.json                 # Konfigurasi npm workspaces & skrip root
├── .gitignore                   # Aturan pengabaian file Git (Node, Rust, Tauri, Vercel)
└── README.md                    # Dokumentasi developer ini
```

---

## Konvensi Commit Git

Gunakan Bahasa Indonesia yang ringkas dan konsisten untuk setiap pesan commit:

- `feat: menambahkan fondasi proyek`
- `fix: memperbaiki konfigurasi proyek`
- `docs: memperbarui dokumentasi developer`
- `chore: merapikan struktur direktori`

Lihat [docs/contributing.md](docs/contributing.md) dan [docs/architecture.md](docs/architecture.md) untuk rincian standar kode dan batasan arsitektur.

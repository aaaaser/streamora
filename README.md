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

Kloning repositori ke perangkat lokal Anda dari [https://github.com/aaaaser/streamora](https://github.com/aaaaser/streamora):

```bash
git clone https://github.com/aaaaser/streamora.git
cd streamora
```

---

## Instalasi Dependensi

Jalankan perintah berikut di direktori root monorepo untuk menginstal seluruh dependensi JavaScript/TypeScript serta menautkan seluruh workspace internal (`@streamora/*`):

```bash
npm install
```

Untuk mengunduh dan memverifikasi dependensi Rust (*crates*) melalui Cargo workspace di root:

```bash
cargo fetch
cargo check --workspace
```

> **Catatan:** Pada Fase 1, `bundle.active` di `apps/desktop/src-tauri/tauri.conf.json` disetel ke `false` hingga aset ikon tersedia. Setelah aset logo siap, jalankan `npm run tauri --workspace=@streamora/desktop -- icon <path-ke-logo.png>` untuk menghasilkan `apps/desktop/src-tauri/icons/`, lalu aktifkan kembali `bundle.active: true` sebelum melakukan *bundling* rilis.

---

## Perintah Pengembangan Lokal

Seluruh perintah berikut dapat dijalankan langsung dari direktori root monorepo (kompatibel dengan Windows PowerShell, Command Prompt, macOS, dan Linux):

| Perintah | Deskripsi |
| --- | --- |
| `npm run dev:web` | Menjalankan server pengembangan Vite untuk website (`apps/web`) di `http://localhost:5173`. |
| `npm run dev:desktop` | Menjalankan frontend React/Vite aplikasi desktop (`apps/desktop`) di `http://localhost:1420`. |
| `npm run tauri:dev` | Menjalankan aplikasi desktop lengkap dengan Rust + Tauri 2 (membutuhkan Rust toolchain & prasyarat Tauri lokal). |
| `npm run typecheck` | Menjalankan pemeriksaan TypeScript *strict* pada seluruh `packages/*`, `apps/web`, dan `apps/desktop` (termasuk konfigurasi Vite). |
| `npm run clean` | Menghapus direktori hasil build lintas platform (Windows & POSIX). |

---

## Petunjuk Build

### Build Website (`apps/web`)

```bash
npm run build:web
```

Hasil build akan tersimpan di `apps/web/dist`. Untuk deployment ke **Vercel**, atur **Root Directory** proyek Vercel ke `apps/web` (konfigurasi instalasi workspace dan rewrite SPA tersedia di `apps/web/vercel.json`).

### Build Frontend Desktop (`apps/desktop`)

```bash
npm run build:desktop
```

Hasil build frontend akan tersimpan di `apps/desktop/dist`.

### Build Installer Desktop Windows (Tauri 2)

```bash
npm run tauri:build
```

Setelah aset ikon dihasilkan dan `bundle.active` diaktifkan, perintah ini akan mengompilasi frontend dan binary Rust + Tauri 2 untuk menghasilkan paket Windows (`nsis` / `msi`) di direktori `target/release/bundle/`.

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
│   ├── i18n/                    # @streamora/i18n — Struktur dan kamus internasionalisasi
│   └── ui/                      # @streamora/ui — Sistem desain, tema Dark/Light, dan komponen UI fondasi
├── docs/                        # Dokumentasi arsitektur, sistem desain, dan panduan kontribusi developer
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

Lihat [docs/architecture.md](docs/architecture.md), [docs/design-system.md](docs/design-system.md), dan [docs/contributing.md](docs/contributing.md) untuk rincian arsitektur, sistem desain, dan standar kode.

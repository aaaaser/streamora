# Arsitektur Monorepo Streamora

Dokumen ini menjelaskan struktur arsitektur dasar proyek **Streamora** pada Fase 1 (Fondasi Proyek).

## Prinsip Utama

1. **Pemisahan Aplikasi (`apps/`)**
   - `apps/desktop`: Aplikasi desktop berbasis **Rust + Tauri 2 + React + TypeScript** yang menargetkan Windows 10 dan Windows 11.
   - `apps/web`: Website proyek berbasis **React + TypeScript + Vite + CSS** yang ditargetkan untuk deployment di **Vercel**.
   - Kedua aplikasi dilarang saling mengimpor kode secara langsung. Kode bersama harus ditempatkan di direktori `packages/`.

2. **Paket Bersama (`packages/`)**
   - `@streamora/types`: Kontrak tipe data TypeScript murni tanpa dependensi eksternal.
   - `@streamora/shared`: Konstanta dan utilitas lintas aplikasi yang bergantung hanya pada `@streamora/types`.
   - `@streamora/i18n`: Struktur lokalisasi (`id`, `en`) dan helper kamus terketik (*strongly typed*).
   - `@streamora/ui`: Fondasi sistem desain (token CSS, tema Dark/Light, tipografi, manajemen tema, dan komponen UI aksesibel yang dapat digunakan ulang).

3. **TypeScript Strict Mode**
   - Seluruh paket dan aplikasi mewarisi `tsconfig.base.json` dengan opsi `"strict": true`, `"noUnusedLocals": true`, `"noUnusedParameters": true`, `"noFallthroughCasesInSwitch": true`, dan `"noUncheckedIndexedAccess": true`.

## Arah Dependensi Internal

```text
apps/desktop  ──┐
                ├──▶ @streamora/ui ─────┬──▶ @streamora/types
apps/web      ──┤                       └──▶ @streamora/i18n
                ├──▶ @streamora/shared ────▶ @streamora/types
                └──▶ @streamora/i18n
```

## Target Deployment & Distribusi

- **Website (`apps/web`)**: Vercel (konfigurasi dasar di `apps/web/vercel.json`).
- **Desktop (`apps/desktop`)**: GitHub Releases untuk Windows (`nsis` dan `msi`), akan diaktifkan penuh pada fase rilis berikutnya.

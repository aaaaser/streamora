# Sistem Desain Streamora (Fase 2)

Paket bersama `@streamora/ui` (`packages/ui/`) menyediakan fondasi sistem desain lintas aplikasi untuk **website (`apps/web`)** dan **aplikasi desktop Tauri 2 (`apps/desktop`)**.

## 1. Prinsip Desain

- Minimalis, modern, bersih, dan mudah dipahami pengguna baru.
- Tidak menggunakan dekorasi berlebih, gradien berat, maupun bayangan berlebihan.
- Tidak menggunakan hitam murni (`#000000`) atau putih murni (`#FFFFFF`) pada permukaan utama.
- Fokus pada keterbacaan (kontras WCAG AA), aksesibilitas keyboard (`:focus-visible`), dan dukungan `prefers-reduced-motion`.

## 2. Token Tema (Dark Mode & Light Mode)

Token CSS didefinisikan menggunakan variabel `--st-*` di:
- `packages/ui/src/styles/tokens.css` — tipografi, spasi, radius, durasi gerak, dan z-index.
- `packages/ui/src/styles/themes.css` — tema `[data-theme="dark"]` (charcoal-navy gelap) dan `[data-theme="light"]` (netral lembut) dengan aksen ungu primer dan biru sekunder yang terkendali, serta status semantik (`success`, `warning`, `error`), `hover`, dan `focus`.
- `packages/ui/src/styles/base.css` — reset dasar, kelas utilitas tipografi (`.st-text-display`, `.st-text-h1`, `.st-text-h2`, `.st-text-h3`, `.st-text-body`, `.st-text-small`, `.st-text-label`, `.st-text-button`), dan aturan aksesibilitas.
- `packages/ui/src/styles/components.css` — gaya komponen berbasis token tema.

## 3. Tipografi

Menggunakan typeface **Inter** dengan fallback sistem Windows (`Segoe UI`, `system-ui`, `sans-serif`) agar tetap ringan dan konsisten bahkan saat offline di aplikasi desktop.

| Token / Kelas | Ukuran | Line Height | Bobot |
| --- | --- | --- | --- |
| Display (`.st-text-display`) | `2.25rem` (36px) | `1.2` | `600` |
| Heading 1 (`.st-text-h1`) | `1.75rem` (28px) | `1.25` | `600` |
| Heading 2 (`.st-text-h2`) | `1.375rem` (22px) | `1.3` | `600` |
| Heading 3 (`.st-text-h3`) | `1.125rem` (18px) | `1.35` | `600` |
| Body (`.st-text-body`) | `0.9375rem` (15px) | `1.6` | `400` |
| Small (`.st-text-small`) | `0.8125rem` (13px) | `1.5` | `400` |
| Label (`.st-text-label`) | `0.8125rem` (13px) | `1.35` | `500` |
| Button (`.st-text-button`) | `0.875rem` (14px) | `1.25` | `500` |

## 4. Manajemen Tema & Pencegahan Flicker

- `ThemeProvider` dan `useTheme()` mengelola mode `dark` dan `light`, dengan `setTheme`, `toggleTheme`, serta `resetToSystem`.
- Preferensi tersimpan di `localStorage` dengan kunci `streamora.theme` melalui abstraksi `ThemeStorageAdapter` (`@streamora/types`) sehingga mudah diganti atau disinkronkan dengan penyimpanan Tauri pada fase berikutnya.
- Skrip inisialisasi sinkron pada `<head>` (`apps/web/index.html` dan `apps/desktop/index.html`, tersedia pula lewat `getThemeInitScript()`) menerapkan `data-theme` dan `color-scheme` sebelum *first paint* untuk mencegah *theme flickering*.
- Jika pengguna sudah memilih tema secara eksplisit, perubahan tema sistem operasi tidak akan menimpa pilihan pengguna.

## 5. Komponen Fondasi (`@streamora/ui`)

- `Button` — varian `primary`, `secondary`, `ghost`, `danger`; ukuran `sm`, `md`, `lg`; mendukung `loading`, `leftIcon`, `rightIcon`.
- `Input` — mendukung `label`, `helperText`, `errorText`, `startAdornment`, `endAdornment`, dan ARIA otomatis.
- `Select` — elemen `<select>` aksesibel dengan `options`, `placeholder`, `label`, `helperText`, dan `errorText`.
- `Toggle` — `role="switch"` terkendali/tidak terkendali dengan `label` dan `description`.
- `Checkbox` — mendukung status `checked`, `indeterminate`, `label`, `description`, dan `errorText`.
- `Card` (`CardHeader`, `CardBody`, `CardFooter`) — varian `default`, `subtle`, `outlined`, serta opsi `padding` dan `interactive`.
- `Badge` — varian `neutral`, `primary`, `secondary`, `success`, `warning`, `error` dengan opsi ikon.
- `Tooltip` — `role="tooltip"` aktif saat hover/fokus keyboard dan dapat ditutup dengan tombol `Escape`.
- `Modal` — dialog aksesibel berbasis portal dengan kunci scroll, pemulihan fokus, penutupan via `Escape`/backdrop, dan label tutup terlokalisasi.
- `Divider` — pemisah `horizontal` atau `vertical` dengan opsi label dan spasi.
- `Icon` — pembungkus ikon dengan ukuran (`xs`–`xl`), warna semantik, dan atribut aksesibilitas (`aria-hidden` vs `role="img"`).

## 6. Persiapan Internasionalisasi (i18n)

- Komponen `@streamora/ui` tidak meng-hardcode teks antarmuka; seluruh label, placeholder, dan pesan diteruskan melalui props.
- Label aksesibilitas dasar UI dan tema tersedia di `@streamora/i18n` untuk Bahasa Indonesia (`id`) dan English (`en`) di bawah namespace `ui`.

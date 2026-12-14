# Panduan Kontribusi Developer

## Konvensi Pesan Commit Git

Seluruh pesan commit pada repositori Streamora wajib menggunakan **Bahasa Indonesia** dengan format `<tipe>: <ringkasan perubahan>`.

### Daftar Tipe Commit

| Tipe | Penggunaan | Contoh |
| --- | --- | --- |
| `feat` | Penambahan fitur atau komponen baru | `feat: menambahkan fondasi proyek` |
| `fix` | Perbaikan bug atau konfigurasi | `fix: memperbaiki konfigurasi proyek` |
| `docs` | Perubahan dokumentasi | `docs: memperbarui dokumentasi developer` |
| `chore` | Pemeliharaan repositori, dependensi, atau struktur | `chore: merapikan struktur direktori` |
| `refactor` | Perbaikan struktur kode tanpa mengubah perilaku | `refactor: menyederhanakan utilitas paket shared` |
| `ci` | Perubahan workflow GitHub Actions | `ci: menambahkan pengecekan typecheck monorepo` |

## Standar Kode

- Gunakan TypeScript dalam mode *strict* untuk seluruh kode frontend dan paket bersama.
- Hindari penambahan dependensi eksternal tanpa alasan arsitektur yang jelas.
- Pastikan `npm run typecheck` lulus sebelum membuat *pull request*.
- Pastikan kode Rust pada `apps/desktop/src-tauri` lolos `cargo check` dan `cargo fmt --check` pada lingkungan pengembangan lokal.

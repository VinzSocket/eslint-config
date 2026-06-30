# @vinzsocket/eslint-config

Konfigurasi ESLint (Flat Config) modern dan sangat ketat untuk project JavaScript dan TypeScript. Didesain khusus dengan standar keamanan tinggi, gaya penulisan yang konsisten, dan optimasi untuk pengembangan bot (Node.js/Baileys).

## ✨ Fitur Utama

- **Modern Flat Config**: Mendukung ESLint v9+ secara native.
- **TypeScript Ready**: Integrasi penuh dengan `@typescript-eslint` dan *parser* bawaannya.
- **Keamanan Ekstra**: Dilengkapi dengan `eslint-plugin-security`, proteksi rahasia (`eslint-plugin-no-secrets`), dan anti-ReDoS via `eslint-plugin-regexp`.
- **Stylistic Konsisten**: Menggantikan *rule* bawaan ESLint yang sudah *deprecated* dengan `@stylistic/eslint-plugin` untuk *formatting* menggunakan *tab* dan *single quotes*.
- **Auto Import Sort**: Mengurutkan *import* secara otomatis menggunakan `eslint-plugin-simple-import-sort`, dengan pengelompokan khusus untuk struktur folder standar bot (`components`, `modules`, `utils`, `handlers`, `commands`).
- **Clean Code & Promise Hygiene**: Menggunakan `eslint-plugin-promise`, `unicorn`, dan `sonarjs` untuk membatasi *cognitive complexity* dan mencegah *callback hell*.
- **Bot Optimized**: Secara otomatis mengabaikan folder sesi bot (seperti `baileys_auth_info`, `auth_info_baileys`, dan `session`).

## 📦 Instalasi

Konfigurasi ini dirancang menggunakan **Yarn** sebagai *package manager* utama. Pastikan kamu sudah menginstal `eslint` dan `typescript` di project-mu.

```bash
yarn add -D eslint typescript @vinzsocket/eslint-config

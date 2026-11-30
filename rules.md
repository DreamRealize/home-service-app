# Aturan Kode (Clean Code Rules)

Aturan wajib untuk semua kontributor (manusia maupun AI) di project `home-app`.
Stack: Next.js (App Router), React, TypeScript, Tailwind CSS v4, Zod, Vitest, ESLint, Knip, Lefthook, Commitlint.

> Catatan: versi Next.js di project ini punya perbedaan dari yang umum. Baca panduan di `node_modules/next/dist/docs/` sebelum menulis kode yang bergantung pada API Next.js (lihat `AGENTS.md`).

---

## 1. Penempatan File Sesuai Arsitektur

Setiap kode wajib ditaruh di folder yang sesuai tanggung jawabnya. Alias import: `@/*` -> `src/*`.

```
src/
├── app/                  # Routing saja: layout, page, robots, sitemap
│   └── (marketing)/      # Route group landing page
├── components/           # Komponen UI reusable lintas fitur
│   └── ui/               # Primitif UI (Button, dsb.) + test-nya
├── features/             # Kode per fitur/halaman
├── templates/            # Kerangka halaman (BaseTemplate, Navbar, Footer)
├── content/              # Data/teks statis (site, navigation, dsb.)
├── types/                # Tipe TypeScript bersama
├── libs/                 # Konfigurasi & wrapper library (Env, dsb.)
├── hooks/                # Custom React hooks
├── utils/                # Fungsi helper murni (Helpers, dsb.)
└── styles/               # CSS global (global.css)
```

Aturan penempatan:

| Jenis kode | Lokasi |
|---|---|
| Route, `layout.tsx`, `page.tsx`, metadata, `robots.ts`, `sitemap.ts` | `src/app/` |
| Komponen generik yang dipakai banyak fitur (`Container`, `Section`) | `src/components/` |
| Primitif UI (`Button`, `Input`, `Card`) | `src/components/ui/` |
| Section/komponen khusus satu fitur | `src/features/<nama-fitur>/` |
| Kerangka halaman (header, footer, wrapper layout) | `src/templates/` |
| Teks, link, konfigurasi situs | `src/content/` |
| Tipe/interface yang dipakai lebih dari satu file | `src/types/` |
| Setup library pihak ketiga, validasi env | `src/libs/` |
| Hook `use*` | `src/hooks/` |
| Fungsi pembantu tanpa side effect | `src/utils/` |
| CSS global, design token, `@theme` | `src/styles/` |

Larangan:
- Jangan menaruh logika, komponen, atau data di `src/app/` selain yang dibutuhkan routing.
- Jangan hardcode teks/data konten di dalam komponen. Pindahkan ke `src/content/`.
- Jangan membuat folder baru di `src/` tanpa alasan jelas. Pakai folder yang sudah ada.
- Komponen khusus satu fitur tidak boleh di `components/`. Pindahkan ke `features/<fitur>/` sampai dipakai oleh fitur lain.
- Dependensi searah: `app` -> `templates`/`features` -> `components` -> `utils`/`libs`/`types`. Folder di bawah tidak boleh mengimpor folder di atasnya.
- Satu fitur tidak boleh mengimpor internal fitur lain. Ekspor lewat `index.ts` bila perlu dipakai bersama.

## 2. Ukuran & Keterbacaan Kode

Batas ukuran (acuan, bukan alasan untuk memaksakan pemecahan yang tidak masuk akal):

| Unit | Batas |
|---|---|
| File | maksimal ~150 baris |
| Komponen React | maksimal ~80 baris (JSX + logika) |
| Fungsi | maksimal ~30 baris |
| Parameter fungsi | maksimal 3. Lebih dari itu pakai satu objek |
| Kedalaman nesting (`if`/loop/ternary) | maksimal 3 level |

Cara memecah:
- Komponen terlalu panjang: ekstrak bagian JSX menjadi komponen kecil di folder yang sama.
- Logika state/efek di komponen: ekstrak ke custom hook di `src/hooks/`.
- Fungsi panjang: pecah menjadi fungsi kecil dengan satu tugas, taruh di `src/utils/`.
- Daftar data panjang: pindahkan ke `src/content/`.
- Variasi class Tailwind yang rumit: pakai `cva` dan gabungkan dengan `cn()` dari `@/utils/Helpers`.

Gaya penulisan:
- **Satu file, satu komponen utama.** Nama file sama dengan nama komponen (`HeroSection.tsx` -> `HeroSection`).
- Komponen/tipe: `PascalCase`. Fungsi/variabel: `camelCase`. Konstanta global: `camelCase` atau `UPPER_SNAKE_CASE`. Folder: huruf kecil.
- Gunakan named export, bukan default export, kecuali yang diwajibkan Next.js (`page`, `layout`, `route`, config).
- Gunakan early return untuk mengurangi nesting.
- Nama harus menjelaskan maksud. Hindari singkatan samar (`d`, `tmp`, `val`).
- Tidak ada magic number/string. Beri nama konstanta.
- Tidak ada kode mati, `console.log`, atau blok kode yang dikomentari. Hapus, jangan disimpan.
- Komentar hanya menjelaskan **kenapa**, bukan **apa**.
- Urutan import: pustaka eksternal, lalu alias `@/`, lalu relatif (`./`). Pisahkan dengan baris kosong.
- Gunakan `import type` untuk import yang hanya berupa tipe.
- Hindari duplikasi. Jika kode yang sama muncul 3 kali, jadikan komponen atau helper.

TypeScript:
- Mode `strict`. Dilarang `any`, `@ts-ignore`, dan `as` yang memaksa tipe tanpa alasan. Gunakan `unknown` lalu persempit tipenya.
- Berikan tipe eksplisit pada props dan return fungsi publik.
- Tipe yang dipakai lebih dari satu file ditaruh di `src/types/`.

## 3. Keamanan

Wajib dipenuhi sebelum kode di-merge.

**Secret & environment**
- Jangan pernah commit secret (API key, token, password, private key). `.env*` harus ada di `.gitignore`. Hanya `.env.example` yang boleh di-commit, tanpa nilai sensitif.
- Semua variabel environment wajib didefinisikan dan divalidasi di `src/libs/Env.ts` (Zod). Jangan memakai `process.env` langsung di tempat lain.
- Variabel berawalan `NEXT_PUBLIC_` terlihat oleh publik. Jangan isi dengan data rahasia.
- Variabel rahasia ditaruh di blok `server` pada `Env.ts` dan hanya dibaca dari kode server.

**Input & output**
- Validasi semua input dari luar (form, query string, body request, param URL) dengan Zod di sisi server. Validasi di client hanya untuk UX.
- Jangan memakai `dangerouslySetInnerHTML`. Jika terpaksa, sanitasi dulu dan jelaskan alasannya di PR.
- Jangan memakai `eval`, `new Function`, atau membangun HTML/SQL/perintah shell dari string input pengguna.
- Link eksternal dengan `target="_blank"` wajib `rel="noopener noreferrer"`.
- Validasi URL dari data dinamis. Hanya izinkan skema `http:`, `https:`, `mailto:`. Tolak `javascript:`.

**Server & jaringan**
- Route handler dan Server Action harus memvalidasi input, membatasi method, dan mengembalikan pesan error generik. Jangan bocorkan stack trace atau detail internal.
- Form kontak atau endpoint publik wajib punya proteksi spam/rate limit.
- Tambahkan security header di `next.config.ts` (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options` atau `frame-ancestors`, `Permissions-Policy`).
- Gunakan HTTPS untuk semua panggilan eksternal. Jangan menonaktifkan verifikasi TLS.
- Konfigurasi `images.remotePatterns` hanya untuk domain yang dipercaya.

**Dependensi**
- Tambah dependensi baru hanya jika perlu. Cek ukuran, pemeliharaan, dan reputasi paketnya.
- Jalankan `npm audit` secara berkala dan perbaiki kerentanan `high`/`critical`.
- Commit `package-lock.json`. Gunakan `npm ci` untuk instalasi di CI.
- Jalankan `npm run check:deps` (Knip) untuk membuang dependensi dan file yang tidak terpakai.

**Data pribadi**
- Alamat email atau nomor telepon di `src/content/` memang publik. Pastikan hanya data yang memang boleh ditampilkan.
- Jangan mencatat (log) data pribadi atau token.

## 4. Styling (Tailwind CSS v4)

- CSS global dan token desain hanya di `src/styles/global.css`.
- Gunakan utility Tailwind. Jangan membuat file CSS per komponen kecuali terpaksa.
- Gunakan token tema (`bg-background`, `text-foreground`) agar dark mode konsisten. Jangan hardcode warna hex di komponen.
- Variasi komponen memakai `cva`, penggabungan class memakai `cn()`.
- Hindari inline `style={{}}` kecuali nilainya dinamis.

## 5. Komponen React & Next.js

- Default-nya **Server Component**. Tambahkan `"use client"` hanya jika butuh state, efek, atau event browser, dan letakkan serendah mungkin di pohon komponen.
- Gunakan `next/link` untuk navigasi internal, `next/image` untuk gambar, `next/font` untuk font.
- Setiap `<img>` wajib punya `alt` bermakna. Dekoratif pakai `alt=""`.
- Gunakan elemen semantik (`header`, `nav`, `main`, `section`, `footer`, `h1`-`h3` berurutan). Satu `h1` per halaman.
- Elemen interaktif harus bisa diakses keyboard dan punya label (`aria-label` bila tidak ada teks).
- Metadata SEO diatur lewat `metadata` di `app/`, dengan data dari `src/content/site.ts`.
- Jangan mengubah props atau state secara langsung (mutasi). Selalu immutable.
- `key` pada list harus stabil dan unik. Jangan memakai index array jika urutan bisa berubah.

## 6. Pengujian

- Test ditaruh berdampingan dengan file yang diuji: `Nama.test.ts(x)`.
- Komponen di `components/ui/` dan fungsi di `utils/` wajib punya test.
- Gunakan Testing Library dan uji perilaku yang terlihat pengguna, bukan detail implementasi.
- Perbaikan bug harus disertai test yang mereproduksi bug tersebut.
- Test harus lolos: `npm run test`.

## 7. Git & Alur Kerja

- Pesan commit mengikuti Conventional Commits (dipaksa oleh Commitlint): `feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `test:`, `chore:`, dan seterusnya.
  - Contoh: `feat(landing): add projects section`
- Satu commit = satu perubahan logis. Jangan mencampur refactor dengan fitur baru.
- Pre-commit (Lefthook) menjalankan ESLint dan type check. Jangan di-bypass dengan `--no-verify`.
- Jangan push langsung ke `main` untuk perubahan besar. Gunakan branch dan PR.
- Dilarang commit `node_modules`, `.next`, file `.env`, atau file sistem (`.DS_Store`).

## 8. Checklist Sebelum Commit/PR

Jalankan dan pastikan semuanya lolos:

```bash
npm run lint
npm run check:types
npm run test
npm run check:deps
npm run build
```

Lalu cek manual:
- [ ] File ada di folder yang benar sesuai bagian 1
- [ ] Tidak ada file/komponen/fungsi yang melebihi batas ukuran (bagian 2)
- [ ] Tidak ada secret, `console.log`, `any`, atau kode mati
- [ ] Input dari luar sudah divalidasi, dan tidak ada `dangerouslySetInnerHTML`/`eval`
- [ ] Teks/data berada di `src/content/`, bukan di dalam komponen
- [ ] Aksesibilitas dasar terpenuhi (alt, label, heading berurutan)
- [ ] Pesan commit sesuai Conventional Commits

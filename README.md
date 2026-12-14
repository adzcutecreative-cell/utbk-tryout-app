# GemaEdu — Simulasi & Tryout UTBK-SNBT

Web app internal (bukan produk jualan) untuk simulasi tryout UTBK-SNBT GemaEdu.

## Fitur

- **7 subtes** sesuai Framework UTBK-SNBT 2026 (terbaru yang terbit saat audit 14 Des 2026; 2027 belum rilis) (sumber: https://snpmb.id/fr/): PU, PPU, PBM, PK, Literasi B. Indonesia, Literasi B. Inggris, Penalaran Matematika
- **Timer otomatis per subtes** sesuai framework SNPMB: 30 / 15 / 25 / 20 / 42,5 / 20 / 42,5 menit = **195 menit** (total)
- Jumlah soal resmi: 30 / 20 / 20 / 20 / 30 / 20 / 20 = **160 butir**
- **3 tipe soal** (format operasional yang dikonfirmasi GemaEdu): Pilihan Ganda A–E, Pilihan Ganda Kompleks Benar/Salah, Isian Singkat
  - Catatan: halaman `snpmb.id/fr/` merinci **cakupan materi** per subtes, tetapi tidak merinci format operasional butir. Format 3 tipe ini berasal dari spesifikasi internal GemaEdu.
- **Skoring IRT 3PL** dengan estimasi θ (MAP, grid search) → skala internal 0–1000 (`500 + 100θ`)
- **Ranking** peserta + **export CSV** (UTF-8 BOM, langsung dibuka di Excel/Google Sheets)
- Mode **Tryout Penuh** atau **Per Subtes**
- Tampilan & logo mengikuti palet gemaedu.id: lime `#C6D266`, cream `#ECF0CF`, dark `#0F1B07`

## Cara jalankan

```bash
cd folder_ini
python -m http.server 8899
```

Buka `http://localhost:8899/`.

## Struktur file

| File | Fungsi |
|---|---|
| `index.html` | UI (Tailwind CDN) |
| `questions.js` | Bank soal + parameter IRT per item |
| `app.js` | Logika timer, jawaban, IRT, ranking, export CSV |
| `assets/gemaedu-logo.webp` | Logo dari gemaedu.id |

## Mengubah bank soal

Edit `questions.js`. Format item:

```js
{ id:"pu-1", type:"mc", stem:"...", options:["...","..."], answer:2, a:1.25, b:0.4, c:0.2 }
{ id:"pu-2", type:"bool", stem:"...", statements:[{text:"...", correct:true}], a:1.1, b:0.2, c:0 }
{ id:"pu-3", type:"short", stem:"...", answer:"38", a:1.0, b:-0.3, c:0 }
```

- `a` = diskriminasi, `b` = kesulitan, `c` = guessing (3PL)
- Untuk `bool` dan `short`, sebaiknya `c = 0`
- Durasi tiap subtes ada di properti `minutes`

## Halaman terpisah (fokus siswa)

| Halaman | Isi |
|---|---|
| **Beranda** | Identitas siswa + mulai tryout. Tanpa ranking, tanpa kunci. |
| **Pembahasan** | 8 soal BPPP + kunci jawaban + pembahasan (tiap soal dibuka dengan klik). |
| **Live Score** | Google Sheets config, ranking lintas perangkat, export CSV. |

Saat siswa mengerjakan soal, **tidak ada pembahasan maupun ranking yang terlihat**. Tombol "Lihat Pembahasan" hanya muncul di halaman Hasil setelah tryout selesai.

## Live Score lintas perangkat (Google Sheets)

Panduan lengkap ada di **`SHEET_SETUP.md`**.

Sheet yang dipakai: `1Ih8xTy_gUUYWD3M2Yra2pzNRGNf-3v1eFHE6IEheua0`.

**Web App URL aktif (Versi 2, 23 Nov 2026):**
`https://script.google.com/macros/s/AKfycbxHnafQXAK9TUUSX9wr_beymFjskquuYk6_Ywq26Tzh9ScZ8XXs8BOetScD1oaFHnkufg/exec`

URL ini sudah tersimpan di browser yang dipakai untuk uji. Kalau dibuka di perangkat lain, tempel URL tersebut di kolom **Live Score — Google Sheets** lalu klik **Hubungkan**.

Ringkasnya:

1. Buka Sheet → **Extensions → Apps Script** → tempel `google-apps-script.gs`.
2. Jalankan `setup()` sekali (authorize).
3. **Deploy → New deployment → Web app** (Execute as **Me**, Who has access **Anyone**).
4. Salin **Web app URL** → tempel di kolom **Live Score — Google Sheets** → **Hubungkan**.

Setelah itu:
- Setiap selesai tryout, skor otomatis masuk ke Sheet.
- Ranking di halaman utama **refresh tiap 15 detik** (live score).
- Tombol **Export CSV** mengambil data dari Sheet bila sudah terhubung.

File `google-apps-script.gs` juga bisa dipasang sebagai script terikat ke Sheet tersebut.

## Bank soal (160 soal)

`questions.js` sekarang berisi **160 soal self-contained** — teks stimulus ditaruh **langsung di atas soal**, tidak ada lagi label `[Merujuk pada WACANA-…]`.

Bank diganti menyeluruh pada audit 14 Des 2026 karena bank lama hanya memuat 47 stem unik dari 160 item. Soal baru adalah buatan internal GemaEdu yang diselaraskan ke cakupan Framework SNPMB 2026, bukan soal resmi SNPMB/BPPP. Sumber per subtes ada di `../question-banks/*.json`; gabungkan ulang dengan `python3 ../merge_questions.py`, validasi dengan `node ../validate_questions.js`.

| Subtes | Jumlah | Model |
|---|---|---|
| PU | 30 | PG A–E + majemuk |
| PPU | 20 | PG A–E + majemuk |
| PBM | 20 | PG A–E + majemuk + isian |
| PK | 20 | PG A–E + majemuk + isian (−4, 2, 32) |
| LBI | 30 | PG A–E + majemuk |
| LBE | 20 | PG A–E + majemuk (True/False) |
| PM | 20 | PG A–E + majemuk + isian (3136, 10400, 4704000) |

Generator lama `_build_160.py` tidak lagi dipakai untuk bank aktif.

### Riwayat 8 contoh soal BPPP (sebelumnya)

| Subtes | Model | Kunci |
|---|---|---|
| PU | Model 1 PG | D — Rumah Ratu |
| PU | Model 2 Majemuk (Memperkuat/Tidak) | M–TM–M |
| PPU | Model 1 PG | D — Penolakan |
| PBM | Model 3 Isian | Selain itu |
| PK | Model 3 Isian | 23 |
| LBI | Model 1 PG | B |
| LBE | Model 2 Majemuk (True/False) | F–T–T |
| PM | Model 1 PG | D — 475 tahun |

Tiap soal punya `source: "BPPP"`, `model`, dan `explanation` (pembahasan bisa dibuka di app lewat tombol **Lihat Pembahasan**). Label majemuk mengikuti soal: `Memperkuat/Tidak Memperkuat`, `True/False`, atau `Benar/Salah`.

## Catatan penting

1. **Bukan skor resmi SNPMB.** SNPMB tidak mempublikasikan parameter item IRT. Parameter di bank soal contoh bisa diganti tutor sesuai data historis GemaEdu.
2. **Durasi & jumlah soal sudah mengikuti framework resmi** (`snpmb.id/fr/`), tetapi butir soal di `questions.js` masih contoh internal (4 soal/subtes) karena portal `simulasi-tes.bppp.kemdikbud.go.id` tidak dapat diakses dari mesin ini. Untuk memakai contoh soal resmi BPPP, unduh PDF/bahan dari portal tersebut lalu kirim ke gue untuk diformat ke `questions.js`.
3. **Data ranking tersimpan di localStorage browser** perangkat yang dipakai. Ini berarti ranking belum gabung antar_device. Untuk ranking terpusat, pilih salah satu:
   - export CSV per device lalu digabung manual di spreadsheet, atau
   - integrasi **Google Sheets + Apps Script** (butuh Sheet ID & Web App URL), atau
   - backend kecil (Node + SQLite) bila di-hosting.
4. Timer berjalan di sisi browser — reload halaman akan mengulang sesi.

---

© GemaEdu — internal use.

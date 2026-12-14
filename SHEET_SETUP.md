# Panduan Live Score — Google Sheets

## ✅ Status: SUDAH TERHUBUNG (23 Nov 2026)

Apps Script sudah dipasang & di-deploy (Versi 2). Web app tryout sudah menyimpan URL ini:

```
https://script.google.com/macros/s/AKfycbxHnafQXAK9TUUSX9wr_beymFjskquuYk6_Ywq26Tzh9ScZ8XXs8BOetScD1oaFHnkufg/exec
```

Hasil uji: kirim skor → masuk Sheet → ranking live tampil → Theta tersimpan sebagai desimal (bukan 1500). Data uji sudah dibersihkan lewat `setup()`.

---

Sheet yang dipakai:
https://docs.google.com/spreadsheets/d/1Ih8xTy_gUUYWD3M2Yra2pzNRGNf-3v1eFHE6IEheua0/edit

## Langkah (sekali saja, ~5 menit)

1. Buka Sheet di atas (pastikan sudah login dengan akun Google lo).
2. Menu **Extensions → Apps Script**.
3. Hapus semua kode default di editor, lalu tempel seluruh isi `google-apps-script.gs`.
4. Klik **Save** (ikon disk).
5. Di dropdown fungsi (biasanya "myFunction"), pilih **setup**, lalu klik **Run**.
   - Akan muncul **Authorization required** → **Review permissions**
   - Pilih akun lo → **Advanced** → **Go to GemaEdu Tryout (unsafe)** → **Allow**
   - Sheet akan terisi header warna lime dan kolom rapi.
6. Klik **Deploy → New deployment**
   - Klik ikon gear → pilih **Web app**
   - Description: `GemaEdu Tryout Live Score`
   - **Execute as: Me**
   - **Who has access: Anyone**
   - Klik **Deploy**, izinkan lagi kalau diminta.
7. Salin **Web app URL** yang muncul. Bentuknya:
   ```
   https://script.google.com/macros/s/AKfycby......../exec
   ```
8. Buka web app tryout → kolom **Live Score — Google Sheets** → tempel URL itu → klik **Hubungkan**.

## Setelah terhubung

- Setiap peserta selesai tryout → skor langsung masuk Sheet (auto-sort dari tertinggi).
- Ranking di halaman utama **refresh tiap 15 detik**.
- Tombol **Export CSV** mengambil data dari Sheet gabungan (bukan cuma browser lokal).
- Kalau peserta mengulang dengan ID sama, barisnya di-update (tidak dobel).

## Struktur Sheet "Ranking"

| Kolom | Isi |
|---|---|
| A | ID |
| B | Nama |
| C | Kelas |
| D | Tanggal |
| E | Mode |
| F–L | Skor per subtes (PU, PPU, PBM, PK, LBI, LBE, PM) |
| M | Theta |
| N | Skor_Akhir |

## Troubleshooting

- **Status masih "Belum dihubungkan"** → URL belum ditaruh atau belum klik Hubungkan.
- **Status "Terhubung" tapi 0 peserta** → normal sebelum ada yang selesai tryout. Cek Sheet apakah header `ID` sudah ada (jalankan `setup()`).
- **Error di console "Failed to fetch"** → pastikan Deploy → Who has access = **Anyone**, bukan "Only myself".
- **Perlu ganti Sheet** → buka `google-apps-script.gs`, ubah `SHEET_ID`, Save, lalu **Deploy → Manage deployments → Edit → Version: New version → Deploy**.

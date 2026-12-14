/**
 * GemaEdu Tryout - Google Sheets backend (live shared ranking)
 * Terhubung ke Sheet: 1Ih8xTy_gUUYWD3M2Yra2pzNRGNf-3v1eFHE6IEheua0
 *
 * CARA PASANG (5 MENIT):
 * 1. Buka Sheet lo: https://docs.google.com/spreadsheets/d/1Ih8xTy_gUUYWD3M2Yra2pzNRGNf-3v1eFHE6IEheua0/edit
 * 2. Extensions > Apps Script
 * 3. Hapus semua isi default, tempel seluruh kode ini, Save
 * 4. Pilih fungsi setup di dropdown > Run > izinkan akses (Review permissions > Advanced > Go to ... (unsafe) > Allow)
 * 5. Deploy > New deployment > pilih icon gear > Web app
 *      Description: GemaEdu Tryout Live Score
 *      Execute as: Me
 *      Who has access: Anyone
 *    > Deploy > authorize lagi > salin Web app URL (https://script.google.com/macros/s/..../exec)
 * 6. Tempel URL itu di web app tryout: kolom "Live Score — Google Sheets" > Hubungkan
 */

const SHEET_ID = "1Ih8xTy_gUUYWD3M2Yra2pzNRGNf-3v1eFHE6IEheua0";
const SHEET_NAME = "Ranking";
const HEADERS = [
  "ID", "Nama", "Kelas", "Tanggal", "Mode",
  "PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM",
  "Theta", "Skor_Akhir"
];

function getSheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  return sh;
}

function setup() {
  const sh = getSheet();
  sh.clear();
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, HEADERS.length)
    .setBackground("#C6D266")
    .setFontWeight("bold")
    .setFontColor("#0F1B07");
  sh.setColumnWidth(1, 170);
  sh.setColumnWidth(2, 180);
  sh.setColumnWidth(3, 130);
  sh.setColumnWidth(4, 170);
  sh.setColumnWidth(5, 90);
  for (let c = 6; c <= 14; c++) sh.setColumnWidth(c, 90);
  // auto-sort by Skor_Akhir (col 14) descending
  const range = sh.getRange(2, 1, Math.max(1, sh.getMaxRows() - 1), HEADERS.length);
  range.sort({ column: 14, ascending: false });
}

function cleanText(v, max) {
  let x = String(v == null ? "" : v).slice(0, max || 80);
  if (/^[=+\-@\t\r]/.test(x)) x = "'" + x;
  return x;
}
function cleanScore(v) {
  const n = Number(v);
  return isFinite(n) ? Math.max(0, Math.min(1000, Math.round(n))) : "";
}
function cleanTheta(v) {
  const n = Number(v);
  return isFinite(n) ? Math.max(-4, Math.min(4, n)).toFixed(3) : "0.000";
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    data.id = cleanText(data.id, 40);
    data.name = cleanText(data.name, 80);
    data.kelas = cleanText(data.kelas, 40);
    data.date = cleanText(data.date, 40);
    data.mode = data.mode === "single" ? "single" : "full";
    data.overall = cleanScore(data.overall);
    if (!data.name || data.overall === "") return json({ ok: false, error: "invalid payload" });
    const sh = getSheet();
    if (sh.getLastRow() === 0 || sh.getRange(1, 1).getValue() !== "ID") setup();
    const ps = data.perSub || {};
    const id = data.id || ("A" + Date.now());

    // update kalau ID sama (menghindari duplikat saat refresh)
    const values = sh.getRange(2, 1, Math.max(1, sh.getLastRow() - 1), 1).getValues();
    for (let i = 0; i < values.length; i++) {
      if (String(values[i][0]) === String(id)) {
        sh.getRange(i + 2, 1, 1, HEADERS.length).setValues([[
          id, data.name || "", data.kelas || "", data.date || "",
          data.mode || "-",
          ps.pu ? cleanScore(ps.pu.score) : "", ps.ppu ? cleanScore(ps.ppu.score) : "",
          ps.pbm ? cleanScore(ps.pbm.score) : "", ps.pk ? cleanScore(ps.pk.score) : "",
          ps.libindo ? cleanScore(ps.libindo.score) : "", ps.libinggris ? cleanScore(ps.libinggris.score) : "",
          ps.pm ? cleanScore(ps.pm.score) : "",
          cleanTheta(data.overallTheta), data.overall || 0
        ]]);
        sortDesc(sh);
        return json({ ok: true, updated: true });
      }
    }

    sh.appendRow([
      id, data.name || "", data.kelas || "",
      data.date || new Date().toLocaleString("id-ID"),
      data.mode || "-",
      ps.pu ? cleanScore(ps.pu.score) : "", ps.ppu ? cleanScore(ps.ppu.score) : "",
      ps.pbm ? cleanScore(ps.pbm.score) : "", ps.pk ? cleanScore(ps.pk.score) : "",
      ps.libindo ? cleanScore(ps.libindo.score) : "", ps.libinggris ? cleanScore(ps.libinggris.score) : "",
      ps.pm ? cleanScore(ps.pm.score) : "",
      cleanTheta(data.overallTheta), data.overall || 0
    ]);
    sortDesc(sh);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function sortDesc(sh) {
  if (sh.getLastRow() < 2) return;
  sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length)
    .sort({ column: 14, ascending: false });
}

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : "list";
  if (action !== "list") return json({ ok: true });
  try {
    const sh = getSheet();
    if (sh.getLastRow() < 2) return json([]);
    const values = sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).getValues();
    const rows = values
      .filter((r) => r[0] !== "")
      .map((r) => {
        const o = {};
        HEADERS.forEach((h, i) => { o[h] = r[i]; });
        o.id = o["ID"];
        o.name = o["Nama"];
        o.kelas = o["Kelas"];
        o.date = o["Tanggal"];
        o.mode = o["Mode"];
        o.overall = Number(o["Skor_Akhir"]) || 0;
        o.overallTheta = Number(o["Theta"]) || 0;
        o.perSub = {
          pu: { score: Number(o["PU"]) || 0 },
          ppu: { score: Number(o["PPU"]) || 0 },
          pbm: { score: Number(o["PBM"]) || 0 },
          pk: { score: Number(o["PK"]) || 0 },
          libindo: { score: Number(o["LBI"]) || 0 },
          libinggris: { score: Number(o["LBE"]) || 0 },
          pm: { score: Number(o["PM"]) || 0 }
        };
        return o;
      })
      .sort((a, b) => b.overall - a.overall);
    return json(rows);
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/* GemaEdu UTBK-SNBT Simulation - client side logic */
const STORE_KEY = "gemaedu_utbk_attempts_v1";

const state = {
  mode: "full",
  student: { name: "", kelas: "" },
  subIndex: 0,
  qIndex: 0,
  answers: {},
  remaining: {},
  active: false,
  ticker: null,
  startedAt: null,
  result: null,
  finished: false,
  deadline: null
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ------------------------------ IRT 3PL ------------------------------ */
function p3(theta, a, b, c) {
  const p = 1 / (1 + Math.exp(-a * (theta - b)));
  return c + (1 - c) * p;
}

function logLikelihood(theta, items) {
  let ll = -0.5 * theta * theta; // weak N(0,1) prior -> MAP, avoids infinite theta
  for (const it of items) {
    const p = Math.min(0.999, Math.max(0.001, p3(theta, it.a, it.b, it.c)));
    ll += it.y * Math.log(p) + (1 - it.y) * Math.log(1 - p);
  }
  return ll;
}

function estimateTheta(items) {
  if (!items.length) return 0;
  let best = THETA_MIN, bestLL = -Infinity;
  for (let t = THETA_MIN; t <= THETA_MAX + 1e-9; t += THETA_STEP) {
    const ll = logLikelihood(t, items);
    if (ll > bestLL) { bestLL = ll; best = t; }
  }
  return best;
}

function scaleScore(theta) {
  return Math.round(Math.min(SCORE_MAX, Math.max(SCORE_MIN, 500 + 100 * theta)));
}

function answerValue(q, stored) {
  if (stored === undefined) return null;
  if (q.type === "mc") return stored === q.answer ? 1 : 0;
  if (q.type === "bool") {
    const n = q.statements.length;
    let correct = 0;
    q.statements.forEach((s, i) => { if (stored[i] === s.correct) correct++; });
    return correct / n;
  }
  if (q.type === "short") {
    const norm = (x) => String(x).trim().toLowerCase().replace(/\s+/g, " ").replace(/[.,;!?]+$/g, "");
    const accepted = q.accept || [q.answer];
    return accepted.some((v) => norm(stored) === norm(v)) ? 1 : 0;
  }
  return 0;
}

function computeResult() {
  const perSub = {};
  let thetaSum = 0, itemCount = 0;
  const selected = state.mode === "single" ? [SUBTESTS[state.subIndex]] : SUBTESTS;
  selected.forEach((st) => {
    const items = st.questions.map((q) => ({
      y: answerValue(q, state.answers[q.id]) || 0,
      a: q.a, b: q.b, c: q.c
    }));
    const theta = estimateTheta(items);
    const correct = items.reduce((s, x) => s + x.y, 0);
    perSub[st.id] = { theta, score: scaleScore(theta), correct, total: items.length };
    thetaSum += theta * items.length;
    itemCount += items.length;
  });
  const overallTheta = itemCount ? thetaSum / itemCount : 0;
  return {
    id: "A" + Date.now(),
    name: state.student.name,
    kelas: state.student.kelas,
    date: new Date().toLocaleString("id-ID"),
    mode: state.mode,
    perSub,
    overallTheta,
    overall: scaleScore(overallTheta)
  };
}

/* ------------------------------ storage ------------------------------ */
let remoteRows = null;

function loadAttempts() {
  try {
    const rows = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    return Array.isArray(rows) ? rows.filter((a) => a && typeof a === "object" && Number.isFinite(Number(a.overall))) : [];
  } catch (e) { return []; }
}
function saveAttempt(a) {
  const all = loadAttempts();
  all.push(a);
  localStorage.setItem(STORE_KEY, JSON.stringify(all));
}

/* ------------------- Google Sheets (live shared ranking) ------------------- */
const DEFAULT_SHEET_URL = "https://script.google.com/macros/s/AKfycbxHnafQXAK9TUUSX9wr_beymFjskquuYk6_Ywq26Tzh9ScZ8XXs8BOetScD1oaFHnkufg/exec";
function validSheetUrl(url) {
  try { const u = new URL(url); return u.protocol === "https:" && u.hostname === "script.google.com" && u.pathname.includes("/macros/s/"); }
  catch (e) { return false; }
}
function getSheetUrl() {
  const saved = localStorage.getItem("gemaedu_sheet_url");
  return validSheetUrl(saved || "") ? saved : DEFAULT_SHEET_URL;
}

async function postToSheet(result) {
  const url = getSheetUrl();
  if (!url) return false;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(result)
    });
    return true;
  } catch (e) {
    console.warn("Gagal kirim ke Sheet:", e);
    return false;
  }
}

async function refreshScores() {
  const url = getSheetUrl();
  if (!url) { remoteRows = null; renderLeaderboard(); return; }
  try {
    const sep = url.includes("?") ? "&" : "?";
    const res = await fetch(url + sep + "action=list&t=" + Date.now(), { cache: "no-store" });
    const data = await res.json();
    if (Array.isArray(data)) {
      remoteRows = data;
      renderRemoteLeaderboard();
      return;
    }
  } catch (e) { console.warn("Gagal baca Sheet:", e); }
  remoteRows = null;
  renderLeaderboard();
}

function renderRemoteLeaderboard() {
  if (!remoteRows) { renderLeaderboard(); return; }
  $("#leaderboard").innerHTML = remoteRows.map((a, i) => `
    <tr><td class="p-2 border-b">${i + 1}</td><td class="p-2 border-b">${esc(a.name || a[1] || "-")}</td>
    <td class="p-2 border-b">${esc(a.kelas || a[2] || "-")}</td>
    <td class="p-2 border-b text-right font-bold">${esc(a.overall ?? a[9] ?? 0)}</td></tr>`).join("");
  const st = $("#sheetStatus");
  if (st) st.textContent = `Live • ${remoteRows.length} peserta • sinkron otomatis 15 detik`;
}

/* ------------------------------ views ------------------------------ */
function show(view) {
  $$(".view").forEach((v) => v.classList.add("hidden"));
  $("#" + view).classList.remove("hidden");
  $$(".navbtn").forEach((b) => {
    const active = b.dataset.view === view;
    b.className = "navbtn btn " + (active ? "btn-dark" : "border border-slate-300") + " text-sm";
  });
  if (view === "pembahasanView") renderPembahasan();
  if (view === "scoreView") refreshScores();
}

function renderPembahasan() {
  const box = $("#pembahasanList");
  if (!box) return;
  if (!state.finished) {
    box.innerHTML = '<div class="border border-amber-200 bg-amber-50 rounded-xl p-4 text-sm">Pembahasan dibuka setelah tryout selesai agar kunci tidak bocor saat pengerjaan.</div>';
    return;
  }
  let nomor = 0;
  box.innerHTML = SUBTESTS.map((st) => `
    <div>
      <h2 class="font-extrabold text-[#0F1B07] mb-2">${esc(st.name)}</h2>
      ${st.questions.map((q, i) => {
        nomor++;
        let key = "";
        if (q.type === "mc") key = String.fromCharCode(65 + q.answer) + ". " + q.options[q.answer];
        else if (q.type === "bool") key = q.statements.map((s, j) => (q.labels || ["Benar", "Salah"])[s.correct ? 0 : 1]).join(" – ");
        else key = (q.accept || [q.answer]).join(" / ");
        return `<details class="border border-slate-200 rounded-xl bg-white p-4">
          <summary class="font-semibold cursor-pointer">No. ${nomor} — ${esc(q.model || "-")}</summary>
          <p class="text-sm text-slate-700 mt-3" style="white-space:pre-line">${esc(q.stem)}</p>
          ${q.visual && window.renderQuestionVisual ? window.renderQuestionVisual(q.visual) : ""}
          <p class="text-sm mt-2"><b>Kunci:</b> ${esc(key)}</p>
          <p class="text-sm mt-1 bg-cream rounded-lg p-3">${esc(q.explanation || "-")}</p>
        </details>`;
      }).join("")}
    </div>`).join("");
}

function initHome() {
  $("#studentName").value = state.student.name;
  $("#studentClass").value = state.student.kelas;
  const select = $("#subtestSelect");
  select.innerHTML = SUBTESTS.map((s) => `<option value="${s.id}">${esc(s.name)} — ${s.minutes} menit</option>`).join("");
  const summary = $("#homeSummary");
  const totalQ = SUBTESTS.reduce((s, x) => s + x.questions.length, 0);
  const totalMin = SUBTESTS.reduce((s, x) => s + x.minutes, 0);
  summary.textContent = `${SUBTESTS.length} subtes · ${totalQ} soal konfigurasi · ${totalMin} menit`;
}

function startTest() {
  const name = $("#studentName").value.trim();
  if (!name) { alert("Nama siswa wajib diisi."); return; }
  state.student = { name, kelas: $("#studentClass").value.trim() };
  state.mode = $('input[name="mode"]:checked').value;
  state.answers = {};
  state.result = null;
  state.startedAt = Date.now();

  if (state.mode === "single") {
    const id = $("#subtestSelect").value;
    state.subIndex = SUBTESTS.findIndex((s) => s.id === id);
    state.remaining = { [id]: SUBTESTS[state.subIndex].minutes * 60 };
  } else {
    state.subIndex = 0;
    state.remaining = {};
    SUBTESTS.forEach((s) => { state.remaining[s.id] = s.minutes * 60; });
  }
  state.qIndex = 0;
  state.finished = false;
  state.active = true;
  state.deadline = Date.now() + state.remaining[SUBTESTS[state.subIndex].id] * 1000;
  show("testView");
  renderTest();
  clearInterval(state.ticker);
  state.ticker = setInterval(tick, 1000);
}

function currentSub() { return SUBTESTS[state.subIndex]; }
function currentQuestions() { return currentSub().questions; }

function renderTest() {
  const st = currentSub();
  const q = currentQuestions()[state.qIndex];
  $("#testName").textContent = state.student.name;
  $("#subtestLabel").textContent = `${st.short} — ${st.name}`;
  $("#progressLabel").textContent = `Soal ${state.qIndex + 1} / ${currentQuestions().length}`;
  $("#questionStem").textContent = q.stem;
  const visualBox = $("#questionVisual");
  if (visualBox) visualBox.innerHTML = (q.visual && window.renderQuestionVisual) ? window.renderQuestionVisual(q.visual) : "";
  const defaultBadge = ({ mc: "Model 1 · Pilihan Ganda A–E", bool: "Model 2 · Benar / Salah", short: "Model 3 · Isian Singkat" })[q.type];
  $("#questionBadge").textContent = q.model || defaultBadge;
  renderTimer();
  renderQuestion(q);
  renderGrid();
  $("#prevBtn").disabled = state.qIndex === 0;
  $("#nextBtn").textContent = state.qIndex === currentQuestions().length - 1
    ? (state.mode === "full" && state.subIndex < SUBTESTS.length - 1 ? "Subtes Berikutnya →" : "Selesai")
    : "Soal Berikutnya →";
}

function renderTimer() {
  const st = currentSub();
  const s = Math.max(0, state.remaining[st.id]);
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  $("#timer").textContent = `${m}:${sec}`;
  $("#timer").className = "text-3xl font-extrabold tabular-nums " + (s < 60 ? "text-red-600" : "text-[#0F1B07]");
  const totalLeft = Object.values(state.remaining).reduce((a, b) => a + b, 0);
  $("#totalTimer").textContent = `Total tersisa ${Math.floor(totalLeft / 60)} menit`;
}

function renderQuestion(q) {
  const box = $("#questionBody");
  const val = state.answers[q.id];
  if (q.type === "mc") {
    box.innerHTML = q.options.map((o, i) => `
      <label class="opt flex items-start gap-3 p-3 rounded-xl border cursor-pointer ${val === i ? "border-[#C6D266] bg-[#ECF0CF]" : "border-slate-200 bg-white"}">
        <input type="radio" name="q" value="${i}" class="mt-1 accent-[#0F1B07]" ${val === i ? "checked" : ""}>
        <span><b>${String.fromCharCode(65 + i)}.</b> ${esc(o)}</span>
      </label>`).join("");
    box.querySelectorAll('input[name="q"]').forEach((el) => el.addEventListener("change", () => {
      state.answers[q.id] = Number(el.value); renderGrid();
      box.querySelectorAll(".opt").forEach((n) => { n.className = "opt flex items-start gap-3 p-3 rounded-xl border cursor-pointer border-slate-200 bg-white"; });
      el.closest(".opt").className = "opt flex items-start gap-3 p-3 rounded-xl border cursor-pointer border-[#C6D266] bg-[#ECF0CF]";
    }));
  } else if (q.type === "bool") {
    const arr = Array.isArray(val) ? val : q.statements.map(() => null);
    const labels = q.labels || ["Benar", "Salah"];
    box.innerHTML = q.statements.map((s, i) => `
      <div class="p-3 rounded-xl border border-slate-200 bg-white mb-2">
        <p class="mb-2 font-medium">${i + 1}. ${esc(s.text)}</p>
        <div class="flex gap-2">
          <button data-i="${i}" data-v="true" class="bk px-4 py-1.5 rounded-lg border ${arr[i] === true ? "bg-[#C6D266] border-[#C6D266]" : "bg-white"}">${esc(labels[0])}</button>
          <button data-i="${i}" data-v="false" class="bk px-4 py-1.5 rounded-lg border ${arr[i] === false ? "bg-[#C6D266] border-[#C6D266]" : "bg-white"}">${esc(labels[1])}</button>
        </div>
      </div>`).join("");
    box.querySelectorAll(".bk").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.i);
      const v = b.dataset.v === "true";
      const next = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : q.statements.map(() => null);
      next[i] = v;
      state.answers[q.id] = next;
      renderQuestion(q); renderGrid();
    }));
  } else {
    box.innerHTML = `<input id="shortAnswer" class="w-full p-3 rounded-xl border border-slate-300" placeholder="Ketik jawaban..." value="${esc(val || "")}">`;
    $("#shortAnswer").addEventListener("input", (e) => { state.answers[q.id] = e.target.value; renderGrid(); });
  }
}

function isAnswered(q) {
  const v = state.answers[q.id];
  if (q.type === "bool") return Array.isArray(v) && v.length === q.statements.length && v.every((x) => typeof x === "boolean");
  if (q.type === "short") return typeof v === "string" && v.trim() !== "";
  return v !== undefined;
}
function renderGrid() {
  const q = currentQuestions();
  $("#grid").innerHTML = q.map((item, i) => {
    const answered = isAnswered(item);
    return `<button data-i="${i}" class="w-9 h-9 rounded-lg text-sm font-bold ${i === state.qIndex ? "bg-[#0F1B07] text-white" : answered ? "bg-[#C6D266] text-[#0F1B07]" : "bg-slate-200 text-slate-500"}">${i + 1}</button>`;
  }).join("");
  $("#grid").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    state.qIndex = Number(b.dataset.i); renderTest();
  }));
  const done = q.filter(isAnswered).length;
  $("#answeredLabel").textContent = `${done}/${q.length} terjawab`;
}

function tick() {
  if (!state.active) return;
  const st = currentSub();
  state.remaining[st.id] = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
  renderTimer();
  if (state.remaining[st.id] <= 0) nextSubtest(true);
}

function nextSubtest(timeUp = false) {
  if (timeUp) {
    alert(`Waktu subtes ${currentSub().short} habis. Lanjut ke subtes berikutnya.`);
  }
  if (state.mode === "single") { finish(timeUp); return; }
  if (state.subIndex < SUBTESTS.length - 1) {
    state.subIndex++;
    state.qIndex = 0;
    state.deadline = Date.now() + state.remaining[currentSub().id] * 1000;
    renderTest();
  } else {
    finish(timeUp);
  }
}

function nextQuestion() {
  if (state.qIndex < currentQuestions().length - 1) {
    state.qIndex++; renderTest();
  } else {
    nextSubtest(false);
  }
}

function finish(force = false) {
  if (!force && state.active) {
    const selected = state.mode === "single" ? [currentSub()] : SUBTESTS;
    const total = selected.reduce((n, st) => n + st.questions.length, 0);
    const done = selected.reduce((n, st) => n + st.questions.filter(isAnswered).length, 0);
    if (!confirm(`Selesaikan tryout sekarang? Terjawab ${done}/${total} soal.`)) return;
  }
  state.active = false;
  state.finished = true;
  clearInterval(state.ticker);
  state.result = computeResult();
  saveAttempt(state.result);
  postToSheet(state.result).then(() => refreshScores());
  show("resultView");
  renderResult();
}

function renderResult() {
  const r = state.result;
  const all = loadAttempts().sort((a, b) => b.overall - a.overall);
  let rank = all.findIndex((a) => a.id === r.id) + 1;
  let total = all.length;
  if (remoteRows && remoteRows.length) {
    total = remoteRows.length;
    const mine = remoteRows.findIndex((a) => String(a.id || a[0]) === String(r.id));
    rank = mine >= 0 ? mine + 1 : total;
  }
  $("#resultName").textContent = r.name;
  $("#resultOverall").textContent = r.overall;
  $("#resultTheta").textContent = r.overallTheta.toFixed(2);
  $("#resultRank").textContent = `${rank} / ${total}`;
  $("#resultTable").innerHTML = (r.mode === "single" ? SUBTESTS.filter((st) => r.perSub[st.id]) : SUBTESTS).map((st) => {
    const x = r.perSub[st.id];
    return `<tr><td class="p-2 border-b">${esc(st.name)}</td><td class="p-2 border-b text-right">${x.correct.toFixed(x.correct % 1 ? 2 : 0)}/${x.total}</td><td class="p-2 border-b text-right font-bold">${x.score}</td></tr>`;
  }).join("") + `<tr class="bg-[#ECF0CF] font-bold"><td class="p-2">TOTAL / SKOR AKHIR</td><td class="p-2 text-right">—</td><td class="p-2 text-right">${r.overall}</td></tr>`;
  renderLeaderboard();
}

function renderLeaderboard() {
  const all = loadAttempts().sort((a, b) => b.overall - a.overall);
  $("#leaderboard").innerHTML = all.map((a, i) => `
    <tr><td class="p-2 border-b">${i + 1}</td><td class="p-2 border-b">${esc(a.name)}</td><td class="p-2 border-b">${esc(a.kelas || "-")}</td><td class="p-2 border-b text-right font-bold">${a.overall}</td></tr>`).join("");
}

function csvCell(v) {
  let x = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(x)) x = "'" + x;
  return '"' + x.replace(/"/g, '""') + '"';
}

function exportCSV() {
  const local = loadAttempts().sort((a, b) => b.overall - a.overall);
  const head = ["Ranking", "Nama", "Kelas", "Tanggal", "Mode", ...SUBTESTS.map((s) => s.short), "Theta", "Skor_Akhir"];
  const rows = (remoteRows && remoteRows.length)
    ? remoteRows.map((a, i) => [i + 1, a.name || a[1], a.kelas || a[2], a.date || a[3], a.mode || "-",
        ...SUBTESTS.map((s) => a.perSub ? a.perSub[s.id].score : (a[s.short] ?? "")), a.overallTheta ?? "", a.overall ?? a[9]])
    : local.map((a, i) => [i + 1, a.name, a.kelas, a.date, a.mode,
        ...SUBTESTS.map((s) => a.perSub?.[s.id]?.score ?? ""), Number(a.overallTheta || 0).toFixed(3), a.overall]);
  const csv = "\uFEFF" + [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
  download(csv, "ranking_utbk_gemaedu.csv", "text/csv;charset=utf-8");
}

function download(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function clearData() {
  if (confirm("Hapus semua hasil tryout di browser ini?")) {
    localStorage.removeItem(STORE_KEY);
    renderLeaderboard();
  }
}

/* ------------------------------ init ------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  $("#logo").src = "assets/gemaedu-logo.webp";
  initHome();
  $("#startBtn").addEventListener("click", startTest);
  $("#prevBtn").addEventListener("click", () => { if (state.qIndex > 0) { state.qIndex--; renderTest(); } });
  $("#nextBtn").addEventListener("click", nextQuestion);
  $("#finishBtn").addEventListener("click", finish);
  $$(".navbtn").forEach((b) => b.addEventListener("click", () => {
    if (state.active) { alert("Selesaikan tryout dulu. Pembahasan dan Live Score dikunci selama pengerjaan."); return; }
    if (b.dataset.view === "homeView") initHome();
    show(b.dataset.view);
  }));
  $("#exportBtn").addEventListener("click", exportCSV);
  $("#adminExportBtn").addEventListener("click", exportCSV);
  $("#clearBtn").addEventListener("click", clearData);
  $("#subtestSelect").addEventListener("change", () => {
    const s = SUBTESTS.find((x) => x.id === $("#subtestSelect").value);
    $("#singleInfo").textContent = `${s.minutes} menit · ${s.questions.length} soal tersedia`;
  });
  $("#singleInfo").textContent = `${SUBTESTS[0].minutes} menit · ${SUBTESTS[0].questions.length} soal tersedia`;

  const urlInput = $("#sheetUrl");
  if (urlInput) {
    urlInput.value = localStorage.getItem("gemaedu_sheet_url") || DEFAULT_SHEET_URL;
    const status = () => {
      $("#sheetStatus").textContent = (remoteRows && remoteRows.length)
        ? `Live • ${remoteRows.length} peserta • sinkron otomatis 15 detik`
        : "Terhubung • menunggu sinkron";
    };
    $("#saveSheetBtn").addEventListener("click", () => {
      if (!validSheetUrl(urlInput.value.trim())) { $("#sheetStatus").textContent = "URL harus https://script.google.com/macros/s/.../exec"; return; }
      localStorage.setItem("gemaedu_sheet_url", urlInput.value.trim());
      status(); refreshScores();
    });
    status();
  }
  refreshScores();
  setInterval(() => {
    const v = ["scoreView", "resultView"];
    if (v.some((id) => !$("#" + id).classList.contains("hidden"))) refreshScores();
  }, 15000);

  $$('input[name="mode"]').forEach((el) => el.addEventListener("change", () => {
    const single = $('input[name="mode"]:checked').value === "single";
    $("#subtestSelect").classList.toggle("hidden", !single);
    $("#singleInfo").classList.toggle("hidden", !single);
  }));
  renderLeaderboard();
});

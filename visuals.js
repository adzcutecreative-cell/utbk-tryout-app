/* Stimulus visual SVG inline untuk soal UTBK-SNBT GemaEdu.
   Data visual ada di field `visual` tiap soal (questions.js).
   Semua digambar lokal sebagai SVG: ringan, tanpa gambar eksternal. */
(function () {
  "use strict";
  var DARK = "#0F1B07", LEAF = "#8FA83A", LIME = "#C6D266", CREAM = "#ECF0CF",
      ORANGE = "#E07A3F", BLUE = "#3E7CB1", RED = "#C0392B", GREY = "#64748B",
      SAND = "#E8DCC3", TEAL = "#2A9D8F";
  var PALETTE = [LEAF, ORANGE, BLUE, "#B565A7", TEAL, "#D4A017", RED, GREY];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function txt(x, y, s, size, anchor, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 15) +
      '" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || DARK) + '"' +
      (weight ? ' font-weight="' + weight + '"' : "") + ">" + esc(s) + "</text>";
  }
  function wrapTitle(title) {
    if (!title) return "";
    return '<figcaption class="qvisual-title">' + esc(title) + "</figcaption>";
  }
  function svgWrap(h, inner, alt) {
    return '<svg viewBox="0 0 480 ' + h + '" role="img" aria-label="' + esc(alt || "") +
      '" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif">' + inner + "</svg>";
  }

  /* ---------- grafik batang ---------- */
  function bar(v) {
    var vals = v.values, labels = v.labels, n = vals.length;
    var rawMax = Math.max.apply(null, vals.concat([1])) * 1.15;
    var step = Math.pow(10, Math.floor(Math.log10(rawMax / 4)));
    if (rawMax / 4 / step > 5) step *= 2; else if (rawMax / 4 / step > 2) step *= 1;
    var max = Math.ceil(rawMax / step) * step;
    var x0 = 52, x1 = 462, yTop = 34, yBot = 252, H = 300;
    var slot = (x1 - x0) / n, bw = Math.min(64, slot * 0.58);
    var s = "";
    for (var g = 0; g <= 4; g++) {
      var gy = yBot - (yBot - yTop) * g / 4;
      var gv = max * g / 4;
      s += '<line x1="' + x0 + '" y1="' + gy + '" x2="' + x1 + '" y2="' + gy + '" stroke="#E2E8F0"/>';
      s += txt(x0 - 6, gy + 5, String(Math.round(gv)).replace(".", ","), 13, "end", GREY);
    }
    vals.forEach(function (val, i) {
      var cx = x0 + slot * i + slot / 2;
      var bh = (yBot - yTop) * val / max;
      var color = (v.colors && v.colors[i]) || PALETTE[i % PALETTE.length];
      s += '<rect x="' + (cx - bw / 2) + '" y="' + (yBot - bh) + '" width="' + bw + '" height="' + bh +
        '" rx="5" fill="' + color + '"/>';
      s += txt(cx, yBot - bh - 8, String(val).replace(".", ",") + (v.unit || ""), 15, "middle", DARK, 700);
      var lab = String(labels[i]);
      if (lab.length > 14 && lab.indexOf(" ") > 0) {
        var mid = Math.ceil(lab.split(" ").length / 2);
        var w = lab.split(" ");
        s += txt(cx, yBot + 20, w.slice(0, mid).join(" "), 13.5);
        s += txt(cx, yBot + 38, w.slice(mid).join(" "), 13.5);
      } else {
        s += txt(cx, yBot + 22, lab, 14);
      }
    });
    s += '<line x1="' + x0 + '" y1="' + yBot + '" x2="' + x1 + '" y2="' + yBot + '" stroke="' + GREY + '" stroke-width="1.5"/>';
    if (v.yLabel) s += txt(x0, 20, v.yLabel, 13.5, "start", GREY, 600);
    return svgWrap(H, s, v.alt);
  }

  /* ---------- grafik garis ---------- */
  function line(v) {
    var series = v.series, labels = v.labels, n = labels.length;
    var all = [];
    series.forEach(function (sr) { all = all.concat(sr.values); });
    var max = Math.max.apply(null, all) * 1.15, min = Math.min(0, Math.min.apply(null, all));
    var x0 = 56, x1 = 456, yTop = 40, yBot = 248, H = 302;
    function X(i) { return n === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * i / (n - 1); }
    function Y(val) { return yBot - (yBot - yTop) * (val - min) / (max - min || 1); }
    var s = "";
    for (var g = 0; g <= 4; g++) {
      var gy = yBot - (yBot - yTop) * g / 4;
      s += '<line x1="' + x0 + '" y1="' + gy + '" x2="' + x1 + '" y2="' + gy + '" stroke="#E2E8F0"/>';
      s += txt(x0 - 6, gy + 5, String(Math.round((min + (max - min) * g / 4) * 10) / 10).replace(".", ","), 13, "end", GREY);
    }
    labels.forEach(function (lab, i) { s += txt(X(i), yBot + 22, lab, 13.5); });
    series.forEach(function (sr, si) {
      var color = sr.color || PALETTE[si % PALETTE.length];
      var pts = sr.values.map(function (val, i) { return X(i) + "," + Y(val); }).join(" ");
      s += '<polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linejoin="round"/>';
      sr.values.forEach(function (val, i) {
        s += '<circle cx="' + X(i) + '" cy="' + Y(val) + '" r="5" fill="#fff" stroke="' + color + '" stroke-width="3"/>';
        if (v.showValues) s += txt(X(i), Y(val) - 12, String(val).replace(".", ","), 14, "middle", DARK, 700);
      });
      if (sr.name) {
        var lx = x0 + si * 170;
        s += '<line x1="' + lx + '" y1="18" x2="' + (lx + 26) + '" y2="18" stroke="' + color + '" stroke-width="3"/>';
        s += txt(lx + 32, 23, sr.name, 14, "start");
      }
    });
    s += '<line x1="' + x0 + '" y1="' + yBot + '" x2="' + x1 + '" y2="' + yBot + '" stroke="' + GREY + '" stroke-width="1.5"/>';
    if (v.yLabel) s += txt(x1, 20, v.yLabel, 13.5, "end", GREY, 600);
    return svgWrap(H, s, v.alt);
  }

  /* ---------- tabel HTML ---------- */
  function table(v) {
    var head = v.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("");
    var rows = v.rows.map(function (r) {
      return "<tr>" + r.map(function (c, i) {
        return (i === 0 ? '<th scope="row">' : "<td>") + esc(c) + (i === 0 ? "</th>" : "</td>");
      }).join("") + "</tr>";
    }).join("");
    return '<div class="qvisual-tablewrap"><table class="qvisual-table" aria-label="' + esc(v.alt || "") +
      '"><thead><tr>' + head + "</tr></thead><tbody>" + rows + "</tbody></table></div>";
  }

  /* ---------- diagram Venn 2 himpunan ---------- */
  function venn(v) {
    var s = "";
    s += '<rect x="30" y="26" width="420" height="238" rx="14" fill="#F8FAF2" stroke="' + GREY + '" stroke-dasharray="5 4"/>';
    if (v.universe) s += txt(444, 48, v.universe, 14, "end", GREY, 600);
    s += '<circle cx="195" cy="150" r="92" fill="' + LIME + '" fill-opacity="0.55" stroke="' + LEAF + '" stroke-width="2.5"/>';
    s += '<circle cx="285" cy="150" r="92" fill="#F6C79B" fill-opacity="0.55" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += txt(150, 92, v.leftLabel, 16, "middle", DARK, 700);
    s += txt(330, 92, v.rightLabel, 16, "middle", DARK, 700);
    if (v.leftOnly != null) s += txt(150, 158, v.leftOnly, 24, "middle", DARK, 800);
    if (v.both != null) s += txt(240, 158, v.both, 24, "middle", DARK, 800);
    if (v.rightOnly != null) s += txt(330, 158, v.rightOnly, 24, "middle", DARK, 800);
    if (v.note) s += txt(240, 292, v.note, 14, "middle", GREY);
    return svgWrap(308, s, v.alt);
  }

  /* ---------- batang perbandingan / rasio ---------- */
  function ratio(v) {
    var total = v.parts.reduce(function (a, p) { return a + p.value; }, 0);
    var x = 40, w = 400, y = 78, h = 64, s = "";
    v.parts.forEach(function (p, i) {
      var pw = w * p.value / total;
      s += '<rect x="' + x + '" y="' + y + '" width="' + pw + '" height="' + h + '" fill="' +
        (p.color || PALETTE[i % PALETTE.length]) + '"/>';
      s += txt(x + pw / 2, y + h / 2 + 7, p.value, 22, "middle", "#fff", 800);
      s += txt(x + pw / 2, y + h + 26, p.label, 15, "middle", DARK, 600);
      x += pw;
    });
    s += '<rect x="40" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + DARK + '" stroke-width="2"/>';
    if (v.totalLabel) {
      s += '<line x1="40" y1="58" x2="440" y2="58" stroke="' + GREY + '"/>';
      s += txt(240, 46, v.totalLabel, 15, "middle", GREY, 600);
    }
    return svgWrap(196, s, v.alt);
  }

  /* ---------- kantong kelereng ---------- */
  function marbles(v) {
    var s = '<path d="M150 70 Q240 34 330 70 L356 250 Q240 292 124 250 Z" fill="' + CREAM +
      '" stroke="' + LEAF + '" stroke-width="3"/>';
    s += '<path d="M150 70 Q240 96 330 70" fill="none" stroke="' + LEAF + '" stroke-width="3"/>';
    var balls = [];
    v.groups.forEach(function (g) { for (var i = 0; i < g.count; i++) balls.push(g.color); });
    var perRow = 6;
    balls.forEach(function (color, i) {
      var row = Math.floor(i / perRow), col = i % perRow;
      var rowCount = Math.min(perRow, balls.length - row * perRow);
      var cx = 240 + (col - (rowCount - 1) / 2) * 42;
      var cy = 128 + row * 44;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="' + color + '" stroke="#fff" stroke-width="2"/>';
      s += '<circle cx="' + (cx - 6) + '" cy="' + (cy - 6) + '" r="5" fill="#fff" fill-opacity="0.65"/>';
    });
    var lx = 60;
    v.groups.forEach(function (g) {
      s += '<circle cx="' + lx + '" cy="282" r="10" fill="' + g.color + '"/>';
      s += txt(lx + 16, 287, g.label + " (" + g.count + ")", 15, "start");
      lx += 16 + (g.label.length + 6) * 8.4 + 26;
    });
    return svgWrap(306, s, v.alt);
  }

  /* ---------- dadu ---------- */
  function dieFace(cx, cy, size, n, color) {
    var s = '<rect x="' + (cx - size / 2) + '" y="' + (cy - size / 2) + '" width="' + size +
      '" height="' + size + '" rx="12" fill="#fff" stroke="' + (color || DARK) + '" stroke-width="2.5"/>';
    var d = size * 0.27, r = size * 0.085;
    var pos = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]],
      4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
      6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n] || [];
    pos.forEach(function (p) {
      s += '<circle cx="' + (cx + p[0] * d) + '" cy="' + (cy + p[1] * d) + '" r="' + r + '" fill="' + (color || DARK) + '"/>';
    });
    return s;
  }
  function dice(v) {
    var s = "";
    if (v.mode === "faces") {
      for (var n = 1; n <= 6; n++) {
        var cx = 70 + (n - 1) * 68;
        var hl = v.highlight && v.highlight.indexOf(n) >= 0;
        s += dieFace(cx, 84, 56, n, hl ? LEAF : DARK);
        if (hl) s += '<rect x="' + (cx - 32) + '" y="48" width="64" height="72" rx="14" fill="none" stroke="' + LIME + '" stroke-width="4"/>';
      }
      if (v.note) s += txt(240, 152, v.note, 15, "middle", GREY, 600);
      return svgWrap(168, s, v.alt);
    }
    /* tabel jumlah dua dadu */
    var cell = 52, x0 = 96, y0 = 52, s2 = "";
    for (var a = 1; a <= 6; a++) {
      s2 += txt(x0 + (a - 0.5) * cell, y0 - 12, a, 16, "middle", DARK, 700);
      s2 += txt(x0 - 18, y0 + (a - 0.5) * cell + 6, a, 16, "middle", DARK, 700);
      for (var b = 1; b <= 6; b++) {
        var sum = a + b, hit = sum === v.target;
        s2 += '<rect x="' + (x0 + (b - 1) * cell) + '" y="' + (y0 + (a - 1) * cell) + '" width="' + cell +
          '" height="' + cell + '" fill="' + (hit ? LIME : "#fff") + '" stroke="#CBD5E1"/>';
        s2 += txt(x0 + (b - 0.5) * cell, y0 + (a - 0.5) * cell + 6, sum, 17, "middle", DARK, hit ? 800 : 400);
      }
    }
    s2 += txt(x0 + 3 * cell, 18, v.topLabel || "Dadu kedua", 15, "middle", GREY, 600);
    s2 += '<text x="34" y="' + (y0 + 3 * cell) + '" font-size="15" fill="' + GREY +
      '" font-weight="600" text-anchor="middle" transform="rotate(-90 34 ' + (y0 + 3 * cell) + ')">' +
      esc(v.sideLabel || "Dadu pertama") + "</text>";
    if (v.note) s2 += txt(240, y0 + 6 * cell + 30, v.note, 15, "middle", GREY, 600);
    return svgWrap(y0 + 6 * cell + 46, s2, v.alt);
  }

  /* ---------- pecahan sebagai batang ---------- */
  function fraction(v) {
    var s = "", y = 36;
    v.parts.forEach(function (p) {
      s += txt(96, y + 30, p.label, 19, "end", DARK, 700);
      var x0 = 116, w = 324, seg = w / p.den;
      for (var i = 0; i < p.den; i++) {
        s += '<rect x="' + (x0 + i * seg) + '" y="' + y + '" width="' + seg + '" height="42" fill="' +
          (i < p.num ? (p.color || LEAF) : "#fff") + '" stroke="' + DARK + '" stroke-width="1.6"/>';
      }
      y += 64;
    });
    return svgWrap(y + 6, s, v.alt);
  }

  /* ---------- garis bilangan ---------- */
  function numberline(v) {
    var min = v.min, max = v.max, x0 = 46, x1 = 440, y = 92, s = "";
    function X(val) { return x0 + (x1 - x0) * (val - min) / (max - min); }
    if (v.shadeTo != null) {
      var sx = v.shadeFrom != null ? X(v.shadeFrom) : x0;
      s += '<rect x="' + sx + '" y="' + (y - 15) + '" width="' + (X(v.shadeTo) - sx) + '" height="30" fill="' + LIME + '" fill-opacity="0.55"/>';
    }
    s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="' + DARK + '" stroke-width="2.5"/>';
    s += '<path d="M' + x1 + ' ' + y + ' l-12 -6 v12 Z" fill="' + DARK + '"/>';
    for (var t = min; t <= max; t++) {
      s += '<line x1="' + X(t) + '" y1="' + (y - 8) + '" x2="' + X(t) + '" y2="' + (y + 8) + '" stroke="' + DARK + '" stroke-width="2"/>';
      s += txt(X(t), y + 32, t, 15);
    }
    if (v.openAt != null) s += '<circle cx="' + X(v.openAt) + '" cy="' + y + '" r="9" fill="#fff" stroke="' + RED + '" stroke-width="3.5"/>';
    if (v.label) s += txt(240, 40, v.label, 17, "middle", DARK, 700);
    return svgWrap(150, s, v.alt);
  }

  /* ---------- parabola ---------- */
  function parabola(v) {
    /* f(x)=x^2-6x+5 digambar generik dari koefisien a,b,c */
    var a = v.a, b = v.b, c = v.c;
    var vx = -b / (2 * a), vy = a * vx * vx + b * vx + c;
    var xMin = vx - 4.4, xMax = vx + 4.4;
    var yMax = a * Math.pow(4.4, 2) + vy + 2, yMin = vy - 3;
    var x0 = 56, x1 = 452, yTop = 26, yBot = 262;
    function X(x) { return x0 + (x1 - x0) * (x - xMin) / (xMax - xMin); }
    function Y(y) { return yBot - (yBot - yTop) * (y - yMin) / (yMax - yMin); }
    var s = "";
    s += '<line x1="' + x0 + '" y1="' + Y(0) + '" x2="' + x1 + '" y2="' + Y(0) + '" stroke="' + GREY + '" stroke-width="1.6"/>';
    s += '<line x1="' + X(0) + '" y1="' + yTop + '" x2="' + X(0) + '" y2="' + yBot + '" stroke="' + GREY + '" stroke-width="1.6"/>';
    s += txt(x1 - 4, Y(0) - 8, "x", 16, "end", GREY, 700);
    s += txt(X(0) + 12, yTop + 6, "y", 16, "start", GREY, 700);
    var pts = [];
    for (var i = 0; i <= 60; i++) {
      var x = xMin + (xMax - xMin) * i / 60;
      pts.push(X(x).toFixed(1) + "," + Y(a * x * x + b * x + c).toFixed(1));
    }
    s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + BLUE + '" stroke-width="3.5" stroke-linejoin="round"/>';
    s += '<line x1="' + X(vx) + '" y1="' + Y(vy) + '" x2="' + X(vx) + '" y2="' + Y(0) + '" stroke="' + RED + '" stroke-dasharray="5 4" stroke-width="2"/>';
    s += '<circle cx="' + X(vx) + '" cy="' + Y(vy) + '" r="6" fill="' + RED + '"/>';
    s += txt(X(vx) + 14, Y(vy) + 24, "titik minimum", 14.5, "start", RED, 700);
    if (v.label) s += txt(240, 292, v.label, 15, "middle", GREY, 600);
    return svgWrap(306, s, v.alt);
  }

  /* ---------- bangun geometri ---------- */
  function shape(v) {
    var s = "", H = 300;
    if (v.kind === "rightTriangle") {
      var ax = 110, ay = 238, bx = 370, by = 238, cx = 110, cy = 62;
      s += '<polygon points="' + ax + ',' + ay + ' ' + bx + ',' + ay + ' ' + cx + ',' + cy +
        '" fill="' + CREAM + '" stroke="' + DARK + '" stroke-width="3" stroke-linejoin="round"/>';
      s += '<path d="M' + ax + ' ' + (ay - 26) + ' h26 v26" fill="none" stroke="' + DARK + '" stroke-width="2"/>';
      s += txt((ax + bx) / 2, ay + 28, v.base, 17, "middle", DARK, 700);
      s += txt(ax - 14, (ay + cy) / 2, v.height, 17, "end", DARK, 700);
      if (v.hyp) s += txt((bx + cx) / 2 + 26, (by + cy) / 2 - 8, v.hyp, 17, "middle", RED, 800);
      H = 286;
    } else if (v.kind === "triangle") {
      var p1 = [80, 240], p2 = [400, 240], p3 = [190, 70];
      s += '<polygon points="' + p1 + ' ' + p2 + ' ' + p3 + '" fill="' + CREAM + '" stroke="' + DARK + '" stroke-width="3" stroke-linejoin="round"/>';
      if (v.altitude) {
        s += '<line x1="190" y1="70" x2="190" y2="240" stroke="' + RED + '" stroke-dasharray="6 5" stroke-width="2.5"/>';
        s += '<path d="M190 218 h22 v22" fill="none" stroke="' + DARK + '" stroke-width="2"/>';
        s += txt(202, 160, v.altitude, 17, "start", RED, 700);
      }
      if (v.base) s += txt(240, 272, v.base, 17, "middle", DARK, 700);
      if (v.angles) {
        s += txt(118, 226, v.angles[0], 17, "middle", BLUE, 800);
        s += txt(362, 226, v.angles[1], 17, "middle", BLUE, 800);
        s += txt(196, 108, v.angles[2], 17, "middle", RED, 800);
      }
      H = 292;
    } else if (v.kind === "circle") {
      s += '<circle cx="240" cy="150" r="112" fill="' + CREAM + '" stroke="' + DARK + '" stroke-width="3"/>';
      s += '<line x1="240" y1="150" x2="319" y2="71" stroke="' + RED + '" stroke-width="3"/>';
      s += '<circle cx="240" cy="150" r="5" fill="' + DARK + '"/>';
      s += txt(292, 96, v.radius, 18, "middle", RED, 800);
      H = 292;
    } else if (v.kind === "rect") {
      var rx = 90, ry = 66, rw = 300, rh = 168;
      s += '<rect x="' + rx + '" y="' + ry + '" width="' + rw + '" height="' + rh + '" fill="' + CREAM + '" stroke="' + DARK + '" stroke-width="3"/>';
      if (v.diagonal) {
        s += '<line x1="' + rx + '" y1="' + (ry + rh) + '" x2="' + (rx + rw) + '" y2="' + ry + '" stroke="' + RED + '" stroke-dasharray="7 5" stroke-width="2.5"/>';
        s += txt(240, 140, v.diagonal, 17, "middle", RED, 800);
      }
      if (v.top) s += txt(240, ry - 14, v.top, 17, "middle", DARK, 700);
      if (v.side) s += txt(rx + rw + 14, ry + rh / 2, v.side, 17, "start", DARK, 700);
      if (v.bottom) s += txt(240, ry + rh + 30, v.bottom, 16, "middle", GREY, 600);
      H = 292;
    } else if (v.kind === "square") {
      s += '<rect x="150" y="46" width="180" height="180" fill="' + CREAM + '" stroke="' + DARK + '" stroke-width="3"/>';
      s += txt(240, 258, v.side, 17, "middle", DARK, 700);
      if (v.inside) s += txt(240, 144, v.inside, 18, "middle", GREY, 700);
      H = 282;
    } else if (v.kind === "cuboid") {
      var fx = 120, fy = 110, fw = 230, fh = 130, dx = 62, dy = -52;
      s += '<polygon points="' + fx + ',' + fy + ' ' + (fx + dx) + ',' + (fy + dy) + ' ' + (fx + fw + dx) + ',' + (fy + dy) + ' ' + (fx + fw) + ',' + fy + '" fill="' + LIME + '" stroke="' + DARK + '" stroke-width="2.5" stroke-linejoin="round"/>';
      s += '<polygon points="' + (fx + fw) + ',' + fy + ' ' + (fx + fw + dx) + ',' + (fy + dy) + ' ' + (fx + fw + dx) + ',' + (fy + fh + dy) + ' ' + (fx + fw) + ',' + (fy + fh) + '" fill="#DCE8B8" stroke="' + DARK + '" stroke-width="2.5" stroke-linejoin="round"/>';
      s += '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" fill="' + CREAM + '" stroke="' + DARK + '" stroke-width="2.5"/>';
      s += txt(fx + fw / 2, fy + fh + 28, v.p, 17, "middle", DARK, 700);
      s += txt(fx - 12, fy + fh / 2, v.t, 17, "end", DARK, 700);
      s += txt(fx + fw + dx / 2 + 16, fy + fh + dy / 2 + 22, v.l, 17, "start", DARK, 700);
      H = 292;
    } else if (v.kind === "cylinder") {
      var cx2 = 240, top = 66, bot = 238, rx2 = 104, ry2 = 30;
      s += '<path d="M' + (cx2 - rx2) + ' ' + top + ' v' + (bot - top) + ' a' + rx2 + ' ' + ry2 + ' 0 0 0 ' + (2 * rx2) + ' 0 v-' + (bot - top) + '" fill="#DCEBF5" stroke="' + DARK + '" stroke-width="3"/>';
      s += '<ellipse cx="' + cx2 + '" cy="' + top + '" rx="' + rx2 + '" ry="' + ry2 + '" fill="#BFD9EC" stroke="' + DARK + '" stroke-width="3"/>';
      s += '<line x1="' + cx2 + '" y1="' + top + '" x2="' + (cx2 + rx2) + '" y2="' + top + '" stroke="' + RED + '" stroke-width="3"/>';
      s += '<circle cx="' + cx2 + '" cy="' + top + '" r="4.5" fill="' + DARK + '"/>';
      s += txt(cx2 + rx2 / 2, top - 12, v.radius, 17, "middle", RED, 800);
      s += txt(cx2 + rx2 + 16, (top + bot) / 2, v.height, 17, "start", DARK, 700);
      if (v.note) s += txt(240, 292, v.note, 14.5, "middle", GREY, 600);
      H = 308;
    } else if (v.kind === "garden") {
      s += '<rect x="46" y="52" width="336" height="216" fill="#DCE8B8" stroke="' + LEAF + '" stroke-width="3"/>';
      s += '<circle cx="240" cy="160" r="62" fill="#BFD9EC" stroke="' + BLUE + '" stroke-width="3"/>';
      s += '<line x1="240" y1="160" x2="284" y2="116" stroke="' + RED + '" stroke-width="3"/>';
      s += txt(272, 128, v.radius, 16, "middle", RED, 800);
      s += txt(240, 296, v.bottom, 17, "middle", DARK, 700);
      s += txt(392, 166, v.side, 17, "start", DARK, 700);
      s += txt(104, 92, "taman", 15, "middle", "#4A6420", 700);
      s += txt(240, 166, "kolam", 15, "middle", "#1D4E6B", 700);
      H = 318;
    } else if (v.kind === "ladder") {
      s += '<rect x="96" y="40" width="26" height="220" fill="#D8C7A8" stroke="' + DARK + '" stroke-width="2"/>';
      for (var wy = 66; wy < 260; wy += 26) s += '<line x1="96" y1="' + wy + '" x2="122" y2="' + wy + '" stroke="#B49B6E"/>';
      s += '<line x1="60" y1="260" x2="440" y2="260" stroke="' + DARK + '" stroke-width="3"/>';
      s += '<line x1="122" y1="66" x2="386" y2="260" stroke="' + ORANGE + '" stroke-width="9" stroke-linecap="round"/>';
      for (var i = 1; i < 7; i++) {
        var lx = 122 + (386 - 122) * i / 7, ly = 66 + (260 - 66) * i / 7;
        s += '<line x1="' + (lx - 13) + '" y1="' + (ly + 9) + '" x2="' + (lx + 13) + '" y2="' + (ly - 9) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>';
      }
      s += '<path d="M122 234 h26 v26" fill="none" stroke="' + DARK + '" stroke-width="2"/>';
      s += '<line x1="122" y1="66" x2="122" y2="260" stroke="' + BLUE + '" stroke-dasharray="6 5" stroke-width="2.5"/>';
      s += txt(84, 160, v.height, 16, "end", BLUE, 800);
      s += '<line x1="122" y1="282" x2="386" y2="282" stroke="' + GREY + '" stroke-width="2"/>';
      s += txt(254, 304, v.distance, 16, "middle", DARK, 700);
      if (v.hyp) s += txt(292, 138, v.hyp, 17, "middle", RED, 800);
      H = 320;
    }
    return svgWrap(H, s, v.alt);
  }

  /* ---------- alur / flow ---------- */
  function flow(v) {
    var steps = v.steps, n = steps.length;
    var bw = Math.min(132, (452 - (n - 1) * 30) / n), gap = 30;
    var totalW = n * bw + (n - 1) * gap, x = (480 - totalW) / 2, y = 56, bh = 104, s = "";
    steps.forEach(function (st, i) {
      s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="14" fill="' +
        (i === n - 1 ? LIME : CREAM) + '" stroke="' + LEAF + '" stroke-width="2.5"/>';
      var words = String(st).split(" "), lines = [], cur = "";
      words.forEach(function (w) {
        if ((cur + " " + w).trim().length > 13 && cur) { lines.push(cur); cur = w; }
        else cur = (cur + " " + w).trim();
      });
      if (cur) lines.push(cur);
      lines.slice(0, 4).forEach(function (ln, li) {
        s += txt(x + bw / 2, y + bh / 2 + (li - (Math.min(lines.length, 4) - 1) / 2) * 21 + 6, ln, 15.5, "middle", DARK, 600);
      });
      if (i < n - 1) {
        s += '<path d="M' + (x + bw + 4) + ' ' + (y + bh / 2) + ' h' + (gap - 14) + '" stroke="' + DARK + '" stroke-width="3"/>';
        s += '<path d="M' + (x + bw + gap - 4) + ' ' + (y + bh / 2) + ' l-11 -7 v14 Z" fill="' + DARK + '"/>';
      }
      x += bw + gap;
    });
    if (v.note) s += txt(240, y + bh + 34, v.note, 14.5, "middle", GREY, 600);
    return svgWrap(y + bh + (v.note ? 52 : 26), s, v.alt);
  }

  /* ---------- tempat duduk / urutan ---------- */
  function seating(v) {
    var s = "", n = v.seats.length, bw = 92, gap = 18;
    var totalW = n * bw + (n - 1) * gap, x = (480 - totalW) / 2;
    s += txt(240, 34, v.caption || "Kiri → Kanan", 15, "middle", GREY, 700);
    v.seats.forEach(function (seat, i) {
      s += '<rect x="' + x + '" y="58" width="' + bw + '" height="86" rx="14" fill="' +
        (seat ? LIME : "#F1F5F9") + '" stroke="' + (seat ? LEAF : GREY) + '" stroke-width="2.5"/>';
      s += txt(x + bw / 2, 112, seat || "?", 30, "middle", DARK, 800);
      s += txt(x + bw / 2, 168, "Kursi " + (i + 1), 14, "middle", GREY, 600);
      x += bw + gap;
    });
    if (v.note) s += txt(240, 202, v.note, 14.5, "middle", GREY, 600);
    return svgWrap(v.note ? 220 : 188, s, v.alt);
  }

  /* ---------- dua kendaraan saling mendekat ---------- */
  function distance(v) {
    var s = "";
    s += '<line x1="50" y1="150" x2="430" y2="150" stroke="' + GREY + '" stroke-width="3" stroke-dasharray="16 10"/>';
    function car(cx, color, flip, label, speed) {
      var d = flip ? -1 : 1, g = "";
      g += '<rect x="' + (cx - 44) + '" y="104" width="88" height="30" rx="9" fill="' + color + '"/>';
      g += '<path d="M' + (cx - 26) + ' 104 L' + (cx - 12) + ' 82 H' + (cx + 18) + ' L' + (cx + 30) + ' 104 Z" fill="' + color + '"/>';
      g += '<circle cx="' + (cx - 26) + '" cy="138" r="11" fill="' + DARK + '"/><circle cx="' + (cx + 26) + '" cy="138" r="11" fill="' + DARK + '"/>';
      g += '<path d="M' + (cx + d * 56) + ' 92 h' + (d * 34) + '" stroke="' + color + '" stroke-width="4"/>';
      g += '<path d="M' + (cx + d * 96) + ' 92 l' + (-d * 13) + ' -8 v16 Z" fill="' + color + '"/>';
      g += txt(cx, 62, label, 15, "middle", DARK, 700);
      g += txt(cx, 178, speed, 15, "middle", color, 800);
      return g;
    }
    s += car(104, BLUE, false, v.leftLabel, v.leftSpeed);
    s += car(376, ORANGE, true, v.rightLabel, v.rightSpeed);
    s += '<line x1="104" y1="206" x2="376" y2="206" stroke="' + DARK + '" stroke-width="2"/>';
    s += '<line x1="104" y1="198" x2="104" y2="214" stroke="' + DARK + '" stroke-width="2"/>';
    s += '<line x1="376" y1="198" x2="376" y2="214" stroke="' + DARK + '" stroke-width="2"/>';
    s += txt(240, 232, v.total, 16, "middle", DARK, 700);
    return svgWrap(252, s, v.alt);
  }

  /* ---------- baris kursi aula ---------- */
  function rows(v) {
    var s = "", shown = v.shown || 4;
    for (var r = 0; r < shown; r++) {
      var count = v.first + r * v.step;
      var dots = Math.min(count, 22);
      var y = 52 + r * 46;
      for (var i = 0; i < dots; i++) {
        var cx = 252 + (i - (dots - 1) / 2) * 15;
        s += '<rect x="' + (cx - 5.5) + '" y="' + (y - 10) + '" width="11" height="20" rx="4" fill="' +
          (r === 0 ? LEAF : LIME) + '"/>';
      }
      s += txt(448, y + 5, count, 15, "start", DARK, 700);
      s += txt(30, y + 5, "Baris " + (r + 1), 13.5, "start", GREY, 600);
    }
    s += txt(240, 52 + shown * 46 + 8, "⋮  sampai baris ke-" + v.totalRows, 16, "middle", GREY, 700);
    return svgWrap(52 + shown * 46 + 34, s, v.alt);
  }

  /* ---------- adegan diagram bernama ---------- */
  function scene(v) {
    var s = "", H = 320;
    function label(x, y, t, anchor, color, size) {
      return txt(x, y, t, size || 14.5, anchor || "middle", color || DARK, 700);
    }
    function leader(x1, y1, x2, y2) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + GREY + '" stroke-width="1.6"/>';
    }
    if (v.name === "mangrove") {
      s += '<rect x="0" y="0" width="480" height="150" fill="#EAF3FA"/>';
      s += '<path d="M0 150 Q120 138 240 150 T480 150 V196 H0 Z" fill="#BFD9EC"/>';
      s += '<path d="M0 196 Q160 182 480 200 V320 H0 Z" fill="#8A6D4B"/>';
      [90, 200, 320].forEach(function (tx, i) {
        s += '<path d="M' + tx + ' 196 Q' + (tx - 6) + ' 120 ' + tx + ' 84" stroke="#5C4633" stroke-width="9" fill="none" stroke-linecap="round"/>';
        s += '<ellipse cx="' + tx + '" cy="66" rx="58" ry="34" fill="' + (i === 1 ? LEAF : "#6E9A3C") + '"/>';
        [-34, -14, 14, 34].forEach(function (off) {
          s += '<path d="M' + tx + ' 180 Q' + (tx + off) + ' 206 ' + (tx + off * 1.5) + ' 238" stroke="#5C4633" stroke-width="5" fill="none" stroke-linecap="round"/>';
        });
        [-22, 0, 22].forEach(function (off) {
          s += '<path d="M' + (tx + off * 1.8) + ' 196 v-30" stroke="#5C4633" stroke-width="4.5" stroke-linecap="round"/>';
        });
      });
      s += '<path d="M18 132 q16 -12 32 0 q16 12 32 0" stroke="' + BLUE + '" stroke-width="3" fill="none"/>';
      s += '<path d="M396 126 q16 -12 32 0 q16 12 32 0" stroke="' + BLUE + '" stroke-width="3" fill="none"/>';
      s += label(240, 34, "Hutan mangrove di pesisir berlumpur");
      s += leader(128, 172, 84, 146) + label(14, 126, "akar napas", "start");
      s += leader(330, 226, 386, 242) + label(466, 260, "akar penahan sedimen", "end");
      s += label(240, 302, "lumpur miskin oksigen · karbon biru tersimpan", "middle", "#FFF3E0", 14);
    } else if (v.name === "panelAkustik") {
      s += '<rect x="330" y="36" width="34" height="248" fill="#D8C7A8" stroke="' + DARK + '" stroke-width="2"/>';
      s += label(347, 306, "dinding");
      s += '<rect x="252" y="36" width="30" height="248" fill="#C9A86A" stroke="#8A6D3B" stroke-width="2.5"/>';
      for (var py = 58; py < 280; py += 30) for (var px = 260; px < 282; px += 12)
        s += '<circle cx="' + px + '" cy="' + py + '" r="3.6" fill="#5C4633"/>';
      s += label(267, 24, "panel bambu berlubang");
      s += '<rect x="284" y="36" width="44" height="248" fill="#EAF3FA"/>';
      s += '<path d="M306 70 q14 22 0 44 q-14 22 0 44 q14 22 0 44" stroke="' + BLUE + '" stroke-width="3" fill="none"/>';
      s += label(306, 306, "rongga udara");
      [86, 150, 214].forEach(function (wy) {
        s += '<path d="M36 ' + wy + ' q22 -20 44 0 q22 20 44 0 q22 -20 44 0 q22 20 44 0" stroke="' + ORANGE + '" stroke-width="3.5" fill="none"/>';
        s += '<path d="M222 ' + wy + ' l-13 -7 v14 Z" fill="' + ORANGE + '"/>';
      });
      s += label(120, 52, "gelombang bunyi");
      s += label(120, 262, "energi bunyi → panas");
    } else if (v.name === "rob") {
      s += '<rect x="0" y="0" width="480" height="320" fill="#EAF3FA"/>';
      s += '<path d="M0 120 H190 V320 H0 Z" fill="#7FB6D9"/>';
      s += '<path d="M190 120 L300 196 H480 V320 H190 Z" fill="#CBB98F"/>';
      s += '<path d="M190 120 L300 196" stroke="#8A6D4B" stroke-width="4"/>';
      s += '<rect x="252" y="92" width="20" height="96" fill="#94A3B8" stroke="' + DARK + '" stroke-width="2"/>';
      s += label(262, 80, "tanggul");
      s += '<path d="M190 150 Q260 138 330 168 T480 188 V216 H190 Z" fill="#7FB6D9" fill-opacity="0.75"/>';
      [352, 424].forEach(function (hx) {
        s += '<rect x="' + hx + '" y="150" width="44" height="34" fill="#FFF7E6" stroke="' + DARK + '" stroke-width="2"/>';
        s += '<path d="M' + (hx - 5) + ' 150 L' + (hx + 22) + ' 128 L' + (hx + 49) + ' 150 Z" fill="' + RED + '"/>';
        s += '<line x1="' + (hx + 8) + '" y1="184" x2="' + (hx + 8) + '" y2="206" stroke="' + DARK + '" stroke-width="3"/>';
        s += '<line x1="' + (hx + 36) + '" y1="184" x2="' + (hx + 36) + '" y2="206" stroke="' + DARK + '" stroke-width="3"/>';
      });
      s += label(92, 70, "laut saat pasang");
      s += '<path d="M150 96 v34 M138 118 l12 14 l12 -14" stroke="' + BLUE + '" stroke-width="3.5" fill="none"/>';
      s += label(374, 118, "rumah ditinggikan");
      s += '<path d="M386 246 v44 M374 278 l12 14 l12 -14" stroke="#8A6D4B" stroke-width="3.5" fill="none"/>';
      s += label(386, 238, "tanah turun");
      s += label(110, 286, "air tanah dipompa", "middle", "#1D4E6B");
      s += '<rect x="96" y="230" width="10" height="34" fill="' + GREY + '"/>';
    } else if (v.name === "c4") {
      s += '<ellipse cx="240" cy="160" rx="196" ry="118" fill="#DCE8B8" stroke="' + LEAF + '" stroke-width="3"/>';
      s += '<ellipse cx="240" cy="160" rx="96" ry="66" fill="#FFF3D6" stroke="' + ORANGE + '" stroke-width="3"/>';
      for (var i = 0; i < 10; i++) {
        var ang = i / 10 * Math.PI * 2;
        var ex = 240 + Math.cos(ang) * 148, ey = 160 + Math.sin(ang) * 92;
        s += '<circle cx="' + ex + '" cy="' + ey + '" r="17" fill="' + LEAF + '"/>';
      }
      s += label(240, 152, "sel seludang", "middle", "#8A4B12", 16);
      s += label(240, 176, "CO₂ pekat di sekitar enzim", "middle", "#8A4B12", 14);
      s += label(96, 44, "sel luar daun menangkap CO₂", "start");
      s += '<path d="M150 96 L196 128" stroke="' + DARK + '" stroke-width="3"/><path d="M196 128 l-16 -1 l8 13 Z" fill="' + DARK + '"/>';
      s += label(352, 82, "senyawa C-4", "start");
      s += label(240, 306, "stomata membuka lebih singkat · perlu ATP tambahan", "middle", GREY, 14);
    } else if (v.name === "seagrass") {
      s += '<rect x="0" y="0" width="480" height="320" fill="#DFF0F7"/>';
      s += '<path d="M0 238 Q160 222 480 242 V320 H0 Z" fill="#8A6D4B"/>';
      s += '<path d="M0 44 q24 -14 48 0 q24 14 48 0 q24 -14 48 0" stroke="' + BLUE + '" stroke-width="3.5" fill="none"/>';
      s += label(96, 30, "waves slowed by leaves", "middle", "#1D4E6B");
      [70, 130, 200, 280, 350, 420].forEach(function (gx, gi) {
        for (var b = -2; b <= 2; b++) {
          s += '<path d="M' + gx + ' 244 Q' + (gx + b * 12) + ' 180 ' + (gx + b * 20) + ' ' + (118 + Math.abs(b) * 16) +
            '" stroke="' + (gi % 2 ? TEAL : "#1F7A5C") + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
        }
        s += '<path d="M' + gx + ' 248 q-14 22 -26 30 M' + gx + ' 248 q14 22 26 30" stroke="#5C4633" stroke-width="4" fill="none"/>';
      });
      s += '<path d="M238 168 q20 -14 42 0 q-20 14 -42 0 Z" fill="' + ORANGE + '"/><path d="M238 168 l-16 -10 v20 Z" fill="' + ORANGE + '"/><circle cx="268" cy="165" r="3" fill="' + DARK + '"/>';
      s += label(292, 150, "young fish shelter", "start", "#8A4B12");
      s += label(240, 304, "roots trap sediment · carbon stored in mud", "middle", "#FFF3E0", 14);
    } else if (v.name === "sensor") {
      s += '<rect x="0" y="0" width="480" height="320" fill="#EDF4E4"/>';
      s += '<path d="M0 320 L210 84 L330 150 L480 236 V320 Z" fill="#B9CE8E" stroke="' + LEAF + '" stroke-width="2.5"/>';
      s += '<path d="M210 84 L330 150 L286 196 L176 132 Z" fill="#8A6D4B" fill-opacity="0.55"/>';
      [120, 170, 238].forEach(function (sx, i) {
        var sy = 320 - (sx / 210) * 236 + 6;
        if (i === 2) sy = 128;
        s += '<line x1="' + sx + '" y1="' + sy + '" x2="' + sx + '" y2="' + (sy - 42) + '" stroke="' + DARK + '" stroke-width="3.5"/>';
        s += '<rect x="' + (sx - 13) + '" y="' + (sy - 66) + '" width="26" height="26" rx="5" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>';
        s += '<path d="M' + (sx - 7) + ' ' + (sy - 52) + ' q7 -9 14 0" stroke="' + BLUE + '" stroke-width="2.5" fill="none"/>';
      });
      s += label(176, 50, "rain gauge + soil sensor", "start");
      [60, 96, 132].forEach(function (rx) {
        s += '<path d="M' + rx + ' 26 l-8 22 M' + (rx + 18) + ' 26 l-8 22" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round"/>';
      });
      s += '<rect x="356" y="252" width="72" height="48" fill="#FFF7E6" stroke="' + DARK + '" stroke-width="2"/>';
      s += '<path d="M348 252 L392 224 L436 252 Z" fill="' + RED + '"/>';
      s += label(392, 316, "school");
      s += '<path d="M262 108 q34 30 74 84" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 5" fill="none"/>';
      s += label(356, 150, "warning", "start", RED);
      s += label(120, 300, "saturated soil", "middle", "#4A6420");
    } else if (v.name === "pasarPeta") {
      s += '<rect x="36" y="44" width="408" height="216" rx="16" fill="#FFF7E6" stroke="' + GREY + '" stroke-width="2"/>';
      for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) {
        s += '<rect x="' + (64 + c * 74) + '" y="' + (70 + r * 52) + '" width="56" height="36" rx="7" fill="' +
          (r === 1 && c === 2 ? LIME : "#F3E2C7") + '" stroke="#B49B6E" stroke-width="1.8"/>';
      }
      s += label(240, 66, "los pedagang (120 pedagang)", "middle", GREY, 13.5);
      s += '<rect x="336" y="226" width="100" height="26" rx="7" fill="#DCEBF5" stroke="' + BLUE + '" stroke-width="2"/>';
      s += label(386, 244, "parkir sepeda", "middle", "#1D4E6B", 12.5);
      s += label(240, 34, "Denah Pasar Tradisional Melati");
      s += label(120, 244, "buka 05.00–12.00", "middle", GREY, 14);
      s += label(452, 66, "T", "middle", RED, 16);
      s += '<path d="M452 72 v22 M444 82 l8 -12 l8 12" stroke="' + RED + '" stroke-width="2.5" fill="none"/>';
      H = 282;
    } else if (v.name === "pelabuhan") {
      s += '<rect x="0" y="0" width="480" height="320" fill="#EAF3FA"/>';
      s += '<path d="M0 210 Q160 190 300 214 T480 206 V320 H0 Z" fill="#7FB6D9"/>';
      s += '<path d="M0 210 Q160 190 300 214 T480 206 V236 H0 Z" fill="#CBB98F"/>';
      function boat(bx, by, color, name) {
        var g = '<path d="M' + (bx - 52) + ' ' + by + ' H' + (bx + 52) + ' L' + (bx + 34) + ' ' + (by + 24) + ' H' + (bx - 34) + ' Z" fill="' + color + '"/>';
        g += '<line x1="' + bx + '" y1="' + by + '" x2="' + bx + '" y2="' + (by - 74) + '" stroke="' + DARK + '" stroke-width="3.5"/>';
        g += '<path d="M' + bx + ' ' + (by - 74) + ' L' + (bx + 40) + ' ' + (by - 8) + ' H' + bx + ' Z" fill="#fff" stroke="' + GREY + '"/>';
        g += label(bx, by + 46, name, "middle", "#1D4E6B", 13.5);
        return g;
      }
      s += boat(120, 216, "#8A6D4B", "perahu pedagang lokal");
      s += boat(352, 206, "#5B4A8A", "kapal perusahaan Eropa");
      [64, 112, 160].forEach(function (gx) {
        s += '<rect x="' + gx + '" y="168" width="34" height="28" fill="#D9A05B" stroke="#8A6D3B" stroke-width="2"/>';
      });
      s += label(112, 152, "cengkih & pala");
      s += label(352, 104, "arsip: jumlah angkutan");
      s += label(112, 282, "naskah lokal · kisah lisan", "middle", "#1D4E6B", 13.5);
      s += label(352, 282, "nama pedagang lokal?", "middle", "#1D4E6B", 13.5);
    } else if (v.name === "campurKode") {
      s += '<rect x="52" y="48" width="250" height="76" rx="20" fill="' + CREAM + '" stroke="' + LEAF + '" stroke-width="2.5"/>';
      s += '<path d="M110 124 l-6 30 l40 -30" fill="' + CREAM + '" stroke="' + LEAF + '" stroke-width="2.5"/>';
      s += label(177, 82, "“Wah, rame banget, rek!”", "middle", DARK, 16);
      s += label(177, 106, "sapaan akrab bahasa daerah", "middle", GREY, 13);
      s += '<rect x="196" y="176" width="252" height="76" rx="20" fill="#DCEBF5" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += '<path d="M386 252 l6 30 l-40 -30" fill="#DCEBF5" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += label(322, 210, "“Presentasi kami membahas…”", "middle", DARK, 16);
      s += label(322, 234, "bahasa Indonesia formal di kelas", "middle", GREY, 13);
      s += label(240, 34, "Satu remaja, dua ragam bahasa");
      H = 300;
    } else if (v.name === "busStop") {
      s += '<rect x="0" y="238" width="480" height="82" fill="#D8DDE3"/>';
      s += '<line x1="0" y1="278" x2="480" y2="278" stroke="#fff" stroke-width="5" stroke-dasharray="34 24"/>';
      /* halte teduh */
      s += '<circle cx="118" cy="96" r="62" fill="' + LEAF + '"/><circle cx="76" cy="122" r="40" fill="#6E9A3C"/><circle cx="162" cy="120" r="42" fill="#6E9A3C"/>';
      s += '<rect x="112" y="140" width="12" height="98" fill="#5C4633"/>';
      s += '<rect x="66" y="196" width="104" height="12" rx="5" fill="' + BLUE + '"/>';
      s += label(118, 232, "shaded stop");
      /* halte tanpa teduh */
      s += '<circle cx="392" cy="62" r="30" fill="#F2B705"/><circle cx="392" cy="62" r="42" fill="none" stroke="#F2B705" stroke-width="4" stroke-dasharray="8 10"/>';
      s += '<rect x="322" y="196" width="104" height="12" rx="5" fill="' + ORANGE + '"/>';
      s += '<line x1="336" y1="208" x2="336" y2="238" stroke="' + GREY + '" stroke-width="5"/><line x1="412" y1="208" x2="412" y2="238" stroke="' + GREY + '" stroke-width="5"/>';
      s += label(374, 232, "unshaded stop");
      s += label(240, 150, "−2,8°C", "middle", BLUE, 26);
      s += label(240, 176, "average, afternoon", "middle", GREY, 13.5);
      s += label(240, 308, "sensors at 40 bus stops", "middle", GREY, 14);
    } else if (v.name === "archive") {
      s += '<rect x="56" y="66" width="150" height="104" rx="14" fill="#FFF7E6" stroke="#B49B6E" stroke-width="2.5"/>';
      s += '<circle cx="104" cy="104" r="17" fill="none" stroke="' + DARK + '" stroke-width="3"/><path d="M104 121 v24" stroke="' + DARK + '" stroke-width="3"/>';
      s += '<path d="M132 96 q14 10 0 22 M146 88 q20 18 0 38" stroke="' + ORANGE + '" stroke-width="3.5" fill="none"/>';
      s += label(131, 196, "record in dialect");
      s += '<path d="M218 118 h44" stroke="' + DARK + '" stroke-width="3.5"/><path d="M270 118 l-14 -8 v16 Z" fill="' + DARK + '"/>';
      s += '<rect x="282" y="66" width="150" height="104" rx="14" fill="#DCEBF5" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += label(357, 104, "digital archive", "middle", "#1D4E6B", 16);
      s += label(357, 130, "original terms kept", "middle", GREY, 13.5);
      s += label(357, 152, "+ short explanations", "middle", GREY, 13.5);
      s += label(357, 196, "with narrator permission");
      s += label(240, 40, "Preserving fishermen's oral histories");
      s += label(240, 246, "practical knowledge + family stories", "middle", GREY, 14.5);
      H = 272;
    } else if (v.name === "museum") {
      s += '<rect x="56" y="58" width="150" height="150" rx="10" fill="#FFF7E6" stroke="#B49B6E" stroke-width="3"/>';
      s += '<path d="M96 176 q-14 -52 18 -78 q10 -20 34 -12 q26 8 18 34 q16 26 -2 56 Z" fill="#D9A05B" stroke="#8A6D3B" stroke-width="2.5"/>';
      s += label(131, 236, "museum object");
      [268, 330, 392].forEach(function (px, i) {
        s += '<circle cx="' + px + '" cy="128" r="19" fill="' + PALETTE[i] + '"/>';
        s += '<path d="M' + (px - 24) + ' 208 q24 -44 48 0 Z" fill="' + PALETTE[i] + '"/>';
      });
      s += '<rect x="238" y="58" width="196" height="44" rx="20" fill="' + CREAM + '" stroke="' + LEAF + '" stroke-width="2.5"/>';
      s += label(336, 86, "“How was it used?”", "middle", DARK, 15.5);
      s += label(336, 236, "visitors ask & discuss");
      s += label(240, 34, "From memorised facts to stories");
      H = 262;
    } else if (v.name === "study") {
      s += '<rect x="52" y="70" width="150" height="150" rx="10" fill="#fff" stroke="' + GREY + '" stroke-width="2.5"/>';
      for (var ly = 96; ly < 210; ly += 20) s += '<line x1="70" y1="' + ly + '" x2="184" y2="' + ly + '" stroke="#CBD5E1" stroke-width="4"/>';
      s += label(127, 248, "rereading notes");
      s += label(127, 52, "feels familiar", "middle", GREY, 14);
      s += '<path d="M218 146 h40" stroke="' + DARK + '" stroke-width="3.5"/><path d="M266 146 l-14 -8 v16 Z" fill="' + DARK + '"/>';
      s += '<rect x="282" y="70" width="150" height="150" rx="10" fill="' + CREAM + '" stroke="' + LEAF + '" stroke-width="2.5"/>';
      s += '<path d="M306 104 l10 10 l18 -20" stroke="' + LEAF + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
      s += '<line x1="346" y1="102" x2="412" y2="102" stroke="' + GREY + '" stroke-width="4"/>';
      s += '<path d="M308 138 l16 16 M324 138 l-16 16" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<line x1="346" y1="146" x2="412" y2="146" stroke="' + GREY + '" stroke-width="4"/>';
      s += '<rect x="304" y="176" width="108" height="26" rx="6" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
      s += label(357, 248, "recall from memory");
      s += label(357, 52, "gaps become visible", "middle", ORANGE, 14);
      H = 272;
    } else if (v.name === "qrMarket") {
      s += '<path d="M66 118 L120 66 H360 L414 118 Z" fill="' + RED + '"/>';
      s += '<rect x="84" y="118" width="312" height="110" fill="#FFF7E6" stroke="#B49B6E" stroke-width="2.5"/>';
      [120, 190, 260, 330].forEach(function (gx) {
        s += '<circle cx="' + gx + '" cy="176" r="24" fill="' + LIME + '" stroke="' + LEAF + '" stroke-width="2"/>';
      });
      s += label(240, 152, "traditional market stall");
      s += '<rect x="352" y="150" width="74" height="104" rx="12" fill="#fff" stroke="' + DARK + '" stroke-width="3"/>';
      [[366, 166], [398, 166], [366, 198]].forEach(function (q) {
        s += '<rect x="' + q[0] + '" y="' + q[1] + '" width="18" height="18" fill="none" stroke="' + DARK + '" stroke-width="3"/>';
        s += '<rect x="' + (q[0] + 5) + '" y="' + (q[1] + 5) + '" width="8" height="8" fill="' + DARK + '"/>';
      });
      s += '<rect x="398" y="198" width="8" height="8" fill="' + DARK + '"/><rect x="410" y="210" width="8" height="8" fill="' + DARK + '"/><rect x="398" y="222" width="8" height="8" fill="' + DARK + '"/>';
      s += label(389, 282, "QR payment");
      s += '<rect x="84" y="244" width="86" height="40" rx="7" fill="#B9CE8E" stroke="' + LEAF + '" stroke-width="2"/>';
      s += label(127, 270, "cash", "middle", "#33501A", 16);
      s += label(240, 40, "Two ways to pay");
      H = 306;
    } else if (v.name === "koperasi") {
      s += '<circle cx="86" cy="96" r="24" fill="' + LIME + '" stroke="' + LEAF + '" stroke-width="2.5"/>';
      s += label(86, 104, "🐄", "middle", DARK, 22);
      s += label(86, 146, "peternak");
      s += '<path d="M122 96 h52" stroke="' + DARK + '" stroke-width="3.5"/><path d="M182 96 l-14 -8 v16 Z" fill="' + DARK + '"/>';
      s += label(148, 80, "susu", "middle", GREY, 13.5);
      s += '<rect x="192" y="52" width="104" height="88" rx="14" fill="#DCEBF5" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += '<rect x="222" y="72" width="44" height="40" rx="18" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += label(244, 160, "koperasi: tangki pendingin");
      s += '<path d="M306 96 h52" stroke="' + DARK + '" stroke-width="3.5"/><path d="M366 96 l-14 -8 v16 Z" fill="' + DARK + '"/>';
      s += label(332, 78, "diangkut", "middle", GREY, 13);
      s += '<rect x="376" y="52" width="76" height="88" rx="10" fill="#EDE9FE" stroke="#7C6BB5" stroke-width="2.5"/>';
      s += label(414, 104, "pabrik", "middle", "#4C3D8F", 16);
      s += '<rect x="96" y="196" width="288" height="52" rx="12" fill="' + CREAM + '" stroke="' + LEAF + '" stroke-width="2.5"/>';
      s += label(240, 220, "harga lebih stabil, rata-rata +12%");
      s += label(240, 242, "anggota menyetor ≥70% produksi", "middle", GREY, 13.5);
      s += label(240, 34, "Alur susu melalui koperasi");
      H = 272;
    }
    return svgWrap(H, s, v.alt);
  }

  var RENDERERS = {
    bar: bar, line: line, table: table, venn: venn, ratio: ratio,
    marbles: marbles, dice: dice, fraction: fraction, numberline: numberline,
    parabola: parabola, shape: shape, flow: flow, seating: seating,
    distance: distance, rows: rows, scene: scene
  };

  window.renderQuestionVisual = function (v) {
    if (!v || !RENDERERS[v.type]) return "";
    var inner;
    try { inner = RENDERERS[v.type](v); } catch (e) { return ""; }
    return '<figure class="qvisual">' + wrapTitle(v.title) + inner +
      (v.caption ? '<figcaption class="qvisual-caption">' + esc(v.caption) + "</figcaption>" : "") +
      "</figure>";
  };
})();

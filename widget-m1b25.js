/* DIJANA oleh tools/bina-widget-kp.js. Jangan sunting. */
/* Widget Tingkatan 1 Bab 6 Persamaan Linear. Tiga widget:
   - t1neraca   : neraca timbang bagi ax + b = dx + c.
                  mod "cuba"   : gelongsor andaian x, neraca condong sehingga seimbang (cuba jaya)
                  mod "langkah": gelongsor langkah, operasi yang sama pada kedua-dua belah
   - t1dua      : graf ax + by = c pada satah Cartes; gelongsor memilih x (atau y bagi x tetap)
                  dan titik penyelesaian bergerak di sepanjang garis
   - t1serentak : dua persamaan linear serentak
                  mod "graf"   : dua garis; gelongsor pekali x dan c bagi L2 (bersilang, selari, bertindih)
                  mod "hapus"  : kaedah penghapusan langkah demi langkah
                  mod "ganti"  : kaedah penggantian langkah demi langkah
   Semua nombor dikira daripada formula. Fail ini didaftarkan oleh interaktif.js
   (Node: readdirSync widget-*.js; pelayar: tag <script> selepas interaktif.js). */
(function () {
  "use strict";
  function pasang(JMI) {
    var h = JMI.h, W = JMI.W, teks = h.teks;

    function bul(n) { var r = Math.round(n * 100) / 100; return r === 0 ? 0 : r; }
    function fmt(n) { return String(bul(n)); }
    function tanda(n) { return n < 0 ? "(" + fmt(n) + ")" : fmt(n); }
    /* ungkapan a x + b y dengan pekali 0, 1 dan -1 ditulis ringkas */
    function ungkapan(a, b, x, y) {
      var s = "";
      function tambah(k, v) {
        if (!k) return;
        var t = (Math.abs(k) === 1 ? "" : fmt(Math.abs(k))) + v;
        if (!s) s = (k < 0 ? "-" : "") + t; else s += (k < 0 ? " - " : " + ") + t;
      }
      tambah(a, x); tambah(b, y);
      return s || "0";
    }
    function pers(a, b, c) { return ungkapan(a, b, "x", "y") + " = " + fmt(c); }
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
    function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
    function tepat(n) { return Math.abs(n - Math.round(n)) < 1e-9; }

    /* ================= t1neraca ================= */
    var LB = 16, GB = 18, LU = 7, GU = 8, LPAN = 76;
    function sisi(ax, k) {
      var p = [];
      if (ax) p.push(ax === 1 ? "x" : ax + "x");
      if (k || !ax) p.push(String(k));
      return p.join(" + ");
    }
    /* langkah penyelesaian: operasi yang sama pada kedua-dua belah */
    function langkahNeraca(c) {
      var a = c.a, b = c.b || 0, d = c.d || 0, k = c.c;
      var st = [{ a: a, b: b, d: d, c: k, ops: "Persamaan asal" }];
      if (d > 0) {
        a -= d;
        st.push({ a: a, b: b, d: 0, c: k, ops: "Tolak " + (d === 1 ? "x" : d + "x") + " kedua-dua belah" });
        d = 0;
      }
      if (b > 0) {
        k -= b;
        st.push({ a: a, b: 0, d: 0, c: k, ops: "Tolak " + b + " kedua-dua belah" });
        b = 0;
      }
      if (a > 1) {
        k = k / a;
        st.push({ a: 1, b: 0, d: 0, c: k, ops: "Bahagi kedua-dua belah dengan " + a });
        a = 1;
      }
      return st;
    }
    function penyelesaianNeraca(c) { return (c.c - (c.b || 0)) / (c.a - (c.d || 0)); }

    /* satu pan: beg pembolehubah (kotak) + unit (petak kecil) di atas lantai pan */
    function pan(cx, lantaiY, beg, unit, labelBeg, hasilLabel) {
      var o = "", x0 = cx - LPAN / 2, i;
      o += h.garis(x0, lantaiY, x0 + LPAN, lantaiY, { warna: "tinta2", tebal: 4 });
      var bawah = lantaiY - 3;
      for (i = 0; i < beg; i++) {
        var bx = x0 + 2 + i * GB;
        o += h.kotak(bx, bawah - 18, LB, 18, { isi: "lembayungLembut", garis: "ungu", bulat: 3, tebal: 1.4 });
        o += teks(bx + LB / 2, bawah - 5, labelBeg, { tengah: true, saiz: 11, warna: "tinta", tebal: true, hasil: hasilLabel });
      }
      var barisU = beg ? bawah - 18 - 4 : bawah;
      var lajur = Math.floor((LPAN - 4) / GU);
      for (i = 0; i < unit; i++) {
        var r = Math.floor(i / lajur), l = i % lajur;
        o += h.kotak(x0 + 2 + l * GU, barisU - LU - r * GU, LU, LU, { isi: "kuningLembut", garis: "kuning", bulat: 1, tebal: 1 });
      }
      return o;
    }
    function sudutCondong(diff) {
      if (diff === 0) return 0;
      var s = diff > 0 ? 1 : -1;
      return s * Math.max(4, Math.min(12, Math.abs(diff) * 1.5));
    }
    function lukisNeraca(eqTeks, ops, kiriBeg, kiriUnit, kananBeg, kananUnit, labelBeg, diff, baris, alt, hasilLabel) {
      var CXP = 130, PY = 66, S = 86, rad = sudutCondong(diff) * Math.PI / 180;
      var kx = CXP - S * Math.cos(rad), ky = PY + S * Math.sin(rad);
      var rx = CXP + S * Math.cos(rad), ry = PY - S * Math.sin(rad);
      var o = teks(CXP, 18, eqTeks, { tengah: true, saiz: 15, warna: "tinta", tebal: true });
      if (ops) o += teks(CXP, 36, ops, { tengah: true, saiz: 12, warna: "ungu", tebal: true });
      /* penyokong */
      o += h.garis(CXP, PY, CXP, 184, { warna: "tinta3", tebal: 3 });
      o += h.garis(CXP - 34, 184, CXP + 34, 184, { warna: "tinta3", tebal: 4 });
      /* rasuk */
      o += h.garis(kx, ky, rx, ry, { warna: "tinta", tebal: 4 });
      o += '<circle cx="' + CXP + '" cy="' + PY + '" r="5" fill="' + h.w("ungu") + '" stroke="' + h.w("kertas") + '" stroke-width="1.5"></circle>';
      var pkY = ky + 62, prY = ry + 62;
      /* tali pan */
      o += h.garis(kx, ky, kx - LPAN / 2, pkY, { warna: "tinta3", tebal: 1.2 }) + h.garis(kx, ky, kx + LPAN / 2, pkY, { warna: "tinta3", tebal: 1.2 });
      o += h.garis(rx, ry, rx - LPAN / 2, prY, { warna: "tinta3", tebal: 1.2 }) + h.garis(rx, ry, rx + LPAN / 2, prY, { warna: "tinta3", tebal: 1.2 });
      o += pan(kx, pkY, kiriBeg, kiriUnit, labelBeg, hasilLabel);
      o += pan(rx, prY, kananBeg, kananUnit, labelBeg, hasilLabel);
      o += baris;
      return h.svg(246, o, alt);
    }
    function barisNeraca(n, t, warna, hasil) {
      return teks(8, 204 + n * 17, t, { saiz: 12, warna: warna || "tinta", tebal: n === 2, hasil: hasil });
    }

    W.t1neraca = {
      mula: function (c) { return c.mod === "langkah" ? { l: 0 } : { x: c.x0 == null ? 0 : c.x0 }; },
      kawalan: function (c) {
        if (c.mod === "langkah") {
          var st = langkahNeraca(c);
          return [{ k: "l", label: "langkah", min: 0, maks: st.length - 1, teks: st.map(function (_, i) { return i === 0 ? "asal" : String(i); }) }];
        }
        var xs = penyelesaianNeraca(c);
        return [{ k: "x", label: "x", min: 0, maks: c.xMaks == null ? Math.min(12, Math.ceil(xs) + 3) : c.xMaks }];
      },
      kira: function (c, s) {
        if (c.mod === "langkah") {
          var st = langkahNeraca(c), z = st[Math.min(s.l, st.length - 1)];
          return { eq: sisi(z.a, z.b) + " = " + sisi(z.d, z.c), a: z.a, b: z.b, d: z.d, c: z.c, ops: z.ops, x: penyelesaianNeraca(c) };
        }
        var kiri = c.a * s.x + (c.b || 0), kanan = (c.d || 0) * s.x + c.c;
        return { x: s.x, kiri: kiri, kanan: kanan, seimbang: kiri === kanan, penyelesaian: penyelesaianNeraca(c) };
      },
      lukis: function (c, s) {
        var r = this.kira(c, s), a = c.a, b = c.b || 0, d = c.d || 0;
        var alt = "Rajah neraca timbang bagi persamaan " + sisi(a, b) + " = " + sisi(d, c.c) + ". Beg mewakili x dan petak kecil mewakili 1 unit.";
        if (c.mod === "langkah") {
          var ba = barisNeraca(0, "Kedua-dua pan sentiasa seimbang.", "tinta2", false);
          if (r.a === 1 && r.b === 0 && r.d === 0) ba += barisNeraca(2, "x = " + fmt(r.c), "hijau", false);
          else ba += barisNeraca(2, "Ringkaskan sehingga x tunggal.", "tinta2", false);
          return lukisNeraca(r.eq, r.ops, r.a, r.b, r.d, r.c, "x", 0, ba, alt, false);
        }
        var x = s.x, ba2 = "";
        ba2 += barisNeraca(0, "Kiri  = " + fmt(a) + "(" + x + ")" + (b ? " + " + b : "") + " = " + r.kiri, "tinta", true);
        ba2 += barisNeraca(1, "Kanan = " + (d ? fmt(d) + "(" + x + ") + " : "") + c.c + " = " + r.kanan, "tinta", true);
        ba2 += barisNeraca(2, r.seimbang ? "Seimbang! x = " + x : (r.kiri > r.kanan ? "Kiri berat: kecilkan x" : "Kanan berat: besarkan x"),
          r.seimbang ? "hijau" : "merah", true);
        return lukisNeraca(sisi(a, b) + " = " + sisi(d, c.c), "Andaian: x = " + x, a, b, d, c.c, String(x), r.kiri - r.kanan, ba2, alt, false);
      }
    };

    /* ================= satah Cartes bersama ================= */
    var R0 = 6, U = 17, OX = 130, OY = 118, BARIS = 244, JARAK = 17;
    function px(x) { return OX + x * U; }
    function py(y) { return OY - y * U; }
    function satah() {
      var i, o = h.kotak(px(-R0), py(R0), 2 * R0 * U, 2 * R0 * U, { garis: "garis2", bulat: 0, tebal: 1 });
      for (i = -R0 + 1; i < R0; i++) {
        if (i === 0) continue;
        o += h.garis(px(i), py(R0), px(i), py(-R0), { warna: "garis", tebal: 0.6 });
        o += h.garis(px(-R0), py(i), px(R0), py(i), { warna: "garis", tebal: 0.6 });
      }
      o += h.garis(px(-R0), OY, px(R0), OY, { warna: "tinta3", tebal: 1.5 });
      o += h.garis(OX, py(R0), OX, py(-R0), { warna: "tinta3", tebal: 1.5 });
      for (i = -R0; i <= R0; i++) {
        if (i === 0 || i % 2) continue;
        o += teks(px(i), OY + 13, String(i), { tengah: true, saiz: 11, warna: "tinta3" });
        o += teks(OX - 4, py(i) + 4, String(i), { kanan: true, saiz: 11, warna: "tinta3" });
      }
      o += teks(px(R0) + 3, OY - 5, "x", { saiz: 12, warna: "tinta", tebal: true });
      o += teks(OX + 5, py(R0) - 4, "y", { saiz: 12, warna: "tinta", tebal: true });
      return o;
    }
    /* garis ax + by = c dipotong pada kotak grid; null jika di luar */
    function potong(a, b, c) {
      var p = [], t = 1e-9;
      function dalam(v) { return Math.abs(v) <= R0 + t; }
      if (b !== 0) [-R0, R0].forEach(function (x) { var y = (c - a * x) / b; if (dalam(y)) p.push([x, y]); });
      if (a !== 0) [-R0, R0].forEach(function (y) { var x = (c - b * y) / a; if (dalam(x)) p.push([x, y]); });
      if (p.length < 2) return null;
      var u = [];
      p.forEach(function (q) { if (!u.some(function (z) { return Math.abs(z[0] - q[0]) < 1e-6 && Math.abs(z[1] - q[1]) < 1e-6; })) u.push(q); });
      if (u.length < 2) return null;
      return [u[0], u[u.length - 1]];
    }
    function garisPers(a, b, c, warna, tebal, hasil, putus) {
      var p = potong(a, b, c); if (!p) return "";
      return '<line' + (hasil ? ' class="jmi-hasil"' : "") + ' x1="' + h.b1(px(p[0][0])) + '" y1="' + h.b1(py(p[0][1])) + '" x2="' + h.b1(px(p[1][0])) +
        '" y2="' + h.b1(py(p[1][1])) + '" stroke="' + h.w(warna) + '" stroke-width="' + (tebal || 3) + '" stroke-linecap="round"' +
        (putus ? ' stroke-dasharray="' + putus + '"' : "") + "></line>";
    }
    function titik(x, y, warna, hasil, r) {
      return '<circle' + (hasil ? ' class="jmi-hasil"' : "") + ' cx="' + h.b1(px(x)) + '" cy="' + h.b1(py(y)) + '" r="' + (r || 5) + '" fill="' + h.w(warna) +
        '" stroke="' + h.w("kertas") + '" stroke-width="1.5"></circle>';
    }
    function dalamGrid(x, y) { return Math.abs(x) <= R0 + 1e-9 && Math.abs(y) <= R0 + 1e-9; }
    function baris(n, t, o) {
      o = o || {};
      return teks(8, BARIS + n * JARAK, t, { saiz: o.saiz || 12, warna: o.warna || "tinta", tebal: o.tebal, hasil: o.hasil });
    }
    function tinggiGrid(nb) { return BARIS + (nb - 1) * JARAK + 12; }

    /* ================= t1dua ================= */
    /* spec: {a, b, c, t:[nilai parameter]}. Jika b = 0 (x tetap) t ialah nilai y; jika tidak, t ialah nilai x. */
    function titikDua(c, i) {
      var t = c.t[Math.max(0, Math.min(c.t.length - 1, i))];
      if (c.b === 0) return { x: c.c / c.a, y: t };
      return { x: t, y: (c.c - c.a * t) / c.b };
    }
    W.t1dua = {
      mula: function (c) { var n = c.t.indexOf(c.t0 == null ? c.t[Math.floor(c.t.length / 2)] : c.t0); return { i: n < 0 ? 0 : n }; },
      kawalan: function (c) {
        return [{ k: "i", label: c.b === 0 ? "y" : "x", min: 0, maks: c.t.length - 1, teks: c.t.map(String) }];
      },
      kira: function (c, s) {
        var p = titikDua(c, s.i);
        return { x: bul(p.x), y: bul(p.y), nilai: c.a * p.x + c.b * p.y, bulat: tepat(p.x) && tepat(p.y) };
      },
      lukis: function (c, s) {
        var r = this.kira(c, s), o = satah(), n = 0, rows = "";
        o += garisPers(c.a, c.b, c.c, "merah", 3, true);
        c.t.forEach(function (_, j) {
          var q = titikDua(c, j);
          if (tepat(q.x) && tepat(q.y) && dalamGrid(q.x, q.y)) o += titik(q.x, q.y, "kuning", true, 3.2);
        });
        var dalam = dalamGrid(r.x, r.y);
        if (dalam) o += titik(r.x, r.y, "hijau", true, 5.5);
        rows += baris(n++, pers(c.a, c.b, c.c), { warna: "merah", tebal: true, saiz: 13 });
        rows += baris(n++, "x = " + fmt(r.x) + ",  y = " + fmt(r.y) + (dalam ? "" : "  (luar grid)"), { hasil: true, tebal: true });
        rows += baris(n++, "Semak: " + fmt(c.a) + "×" + tanda(r.x) + " + " + fmt(c.b) + "×" + tanda(r.y) + " = " + fmt(r.nilai), { warna: "tinta2", hasil: true });
        return h.svg(tinggiGrid(n), o + rows, "Rajah satah Cartes dengan garis lurus " + pers(c.a, c.b, c.c) + ". Titik penyelesaian bergerak di sepanjang garis apabila nilai berubah.");
      }
    };

    /* ================= t1serentak ================= */
    function hubungan(a1, b1, c1, a2, b2, c2) {
      var det = a1 * b2 - a2 * b1;
      if (det !== 0) return { jenis: "unik", x: bul((c1 * b2 - c2 * b1) / det), y: bul((a1 * c2 - a2 * c1) / det) };
      var sama = c1 * b2 === c2 * b1 && a1 * c2 === a2 * c1;
      return { jenis: sama ? "bertindih" : "selari" };
    }
    /* langkah kaedah penghapusan atau penggantian; setiap langkah menambah baris */
    function langkahAlgebra(c) {
      var st = [], a1 = c.a1, b1 = c.b1, c1 = c.c1, a2 = c.a2, b2 = c.b2, c2 = c.c2;
      var sol = hubungan(a1, b1, c1, a2, b2, c2);
      if (c.mod === "ganti") {
        /* (1) y = p x + q ; (2) a x + b y = c */
        var p = c.p, q = c.q, a = c.a2, b = c.b2, cc = c.c2;
        var dlm = fmt(p) + "x" + (q ? (q < 0 ? " - " + fmt(-q) : " + " + fmt(q)) : "");
        if (p === 1) dlm = "x" + (q ? (q < 0 ? " - " + fmt(-q) : " + " + fmt(q)) : "");
        var kiriGanti = ungkapan(a, 0, "x", "y") + (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : fmt(Math.abs(b))) + "(" + dlm + ")";
        var x = (cc - b * q) / (a + b * p), y = p * x + q;
        st.push({ warna: "ungu", baris: ["(1) y = " + dlm.replace(/^/, ""), "(2) " + pers(a, b, cc)] });
        st.push({ warna: "tinta", baris: ["Ganti (1) dalam (2):", kiriGanti + " = " + fmt(cc)] });
        st.push({ warna: "tinta", baris: ["Kembangkan: " + ungkapan(a + b * p, 0, "x", "y") + (b * q ? (b * q < 0 ? " - " + fmt(-b * q) : " + " + fmt(b * q)) : "") + " = " + fmt(cc)] });
        st.push({ warna: "hijau", baris: [ungkapan(a + b * p, 0, "x", "y") + " = " + fmt(cc - b * q), "x = " + fmt(x)], hasil: true });
        st.push({ warna: "hijau", baris: ["Ganti x = " + fmt(x) + " dalam (1):", "y = " + fmt(p) + "(" + fmt(x) + ")" + (q ? (q < 0 ? " - " + fmt(-q) : " + " + fmt(q)) : "") + " = " + fmt(y)], hasil: true });
        return { langkah: st, x: x, y: y };
      }
      /* penghapusan */
      var hapusY = c.hapus !== "x";
      var k1 = hapusY ? Math.abs(b1) : Math.abs(a1), k2 = hapusY ? Math.abs(b2) : Math.abs(a2);
      var L = lcm(k1, k2), m1 = L / k1, m2 = L / k2;
      var A1 = a1 * m1, B1 = b1 * m1, C1 = c1 * m1, A2 = a2 * m2, B2 = b2 * m2, C2 = c2 * m2;
      st.push({ warna: "ungu", baris: ["(1) " + pers(a1, b1, c1), "(2) " + pers(a2, b2, c2)] });
      var e1 = "(1)", e2 = "(2)";
      if (m1 !== 1 || m2 !== 1) {
        var b = [];
        if (m1 !== 1) b.push("(1)×" + m1 + ": " + pers(A1, B1, C1));
        if (m2 !== 1) b.push("(2)×" + m2 + ": " + pers(A2, B2, C2));
        st.push({ warna: "tinta", baris: b });
        e1 = m1 !== 1 ? "(1)×" + m1 : "(1)"; e2 = m2 !== 1 ? "(2)×" + m2 : "(2)";
      }
      var sama = hapusY ? (B1 * B2 > 0) : (A1 * A2 > 0);
      var op = sama ? -1 : 1;
      var AA = A1 + op * A2, BB = B1 + op * B2, CC = C1 + op * C2;
      st.push({ warna: "tinta", baris: [(sama ? "Tolak" : "Tambah") + " persamaan:", (sama ? "(1) - (2): " : "(1) + (2): ") + ungkapan(AA, BB, "x", "y") + " = " + fmt(CC)] });
      var nilaiPertama = hapusY ? CC / AA : CC / BB;
      var namaPertama = hapusY ? "x" : "y";
      st.push({ warna: "hijau", baris: [namaPertama + " = " + fmt(nilaiPertama)], hasil: true });
      var xx = hapusY ? nilaiPertama : (c1 - b1 * nilaiPertama) / a1;
      var yy = hapusY ? (c1 - a1 * nilaiPertama) / b1 : nilaiPertama;
      var kedua = hapusY ? "y" : "x";
      var ganti = hapusY ? ungkapan(a1, b1, "(" + fmt(nilaiPertama) + ")", "y") : ungkapan(a1, b1, "x", "(" + fmt(nilaiPertama) + ")");
      st.push({ warna: "hijau", baris: ["Ganti dalam (1):", ganti + " = " + fmt(c1), kedua + " = " + fmt(hapusY ? yy : xx)], hasil: true });
      return { langkah: st, x: bul(xx), y: bul(yy), sol: sol };
    }

    W.t1serentak = {
      mula: function (c) {
        if (c.mod === "hapus" || c.mod === "ganti") return { l: 0 };
        var cN = c.c2Nilai, aN = c.a2Nilai || [c.a2];
        var j = cN.indexOf(c.c20 == null ? c.c2 : c.c20), k = aN.indexOf(c.a2);
        return { j: j < 0 ? 0 : j, k: k < 0 ? 0 : k };
      },
      kawalan: function (c) {
        if (c.mod === "hapus" || c.mod === "ganti") {
          var n = langkahAlgebra(c).langkah.length;
          var t = []; for (var i = 0; i < n; i++) t.push(i === 0 ? "asal" : String(i));
          return [{ k: "l", label: "langkah", min: 0, maks: n - 1, teks: t }];
        }
        var kw = [];
        if (c.a2Nilai && c.a2Nilai.length > 1) kw.push({ k: "k", label: "x dalam L2", min: 0, maks: c.a2Nilai.length - 1, teks: c.a2Nilai.map(fmt) });
        kw.push({ k: "j", label: "c dalam L2", min: 0, maks: c.c2Nilai.length - 1, teks: c.c2Nilai.map(fmt) });
        return kw;
      },
      kira: function (c, s) {
        if (c.mod === "hapus" || c.mod === "ganti") {
          var r = langkahAlgebra(c);
          return { x: r.x, y: r.y, langkah: r.langkah.length };
        }
        var a2 = (c.a2Nilai || [c.a2])[s.k || 0], c2 = c.c2Nilai[s.j];
        var hb = hubungan(c.a1, c.b1, c.c1, a2, c.b2, c2);
        hb.a2 = a2; hb.c2 = c2;
        return hb;
      },
      lukis: function (c, s) {
        var i;
        if (c.mod === "hapus" || c.mod === "ganti") {
          var r = langkahAlgebra(c), o = "", n = 0;
          o += teks(8, 20, c.mod === "ganti" ? "Kaedah penggantian" : "Kaedah penghapusan", { saiz: 13, warna: "tinta", tebal: true });
          var y = 44;
          for (i = 0; i <= Math.min(s.l, r.langkah.length - 1); i++) {
            var L = r.langkah[i];
            for (var j = 0; j < L.baris.length; j++) {
              o += teks(8, y, L.baris[j], { saiz: 12, warna: L.warna, tebal: i === s.l && j === L.baris.length - 1 && i > 0, hasil: L.hasil });
              y += 18; n++;
            }
            y += 4;
          }
          var akhir = s.l >= r.langkah.length - 1;
          if (akhir) { o += teks(8, y + 6, "Penyelesaian: x = " + fmt(r.x) + ", y = " + fmt(r.y), { saiz: 13, warna: "hijau", tebal: true, hasil: true }); y += 24; }
          var jum = 44 + r.langkah.reduce(function (t, L) { return t + L.baris.length * 18 + 4; }, 0) + 24;
          return h.svg(jum + 14, o, "Rajah langkah penyelesaian persamaan linear serentak " + pers(c.a1, c.b1, c.c1) + " dan " + pers(c.a2, c.b2, c.c2) + " dengan kaedah " + (c.mod === "ganti" ? "penggantian" : "penghapusan"));
        }
        var q = this.kira(c, s), a2 = q.a2, c2 = q.c2, g = satah(), rows = "", m = 0;
        g += garisPers(c.a1, c.b1, c.c1, "ungu", 3, false);
        g += garisPers(a2, c.b2, c2, "merah", 3, false, q.jenis === "bertindih" ? "6 5" : null);
        var teksHasil;
        if (q.jenis === "unik") {
          if (dalamGrid(q.x, q.y)) g += titik(q.x, q.y, "kuning", true, 6);
          teksHasil = "Bersilang di (" + fmt(q.x) + ", " + fmt(q.y) + ")" + (dalamGrid(q.x, q.y) ? "" : " luar grid");
        } else if (q.jenis === "selari") teksHasil = "Selari: tiada penyelesaian";
        else teksHasil = "Bertindih: tak terhingga";
        rows += baris(m++, "L1: " + pers(c.a1, c.b1, c.c1), { warna: "ungu", tebal: true, saiz: 13 });
        rows += baris(m++, "L2: " + pers(a2, c.b2, c2), { warna: "merah", tebal: true, saiz: 13 });
        rows += baris(m++, teksHasil, { tebal: true, hasil: true });
        return h.svg(tinggiGrid(m), g + rows, "Rajah satah Cartes dengan dua garis lurus " + pers(c.a1, c.b1, c.c1) + " dan " + pers(a2, c.b2, c2) + ". " + teksHasil);
      }
    };
  }
  if (typeof module !== "undefined" && module.exports) module.exports = pasang;
  else if (typeof window !== "undefined" && window.JMI) pasang(window.JMI);
})();

;
/* Widget Tingkatan 1 Bab 7 Ketaksamaan Linear: garis nombor interaktif.
   Satu widget `t1ketaksamaan` dengan empat mod (spec.mod):
   - garis    : gelongsor nilai sempadan dan simbol (>, >=, <, <=); bulatan kosong atau penuh,
                anak panah dan titik yang memenuhi syarat
   - sifat    : dua nombor a < b diubah dengan operasi (tambah, tolak, darab, bahagi, termasuk
                nombor negatif); tanda ketaksamaan dibandingkan sebelum dan selepas
   - uji      : ax + b (simbol) c; gelongsor x menguji nilai, sinar penyelesaian dikira daripada formula
   - serentak : dua ketaksamaan dalam satu pemboleh ubah; sinar 1, sinar 2 dan persilangan
   Semua nombor dikira daripada formula. Unsur jawapan bertanda hasil supaya tersembunyi
   dalam mod cabar. Fail ini didaftarkan oleh interaktif.js (Node: readdirSync widget-*.js;
   pelayar: tag <script> selepas interaktif.js). */
(function () {
  "use strict";
  function pasang(JMI) {
    var h = JMI.h, W = JMI.W, teks = h.teks;
    var X0 = 18, X1 = 242;
    var SIM = [">", "≥", "<", "≤"];

    function fm(n) { n = Math.round(n * 100) / 100; return String(n === 0 ? 0 : n); }
    function skala(lo, hi) { var u = (X1 - X0) / (hi - lo); return function (v) { return X0 + (v - lo) * u; }; }
    function padan(s, v, k) { return s === ">" ? v > k + 1e-9 : s === "≥" ? v >= k - 1e-9 : s === "<" ? v < k - 1e-9 : v <= k + 1e-9; }
    function kanan(s) { return s === ">" || s === "≥"; }
    function tutup(s) { return s === "≥" || s === "≤"; }
    function tandaTerbalik(s) { return s === ">" ? "<" : s === "<" ? ">" : s === "≥" ? "≤" : "≥"; }
    function sekeliling(a, b) { return a < b - 1e-9 ? "<" : a > b + 1e-9 ? ">" : "="; }

    function gar(x1, y1, x2, y2, warna, tebal, hasil, op) {
      return '<line' + (hasil ? ' class="jmi-hasil"' : "") + ' x1="' + h.b1(x1) + '" y1="' + h.b1(y1) + '" x2="' + h.b1(x2) + '" y2="' + h.b1(y2) +
        '" stroke="' + h.w(warna) + '" stroke-width="' + tebal + '" stroke-linecap="round"' + (op ? ' stroke-opacity="' + op + '"' : "") + "></line>";
    }
    function bul(x, y, r, isi, warna, tebal, hasil) {
      return '<circle' + (hasil ? ' class="jmi-hasil"' : "") + ' cx="' + h.b1(x) + '" cy="' + h.b1(y) + '" r="' + r + '" fill="' + (isi ? h.w(isi) : "none") +
        '" stroke="' + h.w(warna) + '" stroke-width="' + tebal + '"></circle>';
    }
    function segi(pts, warna, hasil) {
      return '<polygon' + (hasil ? ' class="jmi-hasil"' : "") + ' points="' + pts.map(function (p) { return h.b1(p[0]) + "," + h.b1(p[1]); }).join(" ") +
        '" fill="' + h.w(warna) + '"></polygon>';
    }

    /* Garis nombor: tanda pada setiap dl, label pada setiap lb (gandaan). */
    function paksi(X, y, lo, hi, dl, lb, labelY) {
      var o = h.garis(X(lo) - 6, y, X(hi) + 6, y, { warna: "tinta3", tebal: 1.5 });
      var n = Math.round((hi - lo) / dl), i, v;
      for (i = 0; i <= n; i++) {
        v = lo + i * dl;
        o += h.garis(X(v), y - 3, X(v), y + 3, { warna: "tinta3", tebal: 1 });
      }
      if (labelY) {
        for (i = 0; i <= n; i++) {
          v = lo + i * dl;
          if (Math.abs(Math.round(v / lb) * lb - v) < 1e-9) o += teks(X(v), labelY, fm(v), { tengah: true, saiz: 11, warna: "tinta3" });
        }
      }
      return o;
    }

    /* Sinar daripada sempadan k ke arah simbol s. Bulatan kosong jika sempadan tidak termasuk. */
    function sinar(X, y, s, k, warna, lo, hi, hasil) {
      var arah = kanan(s), o = "";
      var xk = X(Math.max(lo - 1, Math.min(hi + 1, k)));
      var hujung = arah ? X(hi) + 3 : X(lo) - 3;
      var ada = arah ? k <= hi + 1e-9 : k >= lo - 1e-9;
      if (!ada) return "";
      if (arah ? xk < hujung : xk > hujung) o += gar(xk, y, hujung, y, warna, 6, hasil, 0.4);
      var tip = arah ? hujung + 8 : hujung - 8;
      o += segi([[hujung, y - 6], [tip, y], [hujung, y + 6]], warna, hasil);
      if (k >= lo - 1e-9 && k <= hi + 1e-9) o += bul(xk, y, 6, tutup(s) ? warna : "kertas", warna, 2.5, hasil);
      return o;
    }
    function butir(c) {
      var lo = c.lo != null ? c.lo : -8, hi = c.hi != null ? c.hi : 8, dl = c.dl || 1, lb = c.lb || 2;
      return { lo: lo, hi: hi, dl: dl, lb: lb, X: skala(lo, hi), n: Math.round((hi - lo) / dl) };
    }
    function titikGaris(a, s, k) {
      var out = [], i, v;
      for (i = 0; i <= a.n; i++) { v = a.lo + i * a.dl; if (padan(s, v, k)) out.push(Math.round(v * 1000) / 1000); }
      return out;
    }
    function contoh(a, s, k) {
      var t = titikGaris(a, s, k);
      if (!t.length) return "";
      var dekat = kanan(s) ? t.slice(0, 3) : t.slice(-3).reverse();
      return dekat.map(fm).join(", ") + (t.length > 3 ? ", ..." : "");
    }
    function kotakLegenda(y) {
      var o = bul(16, y - 4, 5, "kertas", "tinta", 2, false) + teks(28, y, "kosong: sempadan tidak termasuk", { saiz: 11, warna: "tinta2" });
      o += bul(16, y + 14, 5, "tinta", "tinta", 2, false) + teks(28, y + 18, "penuh: sempadan termasuk", { saiz: 11, warna: "tinta2" });
      return o;
    }
    function ungkapan(a, b, nama) {
      var kof = a === 1 ? "" : a === -1 ? "-" : fm(a);
      return kof + nama + (b === 0 ? "" : b > 0 ? " + " + fm(b) : " - " + fm(-b));
    }
    function senaraiBulat(a, list) {
      if (!list.length) return "tiada";
      var p = list.slice(0, 5).map(fm).join(", ");
      return p + (list.length > 5 ? ", ..." : "");
    }

    var T = {};

    /* ------------------- mod garis ------------------- */
    T.garis = {
      mula: function (c) { return { k: c.i0 != null ? c.i0 : Math.floor(c.nilai.length / 2), s: c.s0 != null ? c.s0 : 0 }; },
      kawalan: function (c) {
        var sm = c.simbol || [0, 1, 2, 3];
        return [
          { k: "k", label: c.nama || "x", min: 0, maks: c.nilai.length - 1, teks: c.nilai.map(fm) },
          { k: "s", label: "tanda", min: 0, maks: sm.length - 1, teks: sm.map(function (i) { return SIM[i]; }) }
        ];
      },
      kira: function (c, s) {
        var a = butir(c), sm = c.simbol || [0, 1, 2, 3];
        var k = c.nilai[s.k], simbol = SIM[sm[s.s]], t = titikGaris(a, simbol, k);
        return { k: k, simbol: simbol, bilangan: t.length, jumlah: a.n + 1, titik: t, contoh: contoh(a, simbol, k) };
      },
      lukis: function (c, s) {
        var r = this.kira(c, s), a = butir(c), nama = c.nama || "x", y = 78, o = "";
        if (c.tajuk) o += teks(130, 14, c.tajuk, { tengah: true, saiz: 11, warna: "tinta2" });
        o += teks(130, 40, nama + " " + r.simbol + " " + fm(r.k), { tengah: true, saiz: 17, warna: "tinta", tebal: true });
        o += sinar(a.X, y, r.simbol, r.k, "hijau", a.lo, a.hi, true);
        o += paksi(a.X, y, a.lo, a.hi, a.dl, a.lb, y + 22);
        r.titik.forEach(function (v) { o += bul(a.X(v), y, 3.5, "hijau", "kertas", 1, true); });
        o += kotakLegenda(y + 46);
        o += teks(8, y + 90, "Contoh: " + (r.contoh || "tiada"), { saiz: 12, warna: "hijau", tebal: true, hasil: true });
        o += teks(8, y + 108, r.bilangan + " daripada " + r.jumlah + " titik memenuhi", { saiz: 11, warna: "tinta2", hasil: true });
        return h.svg(y + 120, o, "Garis nombor bagi " + nama + " " + r.simbol + " " + fm(r.k) + ", " + r.bilangan + " daripada " + r.jumlah + " titik memenuhi ketaksamaan");
      }
    };

    /* ------------------- mod sifat ------------------- */
    function opNama(op) {
      var n = op[1];
      return op[0] === "+" ? "tambah " + fm(n) : op[0] === "-" ? "tolak " + fm(n) : op[0] === "*" ? "darab " + fm(n) : "bahagi " + fm(n);
    }
    function opLaku(v, op) {
      var n = op[1];
      return op[0] === "+" ? v + n : op[0] === "-" ? v - n : op[0] === "*" ? v * n : v / n;
    }
    T.sifat = {
      mula: function (c) { return { o: c.o0 || 0 }; },
      kawalan: function (c) { return [{ k: "o", label: "operasi", min: 0, maks: c.ops.length - 1, teks: c.ops.map(opNama) }]; },
      kira: function (c, s) {
        var op = c.ops[s.o], a2 = opLaku(c.a, op), b2 = opLaku(c.b, op), sim = sekeliling(a2, b2);
        return { a: c.a, b: c.b, a2: a2, b2: b2, simbol: sim, bertukar: sim !== "<", operasi: opNama(op) };
      },
      lukis: function (c, s) {
        var r = this.kira(c, s), J = c.julat || 12, X = skala(-J, J), lb = c.lb || 4, o = "";
        function baris(y, av, bv, tanda, hasil) {
          var j = paksi(X, y, -J, J, 1, lb, y + 20);
          function lbl(v, nama, warna) {
            var x = Math.max(24, Math.min(236, X(v)));
            return teks(x, y - 12, nama + "=" + fm(v), { tengah: true, saiz: 11, warna: warna, tebal: true, hasil: hasil });
          }
          j += bul(X(av), y, 5.5, "merah", "kertas", 1.5, hasil) + bul(X(bv), y, 5.5, "ungu", "kertas", 1.5, hasil);
          j += lbl(av, "a", "merah") + lbl(bv, "b", "ungu");
          return j;
        }
        o += teks(8, 20, "Asal:  a " + "<" + " b", { saiz: 13, warna: "tinta", tebal: true });
        o += baris(56, r.a, r.b, "<", false);
        o += teks(8, 104, "Kedua-dua belah " + r.operasi, { saiz: 12, warna: "tinta", tebal: true });
        o += teks(8, 122, "Selepas:  " + fm(r.a2) + " " + r.simbol + " " + fm(r.b2), { saiz: 13, warna: "tinta", tebal: true, hasil: true });
        o += baris(158, r.a2, r.b2, r.simbol, true);
        o += teks(8, 196, r.bertukar ? "Tanda BERTUKAR: a " + r.simbol + " b" : "Tanda kekal: a " + r.simbol + " b", { saiz: 13, warna: r.bertukar ? "merah" : "hijau", tebal: true, hasil: true });
        return h.svg(208, o, "Garis nombor bagi a = " + fm(r.a) + " dan b = " + fm(r.b) + " sebelum dan selepas kedua-dua belah " + r.operasi + "; selepas itu a " + r.simbol + " b");
      }
    };

    /* ------------------- mod uji ------------------- */
    T.uji = {
      mula: function (c) { return { x: c.x0 != null ? c.x0 : Math.round(butir(c).n / 2) }; },
      kawalan: function (c) {
        var a = butir(c), t = [], i;
        for (i = 0; i <= a.n; i++) t.push(fm(a.lo + i * a.dl));
        return [{ k: "x", label: c.nama || "x", min: 0, maks: a.n, teks: t }];
      },
      kira: function (c, s) {
        var a = butir(c), x = a.lo + s.x * a.dl, nilai = c.a * x + c.b;
        var sempadan = (c.c - c.b) / c.a, simbolX = c.a > 0 ? c.s : tandaTerbalik(c.s);
        return { x: x, nilai: nilai, betul: padan(c.s, nilai, c.c), sempadan: sempadan, simbolX: simbolX };
      },
      lukis: function (c, s) {
        var r = this.kira(c, s), a = butir(c), nama = c.nama || "x", y = 76, o = "";
        o += teks(130, 26, ungkapan(c.a, c.b, nama) + " " + c.s + " " + fm(c.c), { tengah: true, saiz: 16, warna: "tinta", tebal: true });
        o += sinar(a.X, y, r.simbolX, r.sempadan, "hijau", a.lo, a.hi, true);
        o += paksi(a.X, y, a.lo, a.hi, a.dl, a.lb, y + 22);
        o += bul(a.X(r.x), y, 7, r.betul ? "hijau" : "merah", "kertas", 2, false);
        o += teks(Math.max(24, Math.min(236, a.X(r.x))), y - 14, nama + "=" + fm(r.x), { tengah: true, saiz: 11, warna: "tinta", tebal: true });
        o += teks(8, y + 52, "Bila " + nama + " = " + fm(r.x) + ", ungkapan = " + fm(r.nilai), { saiz: 12, warna: "tinta" });
        o += teks(8, y + 72, fm(r.nilai) + " " + c.s + " " + fm(c.c) + " ?  " + (r.betul ? "BETUL" : "SALAH"), { saiz: 13, warna: r.betul ? "hijau" : "merah", tebal: true });
        o += teks(8, y + 96, "Penyelesaian: " + nama + " " + r.simbolX + " " + fm(r.sempadan), { saiz: 12, warna: "hijau", tebal: true, hasil: true });
        return h.svg(y + 108, o, "Uji nilai " + nama + " = " + fm(r.x) + " dalam ketaksamaan " + ungkapan(c.a, c.b, nama) + " " + c.s + " " + fm(c.c) + ": " + (r.betul ? "betul" : "salah"));
      }
    };

    /* ------------------- mod serentak ------------------- */
    function selesaiSerentak(a, cs) {
      var bawah = null, atas = null;
      cs.forEach(function (q) {
        if (kanan(q.s)) {
          if (bawah === null || q.v > bawah.v + 1e-9 || (Math.abs(q.v - bawah.v) < 1e-9 && !tutup(q.s))) bawah = { v: q.v, tutup: tutup(q.s) };
        } else if (atas === null || q.v < atas.v - 1e-9 || (Math.abs(q.v - atas.v) < 1e-9 && !tutup(q.s))) atas = { v: q.v, tutup: tutup(q.s) };
      });
      var ada = true;
      if (bawah && atas) ada = bawah.v < atas.v - 1e-9 || (Math.abs(bawah.v - atas.v) < 1e-9 && bawah.tutup && atas.tutup);
      var bulat = [], i, v;
      if (ada) for (i = 0; i <= a.n; i++) {
        v = Math.round((a.lo + i * a.dl) * 1000) / 1000;
        if (cs.every(function (q) { return padan(q.s, v, q.v); })) bulat.push(v);
      }
      return { bawah: bawah, atas: atas, ada: ada, bulat: bulat };
    }
    function teksSelesai(nama, r) {
      if (!r.ada) return "tiada penyelesaian";
      if (r.bawah && r.atas) return fm(r.bawah.v) + (r.bawah.tutup ? " ≤ " : " < ") + nama + (r.atas.tutup ? " ≤ " : " < ") + fm(r.atas.v);
      if (r.bawah) return nama + (r.bawah.tutup ? " ≥ " : " > ") + fm(r.bawah.v);
      return nama + (r.atas.tutup ? " ≤ " : " < ") + fm(r.atas.v);
    }
    T.serentak = {
      mula: function (c) { return { p: c.p0 != null ? c.p0 : 0, q: c.q0 != null ? c.q0 : c.q.length - 1 }; },
      kawalan: function (c) {
        return [
          { k: "p", label: "sempadan 1", min: 0, maks: c.p.length - 1, teks: c.p.map(fm) },
          { k: "q", label: "sempadan 2", min: 0, maks: c.q.length - 1, teks: c.q.map(fm) }
        ];
      },
      kira: function (c, s) {
        var a = butir(c), p = c.p[s.p], q = c.q[s.q], r = selesaiSerentak(a, [{ s: c.s1, v: p }, { s: c.s2, v: q }]);
        r.p = p; r.q = q; r.teks = teksSelesai(c.nama || "x", r);
        return r;
      },
      lukis: function (c, s) {
        var r = this.kira(c, s), a = butir(c), nama = c.nama || "x", o = "", y1 = 62, y2 = 100, y3 = 146;
        o += teks(130, 22, nama + " " + c.s1 + " " + fm(r.p) + "   dan   " + nama + " " + c.s2 + " " + fm(r.q), { tengah: true, saiz: 14, warna: "tinta", tebal: true });
        function nombor(v, y, warna) {
          return teks(Math.max(16, Math.min(244, a.X(v))), y - 12, fm(v), { tengah: true, saiz: 11, warna: warna, tebal: true });
        }
        o += paksi(a.X, y1, a.lo, a.hi, a.dl, a.lb, 0) + sinar(a.X, y1, c.s1, r.p, "hijau", a.lo, a.hi, false) + nombor(r.p, y1, "hijau");
        o += paksi(a.X, y2, a.lo, a.hi, a.dl, a.lb, 0) + sinar(a.X, y2, c.s2, r.q, "ungu", a.lo, a.hi, false) + nombor(r.q, y2, "ungu");
        o += paksi(a.X, y3, a.lo, a.hi, a.dl, a.lb, y3 + 20);
        if (r.ada) {
          var lo3 = r.bawah ? r.bawah.v : a.lo - 1, hi3 = r.atas ? r.atas.v : a.hi + 1;
          var xa = a.X(Math.max(a.lo - 1, lo3)), xb = a.X(Math.min(a.hi + 1, hi3));
          o += gar(xa, y3, xb, y3, "kuning", 7, true, 0.55);
          if (r.bawah) o += bul(a.X(r.bawah.v), y3, 6, r.bawah.tutup ? "kuning" : "kertas", "kuning", 2.5, true);
          else o += segi([[X0 - 3, y3 - 6], [X0 - 11, y3], [X0 - 3, y3 + 6]], "kuning", true);
          if (r.atas) o += bul(a.X(r.atas.v), y3, 6, r.atas.tutup ? "kuning" : "kertas", "kuning", 2.5, true);
          else o += segi([[X1 + 3, y3 - 6], [X1 + 11, y3], [X1 + 3, y3 + 6]], "kuning", true);
        }
        o += teks(8, y3 + 46, "Penyelesaian: " + r.teks, { saiz: 12, warna: r.ada ? "tinta" : "merah", tebal: true, hasil: true });
        o += teks(8, y3 + 64, "Nombor bulat: " + senaraiBulat(a, r.bulat), { saiz: 11, warna: "tinta2", hasil: true });
        return h.svg(y3 + 76, o, "Dua ketaksamaan serentak " + nama + " " + c.s1 + " " + fm(r.p) + " dan " + nama + " " + c.s2 + " " + fm(r.q) + " pada garis nombor; penyelesaian " + r.teks);
      }
    };

    /* ------------------- daftar widget ------------------- */
    W.t1ketaksamaan = {
      mula: function (c) { return T[c.mod].mula(c); },
      kawalan: function (c) { return T[c.mod].kawalan(c); },
      kira: function (c, s) { return T[c.mod].kira(c, s); },
      lukis: function (c, s) { return T[c.mod].lukis.call(T[c.mod], c, s); }
    };
  }
  if (typeof module !== "undefined") module.exports = pasang; else pasang(window.JMI);
})();

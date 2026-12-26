/* Pembantu sumber KP2027 Tingkatan 1 (empat Tahap Penguasaan).
   Fail bermula dengan "_" tidak dibina sebagai bab.
   Jawapan betul sentiasa ditulis pada indeks 0; bina.js mengagihkannya. */
const path = require("path");
/* bina.js memusing pilihan di dalam objek asal, jadi bab KSSM mesti dimuat
   SEGAR; kalau tidak, hasil binaan bergantung pada urutan bab dibina. */
function segar(id){
  const f = path.join(__dirname, id + ".js"), k = require.resolve(f), lama = require.cache[k];
  delete require.cache[k];
  const b = require(f); /* modul dinilai semula, jadi objeknya baharu; kira() dikekalkan */
  delete require.cache[k];
  if(lama) require.cache[k] = lama;
  return b;
}
/* Soalan KSSM yang masih dalam skop Dokumen Kurikulum. i = 1-8, 9 = bos. */
const A = (id, h, i, tampal) => { const a = segar(id).aras[h-1], q = Object.assign(i === 9 ? a.bos : a.soalan[i-1], tampal || {});
  /* Tugasan bertulis KSSM (TP6) menjadi tugasan TP4 dalam KP2027 */
  ["t","u","arahan"].forEach(k => { if(q[k]) q[k] = q[k].replace(/\bTP6\b/g, "TP4"); });
  Object.defineProperty(q, "_l", { value: a.lampiran || "" }); return q; };
const L = (id, k, kapsyen) => { const s = segar(id).lampiran[k]; if(!s) throw new Error(id + " tiada lampiran " + k); return s; };
const P = (t, betul, salah, u) => ({ j:"pilih", t, p:[betul].concat(salah), b:0, u });
const B = (t, betul, salah, u) => ({ j:"banyak", t, p:betul.concat(salah), b:betul.map((_, i) => i), u });
const S = (t, urutan, u) => ({ j:"susun", t, p:urutan.slice(), b:urutan.map((_, i) => i), u });
const N = (t, b, suf, u, tol) => ({ j:"nombor", t, b, tol: tol || 0.01, suf: suf || "", u });
const X = (t, arahan, u) => ({ j:"buka", t, arahan, u });
/* Soalan "Rajah 1" yang dipinjam mesti berada pada hentian yang memakai rajah asalnya. */
const H = (n, tempat, sk, lampiran, kad, bosKad, item) => { if(item.length !== 9) throw new Error(`H${n}: ${item.length} item`);
  item.forEach((q, k) => { if(/(Rajah|Petikan|Figure|Text) \d|jadual/i.test(q.t) && q._l !== undefined && q._l !== (lampiran || "")) throw new Error(`H${n} item ${k+1}: rujuk lampiran "${q._l}" tetapi hentian guna "${lampiran}": ${q.t.slice(0,60)}`); });
  return Object.assign({ n, tempat, sk }, lampiran ? { lampiran } : {}, {
  kadNama:kad[1], kadEm:kad[0], kadFakta:kad[2], bosKadNama:bosKad[1], bosKadEm:bosKad[0], bosKadFakta:bosKad[2],
  soalan:item.slice(0, 8), bos:item[8] }); };
const T = (kepala, baris, nota) => '<div class="scrollx"><table class="datatable"><thead><tr>' + kepala.map(x => "<th>" + x + "</th>").join("") +
  "</tr></thead><tbody>" + baris.map(r => "<tr>" + r.map(x => "<td>" + x + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>" +
  (nota ? '<p class="qnote">' + nota + "</p>" : "");
const U = (a, b, c, d) => ({
  "1":`{n} dapat ${a}. {n} digalakkan membuat latihan tambahan supaya dapat menerangkannya dengan ayat sendiri.`,
  "2":`{n} dapat ${b}. {n} seterusnya boleh mencuba tugasan yang menggunakan pengetahuan ini dalam situasi sebenar.`,
  "3":`{n} dapat ${c} dengan betul. {n} digalakkan mengaitkannya dengan masalah di rumah, sekolah atau komuniti.`,
  "4":`{n} dapat ${d}. {n} boleh membimbing rakan dan berkongsi hasil kerjanya di dalam kelas.`,
  "tiada":`{n} belum menunjukkan bukti penguasaan yang mencukupi bagi bidang pembelajaran ini. Bimbingan tambahan dan latihan asas akan diberikan.` });
module.exports = { A, L, P, B, S, N, X, H, T, U, segar };

/* Widget bab KP2027 = gabungan widget KSSM yang rajahnya dipinjam (sumber/m1b2N.js melalui _kp.js).
   App memuat widget-<id>.js bagi bab yang dibuka sahaja. Dipanggil oleh bina.js. */
const fs = require("fs"), path = require("path"), akar = path.join(__dirname, "..");
const PETA = { m1b21:["m1b1","m1b3"], m1b22:["m1b2"], m1b23:["m1b4"], m1b24:["m1b5"], m1b25:["m1b6","m1b7"], m1b26:["m1b8"], m1b27:["m1b9","m1b13"], m1b28:["m1b12"] };
function bina(){ for(const id in PETA){
  const isi = "/* DIJANA oleh tools/bina-widget-kp.js. Jangan sunting. */\n" + PETA[id].map(a => fs.readFileSync(path.join(akar, "widget-" + a + ".js"), "utf8")).join("\n;\n");
  const f = path.join(akar, "widget-" + id + ".js"); if(!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== isi) fs.writeFileSync(f, isi, "utf8"); } }
module.exports = { bina }; if(require.main === module) bina();

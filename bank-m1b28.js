/* Bank soalan — Matematik Ting. 1 KP2027 · Bab 8 Pengendalian Data.
   DIJANA. Jangan sunting fail ini terus; sunting sumber/m1b28.js
   kemudian jalankan: node bina.js m1b28

   Standard Prestasi disalin kata demi kata daripada Dokumen Kurikulum KP2027 Matematik
   Tingkatan 1, Bahagian Pembangunan Kurikulum.
*/
window.BANK = window.BANK || {};
window.BANK["m1b28"] =
{
 "id": "m1b28",
 "tingkatan": 1,
 "kod": "8.0 Pengendalian Data",
 "tajuk": "Detektif Data 2027",
 "subtajuk": "Matematik Ting. 1 KP2027 · Bab 8 Pengendalian Data",
 "spi": [
  "Murid boleh menyatakan pengelasan data dan ciri perwakilan data.",
  "Murid boleh mengumpul data dan membina jadual kekerapan.",
  "Murid boleh melengkapkan perwakilan data dan menganalisis pelbagai perwakilan data.",
  "Murid boleh mentafsir maklumat daripada pelbagai perwakilan data dan seterusnya membentangkan hasil dapatan."
 ],
 "kko": [
  "Tahu",
  "Faham",
  "Buat",
  "Amal"
 ],
 "kurikulum": "KP2027",
 "ulasan": {
  "1": "{n} dapat mengelaskan data dan menyatakan ciri perwakilan data. {n} digalakkan membuat latihan tambahan supaya dapat menerangkannya dengan ayat sendiri.",
  "2": "{n} dapat mengumpul data dan membina jadual kekerapan. {n} seterusnya boleh mencuba tugasan yang menggunakan pengetahuan ini dalam situasi sebenar.",
  "3": "{n} dapat melengkapkan dan menganalisis carta palang, carta pai dan perwakilan data yang lain dengan betul. {n} digalakkan mengaitkannya dengan masalah di rumah, sekolah atau komuniti.",
  "4": "{n} dapat mentafsir data sebenar dan membentangkan hasil dapatan dengan jujur. {n} boleh membimbing rakan dan berkongsi hasil kerjanya di dalam kelas.",
  "tiada": "{n} belum menunjukkan bukti penguasaan yang mencukupi bagi bidang pembelajaran ini. Bimbingan tambahan dan latihan asas akan diberikan."
 },
 "lampiran": {
  "jen1": "<figure class=\"figure jmi\" data-w=\"t1data\" data-c=\"{&quot;jenis&quot;:&quot;interaktif&quot;,&quot;w&quot;:&quot;t1data&quot;,&quot;kapsyen&quot;:&quot;Rajah 1 · Pilih satu data dengan gelongsor. Kotak yang menyala menunjukkan jenis data itu.&quot;,&quot;alt&quot;:&quot;Rajah interaktif pokok jenis data; gelongsor memilih satu pemboleh ubah dan menyalakan kotak jenisnya iaitu kategori, numerik diskret atau numerik selanjar&quot;,&quot;mod&quot;:&quot;jenis&quot;,&quot;i&quot;:0,&quot;senarai&quot;:[[&quot;Warna&quot;,&quot;Warna baju sukan kegemaran&quot;,&quot;k&quot;,&quot;Contoh: merah, biru, hijau&quot;],[&quot;Adik-beradik&quot;,&quot;Bilangan adik-beradik murid&quot;,&quot;d&quot;,&quot;Contoh: 0, 1, 2, 3&quot;],[&quot;Tinggi&quot;,&quot;Tinggi murid (cm)&quot;,&quot;l&quot;,&quot;Contoh: 152.5 cm&quot;],[&quot;Sukan&quot;,&quot;Jenis sukan kegemaran&quot;,&quot;k&quot;,&quot;Contoh: bola, renang, lari&quot;],[&quot;Buku&quot;,&quot;Bilangan buku dibaca sebulan&quot;,&quot;d&quot;,&quot;Contoh: 0, 1, 2, 3, 4&quot;],[&quot;Berat beg&quot;,&quot;Jisim beg sekolah (kg)&quot;,&quot;l&quot;,&quot;Contoh: 3.4 kg&quot;]]}\"><div class=\"jmi-svg\"><svg viewBox=\"0 0 260 212\" role=\"img\" aria-label=\"Rajah pokok jenis data: kategori atau numerik, dan numerik terbahagi kepada diskret dan selanjar. Pemboleh ubah dipilih ialah Warna baju sukan kegemaran\"><text x=\"130\" y=\"18\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">Warna baju sukan kegemaran</text><text x=\"130\" y=\"36\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">Contoh: merah, biru, hijau</text><line x1=\"130\" y1=\"46\" x2=\"68\" y2=\"62\" stroke=\"var(--line2)\" stroke-width=\"1.5\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"46\" x2=\"192\" y2=\"62\" stroke=\"var(--line2)\" stroke-width=\"1.5\" stroke-linecap=\"round\"></line><rect x=\"10\" y=\"62\" width=\"116\" height=\"26\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line2)\" stroke-width=\"1.2\"></rect><rect class=\"jmi-hasil\" x=\"10\" y=\"62\" width=\"116\" height=\"26\" rx=\"6\" fill=\"var(--amber-soft)\" stroke=\"var(--amber)\" stroke-width=\"2.4\"></rect><text x=\"68\" y=\"79\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">Kategori</text><rect x=\"134\" y=\"62\" width=\"116\" height=\"26\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line2)\" stroke-width=\"1.2\"></rect><text x=\"192\" y=\"79\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">Numerik</text><line x1=\"192\" y1=\"88\" x2=\"160\" y2=\"112\" stroke=\"var(--line2)\" stroke-width=\"1.5\" stroke-linecap=\"round\"></line><line x1=\"192\" y1=\"88\" x2=\"224\" y2=\"112\" stroke=\"var(--line2)\" stroke-width=\"1.5\" stroke-linecap=\"round\"></line><rect x=\"132\" y=\"112\" width=\"58\" height=\"26\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line2)\" stroke-width=\"1.2\"></rect><text x=\"161\" y=\"129\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">Diskret</text><rect x=\"196\" y=\"112\" width=\"58\" height=\"26\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line2)\" stroke-width=\"1.2\"></rect><text x=\"225\" y=\"129\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">Selanjar</text><text x=\"8\" y=\"166\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink2)\">Jenis data:</text><text class=\"jmi-hasil\" x=\"98\" y=\"166\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--arteri)\" font-weight=\"700\">kategori</text><text class=\"jmi-hasil\" x=\"8\" y=\"184\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" font-weight=\"700\">Nama atau kelas, bukan nombor.</text><text class=\"jmi-hasil\" x=\"8\" y=\"200\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\">Tiada nilai pertengahan.</text></svg></div><figcaption>Rajah 1 · Pilih satu data dengan gelongsor. Kotak yang menyala menunjukkan jenis data itu.</figcaption></figure>",
  "tit1": "<figure class=\"figure jmi\" data-w=\"t1data\" data-c=\"{&quot;jenis&quot;:&quot;interaktif&quot;,&quot;w&quot;:&quot;t1data&quot;,&quot;kapsyen&quot;:&quot;Rajah 1 · Markah kuiz 15 murid. Tolak gelongsor data untuk menambah satu titik demi satu titik dan lihat jadual kekerapan.&quot;,&quot;alt&quot;:&quot;Rajah interaktif plot titik dan jadual kekerapan bagi markah kuiz 15 murid dari 2 hingga 5; gelongsor menambah data satu demi satu&quot;,&quot;mod&quot;:&quot;titik&quot;,&quot;data&quot;:[3,5,4,3,2,5,4,3,4,3,5,3,2,4,3],&quot;n&quot;:6,&quot;nama&quot;:&quot;Markah&quot;,&quot;tajuk&quot;:&quot;markah kuiz 15 murid&quot;}\"><div class=\"jmi-svg\"><svg viewBox=\"0 0 260 170\" role=\"img\" aria-label=\"Rajah plot titik dan jadual kekerapan bagi 6 data pertama markah kuiz 15 murid, nilai 2 hingga 5\"><text x=\"8\" y=\"16\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"13\" fill=\"var(--ink)\" font-weight=\"700\">Data ke-6: 5</text><line x1=\"40\" y1=\"106\" x2=\"252\" y2=\"106\" stroke=\"var(--ink3)\" stroke-width=\"1.8\" stroke-linecap=\"round\"></line><line x1=\"66.5\" y1=\"106\" x2=\"66.5\" y2=\"110\" stroke=\"var(--ink3)\" stroke-width=\"1.2\" stroke-linecap=\"round\"></line><text x=\"66.5\" y=\"123\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">2</text><text class=\"jmi-hasil\" x=\"66.5\" y=\"141\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--arteri)\" text-anchor=\"middle\" font-weight=\"700\">1</text><line x1=\"119.5\" y1=\"106\" x2=\"119.5\" y2=\"110\" stroke=\"var(--ink3)\" stroke-width=\"1.2\" stroke-linecap=\"round\"></line><text x=\"119.5\" y=\"123\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">3</text><text class=\"jmi-hasil\" x=\"119.5\" y=\"141\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--arteri)\" text-anchor=\"middle\" font-weight=\"700\">2</text><line x1=\"172.5\" y1=\"106\" x2=\"172.5\" y2=\"110\" stroke=\"var(--ink3)\" stroke-width=\"1.2\" stroke-linecap=\"round\"></line><text x=\"172.5\" y=\"123\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">4</text><text class=\"jmi-hasil\" x=\"172.5\" y=\"141\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--arteri)\" text-anchor=\"middle\" font-weight=\"700\">1</text><line x1=\"225.5\" y1=\"106\" x2=\"225.5\" y2=\"110\" stroke=\"var(--ink3)\" stroke-width=\"1.2\" stroke-linecap=\"round\"></line><text x=\"225.5\" y=\"123\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">5</text><text class=\"jmi-hasil\" x=\"225.5\" y=\"141\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--arteri)\" text-anchor=\"middle\" font-weight=\"700\">2</text><circle cx=\"119.5\" cy=\"99\" r=\"4.5\" fill=\"var(--teal)\" stroke=\"var(--surface)\" stroke-width=\"1\"></circle><circle cx=\"225.5\" cy=\"99\" r=\"4.5\" fill=\"var(--teal)\" stroke=\"var(--surface)\" stroke-width=\"1\"></circle><circle cx=\"172.5\" cy=\"99\" r=\"4.5\" fill=\"var(--teal)\" stroke=\"var(--surface)\" stroke-width=\"1\"></circle><circle cx=\"119.5\" cy=\"88\" r=\"4.5\" fill=\"var(--teal)\" stroke=\"var(--surface)\" stroke-width=\"1\"></circle><circle cx=\"66.5\" cy=\"99\" r=\"4.5\" fill=\"var(--teal)\" stroke=\"var(--surface)\" stroke-width=\"1\"></circle><circle cx=\"225.5\" cy=\"88\" r=\"4.5\" fill=\"var(--arteri)\" stroke=\"var(--surface)\" stroke-width=\"1\"></circle><text x=\"8\" y=\"123\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\">Markah</text><text x=\"8\" y=\"141\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink2)\" font-weight=\"700\">f</text><text class=\"jmi-hasil\" x=\"8\" y=\"161\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" font-weight=\"700\">Jumlah f = 6</text></svg></div><figcaption>Rajah 1 · Markah kuiz 15 murid. Tolak gelongsor data untuk menambah satu titik demi satu titik dan lihat jadual kekerapan.</figcaption></figure>",
  "pal1": "<figure class=\"figure jmi\" data-w=\"t1data\" data-c=\"{&quot;jenis&quot;:&quot;interaktif&quot;,&quot;w&quot;:&quot;t1data&quot;,&quot;kapsyen&quot;:&quot;Rajah 1 · Sukan kegemaran 40 murid. Pilih kategori, dan tukar antara carta palang dengan carta pai.&quot;,&quot;alt&quot;:&quot;Rajah interaktif carta palang dan carta pai bagi sukan kegemaran 40 murid; gelongsor memilih kategori dan menukar paparan&quot;,&quot;mod&quot;:&quot;palang&quot;,&quot;data&quot;:[[&quot;Bola&quot;,12],[&quot;Renang&quot;,8],[&quot;Lari&quot;,6],[&quot;Silat&quot;,4],[&quot;Tenis&quot;,10]],&quot;ymaks&quot;:12,&quot;tajuk&quot;:&quot;sukan kegemaran 40 murid&quot;}\"><div class=\"jmi-svg\"><svg viewBox=\"0 0 260 250\" role=\"img\" aria-label=\"Rajah data sukan kegemaran 40 murid dipaparkan sebagai carta palang; kategori dipilih ialah Bola dengan kekerapan 12 daripada 40\"><line x1=\"38\" y1=\"150\" x2=\"252\" y2=\"150\" stroke=\"var(--line)\" stroke-width=\"0.8\" stroke-linecap=\"round\"></line><text x=\"33\" y=\"154\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"end\">0</text><line x1=\"38\" y1=\"121\" x2=\"252\" y2=\"121\" stroke=\"var(--line)\" stroke-width=\"0.8\" stroke-linecap=\"round\"></line><text x=\"33\" y=\"125\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"end\">3</text><line x1=\"38\" y1=\"92\" x2=\"252\" y2=\"92\" stroke=\"var(--line)\" stroke-width=\"0.8\" stroke-linecap=\"round\"></line><text x=\"33\" y=\"96\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"end\">6</text><line x1=\"38\" y1=\"63\" x2=\"252\" y2=\"63\" stroke=\"var(--line)\" stroke-width=\"0.8\" stroke-linecap=\"round\"></line><text x=\"33\" y=\"67\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"end\">9</text><line x1=\"38\" y1=\"34\" x2=\"252\" y2=\"34\" stroke=\"var(--line)\" stroke-width=\"0.8\" stroke-linecap=\"round\"></line><text x=\"33\" y=\"38\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"end\">12</text><line x1=\"38\" y1=\"34\" x2=\"38\" y2=\"150\" stroke=\"var(--ink3)\" stroke-width=\"1.6\" stroke-linecap=\"round\"></line><line x1=\"38\" y1=\"150\" x2=\"252\" y2=\"150\" stroke=\"var(--ink3)\" stroke-width=\"1.6\" stroke-linecap=\"round\"></line><rect x=\"46.6\" y=\"34\" width=\"25.7\" height=\"116\" rx=\"2\" fill=\"var(--amber)\" stroke=\"var(--ink)\" stroke-width=\"2\"></rect><text x=\"59.4\" y=\"165\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">Bola</text><text x=\"59.4\" y=\"29\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"700\">12</text><rect x=\"89.4\" y=\"72.7\" width=\"25.7\" height=\"77.3\" rx=\"2\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.2\"></rect><text x=\"102.2\" y=\"165\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">Renang</text><rect x=\"132.2\" y=\"92\" width=\"25.7\" height=\"58\" rx=\"2\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.2\"></rect><text x=\"145\" y=\"165\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">Lari</text><rect x=\"175\" y=\"111.3\" width=\"25.7\" height=\"38.7\" rx=\"2\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.2\"></rect><text x=\"187.8\" y=\"165\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">Silat</text><rect x=\"217.8\" y=\"53.3\" width=\"25.7\" height=\"96.7\" rx=\"2\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.2\"></rect><text x=\"230.6\" y=\"165\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">Tenis</text><text x=\"8\" y=\"22\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink2)\" font-weight=\"700\">f</text><text x=\"8\" y=\"190\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" font-weight=\"700\">Bola: f = 12</text><text x=\"8\" y=\"206\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\">Jumlah f = 40</text><text class=\"jmi-hasil\" x=\"8\" y=\"222\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--arteri)\" font-weight=\"700\">Sudut = 12/40 × 360° = 108°</text><text class=\"jmi-hasil\" x=\"8\" y=\"238\" xml:space=\"preserve\" style=\"white-space:pre\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--vena)\" font-weight=\"700\">Peratus = 30%</text></svg></div><figcaption>Rajah 1 · Sukan kegemaran 40 murid. Pilih kategori, dan tukar antara carta palang dengan carta pai.</figcaption></figure>",
  "jalan": "<div class=\"scrollx\"><table class=\"datatable\"><thead><tr><th>Bulan</th><th>Jan</th><th>Feb</th><th>Mac</th><th>Apr</th><th>Mei</th></tr></thead><tbody><tr><td>Kemalangan di hadapan sekolah</td><td>8</td><td>7</td><td>3</td><td>2</td><td>2</td></tr><tr><td>Murid memakai topi keledar (%)</td><td>60</td><td>65</td><td>80</td><td>90</td><td>92</td></tr></tbody></table></div><p class=\"qnote\">Bonggol laju dan kempen topi keledar bermula pada awal bulan Mac. Data rekaan bagi Pendidikan Keselamatan Jalan Raya.</p>"
 },
 "aras": [
  {
   "n": 1,
   "tempat": "Bilik Berita",
   "sk": "8.1 Pengelasan data dan ciri perwakilan",
   "lampiran": "jen1",
   "kadNama": "Data Kategori",
   "kadEm": "🗂️",
   "kadFakta": "Warna kegemaran dan jenis kenderaan ialah data kategori.",
   "bosKadNama": "Pilih Carta",
   "bosKadEm": "📊",
   "bosKadFakta": "Setiap jenis carta sesuai untuk tujuan yang berlainan.",
   "soalan": [
    {
     "j": "pilih",
     "t": "Warna kegemaran murid ialah data:",
     "p": [
      "Kategori",
      "Numerik diskret",
      "Numerik selanjar",
      "Numerik sahaja"
     ],
     "b": 0,
     "u": "Warna ialah nama, bukan nombor. Data seperti ini dipanggil data kategori."
    },
    {
     "j": "pilih",
     "t": "Yang manakah soalan statistik?",
     "p": [
      "Berapakah hasil tambah 5 dan 7 dalam soalan ini?",
      "Berapa buku murid Tingkatan 1 kita baca sebulan?",
      "Berapakah bilangan hari dalam bulan Mac tahun ini?",
      "Berapakah luas segi empat sama bersisi 4 cm ini?"
     ],
     "b": 1,
     "u": "Soalan statistik boleh dijawab dengan mengumpul data, dan jawapannya berbeza-beza antara murid."
    },
    {
     "j": "pilih",
     "t": "Awak menjatuhkan bola dari tiga ketinggian dan mengukur ketinggian lantunan. Kaedah pengumpulan data ini ialah:",
     "p": [
      "Tinjauan",
      "Temu bual",
      "Eksperimen",
      "Pemerhatian"
     ],
     "b": 2,
     "u": "Mengubah keadaan dengan sengaja dan mengukur hasilnya ialah eksperimen."
    },
    {
     "j": "pilih",
     "t": "Dalam Rajah 1, pilih 'Adik-beradik'. Data itu dikelaskan sebagai:",
     "p": [
      "Numerik selanjar",
      "Kategori",
      "Kategori diskret",
      "Numerik diskret"
     ],
     "b": 3,
     "u": "Bilangan adik-beradik ialah nombor bulat yang dikira, jadi ia numerik diskret."
    },
    {
     "j": "pilih",
     "t": "Carta yang paling sesuai untuk menunjukkan perubahan suhu sepanjang seminggu ialah:",
     "p": [
      "Graf garis",
      "Carta pai",
      "Plot batang-dan-daun",
      "Carta palang bertindan"
     ],
     "b": 0,
     "u": "Graf garis menunjukkan perubahan mengikut masa."
    },
    {
     "j": "pilih",
     "t": "Carta palang berkelompok sesuai digunakan untuk:",
     "p": [
      "Menunjukkan sudut bagi setiap kategori data",
      "Membanding dua set data bagi kategori yang sama",
      "Menyenaraikan setiap nilai data asal satu demi satu",
      "Menunjukkan satu set data yang berubah setiap saat"
     ],
     "b": 1,
     "u": "Palang diletakkan bersebelahan, contohnya murid lelaki dan perempuan bagi setiap sukan."
    },
    {
     "j": "pilih",
     "t": "Graf sebar digunakan untuk melihat:",
     "p": [
      "Pecahan setiap kategori",
      "Senarai soalan tinjauan",
      "Kaitan antara dua pemboleh ubah",
      "Purata satu set data sahaja"
     ],
     "b": 2,
     "u": "Contohnya, kaitan antara masa mengulang kaji dengan markah ujian."
    },
    {
     "j": "susun",
     "t": "Susun langkah inkuiri statistik daripada awal hingga akhir.",
     "p": [
      "Kemukakan soalan dan kumpul data",
      "Susun data ke dalam jadual",
      "Wakilkan data dengan carta atau graf",
      "Analisis dan tafsir data",
      "Sampaikan hasil dan kesimpulan"
     ],
     "b": [
      0,
      1,
      2,
      3,
      4
     ],
     "u": "Mulakan dengan soalan, kumpul dan susun data, wakilkan, tafsir, kemudian sampaikan hasil."
    }
   ],
   "bos": {
    "j": "banyak",
    "t": "Pilih SEMUA data yang bersifat numerik.",
    "p": [
     "Jisim beg sekolah",
     "Bilangan adik-beradik",
     "Warna mata murid",
     "Bilangan pen dalam kotak pensel",
     "Jenis sukan kegemaran",
     "Tinggi badan murid"
    ],
    "b": [
     0,
     1,
     3,
     5
    ],
    "u": "Jisim beg, bilangan adik-beradik, bilangan pen dan tinggi ialah nombor. Warna mata dan jenis sukan ialah kategori."
   }
  },
  {
   "n": 2,
   "tempat": "Pusat Tinjauan",
   "sk": "8.1 Mengumpul data dan membina jadual kekerapan",
   "lampiran": "tit1",
   "kadNama": "Kekerapan",
   "kadEm": "📝",
   "kadFakta": "Kekerapan ialah bilangan kali sesuatu nilai atau kategori muncul.",
   "bosKadNama": "Tinjauan Baik",
   "bosKadEm": "🔎",
   "bosKadFakta": "Soalan tinjauan yang baik tidak mengarahkan orang kepada satu jawapan.",
   "soalan": [
    {
     "j": "nombor",
     "t": "Dalam Rajah 1, gelongsor data hingga 15. Berapakah kekerapan markah 3?",
     "b": 6,
     "tol": 0.001000000001,
     "u": "Titik pada markah 3 ialah 6, jadi f = 6."
    },
    {
     "j": "nombor",
     "t": "Dalam Rajah 1, gelongsor data hingga 15. Berapakah kekerapan markah 5?",
     "b": 3,
     "tol": 0.001000000001,
     "u": "Markah 5 muncul 3 kali, jadi f = 3."
    },
    {
     "j": "nombor",
     "t": "Dalam Rajah 1, gelongsor data hingga 15. Berapakah jumlah kekerapan?",
     "b": 15,
     "tol": 0.001000000001,
     "u": "Jumlah kekerapan sama dengan bilangan data, iaitu 15 murid."
    },
    {
     "j": "pilih",
     "t": "Dalam Rajah 1 (15 data), markah manakah mempunyai titik paling banyak?",
     "p": [
      "4",
      "5",
      "2",
      "3"
     ],
     "b": 3,
     "u": "Markah 3 ada 6 titik, lebih banyak daripada markah lain."
    },
    {
     "j": "nombor",
     "t": "Dalam Rajah 1 (15 data), berapakah bilangan murid yang mendapat markah kurang daripada 4?",
     "b": 8,
     "tol": 0.001000000001,
     "u": "Markah 2 ada 2 murid dan markah 3 ada 6 murid. 2 + 6 = 8 murid."
    },
    {
     "j": "pilih",
     "t": "Dalam satu jadual kekerapan, f bagi markah 2, 3 dan 4 ialah 2, 6 dan 4. Jumlah kekerapan ialah 15. Berapakah f bagi markah 5?",
     "p": [
      "3",
      "4",
      "5",
      "2"
     ],
     "b": 0,
     "u": "15 − 2 − 6 − 4 = 3."
    },
    {
     "j": "pilih",
     "t": "Setiap titik dalam plot titik mewakili:",
     "p": [
      "Satu kategori",
      "Satu data",
      "Satu selang kelas",
      "Jumlah kekerapan"
     ],
     "b": 1,
     "u": "Satu titik ialah satu data, contohnya markah seorang murid."
    },
    {
     "j": "nombor",
     "t": "Data warna kasut 12 murid: hitam, putih, hitam, hitam, biru, putih, hitam, hitam, putih, biru, hitam, putih. Berapakah kekerapan bagi warna hitam?",
     "b": 6,
     "tol": 0.001000000001,
     "suf": "",
     "u": "Buat gundalan bagi setiap warna. Hitam muncul 6 kali, putih 4 kali dan biru 2 kali. Jumlahnya 12."
    }
   ],
   "bos": {
    "j": "nombor",
    "t": "Dalam Rajah 1 (15 data), 3 murid lagi mendapat markah 4. Berapakah kekerapan markah 4 sekarang?",
    "b": 7,
    "tol": 0.001000000001,
    "u": "Kekerapan asal markah 4 ialah 4. Tambah 3 murid, jadi 4 + 3 = 7."
   }
  },
  {
   "n": 3,
   "tempat": "Arena Sukan",
   "sk": "8.1 Melengkapkan dan menganalisis perwakilan data",
   "lampiran": "pal1",
   "kadNama": "Carta Pai",
   "kadEm": "🥧",
   "kadFakta": "Jumlah semua sudut sektor dalam carta pai ialah 360°.",
   "bosKadNama": "Histogram",
   "bosKadEm": "📈",
   "bosKadFakta": "Palang histogram bersentuhan kerana kelas datanya bersambung.",
   "soalan": [
    {
     "j": "nombor",
     "t": "Dalam Rajah 1, berapakah jumlah kekerapan semua sukan?",
     "b": 40,
     "tol": 0.001000000001,
     "u": "Jumlah kekerapan = jumlah semua palang. 12 + 8 + 6 + 4 + 10 = 40 murid."
    },
    {
     "j": "nombor",
     "t": "Dalam Rajah 1, tukar kepada carta pai dan pilih Renang. Berapakah sudut sektor Renang (darjah)?",
     "b": 72,
     "tol": 0.001000000001,
     "suf": "°",
     "u": "Guna sudut = f ÷ jumlah f × 360°. Ganti: 8 ÷ 40 × 360° = 72°."
    },
    {
     "j": "nombor",
     "t": "Dalam Rajah 1, pilih Lari. Berapakah peratus murid yang memilih Lari?",
     "b": 15,
     "tol": 0.001000000001,
     "suf": "%",
     "u": "Guna peratus = f ÷ jumlah f × 100%. Ganti: 6 ÷ 40 × 100% = 15%."
    },
    {
     "j": "pilih",
     "t": "Sukan Silat mempunyai kekerapan 4 daripada 40 murid. Berapakah sudut sektornya dalam carta pai?",
     "p": [
      "40°",
      "4°",
      "36°",
      "90°"
     ],
     "b": 2,
     "u": "Guna sudut = f ÷ jumlah f × 360°. Ganti: 4 ÷ 40 × 360° = 36°."
    },
    {
     "j": "pilih",
     "t": "Dalam carta pai, sudut sektor bagi sesuatu kategori dikira dengan:",
     "p": [
      "f × jumlah f ÷ 360°",
      "f ÷ 360° × jumlah f",
      "jumlah f ÷ f × 360°",
      "f ÷ jumlah f × 360°"
     ],
     "b": 3,
     "u": "Bahagian kategori ialah f ÷ jumlah f. Darabkan dengan 360° untuk mendapat sudut."
    },
    {
     "j": "pilih",
     "t": "Dalam plot batang-dan-daun, '4 | 1' bermaksud:",
     "p": [
      "41",
      "4.1",
      "5",
      "14"
     ],
     "b": 0,
     "u": "Batang 4 dan daun 1 membentuk 41, jika kekunci menyatakan puluh dan sa."
    },
    {
     "j": "pilih",
     "t": "Apakah beza histogram dengan carta palang biasa?",
     "p": [
      "Histogram untuk data kategori sahaja",
      "Palang histogram bersentuhan kerana data selanjar",
      "Histogram tiada paksi kekerapan",
      "Palang histogram mesti berjarak"
     ],
     "b": 1,
     "u": "Data selanjar dibahagi kepada kelas tanpa jurang, jadi palang bersentuhan."
    },
    {
     "j": "nombor",
     "t": "Carta palang bertindan menunjukkan 25 buah buku dipinjam pada hari Isnin. Bahagian novel ialah 14 buah dan bakinya majalah. Berapakah bilangan majalah?",
     "b": 11,
     "tol": 0.001000000001,
     "suf": "buah",
     "u": "25 − 14 = 11."
    }
   ],
   "bos": {
    "j": "nombor",
    "t": "Dalam Rajah 1, sektor Bola dan sektor Tenis digabungkan. Berapakah sudut sektor gabungan itu (darjah)?",
    "b": 198,
    "tol": 0.001000000001,
    "suf": "°",
    "u": "Guna sudut = f ÷ jumlah f × 360°. Bola = 12 ÷ 40 × 360° = 108°. Tenis = 10 ÷ 40 × 360° = 90°. Sektor gabungan = 108° + 90° = 198°."
   }
  },
  {
   "n": 4,
   "tempat": "Balai Trafik",
   "sk": "8.1 Mentafsir data dan membentangkan dapatan",
   "lampiran": "jalan",
   "kadNama": "Topi Keledar",
   "kadEm": "🏍️",
   "kadFakta": "Topi keledar yang diikat dengan betul mengurangkan risiko kecederaan kepala.",
   "bosKadNama": "Dapatan Jujur",
   "bosKadEm": "🎤",
   "bosKadFakta": "Pembentangan yang baik menunjukkan data sebenar dan had kesimpulannya.",
   "soalan": [
    {
     "j": "nombor",
     "t": "Berdasarkan jadual, berapakah jumlah kemalangan dari Januari hingga Mei?",
     "b": 22,
     "tol": 0.001000000001,
     "suf": "",
     "u": "8 + 7 + 3 + 2 + 2 = 22."
    },
    {
     "j": "nombor",
     "t": "Berdasarkan jadual, berapakah peratus penurunan kemalangan dari Januari ke April?",
     "b": 75,
     "tol": 0.001000000001,
     "suf": "%",
     "u": "(8 − 2) ÷ 8 × 100% = 75%."
    },
    {
     "j": "pilih",
     "t": "Corak yang ditunjukkan oleh jadual ialah apabila peratus pemakai topi keledar meningkat, bilangan kemalangan:",
     "p": [
      "Meningkat setiap bulan",
      "Sentiasa menjadi sifar",
      "Menurun atau kekal",
      "Berubah tanpa sebarang corak"
     ],
     "b": 2,
     "u": "Kemalangan turun daripada 8 kepada 2, kemudian kekal pada 2."
    },
    {
     "j": "pilih",
     "t": "Seorang murid mendakwa topi keledar SAHAJA menyebabkan kemalangan berkurang. Penilaian terbaik ialah:",
     "p": [
      "Betul, kerana kedua-dua baris data itu berubah",
      "Betul, kerana topi keledar menghalang semua kemalangan",
      "Salah, kerana bilangan kemalangan sebenarnya bertambah",
      "Belum pasti, kerana bonggol laju dipasang serentak"
     ],
     "b": 3,
     "u": "Dua tindakan bermula pada masa yang sama, jadi kesan setiap satu tidak dapat diasingkan."
    },
    {
     "j": "pilih",
     "t": "Untuk menunjukkan perubahan bilangan kemalangan mengikut bulan, perwakilan yang paling sesuai ialah:",
     "p": [
      "Graf garis",
      "Carta pai",
      "Jadual gundalan",
      "Plot batang-dan-daun"
     ],
     "b": 0,
     "u": "Graf garis memperlihatkan arah perubahan mengikut masa."
    },
    {
     "j": "pilih",
     "t": "Sebuah poster memotong paksi-y supaya penurunan kemalangan kelihatan lebih curam. Pembaikan yang beretika ialah:",
     "p": [
      "Buang label pada kedua-dua paksi",
      "Mulakan paksi-y dari 0",
      "Tukar warna garis kepada merah",
      "Besarkan saiz tajuk poster"
     ],
     "b": 1,
     "u": "Paksi yang dipotong tanpa penjelasan boleh mengelirukan pembaca."
    },
    {
     "j": "pilih",
     "t": "Data dikumpul di hadapan sebuah sekolah sahaja. Kesimpulan yang sesuai ialah:",
     "p": [
      "Semua sekolah di Malaysia akan mendapat hasil sama",
      "Kemalangan di seluruh negeri turun sebanyak 75%",
      "Dapatan itu hanya untuk sekolah tersebut",
      "Data daripada satu sekolah tidak boleh digunakan"
     ],
     "b": 2,
     "u": "Data daripada satu tempat tidak mewakili semua tempat."
    },
    {
     "j": "banyak",
     "t": "Pilih SEMUA pernyataan yang disokong oleh jadual.",
     "p": [
      "Mac ialah bulan dengan penurunan paling besar",
      "Lebih 90% murid memakai topi keledar pada bulan Mei",
      "April dan Mei mencatat bilangan yang sama",
      "Januari mencatat kemalangan paling sedikit",
      "Tiada kemalangan berlaku selepas bulan Mac"
     ],
     "b": [
      0,
      1,
      2
     ],
     "u": "Penurunan dari Februari ke Mac ialah 7 − 3 = 4, iaitu yang paling besar."
    }
   ],
   "bos": {
    "j": "buka",
    "t": "Jalankan satu tinjauan kecil tentang keselamatan jalan raya di sekolah atau kawasan awak, kemudian bentangkan dapatannya.",
    "arahan": "Tulis soalan statistik, cara mengumpul data, jadual kekerapan, jenis carta yang dipilih dan sebabnya (lukis di atas kertas dan huraikan di sini), dua dapatan utama, satu cadangan keselamatan, dan satu had bagi data awak.",
    "u": "Jawapan TP4 yang kukuh menggunakan data sebenar, memilih perwakilan yang sesuai, menulis dapatan yang disokong oleh data, dan jujur tentang had tinjauan."
   }
  }
 ]
};

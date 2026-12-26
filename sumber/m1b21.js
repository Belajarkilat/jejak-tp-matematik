/* Matematik KP2027 Tingkatan 1, 1.0 Nombor Nyata (DK BPK). Gabungan KSSM Bab 1 dan Bab 3. */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
module.exports = { id:"m1b21", tingkatan:1, kurikulum:"KP2027", kod:"1.0 Nombor Nyata", tajuk:"Bengkel Nombor Nyata", subtajuk:"Matematik Ting. 1 KP2027 · Bab 1 Nombor Nyata",
spi:["Murid boleh mengenal pasti jenis nombor nisbah dan nombor tak nisbah, serta menyelesaikan operasi asas aritmetik bagi nombor bulat.",
"Murid boleh menjelaskan penyusunan nombor secara tertib dan penentuan tertib operasi dalam gabungan operasi asas aritmetik bagi integer.",
"Murid boleh menyelesaikan gabungan operasi asas aritmetik bagi nombor nisbah mengikut tertib operasi.",
"Murid boleh menyelesaikan masalah berkaitan nombor nisbah dalam kehidupan harian."],
ulasan:U("mengenal pasti nombor nisbah dan nombor tak nisbah serta menjalankan operasi asas nombor bulat","menyusun nombor mengikut tertib dan menjelaskan tertib operasi bagi integer","menyelesaikan gabungan operasi nombor nisbah termasuk kuasa dua, kuasa tiga dan punca","menyelesaikan masalah harian yang melibatkan nombor nisbah"),
lampiran:{ nl6:L("m1b1","nl6"), nl1:L("m1b1","nl1"), pet3:L("m1b3","pet3") },
aras:[
H(1,"Kedai Nombor","1.1 Nombor nisbah dan nombor tak nisbah","nl6",["🔢","Nombor Nisbah","Nombor nisbah boleh ditulis sebagai pecahan p/q, dengan p dan q integer serta q bukan sifar."],["🥧","Nombor Pi","Perpuluhan bagi π tidak pernah berakhir dan tidak berulang."],[
 A("m1b1",6,1), A("m1b1",6,3), A("m1b1",6,7), A("m1b1",2,6),
 P("Antara nombor berikut, yang manakah nombor tak nisbah?","√2",["√9","0.75","−3"],"√2 = 1.41421… tidak berakhir dan tidak berulang. √9 = 3, 0.75 = 3/4 dan −3 = −3/1 ialah nombor nisbah."),
 N("Hitung 48 ÷ 6 + 7.",15,"","48 ÷ 6 = 8, kemudian 8 + 7 = 15."),
 N("Hitung 125 − 38.",87,"","125 − 38 = 87."),
 P("Perpuluhan 0.101001000100001… tidak berakhir dan tidak berulang. Nombor ini ialah:","Nombor tak nisbah",["Nombor bulat","Integer negatif","Nombor nisbah"],"Hanya perpuluhan yang berakhir atau berulang boleh ditulis sebagai pecahan."),
 B("Pilih SEMUA nombor tak nisbah.",["π","√5","√11"],["√16","1/3","2.5"],"√16 = 4, 1/3 dan 2.5 = 5/2 ialah nombor nisbah.")]),
H(2,"Lif Bangunan","1.1 / 1.2 Tertib nombor dan tertib operasi","nl1",["🧭","Garis Nombor","Semakin ke kanan pada garis nombor, semakin besar nilai nombor itu."],["🧮","Tertib Operasi","Kurungan didahulukan, diikuti kuasa, darab atau bahagi, kemudian tambah atau tolak."],[
 A("m1b1",1,4), A("m1b1",1,5), A("m1b1",1,7), A("m1b1",3,5), A("m1b1",3,8), A("m1b1",4,7),
 P("Dalam 6 + 4 × (−2), operasi yang dibuat dahulu ialah:","Darab, kerana darab mendahului tambah",["Tambah, kerana 6 ditulis paling awal","Tambah, kerana hasil tambah lebih besar","Mana-mana operasi, jawapannya tetap sama"],"4 × (−2) = −8, kemudian 6 + (−8) = −2."),
 P("Seorang murid menulis −8 lebih besar daripada −3 kerana 8 lebih besar daripada 3. Penjelasan yang betul ialah:","−8 berada di sebelah kiri −3",["−8 berada di sebelah kanan −3","Kedua-dua nombor itu sama nilai","Nombor negatif tidak boleh dibanding"],"Pada garis nombor, nombor di sebelah kiri lebih kecil. Jadi −8 &lt; −3."),
 A("m1b1",1,9)]),
H(3,"Kilang Kubus","1.2 / 1.3 Gabungan operasi, kuasa dua dan kuasa tiga","pet3",["🧊","Kuasa Tiga","Isi padu kubus dikira dengan menguasatigakan panjang sisinya."],["🟩","Kuasa Dua Sempurna","1, 4, 9, 16 dan 25 ialah lima kuasa dua sempurna yang pertama."],[
 A("m1b3",3,1), A("m1b3",3,5), A("m1b3",3,6), A("m1b3",3,7), A("m1b3",3,8), A("m1b1",3,4), A("m1b1",5,6),
 N("Hitung ½ × (3.5 − 1.1) + 0.8.",2,"","3.5 − 1.1 = 2.4. ½ × 2.4 = 1.2. 1.2 + 0.8 = 2."),
 A("m1b3",3,9)]),
H(4,"Pejabat Kewangan","1.2 / 1.3 Masalah nombor nisbah dalam kehidupan harian",null,["💰","Belanjawan","Model bar membantu kita melihat pecahan daripada gaji atau wang saku."],["🏡","Petak dan Kubus","Punca kuasa dua membantu kita mencari sisi petak apabila luasnya diketahui."],[
 A("m1b1",5,7), A("m1b1",4,9), A("m1b1",2,9), A("m1b3",4,2), A("m1b3",4,5), A("m1b3",5,2),
 N("Gaji Encik Rahman ialah RM3600. Dia menggunakan 1/3 untuk sewa rumah dan 1/4 daripada BAKI untuk makanan. Berapakah wang untuk makanan, dalam RM?",600,"RM","Sewa = RM1200, baki RM2400. ¼ × 2400 = RM600."),
 N("Sebuah peti sejuk beku bersuhu −18 °C. Suhunya naik 2.5 °C setiap jam semasa bekalan elektrik terputus. Berapakah suhunya selepas 4 jam, dalam °C?",-8,"°C","−18 + 4 × 2.5 = −18 + 10 = −8."),
 A("m1b1",5,9)])
]};

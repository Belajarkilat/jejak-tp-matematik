/* Matematik KP2027 Tingkatan 1, 5.0 Persamaan dan Ketaksamaan Linear dalam Satu Pemboleh Ubah.
   Persamaan dua pemboleh ubah dan persamaan serentak di luar skop. */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
module.exports = { id:"m1b25", tingkatan:1, kurikulum:"KP2027", kod:"5.0 Persamaan dan Ketaksamaan Linear dalam Satu Pemboleh Ubah", tajuk:"Neraca Seimbang", subtajuk:"Matematik Ting. 1 KP2027 · Bab 5 Persamaan dan Ketaksamaan Linear",
spi:["Murid boleh menyatakan huruf atau simbol yang sesuai bagi persamaan dan ketaksamaan linear dalam satu pemboleh ubah.","Murid boleh menjelaskan ciri-ciri persamaan linear dan perbandingan nilai nombor bagi membentuk ketaksamaan algebra.","Murid boleh melaksanakan pengiraan bagi persamaan dan ketaksamaan linear dalam satu pemboleh ubah.","Murid boleh menyelesaikan masalah berkaitan persamaan dan ketaksamaan linear dalam satu pemboleh ubah yang melibatkan kehidupan harian."],
ulasan:U("menyatakan pemboleh ubah dan simbol yang sesuai bagi persamaan dan ketaksamaan linear","menjelaskan ciri persamaan linear dan sifat ketaksamaan","menyelesaikan persamaan dan ketaksamaan linear dalam satu pemboleh ubah","menyelesaikan masalah harian yang melibatkan persamaan dan ketaksamaan linear"),
lampiran:{ neraca1:L("m1b6","neraca1"), kt2:L("m1b7","kt2"), langkah1:L("m1b6","langkah1") },
aras:[
H(1,"Kedai Neraca","5.1 / 5.2 Pemboleh ubah dan simbol","neraca1",["⚖️","Persamaan","Persamaan seperti neraca: kedua-dua belah mesti sama nilai."],["🚦","Simbol Ketaksamaan","Mulut simbol &lt; atau &gt; sentiasa terbuka ke arah nombor yang lebih besar."],[
 A("m1b6",1,2), A("m1b6",1,3), A("m1b6",1,4), A("m1b6",1,5), A("m1b6",1,6), A("m1b7",1,6), A("m1b7",1,2), A("m1b7",3,4), A("m1b7",3,7)]),
H(2,"Makmal Banding","5.1 / 5.2 Ciri persamaan dan sifat ketaksamaan","kt2",["🔁","Tanda Bertukar","Tanda ketaksamaan bertukar apabila kedua-dua belah didarab dengan nombor negatif."],["1️⃣","Kuasa Satu","Pemboleh ubah dalam persamaan linear sentiasa berkuasa satu."],[
 A("m1b7",2,1), A("m1b7",2,2), A("m1b7",2,3), A("m1b7",2,4), A("m1b7",2,7), A("m1b7",2,9), A("m1b7",1,3), A("m1b6",1,7), A("m1b6",1,9)]),
H(3,"Bengkel Langkah","5.1 / 5.2 Menyelesaikan persamaan dan ketaksamaan","langkah1",["🪜","Langkah Songsang","Tambah disongsangkan dengan tolak; darab disongsangkan dengan bahagi."],["✅","Semak Jawapan","Gantikan jawapan ke dalam persamaan asal untuk memastikan kedua-dua belah sama."],[
 A("m1b6",3,1), A("m1b6",3,3), A("m1b6",3,5), A("m1b6",3,8), A("m1b7",4,1), A("m1b7",4,5), A("m1b7",4,7), A("m1b7",6,6), A("m1b6",3,9)]),
H(4,"Pusat Belanjawan","5.1 / 5.2 Masalah harian persamaan dan ketaksamaan",null,["💵","Had Belanja","Ketaksamaan membantu kita merancang perbelanjaan supaya tidak melebihi wang yang ada."],["🎢","Syarat Tinggi","Taman tema menggunakan dua syarat serentak untuk menentukan siapa yang boleh menaiki sesuatu permainan."],[
 A("m1b7",5,1), A("m1b7",5,3), A("m1b7",5,4), A("m1b7",5,6), A("m1b7",5,7), A("m1b7",3,9), A("m1b6",6,6),
 N("Tiga orang rakan membayar RM54 untuk tiga tiket wayang yang sama harga dan satu bertih jagung RM12. Berapakah harga setiap tiket, dalam RM?",14,"RM","3t + 12 = 54, 3t = 42, t = 14."),
 N("Pelan A mengenakan RM30 sebulan dan RM2 bagi setiap GB. Pelan B mengenakan RM5 bagi setiap GB sahaja. Pada berapa GB kedua-dua pelan sama harga?",10,"GB","30 + 2g = 5g, 3g = 30, g = 10.")])
]};

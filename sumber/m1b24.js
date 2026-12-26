/* Matematik KP2027 Tingkatan 1, 4.0 Ungkapan Algebra. */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
module.exports = { id:"m1b24", tingkatan:1, kurikulum:"KP2027", kod:"4.0 Ungkapan Algebra", tajuk:"Misi Algebra", subtajuk:"Matematik Ting. 1 KP2027 · Bab 4 Ungkapan Algebra",
spi:["Murid boleh menyatakan perwakilan nilai yang tidak diketahui dengan menggunakan huruf atau simbol yang sesuai dalam ungkapan algebra.","Murid boleh menjelaskan pembentukan ungkapan algebra berdasarkan suatu pernyataan atau situasi, dan sebaliknya.","Murid boleh menyelesaikan operasi asas aritmetik berkaitan ungkapan algebra.","Murid boleh menyelesaikan masalah berkaitan ungkapan algebra dalam kehidupan harian."],
ulasan:U("menggunakan huruf untuk mewakili nilai yang tidak diketahui","membentuk ungkapan algebra daripada situasi dan mentafsir ungkapan yang diberi","menambah, menolak, mendarab dan membahagi ungkapan algebra","menyelesaikan masalah harian menggunakan ungkapan algebra"),
lampiran:{ alg1:L("m1b5","alg1"), alg2:L("m1b5","alg2"), alg4:L("m1b5","alg4") },
aras:[
H(1,"Beg Misteri","4.1 Huruf mewakili kuantiti","alg1",["🎒","Pemboleh Ubah","Huruf x dalam algebra boleh digantikan dengan huruf lain seperti n atau p."],["📜","Al-Khwarizmi","Perkataan algebra berasal daripada judul buku ahli matematik Al-Khwarizmi."],
 [1,2,3,4,5,6,7,8,9].map(i => A("m1b5",1,i))),
H(2,"Kaunter Tiket","4.1 Membentuk dan mentafsir ungkapan","alg2",["🎟️","Pekali","Dalam sebutan 7x, nombor 7 dipanggil pekali."],["🗣️","Dua Hala","Ungkapan boleh dibentuk daripada ayat, dan ayat boleh dibina daripada ungkapan."],[
 A("m1b5",2,1), A("m1b5",2,2), A("m1b5",2,3), A("m1b5",2,6), A("m1b5",3,2), A("m1b5",3,3), A("m1b5",3,8),
 P("Harga sebuah buku nota ialah RMn. Situasi yang diwakili oleh 4n + 5 ialah:","Harga 4 buku nota dan sebatang pen RM5",["Harga 5 buku nota dan sebatang pen RM4","Harga 4 buku nota selepas diskaun RM5","Harga 9 buku nota yang sama jenis"],"4n ialah harga 4 buku nota; + 5 ialah tambahan RM5."),
 P("Umur Hana ialah h tahun. Umur bapanya 3 tahun kurang daripada 4 kali umur Hana. Umur bapanya ialah:","4h − 3",["4h + 3","3h − 4","4(h − 3)"],"4 kali umur Hana ialah 4h. Kurang 3 tahun menjadi 4h − 3.")]),
H(3,"Bilik Operasi","4.1 Operasi asas ungkapan algebra","alg4",["➕","Sebutan Serupa","Hanya sebutan serupa boleh ditambah atau ditolak."],["➗","Kongsi Rata","Apabila ungkapan dibahagi dengan nombor, setiap sebutan mesti dibahagi."],[
 A("m1b5",4,1), A("m1b5",4,2), A("m1b5",4,3), A("m1b5",4,4), A("m1b5",6,3), A("m1b5",6,6),
 P("Kembangkan 3(2x + 4).","6x + 12",["6x + 4","5x + 7","2x + 12"],"Darab setiap sebutan dengan 3: 3 × 2x = 6x dan 3 × 4 = 12."),
 P("Ringkaskan (8x + 12) ÷ 4.","2x + 3",["2x + 12","8x + 3","4x + 8"],"Bahagi setiap sebutan dengan 4: 8x ÷ 4 = 2x dan 12 ÷ 4 = 3."),
 A("m1b5",4,9)]),
H(4,"Projek Kantin","4.1 Masalah harian ungkapan algebra",null,["🍱","Kira Kos","Peniaga menggunakan ungkapan algebra untuk menganggar kos bagi sebarang bilangan pesanan."],["📐","Perimeter Berubah","Satu ungkapan boleh memberikan perimeter bagi banyak saiz bentuk."],[
 A("m1b5",4,6), A("m1b5",4,7), A("m1b5",5,8), A("m1b5",6,7), A("m1b5",2,8),
 N("Kantin menjual nasi lemak RM3 sebungkus dan air RM2 secawan. Hasil jualan ialah RM(3n + 2a). Berapakah hasil jualan jika n = 40 dan a = 25, dalam RM?",170,"RM","3 × 40 + 2 × 25 = 120 + 50 = RM170."),
 P("Sewa van ialah RM150 sehari dan setiap penumpang membayar RM12 untuk tol dan minyak. Jumlah kos bagi p penumpang sehari ialah:","150 + 12p",["162p","150p + 12","12(150 + p)"],"RM150 tetap; RM12 didarab dengan bilangan penumpang."),
 N("Sebuah kotak memuatkan (2x + 5) biji oren. Berapakah jumlah oren dalam 6 kotak apabila x = 10?",150,"biji","6 × (2 × 10 + 5) = 6 × 25 = 150."),
 N("Aida menyimpan RM(5w + 20) selepas w minggu, manakala Ben menyimpan RM(8w). Berapakah beza simpanan mereka selepas 10 minggu, dalam RM?",10,"RM","Aida: 5 × 10 + 20 = 70. Ben: 8 × 10 = 80. Beza = RM10.")])
]};

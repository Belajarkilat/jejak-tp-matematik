/* Matematik KP2027 Tingkatan 1, 2.0 Faktor dan Gandaan. */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
module.exports = { id:"m1b22", tingkatan:1, kurikulum:"KP2027", kod:"2.0 Faktor dan Gandaan", tajuk:"Studio Faktor 2027", subtajuk:"Matematik Ting. 1 KP2027 · Bab 2 Faktor dan Gandaan",
spi:["Murid boleh menyatakan faktor dan gandaan bagi nombor bulat.","Murid boleh menjelaskan faktor perdana dan gandaan sepunya bagi nombor bulat.","Murid boleh melaksanakan pengiraan dalam menentukan FSTB dan GSTK.","Murid boleh menyelesaikan masalah berkaitan faktor dan gandaan dalam kehidupan harian."],
ulasan:U("menyatakan faktor dan gandaan bagi nombor bulat","menjelaskan faktor perdana, pemfaktoran perdana dan gandaan sepunya","mengira FSTB dan GSTK bagi dua atau tiga nombor bulat","menyelesaikan masalah harian dengan memilih sama ada FSTB atau GSTK"),
lampiran:{ fak1:L("m1b2","fak1"), fak2:L("m1b2","fak2"), fak4:L("m1b2","fak4") },
aras:[
H(1,"Gudang Kotak","2.1 / 2.2 Faktor dan gandaan","fak1",["📦","Faktor","Setiap nombor bulat yang lebih besar daripada 1 mempunyai sekurang-kurangnya dua faktor."],["✖️","Gandaan","Gandaan sesuatu nombor tidak pernah habis disenaraikan."],[
 A("m1b2",1,1), A("m1b2",1,2), A("m1b2",1,3), A("m1b2",1,4), A("m1b2",1,5), A("m1b2",1,7),
 P("Empat gandaan pertama bagi 7 ialah:","7, 14, 21, 28",["1, 7, 14, 21","7, 17, 27, 37","14, 28, 42, 56"],"Darab 7 dengan 1, 2, 3 dan 4."),
 N("Berapakah gandaan ke-9 bagi 8?",72,"","9 × 8 = 72."),
 B("Pilih SEMUA gandaan bagi 6.",["18","42","60"],["16","26","3"],"18 = 3 × 6, 42 = 7 × 6 dan 60 = 10 × 6. 3 pula ialah faktor bagi 6.")]),
H(2,"Makmal Perdana","2.1 / 2.2 Faktor perdana dan gandaan sepunya","fak2",["🧪","Nombor Perdana","2 ialah satu-satunya nombor perdana yang genap."],["🤝","Koperdana","Dua nombor koperdana hanya berkongsi satu faktor sepunya, iaitu 1."],[
 A("m1b2",2,2), A("m1b2",2,3), A("m1b2",2,4), A("m1b2",2,6), A("m1b2",2,7), A("m1b2",2,8), A("m1b2",3,4),
 P("8 dan 15 ialah pasangan nombor koperdana kerana:","Faktor sepunyanya hanya 1",["Kedua-duanya ialah nombor perdana","Hasil tambah kedua-duanya ialah nombor ganjil","Gandaan sepunya kedua-duanya tiada"],"Faktor 8: 1, 2, 4, 8. Faktor 15: 1, 3, 5, 15."),
 A("m1b2",2,9)]),
H(3,"Dewan Kira","2.1 / 2.2 Mengira FSTB dan GSTK","fak4",["🧮","FSTB","FSTB dua nombor tidak pernah lebih besar daripada nombor yang lebih kecil."],["⏰","GSTK","GSTK dua nombor koperdana sama dengan hasil darabnya."],[
 A("m1b2",4,1), A("m1b2",4,2), A("m1b2",3,6), A("m1b2",3,9), A("m1b2",3,8), A("m1b2",5,7), A("m1b2",6,3),
 N("Cari GSTK bagi 12, 15 dan 20.",60,"","12 = 2² × 3, 15 = 3 × 5, 20 = 2² × 5. GSTK = 2² × 3 × 5 = 60."),
 N("Cari FSTB bagi 48 dan 60.",12,"","48 = 2⁴ × 3 dan 60 = 2² × 3 × 5. FSTB = 2² × 3 = 12.")]),
H(4,"Stesen Bas","2.1 / 2.2 Masalah harian FSTB dan GSTK",null,["🚌","Bertolak Serentak","Masalah tentang kejadian yang berulang serentak biasanya memerlukan GSTK."],["🎁","Bungkusan Sama","Masalah tentang pembahagian sama banyak tanpa baki biasanya memerlukan FSTB."],[
 A("m1b2",4,3), A("m1b2",4,5), A("m1b2",4,7), A("m1b2",4,8), A("m1b2",4,9), A("m1b2",5,5), A("m1b2",5,6), A("m1b2",5,8), A("m1b2",5,9)])
]};

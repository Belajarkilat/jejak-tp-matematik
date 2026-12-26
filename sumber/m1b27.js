/* Matematik KP2027 Tingkatan 1, 7.0 Segi Tiga dan Sisi Empat (termasuk teorem Pythagoras). */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
module.exports = { id:"m1b27", tingkatan:1, kurikulum:"KP2027", kod:"7.0 Segi Tiga dan Sisi Empat", tajuk:"Rumah Geometri", subtajuk:"Matematik Ting. 1 KP2027 · Bab 7 Segi Tiga dan Sisi Empat",
spi:["Murid boleh menyatakan sifat geometri segi tiga dan sisi empat.","Murid boleh menjelaskan perkaitan antara sudut dalam segi tiga, sisi empat dan teorem Pythagoras.","Murid boleh melaksanakan pengiraan perimeter dan luas yang melibatkan pengaplikasian teorem Pythagoras bagi gabungan segi tiga dan sisi empat.","Murid boleh menyelesaikan masalah berkaitan segi tiga dan sisi empat dalam kehidupan harian."],
ulasan:U("menyatakan sifat geometri segi tiga dan sisi empat","menjelaskan perkaitan sudut dalam segi tiga dan sisi empat serta teorem Pythagoras","mengira perimeter dan luas bentuk gabungan dengan teorem Pythagoras","menyelesaikan masalah harian yang melibatkan segi tiga dan sisi empat"),
lampiran:{ pol4:L("m1b9","pol4"), pol3:L("m1b9","pol3"), pyt5:L("m1b13","pyt5") },
aras:[
H(1,"Kedai Jubin","7.1 / 7.3 Sifat segi tiga dan sisi empat","pol4",["🔷","Sisi Empat","Segi empat sama ialah rombus yang mempunyai empat sudut tegak."],["🔺","Segi Tiga","Segi tiga ialah bentuk yang teguh, sebab itu ia digunakan pada bumbung dan jambatan."],[
 A("m1b9",4,1), A("m1b9",4,2), A("m1b9",4,3), A("m1b9",4,4), A("m1b9",4,5), A("m1b9",2,1), A("m1b9",2,7), A("m1b9",2,8), A("m1b9",4,9)]),
H(2,"Makmal Sudut","7.1 / 7.2 / 7.3 Perkaitan sudut dan sisi","pol3",["🧩","Jumlah Sudut","Koyak tiga bucu segi tiga kertas dan cantumkan. Ketiga-tiganya membentuk garis lurus."],["📐","Trirangkap","3, 4, 5 dan 5, 12, 13 ialah contoh trirangkap Pythagoras."],[
 A("m1b9",3,2), A("m1b9",3,3), A("m1b9",3,4), A("m1b9",3,8), A("m1b9",5,6), A("m1b9",5,3), A("m1b13",2,3), A("m1b13",2,7), A("m1b13",3,8)]),
H(3,"Rumah Bumbung","7.1 / 7.2 / 7.3 Perimeter dan luas gabungan","pyt5",["🏠","Kasau","Panjang kasau bumbung boleh dikira dengan teorem Pythagoras."],["🧱","Bentuk Gabungan","Pecahkan bentuk gabungan kepada segi tiga dan sisi empat sebelum mengira luasnya."],[
 A("m1b13",5,1), A("m1b13",5,3), A("m1b13",5,4), A("m1b13",3,3), A("m1b10",3,5), A("m1b10",4,3), A("m1b10",3,7),
 N("Segi empat tepat 12 cm × 5 cm dibahagi dua oleh satu pepenjuru. Berapakah perimeter SATU segi tiga yang terbentuk, dalam cm?",30,"cm","Pepenjuru = √(12² + 5²) = √169 = 13 cm. Perimeter = 12 + 5 + 13 = 30 cm."),
 N("Sebuah bentuk terdiri daripada segi empat tepat 8 cm × 5 cm dan segi tiga bersudut tegak yang dicantum pada sisi 8 cm. Satu lagi sisi tegak segi tiga itu 6 cm. Berapakah perimeter bentuk gabungan itu, dalam cm?",34,"cm","Hipotenus = √(8² + 6²) = 10 cm. Sisi 8 cm yang dicantum tidak dikira: 5 + 8 + 5 + 6 + 10 = 34 cm.")]),
H(4,"Tapak Perkhemahan","7.1 / 7.2 / 7.3 Masalah harian segi tiga dan sisi empat",null,["⛺","Khemah","Tali khemah membentuk hipotenus antara tiang dengan tanah."],["🪜","Tangga Selamat","Kaki tangga yang terlalu dekat dengan dinding menyebabkan tangga mudah terbalik."],[
 A("m1b13",4,4), A("m1b13",4,6), A("m1b13",4,7), A("m1b13",6,7), A("m1b13",5,8), A("m1b10",1,5), A("m1b10",5,5), A("m1b10",5,7), A("m1b10",4,9)])
]};

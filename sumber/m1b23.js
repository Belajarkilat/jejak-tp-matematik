/* Matematik KP2027 Tingkatan 1, 3.0 Nisbah, Kadar dan Perkadaran. DK guna istilah "perkadaran". */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
const kd = x => typeof x === "string" ? x.replace(/\bkadaran\b/g, "perkadaran").replace(/\bKadaran\b/g, "Perkadaran") : x;
const K = (...a) => { const q = A(...a); q.t = kd(q.t); q.u = kd(q.u); if(q.p) q.p = q.p.map(kd); return q; };
const kdn = L("m1b4","kdn"); ["kapsyen","alt"].forEach(k => { kdn[k] = kd(kdn[k]); });
module.exports = { id:"m1b23", tingkatan:1, kurikulum:"KP2027", kod:"3.0 Nisbah, Kadar dan Perkadaran", tajuk:"Dapur Nisbah", subtajuk:"Matematik Ting. 1 KP2027 · Bab 3 Nisbah, Kadar dan Perkadaran",
spi:["Murid boleh mengenal pasti nisbah dua kuantiti dan tiga kuantiti.","Murid boleh menjelaskan perkaitan antara nisbah, kadar dan perkadaran serta menentukan nisbah setara dalam bentuk termudah.","Murid boleh melaksanakan pengiraan untuk menentukan nisbah setara, kadar dan nilai yang tidak diketahui dalam suatu perkadaran dengan menggunakan kaedah yang sesuai.","Murid boleh menyelesaikan masalah berkaitan nisbah, kadar dan perkadaran dalam kehidupan harian."],
ulasan:U("mengenal pasti nisbah dua kuantiti dan tiga kuantiti","menjelaskan perkaitan nisbah, kadar dan perkadaran serta menulis nisbah dalam bentuk termudah","mengira nisbah setara, kadar dan nilai yang tidak diketahui dalam perkadaran","menyelesaikan masalah harian yang melibatkan nisbah, kadar dan perkadaran"),
lampiran:{ nis1:L("m1b4","nis1"), kad:L("m1b4","kad"), kdn },
aras:[
H(1,"Dapur Resipi","3.1 Nisbah dua dan tiga kuantiti","nis1",["🍰","Nisbah","Tertib dalam nisbah penting. 2 : 3 tidak sama dengan 3 : 2."],["🥣","Tiga Kuantiti","Resipi kek sering menggunakan nisbah tiga bahan, contohnya tepung, gula dan mentega."],[
 A("m1b4",1,1), A("m1b4",1,2), A("m1b4",1,3), A("m1b4",1,4), A("m1b4",1,6), A("m1b4",1,7),
 P("Sebuah bekas berisi 5 guli merah, 3 guli biru dan 7 guli hijau. Nisbah merah : biru : hijau ialah:","5 : 3 : 7",["3 : 5 : 7","7 : 3 : 5","5 : 7 : 3"],"Tulis kuantiti mengikut tertib yang disebut: merah, biru, hijau."),
 P("Dalam sebuah kelas terdapat 14 murid lelaki dan 17 murid perempuan. Nisbah murid perempuan kepada JUMLAH murid ialah:","17 : 31",["14 : 17","14 : 31","17 : 14"],"Jumlah murid = 14 + 17 = 31."),
 A("m1b4",1,9)]),
H(2,"Lebuh Raya","3.1 / 3.2 Perkaitan nisbah, kadar dan perkadaran","kad",["🚗","Kadar","Kadar membandingkan dua kuantiti yang berlainan unit, contohnya kilometer sejam."],["⚖️","Perkadaran","Perkadaran menunjukkan dua nisbah atau dua kadar yang sama."],[
 A("m1b4",3,1), A("m1b4",3,2), A("m1b4",3,4), A("m1b4",3,7), A("m1b4",3,8), K("m1b4",4,1), A("m1b4",1,5), A("m1b4",1,8),
 P("Perbezaan antara nisbah dan kadar ialah kadar membandingkan:","Dua kuantiti yang berlainan unit",["Tiga kuantiti yang sama unitnya","Dua nombor yang mesti sama besar","Satu kuantiti dengan dirinya sendiri"],"Contohnya RM4 sekilogram membandingkan RM dengan kilogram.")]),
H(3,"Pasar Borong","3.1 / 3.2 Mengira nilai yang tidak diketahui","kdn",["🛒","Kaedah Unitari","Cari nilai bagi satu unit dahulu, kemudian darab dengan bilangan yang dikehendaki."],["✖️","Darab Silang","Jika a : b = c : d, maka a × d = b × c."],[
 A("m1b4",4,2), A("m1b4",4,4), K("m1b4",4,6), K("m1b4",4,8), A("m1b4",3,5), A("m1b4",3,6), A("m1b4",5,5), A("m1b4",6,6),
 A("m1b4",3,9)]),
H(4,"Syarikat Muda","3.2 Masalah harian nisbah, kadar dan perkadaran",null,["🧃","Campuran","Nisbah memastikan rasa minuman kekal sama walaupun kuantitinya ditambah."],["💼","Kongsi Untung","Rakan niaga boleh membahagikan untung mengikut nisbah modal masing-masing."],[
 A("m1b4",2,6), A("m1b4",2,7), A("m1b4",3,3), A("m1b4",4,5), A("m1b4",5,6), A("m1b4",5,7), A("m1b4",6,5), A("m1b4",4,9), A("m1b4",2,9)])
]};

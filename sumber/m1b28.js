/* Matematik KP2027 Tingkatan 1, 8.0 Pengendalian Data (termasuk konteks PKJR). */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
const JALAN = T(["Bulan","Jan","Feb","Mac","Apr","Mei"],[["Kemalangan di hadapan sekolah","8","7","3","2","2"],["Murid memakai topi keledar (%)","60","65","80","90","92"]],"Bonggol laju dan kempen topi keledar bermula pada awal bulan Mac. Data rekaan bagi Pendidikan Keselamatan Jalan Raya.");
module.exports = { id:"m1b28", tingkatan:1, kurikulum:"KP2027", kod:"8.0 Pengendalian Data", tajuk:"Detektif Data 2027", subtajuk:"Matematik Ting. 1 KP2027 · Bab 8 Pengendalian Data",
spi:["Murid boleh menyatakan pengelasan data dan ciri perwakilan data.","Murid boleh mengumpul data dan membina jadual kekerapan.","Murid boleh melengkapkan perwakilan data dan menganalisis pelbagai perwakilan data.","Murid boleh mentafsir maklumat daripada pelbagai perwakilan data dan seterusnya membentangkan hasil dapatan."],
ulasan:U("mengelaskan data dan menyatakan ciri perwakilan data","mengumpul data dan membina jadual kekerapan","melengkapkan dan menganalisis carta palang, carta pai dan perwakilan data yang lain","mentafsir data sebenar dan membentangkan hasil dapatan dengan jujur"),
lampiran:{ jen1:L("m1b12","jen1"), tit1:L("m1b12","tit1"), pal1:L("m1b12","pal1"), jalan:JALAN },
aras:[
H(1,"Bilik Berita","8.1 Pengelasan data dan ciri perwakilan","jen1",["🗂️","Data Kategori","Warna kegemaran dan jenis kenderaan ialah data kategori."],["📊","Pilih Carta","Setiap jenis carta sesuai untuk tujuan yang berlainan."],[
 A("m1b12",1,2), A("m1b12",1,6), A("m1b12",1,7),
 A("m1b12",1,4),
 P("Carta yang paling sesuai untuk menunjukkan perubahan suhu sepanjang seminggu ialah:","Graf garis",["Carta pai","Plot batang-dan-daun","Carta palang bertindan"],"Graf garis menunjukkan perubahan mengikut masa."),
 P("Carta palang berkelompok sesuai digunakan untuk:","Membanding dua set data bagi kategori yang sama",["Menunjukkan sudut bagi setiap kategori data","Menyenaraikan setiap nilai data asal satu demi satu","Menunjukkan satu set data yang berubah setiap saat"],"Palang diletakkan bersebelahan, contohnya murid lelaki dan perempuan bagi setiap sukan."),
 P("Graf sebar digunakan untuk melihat:","Kaitan antara dua pemboleh ubah",["Pecahan setiap kategori","Senarai soalan tinjauan","Purata satu set data sahaja"],"Contohnya, kaitan antara masa mengulang kaji dengan markah ujian."),
 A("m1b12",1,8), A("m1b12",1,9)]),
H(2,"Pusat Tinjauan","8.1 Mengumpul data dan membina jadual kekerapan","tit1",["📝","Kekerapan","Kekerapan ialah bilangan kali sesuatu nilai atau kategori muncul."],["🔎","Tinjauan Baik","Soalan tinjauan yang baik tidak mengarahkan orang kepada satu jawapan."],[
 A("m1b12",2,1), A("m1b12",2,2), A("m1b12",2,3), A("m1b12",2,4), A("m1b12",2,5), A("m1b12",2,6), A("m1b12",2,7),
 N("Data warna kasut 12 murid: hitam, putih, hitam, hitam, biru, putih, hitam, hitam, putih, biru, hitam, putih. Berapakah kekerapan bagi warna hitam?",6,"","Buat gundalan bagi setiap warna. Hitam muncul 6 kali, putih 4 kali dan biru 2 kali. Jumlahnya 12."),
 A("m1b12",2,9)]),
H(3,"Arena Sukan","8.1 Melengkapkan dan menganalisis perwakilan data","pal1",["🥧","Carta Pai","Jumlah semua sudut sektor dalam carta pai ialah 360°."],["📈","Histogram","Palang histogram bersentuhan kerana kelas datanya bersambung."],[
 A("m1b12",3,2), A("m1b12",3,3), A("m1b12",3,4), A("m1b12",3,5), A("m1b12",3,7), A("m1b12",4,5), A("m1b12",5,6),
 N("Carta palang bertindan menunjukkan 25 buah buku dipinjam pada hari Isnin. Bahagian novel ialah 14 buah dan bakinya majalah. Berapakah bilangan majalah?",11,"buah","25 − 14 = 11."),
 A("m1b12",3,9)]),
H(4,"Balai Trafik","8.1 Mentafsir data dan membentangkan dapatan","jalan",["🏍️","Topi Keledar","Topi keledar yang diikat dengan betul mengurangkan risiko kecederaan kepala."],["🎤","Dapatan Jujur","Pembentangan yang baik menunjukkan data sebenar dan had kesimpulannya."],[
 N("Berdasarkan jadual, berapakah jumlah kemalangan dari Januari hingga Mei?",22,"","8 + 7 + 3 + 2 + 2 = 22."),
 N("Berdasarkan jadual, berapakah peratus penurunan kemalangan dari Januari ke April?",75,"%","(8 − 2) ÷ 8 × 100% = 75%."),
 P("Corak yang ditunjukkan oleh jadual ialah apabila peratus pemakai topi keledar meningkat, bilangan kemalangan:","Menurun atau kekal",["Meningkat setiap bulan","Sentiasa menjadi sifar","Berubah tanpa sebarang corak"],"Kemalangan turun daripada 8 kepada 2, kemudian kekal pada 2."),
 P("Seorang murid mendakwa topi keledar SAHAJA menyebabkan kemalangan berkurang. Penilaian terbaik ialah:","Belum pasti, kerana bonggol laju dipasang serentak",["Betul, kerana kedua-dua baris data itu berubah","Betul, kerana topi keledar menghalang semua kemalangan","Salah, kerana bilangan kemalangan sebenarnya bertambah"],"Dua tindakan bermula pada masa yang sama, jadi kesan setiap satu tidak dapat diasingkan."),
 P("Untuk menunjukkan perubahan bilangan kemalangan mengikut bulan, perwakilan yang paling sesuai ialah:","Graf garis",["Carta pai","Jadual gundalan","Plot batang-dan-daun"],"Graf garis memperlihatkan arah perubahan mengikut masa."),
 P("Sebuah poster memotong paksi-y supaya penurunan kemalangan kelihatan lebih curam. Pembaikan yang beretika ialah:","Mulakan paksi-y dari 0",["Buang label pada kedua-dua paksi","Tukar warna garis kepada merah","Besarkan saiz tajuk poster"],"Paksi yang dipotong tanpa penjelasan boleh mengelirukan pembaca."),
 P("Data dikumpul di hadapan sebuah sekolah sahaja. Kesimpulan yang sesuai ialah:","Dapatan itu hanya untuk sekolah tersebut",["Semua sekolah di Malaysia akan mendapat hasil sama","Kemalangan di seluruh negeri turun sebanyak 75%","Data daripada satu sekolah tidak boleh digunakan"],"Data daripada satu tempat tidak mewakili semua tempat."),
 B("Pilih SEMUA pernyataan yang disokong oleh jadual.",["Mac ialah bulan dengan penurunan paling besar","Lebih 90% murid memakai topi keledar pada bulan Mei","April dan Mei mencatat bilangan yang sama"],["Januari mencatat kemalangan paling sedikit","Tiada kemalangan berlaku selepas bulan Mac"],"Penurunan dari Februari ke Mac ialah 7 − 3 = 4, iaitu yang paling besar."),
 X("Jalankan satu tinjauan kecil tentang keselamatan jalan raya di sekolah atau kawasan awak, kemudian bentangkan dapatannya.","Tulis soalan statistik, cara mengumpul data, jadual kekerapan, jenis carta yang dipilih dan sebabnya (lukis di atas kertas dan huraikan di sini), dua dapatan utama, satu cadangan keselamatan, dan satu had bagi data awak.","Jawapan TP4 yang kukuh menggunakan data sebenar, memilih perwakilan yang sesuai, menulis dapatan yang disokong oleh data, dan jujur tentang had tinjauan.")])
]};

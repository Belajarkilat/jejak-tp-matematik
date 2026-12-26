/* Matematik KP2027 Tingkatan 1, 6.0 Garis dan Sudut. Sudut dongak dan sudut tunduk di luar skop. */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
module.exports = { id:"m1b26", tingkatan:1, kurikulum:"KP2027", kod:"6.0 Garis dan Sudut", tajuk:"Studio Arkitek", subtajuk:"Matematik Ting. 1 KP2027 · Bab 6 Garis dan Sudut",
spi:["Murid boleh menyatakan kekongruenan tembereng garis dan sudut.","Murid boleh melaksanakan pembinaan geometri yang melibatkan pelbagai garis dan sudut.","Murid boleh menentukan nilai sudut berdasarkan sudut lain yang diberikan.","Murid boleh menyelesaikan masalah berkaitan garis dan sudut dalam kehidupan harian."],
ulasan:U("menyatakan kekongruenan tembereng garis dan sudut serta mengenal jenis sudut","menjelaskan dan menjalankan langkah pembinaan geometri bagi garis dan sudut","menentukan nilai sudut pada garis bersilang dan garis selari","menyelesaikan masalah harian yang melibatkan garis dan sudut"),
lampiran:{ sud1:L("m1b8","sud1"), sud3:L("m1b8","sud3"), sud5:L("m1b8","sud5") },
aras:[
H(1,"Meja Lukisan","6.1 Kekongruenan dan jenis sudut","sud1",["📏","Kongruen","Dua sudut kongruen mempunyai saiz yang sama walaupun lengannya berlainan panjang."],["🕒","Sudut Jam","Pada pukul 3:00, jarum jam dan jarum minit membentuk sudut tegak."],[
 A("m1b8",1,1), A("m1b8",1,2), A("m1b8",1,4), A("m1b8",1,5), A("m1b8",1,6), A("m1b8",1,7), A("m1b8",1,8),
 P("∠PQR = 48°. Sudut yang kongruen dengan ∠PQR ialah sudut yang berukuran:","48°",["42°","132°","312°"],"Dua sudut kongruen apabila ukurannya sama."),
 A("m1b8",1,9)]),
H(2,"Bengkel Jangka Lukis","6.1 Pembinaan geometri","sud3",["📐","Jangka Lukis","Bukaan jangka lukis tidak boleh berubah semasa melukis dua lengkok yang sama jejari."],["✂️","Dua Sama","Pembahagi dua sama sudut membahagikan satu sudut kepada dua sudut kongruen."],
 [1,2,3,4,5,6,7,8,9].map(i => A("m1b8",3,i))),
H(3,"Landasan Kereta Api","6.1 / 6.2 Menentukan nilai sudut","sud5",["🛤️","Garis Selari","Landasan kereta api ialah contoh garis selari: jaraknya sentiasa sama."],["🅰️","Sudut Pedalaman","Dua sudut pedalaman pada sebelah yang sama garis rentas lintang berjumlah 180°."],[
 A("m1b8",5,1), A("m1b8",5,2), A("m1b8",5,5), A("m1b8",5,6), A("m1b8",5,7), A("m1b8",4,5), A("m1b8",4,6), A("m1b8",4,4), A("m1b8",5,9)]),
H(4,"Tapak Pembinaan","6.1 / 6.2 Masalah harian garis dan sudut",null,["🏗️","Sudut Tepat","Tukang rumah menyemak sudut 90° supaya dinding tidak condong."],["🪟","Bukaan Tingkap","Sudut bukaan tingkap menentukan banyaknya udara yang masuk."],[
 N("Jarum jam berputar 360° dalam 12 jam. Berapakah sudut putarannya dari pukul 1:00 hingga pukul 5:00, dalam darjah?",120,"°","Setiap jam 360° ÷ 12 = 30°. 4 jam × 30° = 120°."),
 N("Sekeping piza dipotong kepada 8 bahagian yang sama saiz. Berapakah sudut di tengah bagi setiap bahagian, dalam darjah?",45,"°","360° ÷ 8 = 45°."),
 N("Dua jalan lurus bersilang. Satu sudut di persimpangan itu ialah 64°. Berapakah sudut di sebelahnya, dalam darjah?",116,"°","Sudut pada garis lurus berjumlah 180°. 180° − 64° = 116°."),
 N("Sebuah gunting dibuka sehingga sudut antara dua bilahnya 38°. Berapakah sudut antara dua pemegangnya yang bertentangan, dalam darjah?",38,"°","Sudut bertentang bucu adalah sama besar."),
 N("Dua rak buku dipasang selari. Sebatang kayu penyokong memotong kedua-duanya. Sudut antara kayu dengan rak atas ialah 57°. Berapakah sudut selang-seli pada rak bawah, dalam darjah?",57,"°","Sudut selang-seli antara garis selari adalah sama besar."),
 P("Pekerja menyemak dua garisan petak parkir. Garis rentas lintang membentuk sudut sepadan 62° dan 65°. Kesimpulannya:","Garisan itu tidak selari",["Garisan itu selari","Garisan itu berserenjang","Garisan itu kongruen"],"Garis adalah selari hanya jika sudut sepadannya sama."),
 N("Sebuah pintu dibuka 90°. Pintu itu kemudian ditutup sebahagian sehingga garisnya membahagi dua sama sudut tersebut. Berapakah bukaan pintu sekarang, dalam darjah?",45,"°","90° ÷ 2 = 45°."),
 P("Awak mahu menanam pokok yang sama jauh dari dua tiang lampu. Pembinaan yang paling sesuai pada pelan ialah:","Pembahagi dua sama serenjang",["Pembahagi dua sama sudut","Garis selari dengan jalan raya","Sudut 60° pada satu tiang"],"Setiap titik pada pembahagi dua sama serenjang sama jauh dari kedua-dua hujung tembereng garis."),
 N("Jalan P selari dengan Jalan Q. Sebuah jalan pintas memotong kedua-duanya. Dua sudut pedalaman pada sebelah yang sama ialah 3x° dan (x + 40)°. Berapakah nilai x?",35,"","3x + x + 40 = 180, 4x = 140, x = 35.")])
]};

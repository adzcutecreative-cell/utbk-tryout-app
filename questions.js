/* 160 soal internal GemaEdu selaras Framework UTBK SNPMB 2026; bukan soal resmi SNPMB/BPPP. */

const SUBTESTS = [
  {
    "id": "pu",
    "name": "Penalaran Umum",
    "short": "PU",
    "minutes": 30,
    "count": 30,
    "questions": [
      {
        "id": "pu-001",
        "type": "mc",
        "topic": "Penalaran induktif",
        "model": "pola bilangan",
        "stem": "Perhatikan deret 3, 7, 13, 21, 31, .... Bilangan berikutnya adalah ....",
        "options": [
          "39",
          "41",
          "43",
          "45",
          "47"
        ],
        "answer": 2,
        "a": 1,
        "b": -0.8,
        "c": 0.2,
        "explanation": "Selisihnya berturut-turut +4, +6, +8, dan +10. Selisih berikutnya +12, sehingga 31 + 12 = 43."
      },
      {
        "id": "pu-002",
        "type": "mc",
        "topic": "Penalaran induktif",
        "model": "klasifikasi kata",
        "stem": "Kata yang tidak membentuk frasa lazim apabila didahului kata “buah” adalah ....",
        "options": [
          "hati",
          "tangan",
          "bibir",
          "pikiran",
          "meja"
        ],
        "answer": 4,
        "a": 1.1,
        "b": -0.4,
        "c": 0.2,
        "explanation": "“Buah hati”, “buah tangan”, “buah bibir”, dan “buah pikiran” adalah frasa lazim, sedangkan “buah meja” bukan frasa lazim."
      },
      {
        "id": "pu-003",
        "type": "mc",
        "topic": "Penalaran induktif",
        "model": "analogi",
        "stem": "PETA : WILAYAH = .... : ....",
        "options": [
          "daftar isi : halaman",
          "kompas : arah",
          "resep : masakan",
          "denah : ruangan",
          "sampul : buku"
        ],
        "answer": 3,
        "a": 0.9,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Peta adalah representasi wilayah, sebagaimana denah adalah representasi ruangan. Pasangan lain tidak menunjukkan hubungan representasi yang sama."
      },
      {
        "id": "pu-004",
        "type": "mc",
        "topic": "Penalaran induktif",
        "model": "generalisasi data",
        "stem": "Survei terhadap 200 siswa di Sekolah X menunjukkan 150 siswa membawa botol isi ulang dan 50 siswa membeli air kemasan. Kesimpulan yang paling didukung data adalah ....",
        "options": [
          "Sebagian besar responden survei membawa botol isi ulang.",
          "Botol isi ulang menyebabkan siswa lebih hemat.",
          "Siswa yang membeli air kemasan tidak peduli lingkungan.",
          "Pada tahun depan semua responden akan membawa botol isi ulang.",
          "Semua siswa di Indonesia membawa botol isi ulang."
        ],
        "answer": 0,
        "a": 1.2,
        "b": 0.1,
        "c": 0.2,
        "explanation": "Sebanyak 150 dari 200 responden, atau 75%, membawa botol isi ulang. Data hanya mendukung kesimpulan tentang responden survei, bukan sebab-akibat atau generalisasi yang lebih luas.",
        "visual": {
          "type": "bar",
          "title": "Hasil survei 200 siswa Sekolah X",
          "labels": [
            "Membawa botol isi ulang",
            "Membeli air kemasan"
          ],
          "values": [
            150,
            50
          ],
          "yLabel": "jumlah siswa",
          "alt": "Diagram batang: 150 siswa membawa botol isi ulang dan 50 siswa membeli air kemasan dari total 200 responden."
        }
      },
      {
        "id": "pu-005",
        "type": "bool",
        "topic": "Penalaran induktif",
        "model": "pola bilangan",
        "stem": "Pola deret 2, 6, 12, 20, 30, ... berlanjut dengan aturan selisih yang sama. Tentukan benar atau salah setiap pernyataan berikut.",
        "statements": [
          {
            "text": "Suku berikutnya adalah 42.",
            "correct": true
          },
          {
            "text": "Selisih dua suku berurutan bertambah 2 setiap langkah.",
            "correct": true
          },
          {
            "text": "Suku ketujuh adalah 54.",
            "correct": false
          },
          {
            "text": "Semua suku pada deret tersebut genap.",
            "correct": true
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1.3,
        "b": 0.4,
        "c": 0,
        "explanation": "Selisihnya +4, +6, +8, +10, lalu +12 sehingga suku keenam 42 dan suku ketujuh 42 + 14 = 56, bukan 54. Semua suku yang terbentuk genap."
      },
      {
        "id": "pu-006",
        "type": "mc",
        "topic": "Penalaran induktif",
        "model": "klasifikasi bilangan",
        "stem": "Kelompok bilangan yang semua anggotanya merupakan bilangan prima adalah ....",
        "options": [
          "2, 3, 9, 11",
          "5, 7, 11, 13",
          "7, 11, 15, 17",
          "11, 13, 21, 23",
          "13, 17, 19, 25"
        ],
        "answer": 1,
        "a": 0.8,
        "b": -0.6,
        "c": 0.2,
        "explanation": "5, 7, 11, dan 13 semuanya prima. Kelompok lain masing-masing memuat bilangan komposit: 9, 15, 21, atau 25."
      },
      {
        "id": "pu-007",
        "type": "mc",
        "topic": "Penalaran induktif",
        "model": "analogi fungsi",
        "stem": "TERMOMETER : SUHU = .... : ....",
        "options": [
          "kamera : foto",
          "barometer : tekanan udara",
          "payung : hujan",
          "kunci : pintu",
          "peta : perjalanan"
        ],
        "answer": 1,
        "a": 1,
        "b": -0.3,
        "c": 0.2,
        "explanation": "Termometer mengukur suhu, sedangkan barometer mengukur tekanan udara. Pasangan lain tidak menunjukkan hubungan alat ukur dan besaran yang diukur."
      },
      {
        "id": "pu-008",
        "type": "mc",
        "topic": "Penalaran induktif",
        "model": "pola huruf",
        "stem": "Perhatikan pola pasangan huruf AZ, BY, CX, DW, .... Pasangan berikutnya adalah ....",
        "options": [
          "EV",
          "EW",
          "FV",
          "DU",
          "FU"
        ],
        "answer": 0,
        "a": 1.1,
        "b": -0.1,
        "c": 0.2,
        "explanation": "Huruf pertama maju satu langkah: A, B, C, D, E. Huruf kedua mundur satu langkah: Z, Y, X, W, V. Jadi pasangan berikutnya EV."
      },
      {
        "id": "pu-009",
        "type": "mc",
        "topic": "Penalaran induktif",
        "model": "inferensi percobaan",
        "stem": "Dua puluh bibit sejenis dibagi menjadi dua kelompok. Kelompok pertama menerima cahaya cukup dan tumbuh rata-rata 12 cm, sedangkan kelompok kedua menerima cahaya redup dan tumbuh rata-rata 7 cm. Jumlah air kedua kelompok sama. Kesimpulan yang paling didukung percobaan adalah ....",
        "options": [
          "Air tidak berpengaruh terhadap pertumbuhan tanaman.",
          "Bibit di tempat redup pasti mati.",
          "Cahaya adalah satu-satunya faktor pertumbuhan tanaman.",
          "Semua tanaman selalu tumbuh lebih tinggi di tempat terang.",
          "Dalam percobaan ini, cahaya cukup berkaitan dengan pertumbuhan yang lebih tinggi."
        ],
        "answer": 4,
        "a": 1.2,
        "b": 0.2,
        "c": 0.2,
        "explanation": "Perbandingan kedua kelompok menunjukkan rata-rata pertumbuhan kelompok bercahaya cukup lebih tinggi. Kesimpulan harus dibatasi pada percobaan tersebut dan tidak menyatakan cahaya sebagai satu-satunya faktor.",
        "visual": {
          "type": "bar",
          "title": "Rata-rata tinggi bibit setelah percobaan",
          "labels": [
            "Cahaya cukup",
            "Cahaya redup"
          ],
          "values": [
            12,
            7
          ],
          "unit": " cm",
          "yLabel": "tinggi rata-rata (cm)",
          "alt": "Diagram batang: bibit dengan cahaya cukup tumbuh rata-rata 12 cm, bibit cahaya redup 7 cm, jumlah air sama."
        }
      },
      {
        "id": "pu-010",
        "type": "short",
        "topic": "Penalaran induktif",
        "model": "pola bilangan",
        "stem": "Perhatikan deret 1, 1, 2, 3, 5, 8, 13, .... Tuliskan bilangan berikutnya.",
        "answer": "21",
        "accept": [
          "21"
        ],
        "a": 0.9,
        "b": -0.5,
        "c": 0,
        "explanation": "Setiap suku mulai suku ketiga merupakan jumlah dua suku sebelumnya. Jadi suku berikutnya 8 + 13 = 21."
      },
      {
        "id": "pu-011",
        "type": "mc",
        "topic": "Penalaran deduktif",
        "model": "silogisme",
        "stem": "Semua peserta yang lolos verifikasi mendapat kartu peserta. Rani mendapat kartu peserta. Kesimpulan yang pasti benar adalah ....",
        "options": [
          "Rani pasti lolos verifikasi.",
          "Rani pasti tidak lolos verifikasi.",
          "Semua pemegang kartu peserta lolos verifikasi.",
          "Tidak dapat dipastikan bahwa Rani lolos verifikasi.",
          "Rani mendapat kartu karena alasan lain."
        ],
        "answer": 3,
        "a": 1.3,
        "b": 0.3,
        "c": 0.2,
        "explanation": "Premis hanya menyatakan peserta yang lolos pasti mendapat kartu, bukan bahwa hanya peserta yang lolos yang dapat mendapat kartu. Karena itu status verifikasi Rani belum dapat dipastikan."
      },
      {
        "id": "pu-012",
        "type": "mc",
        "topic": "Penalaran deduktif",
        "model": "modus tollens",
        "stem": "Jika hujan deras, maka jalan menjadi licin. Jalan tidak licin. Kesimpulan yang pasti benar adalah ....",
        "options": [
          "Hujan deras.",
          "Tidak hujan deras.",
          "Jalan akan licin.",
          "Hujan ringan pasti turun.",
          "Tidak ada kesimpulan yang dapat ditarik."
        ],
        "answer": 1,
        "a": 1,
        "b": 0,
        "c": 0.2,
        "explanation": "Kontrapositif premis pertama adalah: jika jalan tidak licin, maka tidak hujan deras. Premis kedua menyatakan jalan tidak licin, sehingga kesimpulannya tidak hujan deras."
      },
      {
        "id": "pu-013",
        "type": "mc",
        "topic": "Penalaran deduktif",
        "model": "urutan posisi",
        "stem": "Empat kursi berjajar dari kiri ke kanan. A duduk tepat di kiri B. C duduk tepat di kanan B. D duduk di kursi paling kiri. Urutan duduk dari kiri ke kanan adalah ....",
        "options": [
          "D-C-B-A",
          "A-B-C-D",
          "D-A-B-C",
          "D-B-A-C",
          "A-D-B-C"
        ],
        "answer": 2,
        "a": 1.1,
        "b": 0.2,
        "c": 0.2,
        "explanation": "D berada paling kiri. A tepat di kiri B dan C tepat di kanan B membentuk rangkaian A-B-C, sehingga urutannya D-A-B-C.",
        "visual": {
          "type": "seating",
          "seats": [
            "",
            "",
            "",
            ""
          ],
          "caption": "Empat kursi berjajar — kiri ke kanan",
          "note": "Petunjuk: A tepat di kiri B · C tepat di kanan B · D paling kiri",
          "alt": "Diagram empat kursi kosong berjajar dari kiri ke kanan dengan petunjuk posisi A, B, C, dan D."
        }
      },
      {
        "id": "pu-014",
        "type": "mc",
        "topic": "Penalaran deduktif",
        "model": "himpunan",
        "stem": "Semua editor adalah pembaca teliti. Sebagian pembaca teliti adalah penulis. Kesimpulan yang tepat adalah ....",
        "options": [
          "Semua editor adalah penulis.",
          "Sebagian editor pasti penulis.",
          "Tidak ada editor yang penulis.",
          "Belum dapat dipastikan ada editor yang juga penulis.",
          "Semua penulis adalah editor."
        ],
        "answer": 3,
        "a": 1.4,
        "b": 0.6,
        "c": 0.2,
        "explanation": "Pembaca teliti yang merupakan penulis belum tentu termasuk kelompok editor. Oleh karena itu, keberadaan editor yang juga penulis belum dapat dipastikan dari premis."
      },
      {
        "id": "pu-015",
        "type": "bool",
        "topic": "Penalaran deduktif",
        "model": "logika proposisi",
        "stem": "Semua anggota klub catur berlatih pada hari Jumat. Sinta adalah anggota klub catur. Bima berlatih pada hari Jumat. Tentukan benar atau salah setiap pernyataan berikut.",
        "statements": [
          {
            "text": "Sinta berlatih pada hari Jumat.",
            "correct": true
          },
          {
            "text": "Bima pasti anggota klub catur.",
            "correct": false
          },
          {
            "text": "Jika seseorang tidak berlatih pada hari Jumat, ia bukan anggota klub catur.",
            "correct": true
          },
          {
            "text": "Semua orang yang berlatih pada hari Jumat adalah anggota klub catur.",
            "correct": false
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1.2,
        "b": 0.4,
        "c": 0,
        "explanation": "Sinta termasuk semua anggota yang berlatih Jumat. Sebaliknya, berlatih Jumat tidak membuktikan seseorang anggota klub, sehingga pernyataan tentang Bima dan semua peserta latihan tidak pasti. Kontrapositif premis pertama membuat pernyataan ketiga benar."
      },
      {
        "id": "pu-016",
        "type": "mc",
        "topic": "Penalaran deduktif",
        "model": "syarat perlu",
        "stem": "Siswa boleh masuk laboratorium hanya jika memakai jas laboratorium. Dito boleh masuk laboratorium. Kesimpulan yang pasti benar adalah ....",
        "options": [
          "Dito memakai jas laboratorium.",
          "Dito tidak memakai jas laboratorium.",
          "Semua siswa memakai jas laboratorium.",
          "Jas laboratorium menjamin siswa boleh masuk.",
          "Tidak dapat ditarik kesimpulan tentang jas Dito."
        ],
        "answer": 0,
        "a": 1,
        "b": 0.1,
        "c": 0.2,
        "explanation": "Memakai jas adalah syarat perlu untuk boleh masuk laboratorium. Karena Dito boleh masuk, syarat perlu itu harus terpenuhi, yaitu Dito memakai jas laboratorium."
      },
      {
        "id": "pu-017",
        "type": "mc",
        "topic": "Penalaran deduktif",
        "model": "negasi",
        "stem": "Negasi dari pernyataan “Semua peserta membawa kalkulator” adalah ....",
        "options": [
          "Semua peserta tidak membawa kalkulator.",
          "Tidak ada peserta yang membawa kalkulator.",
          "Ada peserta yang tidak membawa kalkulator.",
          "Sebagian peserta membawa kalkulator.",
          "Ada peserta yang membawa kalkulator."
        ],
        "answer": 2,
        "a": 0.9,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Negasi “semua peserta membawa kalkulator” adalah terdapat sekurang-kurangnya satu peserta yang tidak membawa kalkulator."
      },
      {
        "id": "pu-018",
        "type": "mc",
        "topic": "Penalaran deduktif",
        "model": "urutan ranking",
        "stem": "Raka lebih tinggi daripada Vina. Vina lebih tinggi daripada Sari. Sari lebih tinggi daripada Tono. Tono lebih tinggi daripada Uma. Siswa tertinggi ketiga adalah ....",
        "options": [
          "Raka",
          "Vina",
          "Sari",
          "Tono",
          "Uma"
        ],
        "answer": 2,
        "a": 0.8,
        "b": -0.7,
        "c": 0.2,
        "explanation": "Urutan dari yang tertinggi adalah Raka, Vina, Sari, Tono, lalu Uma. Dengan demikian, tertinggi ketiga adalah Sari."
      },
      {
        "id": "pu-019",
        "type": "mc",
        "topic": "Penalaran deduktif",
        "model": "penalaran analitik",
        "stem": "A, B, C, dan D presentasi pada hari Senin sampai Kamis, masing-masing satu hari. A presentasi sebelum B. C presentasi sesudah B. D presentasi tepat sebelum A. Urutan presentasi adalah ....",
        "options": [
          "D-A-B-C",
          "A-D-B-C",
          "D-B-A-C",
          "B-C-D-A",
          "A-B-C-D"
        ],
        "answer": 0,
        "a": 1.3,
        "b": 0.5,
        "c": 0.2,
        "explanation": "D tepat sebelum A, A sebelum B, dan B sebelum C. Rangkaian lengkapnya D-A-B-C.",
        "visual": {
          "type": "table",
          "title": "Jadwal presentasi Senin–Kamis",
          "head": [
            "Hari",
            "Senin",
            "Selasa",
            "Rabu",
            "Kamis"
          ],
          "rows": [
            [
              "Penyaji",
              "?",
              "?",
              "?",
              "?"
            ]
          ],
          "caption": "Petunjuk: A sebelum B · C sesudah B · D tepat sebelum A",
          "alt": "Tabel jadwal presentasi Senin sampai Kamis yang masih kosong, dengan petunjuk urutan A, B, C, dan D."
        }
      },
      {
        "id": "pu-020",
        "type": "short",
        "topic": "Penalaran deduktif",
        "model": "modus ponens",
        "stem": "Jika lampu indikator menyala, maka mesin bekerja. Lampu indikator menyala. Tuliskan kesimpulan tentang mesin.",
        "answer": "mesin bekerja",
        "accept": [
          "mesin bekerja",
          "Mesin bekerja",
          "mesin pasti bekerja"
        ],
        "a": 1,
        "b": -0.3,
        "c": 0,
        "explanation": "Premis berbentuk jika P maka Q dan P benar. Dengan modus ponens, Q benar, yaitu mesin bekerja."
      },
      {
        "id": "pu-021",
        "type": "mc",
        "topic": "Penalaran kuantitatif",
        "model": "persentase bertingkat",
        "stem": "Harga sebuah tas Rp200.000,00. Tas mendapat diskon 20%, kemudian diskon tambahan 10% dari harga setelah diskon pertama. Harga yang harus dibayar adalah ....",
        "options": [
          "Rp140.000,00",
          "Rp144.000,00",
          "Rp150.000,00",
          "Rp160.000,00",
          "Rp180.000,00"
        ],
        "answer": 1,
        "a": 1.1,
        "b": 0,
        "c": 0.2,
        "explanation": "Setelah diskon 20%, harga menjadi Rp160.000,00. Diskon tambahan 10% mengurangi Rp16.000,00, sehingga harga akhir Rp144.000,00.",
        "visual": {
          "type": "flow",
          "steps": [
            "Harga awal Rp200.000",
            "Diskon 20%",
            "Diskon tambahan 10%",
            "Harga bayar = ?"
          ],
          "alt": "Alur harga tas 200 ribu rupiah yang mendapat diskon 20 persen lalu diskon tambahan 10 persen."
        }
      },
      {
        "id": "pu-022",
        "type": "mc",
        "topic": "Penalaran kuantitatif",
        "model": "rata-rata",
        "stem": "Rata-rata empat bilangan adalah 18. Jika bilangan kelima adalah 28, rata-rata kelima bilangan tersebut adalah ....",
        "options": [
          "22",
          "23",
          "19",
          "20",
          "21"
        ],
        "answer": 3,
        "a": 0.9,
        "b": -0.4,
        "c": 0.2,
        "explanation": "Jumlah empat bilangan pertama 4 × 18 = 72. Setelah ditambah 28, jumlahnya 100 dan rata-ratanya 100 : 5 = 20."
      },
      {
        "id": "pu-023",
        "type": "mc",
        "topic": "Penalaran kuantitatif",
        "model": "perbandingan",
        "stem": "Campuran sirup dan air dibuat dengan perbandingan 2 : 5. Jika volume campuran seluruhnya 35 liter, volume sirup adalah ....",
        "options": [
          "14 liter",
          "20 liter",
          "25 liter",
          "7 liter",
          "10 liter"
        ],
        "answer": 4,
        "a": 0.8,
        "b": -0.8,
        "c": 0.2,
        "explanation": "Jumlah bagian perbandingan 2 + 5 = 7. Volume sirup adalah 2/7 × 35 = 10 liter.",
        "visual": {
          "type": "ratio",
          "title": "Perbandingan campuran sirup dan air",
          "totalLabel": "total campuran 35 liter",
          "parts": [
            {
              "label": "Sirup",
              "value": 2,
              "color": "#C0392B"
            },
            {
              "label": "Air",
              "value": 5,
              "color": "#3E7CB1"
            }
          ],
          "alt": "Batang perbandingan sirup berbanding air sama dengan 2 berbanding 5, total campuran 35 liter."
        }
      },
      {
        "id": "pu-024",
        "type": "mc",
        "topic": "Penalaran kuantitatif",
        "model": "kecepatan",
        "stem": "Dua kendaraan berangkat bersamaan dari kota yang berjarak 180 km dan bergerak saling mendekat. Kecepatan kendaraan pertama 60 km/jam dan kendaraan kedua 40 km/jam. Keduanya bertemu setelah ....",
        "options": [
          "1 jam 48 menit",
          "2 jam",
          "2 jam 15 menit",
          "3 jam",
          "1 jam 30 menit"
        ],
        "answer": 0,
        "a": 1.2,
        "b": 0.3,
        "c": 0.2,
        "explanation": "Kecepatan relatifnya 60 + 40 = 100 km/jam. Waktu bertemu 180 : 100 = 1,8 jam, yaitu 1 jam 48 menit.",
        "visual": {
          "type": "distance",
          "title": "Dua kendaraan saling mendekat",
          "leftLabel": "Kendaraan pertama",
          "leftSpeed": "60 km/jam →",
          "rightLabel": "Kendaraan kedua",
          "rightSpeed": "← 40 km/jam",
          "total": "jarak awal 180 km",
          "alt": "Diagram dua kendaraan berjarak 180 kilometer bergerak saling mendekat dengan kecepatan 60 dan 40 kilometer per jam."
        }
      },
      {
        "id": "pu-025",
        "type": "mc",
        "topic": "Penalaran kuantitatif",
        "model": "peluang",
        "stem": "Sebuah kantong berisi 4 kelereng merah dan 6 kelereng biru. Satu kelereng diambil secara acak. Peluang terambil kelereng merah adalah ....",
        "options": [
          "3/5",
          "2/3",
          "1/6",
          "1/4",
          "2/5"
        ],
        "answer": 4,
        "a": 1,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Ada 4 kelereng merah dari total 10 kelereng, sehingga peluangnya 4/10 = 2/5.",
        "visual": {
          "type": "marbles",
          "title": "Isi kantong kelereng",
          "groups": [
            {
              "label": "Merah",
              "count": 4,
              "color": "#C0392B"
            },
            {
              "label": "Biru",
              "count": 6,
              "color": "#3E7CB1"
            }
          ],
          "alt": "Gambar kantong berisi 4 kelereng merah dan 6 kelereng biru."
        }
      },
      {
        "id": "pu-026",
        "type": "mc",
        "topic": "Penalaran kuantitatif",
        "model": "barisan aritmetika",
        "stem": "Barisan aritmetika mempunyai suku pertama 5 dan beda 3. Jumlah 10 suku pertama barisan tersebut adalah ....",
        "options": [
          "170",
          "180",
          "185",
          "190",
          "200"
        ],
        "answer": 2,
        "a": 1.3,
        "b": 0.4,
        "c": 0.2,
        "explanation": "Jumlahnya 10/2 × (2×5 + 9×3) = 5 × 37 = 185.",
        "visual": {
          "type": "bar",
          "title": "Barisan aritmetika: suku pertama 5, beda 3",
          "labels": [
            "U1",
            "U2",
            "U3",
            "U4",
            "U5",
            "U6",
            "U7",
            "U8",
            "U9",
            "U10"
          ],
          "values": [
            5,
            8,
            11,
            14,
            17,
            20,
            23,
            26,
            29,
            32
          ],
          "alt": "Diagram batang sepuluh suku pertama barisan aritmetika mulai 5 dengan beda 3, berakhir 32."
        }
      },
      {
        "id": "pu-027",
        "type": "mc",
        "topic": "Penalaran kuantitatif",
        "model": "persamaan linear",
        "stem": "Umur ibu tiga kali umur anaknya. Jumlah umur ibu dan anak adalah 48 tahun. Umur ibu dan anak berturut-turut adalah ....",
        "options": [
          "36 tahun dan 12 tahun",
          "39 tahun dan 9 tahun",
          "42 tahun dan 6 tahun",
          "30 tahun dan 18 tahun",
          "33 tahun dan 15 tahun"
        ],
        "answer": 0,
        "a": 1.1,
        "b": 0.1,
        "c": 0.2,
        "explanation": "Jika umur anak x, umur ibu 3x. Persamaannya x + 3x = 48, sehingga x = 12 dan umur ibu 36 tahun."
      },
      {
        "id": "pu-028",
        "type": "bool",
        "topic": "Penalaran kuantitatif",
        "model": "interpretasi data",
        "stem": "Penjualan sebuah toko adalah 80 unit pada Januari, 100 unit pada Februari, 90 unit pada Maret, dan 110 unit pada April. Tentukan benar atau salah setiap pernyataan berikut.",
        "statements": [
          {
            "text": "Penjualan Februari naik 25% dari Januari.",
            "correct": true
          },
          {
            "text": "Penjualan Maret turun 10% dari Februari.",
            "correct": true
          },
          {
            "text": "Penjualan April adalah yang tertinggi.",
            "correct": true
          },
          {
            "text": "Rata-rata penjualan selama empat bulan adalah 100 unit.",
            "correct": false
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1.2,
        "b": 0.5,
        "c": 0,
        "explanation": "Kenaikan Februari 20 dari 80 = 25%. Penurunan Maret 10 dari 100 = 10%. April tertinggi dengan 110 unit. Total penjualan 380 unit, sehingga rata-ratanya 95 unit, bukan 100 unit.",
        "visual": {
          "type": "line",
          "title": "Penjualan toko Januari–April",
          "labels": [
            "Jan",
            "Feb",
            "Mar",
            "Apr"
          ],
          "series": [
            {
              "name": "unit terjual",
              "values": [
                80,
                100,
                90,
                110
              ]
            }
          ],
          "showValues": true,
          "alt": "Grafik garis penjualan toko: Januari 80, Februari 100, Maret 90, April 110 unit."
        }
      },
      {
        "id": "pu-029",
        "type": "short",
        "topic": "Penalaran kuantitatif",
        "model": "persamaan linear",
        "stem": "Jika 3x + 7 = 25, tuliskan nilai x.",
        "answer": "6",
        "accept": [
          "6",
          "x=6",
          "x = 6"
        ],
        "a": 0.8,
        "b": -0.9,
        "c": 0,
        "explanation": "Kurangi kedua ruas dengan 7 sehingga 3x = 18. Dengan demikian x = 6."
      },
      {
        "id": "pu-030",
        "type": "mc",
        "topic": "Penalaran kuantitatif",
        "model": "geometri",
        "stem": "Keliling persegi panjang adalah 36 cm. Panjangnya 4 cm lebih dari lebarnya. Luas persegi panjang tersebut adalah ....",
        "options": [
          "88 cm²",
          "63 cm²",
          "70 cm²",
          "77 cm²",
          "84 cm²"
        ],
        "answer": 3,
        "a": 1.2,
        "b": 0.2,
        "c": 0.2,
        "explanation": "Jika lebar x, panjang x + 4. Keliling 2(x + x + 4) = 36 menghasilkan x = 7, sehingga panjang 11 cm dan luas 7 × 11 = 77 cm².",
        "visual": {
          "type": "shape",
          "kind": "rect",
          "title": "Persegi panjang",
          "top": "panjang = lebar + 4 cm",
          "side": "lebar",
          "bottom": "keliling = 36 cm",
          "alt": "Gambar persegi panjang dengan panjang sama dengan lebar ditambah 4 sentimeter dan keliling 36 sentimeter."
        }
      }
    ]
  },
  {
    "id": "ppu",
    "name": "Pengetahuan dan Pemahaman Umum",
    "short": "PPU",
    "minutes": 15,
    "count": 20,
    "questions": [
      {
        "id": "ppu-001",
        "type": "mc",
        "topic": "Pemahaman leksikal",
        "model": "makna kata dalam konteks",
        "stem": "“Warga pesisir rentan terhadap banjir rob karena permukiman mereka berada di dataran rendah.” Makna kata “rentan” dalam kalimat tersebut adalah ....",
        "options": [
          "kebal terhadap dampak",
          "mudah terkena dampak",
          "jauh dari bahaya",
          "terbiasa mengungsi",
          "tidak peduli terhadap risiko"
        ],
        "answer": 1,
        "a": 1,
        "b": -0.8,
        "c": 0.2,
        "explanation": "Konteks permukiman di dataran rendah menunjukkan warga mudah terkena dampak banjir rob, sehingga “rentan” berarti mudah terkena dampak.",
        "visual": {
          "type": "scene",
          "name": "rob",
          "title": "Permukiman pesisir dan banjir rob",
          "alt": "Diagram penampang pesisir: laut saat pasang, tanggul, rumah yang ditinggikan, dan tanah yang turun karena air tanah dipompa."
        }
      },
      {
        "id": "ppu-002",
        "type": "mc",
        "topic": "Pemahaman leksikal",
        "model": "antonim dalam konteks",
        "stem": "“Gejala penyakit itu masih laten sehingga belum tampak pada pemeriksaan awal.” Antonim kata “laten” dalam kalimat tersebut adalah ....",
        "options": [
          "kronis",
          "menular",
          "ringan",
          "tersembunyi",
          "muncul nyata"
        ],
        "answer": 4,
        "a": 1.1,
        "b": -0.4,
        "c": 0.2,
        "explanation": "“Laten” berarti tersembunyi atau belum tampak. Lawan maknanya dalam konteks gejala adalah muncul nyata."
      },
      {
        "id": "ppu-003",
        "type": "mc",
        "topic": "Pemahaman leksikal",
        "model": "makna frasa",
        "stem": "“Setelah ayahnya pensiun, Dimas menjadi tulang punggung keluarga.” Makna frasa “tulang punggung” adalah ....",
        "options": [
          "penopang utama nafkah",
          "anggota keluarga yang paling kuat",
          "orang yang mengambil semua keputusan",
          "pekerja dengan jabatan tertinggi",
          "anak tertua"
        ],
        "answer": 0,
        "a": 0.9,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Dalam konteks keluarga, “tulang punggung” adalah orang yang menjadi penopang utama, terutama dalam memenuhi nafkah."
      },
      {
        "id": "ppu-004",
        "type": "mc",
        "topic": "Pemahaman leksikal",
        "model": "kata baku",
        "stem": "Kata yang merupakan bentuk baku adalah ....",
        "options": [
          "resiko",
          "ijin",
          "analisis",
          "aktifitas",
          "apotik"
        ],
        "answer": 2,
        "a": 1.2,
        "b": 0.1,
        "c": 0.2,
        "explanation": "Bentuk baku kelima kata tersebut berturut-turut adalah risiko, izin, analisis, aktivitas, dan apotek. Jadi yang sudah baku adalah “analisis”."
      },
      {
        "id": "ppu-005",
        "type": "mc",
        "topic": "Pemahaman leksikal",
        "model": "bentuk kata",
        "stem": "Kalimat yang tepat adalah “Pemerintah .... bantuan kepada warga yang terdampak banjir.” Kata yang tepat untuk melengkapi kalimat tersebut adalah ....",
        "options": [
          "menyalurkan",
          "penyaluran",
          "tersalur",
          "salur",
          "disalurkan"
        ],
        "answer": 0,
        "a": 1.3,
        "b": 0.4,
        "c": 0.2,
        "explanation": "Subjek “pemerintah” memerlukan predikat verba aktif “menyalurkan” karena pemerintah melakukan tindakan menyalurkan bantuan."
      },
      {
        "id": "ppu-006",
        "type": "mc",
        "topic": "Pemahaman kalimat",
        "model": "kalimat efektif",
        "stem": "Kalimat yang efektif adalah ....",
        "options": [
          "Di dalam rapat itu membahas program kerja tahunan.",
          "Para siswa-siswa berkumpul di aula.",
          "Para siswa berkumpul di aula untuk mengikuti pengarahan.",
          "Bagi siswa yang belum mengumpulkan tugas diharapkan segera mengumpulkan.",
          "Karena hujan deras, maka pertandingan ditunda."
        ],
        "answer": 2,
        "a": 0.8,
        "b": -0.6,
        "c": 0.2,
        "explanation": "Kalimat ketiga tidak mengandung pengulangan makna, subjeknya jelas, dan strukturnya lengkap. Kalimat lain mengandung redundansi atau struktur yang tidak tepat."
      },
      {
        "id": "ppu-007",
        "type": "mc",
        "topic": "Pemahaman kalimat",
        "model": "hubungan antarkalimat",
        "stem": "“Harga bahan pokok naik dalam dua bulan terakhir. ...., daya beli masyarakat menurun.” Kata penghubung yang tepat adalah ....",
        "options": [
          "Selain itu",
          "Misalnya",
          "Namun",
          "Sebaliknya",
          "Akibatnya"
        ],
        "answer": 4,
        "a": 1,
        "b": -0.3,
        "c": 0.2,
        "explanation": "Penurunan daya beli merupakan akibat kenaikan harga bahan pokok, sehingga penghubung yang tepat adalah “akibatnya”."
      },
      {
        "id": "ppu-008",
        "type": "mc",
        "topic": "Pemahaman informasi",
        "model": "bacaan pendek: ide pokok",
        "stem": "Perpustakaan keliling mengunjungi desa yang jauh dari perpustakaan kota setiap dua minggu. Koleksinya meliputi buku anak, pertanian, dan kesehatan. Warga dapat meminjam buku tanpa biaya. Kehadiran layanan ini memperluas akses bacaan bagi masyarakat desa.\n\nIde pokok bacaan tersebut adalah ....",
        "options": [
          "Perpustakaan kota harus ditutup.",
          "Jadwal kunjungan perpustakaan keliling adalah dua minggu sekali.",
          "Koleksi perpustakaan keliling hanya berisi buku anak.",
          "Perpustakaan keliling memperluas akses bacaan masyarakat desa.",
          "Warga desa tidak perlu membaca buku pertanian."
        ],
        "answer": 3,
        "a": 1.1,
        "b": -0.1,
        "c": 0.2,
        "explanation": "Seluruh rincian tentang kunjungan, koleksi, dan peminjaman gratis mendukung gagasan bahwa perpustakaan keliling memperluas akses bacaan masyarakat desa.",
        "visual": {
          "type": "flow",
          "title": "Layanan perpustakaan keliling",
          "steps": [
            "Kunjungan tiap 2 minggu",
            "Buku anak, pertanian, kesehatan",
            "Pinjam tanpa biaya"
          ],
          "alt": "Alur layanan perpustakaan keliling: kunjungan tiap dua minggu, koleksi buku anak pertanian dan kesehatan, peminjaman tanpa biaya."
        }
      },
      {
        "id": "ppu-009",
        "type": "mc",
        "topic": "Pemahaman informasi",
        "model": "bacaan pendek: simpulan",
        "stem": "Sampah organik dari pasar diolah menjadi kompos oleh kelompok warga. Pengolahan itu mengurangi sampah yang dikirim ke tempat pembuangan akhir. Kompos yang dihasilkan juga digunakan petani sebagai pupuk.\n\nSimpulan yang tepat adalah ....",
        "options": [
          "Pasar harus berhenti menghasilkan sampah organik.",
          "Kompos hanya berguna untuk mengurangi sampah.",
          "Petani tidak membutuhkan pupuk.",
          "Sampah organik tidak bermanfaat bagi petani.",
          "Pengolahan sampah organik memberi manfaat lingkungan dan pertanian."
        ],
        "answer": 4,
        "a": 1.2,
        "b": 0.2,
        "c": 0.2,
        "explanation": "Bacaan menyebut dua manfaat: mengurangi sampah ke tempat pembuangan akhir dan menyediakan pupuk bagi petani."
      },
      {
        "id": "ppu-010",
        "type": "mc",
        "topic": "Pemahaman informasi",
        "model": "rujukan kata ganti",
        "stem": "Bu Dita menerima laporan dari Rani. Ia meminta Rani memperbaiki bagian keuangan sebelum laporan diteruskan kepada kepala sekolah.\n\nKata “ia” merujuk kepada ....",
        "options": [
          "Bu Dita",
          "kepala sekolah",
          "bagian keuangan",
          "laporan",
          "Rani"
        ],
        "answer": 0,
        "a": 0.9,
        "b": -0.5,
        "c": 0.2,
        "explanation": "Subjek kalimat pertama adalah Bu Dita dan kalimat berikutnya menyatakan ia meminta Rani memperbaiki laporan, sehingga “ia” merujuk kepada Bu Dita."
      },
      {
        "id": "ppu-011",
        "type": "mc",
        "topic": "Pengetahuan umum sosial-budaya",
        "model": "nilai Pancasila",
        "stem": "Pengambilan keputusan melalui musyawarah untuk mencapai mufakat terutama mencerminkan sila Pancasila ke-....",
        "options": [
          "satu",
          "dua",
          "tiga",
          "empat",
          "lima"
        ],
        "answer": 3,
        "a": 1.3,
        "b": 0.3,
        "c": 0.2,
        "explanation": "Sila keempat berbunyi “Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan”, sehingga berkaitan langsung dengan musyawarah untuk mufakat."
      },
      {
        "id": "ppu-012",
        "type": "mc",
        "topic": "Pengetahuan umum sosial-budaya",
        "model": "budaya daerah",
        "stem": "Pasangan alat musik tradisional dan daerah asalnya yang tepat adalah ....",
        "options": [
          "kecapi — Sulawesi Selatan",
          "angklung — Sumatra Barat",
          "sasando — Nusa Tenggara Timur",
          "kolintang — Jawa Timur",
          "tifa — Aceh"
        ],
        "answer": 2,
        "a": 1,
        "b": 0,
        "c": 0.2,
        "explanation": "Sasando berasal dari Nusa Tenggara Timur, khususnya Pulau Rote. Pasangan lain tidak sesuai dengan daerah asal alat musiknya."
      },
      {
        "id": "ppu-013",
        "type": "bool",
        "topic": "Pemahaman informasi",
        "model": "bacaan pendek: kesesuaian informasi",
        "stem": "Pasar tradisional Melati buka pukul 05.00–12.00 dan ditempati 120 pedagang. Sebagian pedagang menerima pembayaran digital. Pengelola menyediakan area parkir sepeda di sisi timur pasar.\n\nTentukan sesuai atau tidak sesuai setiap pernyataan berikut dengan bacaan.",
        "statements": [
          {
            "text": "Pasar tradisional Melati tutup pada pukul 12.00.",
            "correct": true
          },
          {
            "text": "Semua pedagang menerima pembayaran digital.",
            "correct": false
          },
          {
            "text": "Tersedia area parkir sepeda di sisi timur pasar.",
            "correct": true
          },
          {
            "text": "Jumlah pedagang di pasar tersebut adalah 120 orang.",
            "correct": true
          }
        ],
        "labels": [
          "Sesuai",
          "Tidak sesuai"
        ],
        "a": 1.1,
        "b": 0.2,
        "c": 0,
        "explanation": "Bacaan menyatakan pasar buka sampai pukul 12.00, ditempati 120 pedagang, dan menyediakan parkir sepeda. Pembayaran digital hanya diterima sebagian pedagang, bukan semua.",
        "visual": {
          "type": "scene",
          "name": "pasarPeta",
          "alt": "Denah Pasar Tradisional Melati: los 120 pedagang, buka pukul 05.00 sampai 12.00, area parkir sepeda di sisi timur."
        }
      },
      {
        "id": "ppu-014",
        "type": "mc",
        "topic": "Pemahaman informasi",
        "model": "bacaan panjang: ide utama",
        "stem": "Hutan mangrove melindungi pesisir dari abrasi dan gelombang. Akar mangrove menahan sedimen serta menjadi tempat hidup berbagai ikan dan kepiting muda. Ketika mangrove ditebang, garis pantai lebih mudah terkikis dan habitat biota pesisir berkurang.\n\nUpaya penanaman kembali mangrove melibatkan warga, pelajar, dan pemerintah daerah. Selain memulihkan lingkungan, kegiatan tersebut membuka peluang wisata edukasi dan perikanan yang lebih lestari.\n\nIde utama bacaan tersebut adalah ....",
        "options": [
          "Pelajar tidak perlu terlibat dalam penanaman mangrove.",
          "Abrasi hanya terjadi di daerah tanpa penduduk.",
          "Mangrove hanya bermanfaat sebagai objek wisata.",
          "Penebangan mangrove tidak memengaruhi biota pesisir.",
          "Mangrove penting bagi perlindungan pesisir dan kehidupan masyarakat."
        ],
        "answer": 4,
        "a": 1.4,
        "b": 0.6,
        "c": 0.2,
        "explanation": "Bacaan membahas fungsi ekologis mangrove, dampak penebangannya, dan manfaat pemulihannya bagi lingkungan serta masyarakat.",
        "visual": {
          "type": "scene",
          "name": "mangrove",
          "title": "Mangrove melindungi pesisir",
          "alt": "Diagram hutan mangrove: akar napas, akar penahan sedimen, lumpur miskin oksigen, dan karbon biru yang tersimpan."
        }
      },
      {
        "id": "ppu-015",
        "type": "mc",
        "topic": "Pemahaman informasi",
        "model": "bacaan panjang: detail informasi",
        "stem": "Festival budaya Desa Sukamaju diselenggarakan selama tiga hari. Hari pertama diisi pameran kerajinan, hari kedua pertunjukan tari tradisional, dan hari ketiga lomba kuliner berbahan pangan lokal. Panitia menyediakan stan khusus bagi pelaku usaha kecil agar produk mereka dikenal pengunjung.\n\nMenurut bacaan, kegiatan pada hari kedua adalah ....",
        "options": [
          "pelatihan usaha kecil",
          "penutupan festival",
          "pameran kerajinan",
          "pertunjukan tari tradisional",
          "lomba kuliner"
        ],
        "answer": 3,
        "a": 1.2,
        "b": 0.4,
        "c": 0.2,
        "explanation": "Bacaan secara eksplisit menyatakan hari kedua diisi pertunjukan tari tradisional.",
        "visual": {
          "type": "table",
          "title": "Jadwal Festival Budaya Desa Sukamaju",
          "head": [
            "Hari",
            "Kegiatan"
          ],
          "rows": [
            [
              "Hari pertama",
              "Pameran kerajinan"
            ],
            [
              "Hari kedua",
              "?"
            ],
            [
              "Hari ketiga",
              "Lomba kuliner pangan lokal"
            ]
          ],
          "caption": "Stan khusus pelaku usaha kecil tersedia selama festival.",
          "alt": "Tabel jadwal festival tiga hari: hari pertama pameran kerajinan, hari kedua ditanyakan, hari ketiga lomba kuliner."
        }
      },
      {
        "id": "ppu-016",
        "type": "mc",
        "topic": "Pemahaman leksikal",
        "model": "bacaan panjang: makna kata",
        "stem": "Program pendampingan usaha kecil dirancang secara inklusif. Perempuan, penyandang disabilitas, dan warga lanjut usia diberi kesempatan yang sama untuk mengikuti pelatihan pemasaran digital. Pendamping juga menyediakan materi dalam format yang mudah diakses.\n\nMakna kata “inklusif” dalam bacaan adalah ....",
        "options": [
          "hanya untuk kelompok tertentu",
          "melibatkan berbagai kelompok secara setara",
          "berlangsung dalam waktu singkat",
          "berfokus pada teknologi",
          "dikelola oleh pemerintah"
        ],
        "answer": 1,
        "a": 1,
        "b": 0.1,
        "c": 0.2,
        "explanation": "Konteks pemberian kesempatan yang sama kepada perempuan, penyandang disabilitas, dan warga lanjut usia menunjukkan “inklusif” berarti melibatkan berbagai kelompok secara setara."
      },
      {
        "id": "ppu-017",
        "type": "mc",
        "topic": "Pemahaman informasi",
        "model": "bacaan panjang: simpulan",
        "stem": "Ruang terbuka hijau memberi tempat warga berolahraga dan berkumpul. Pepohonan di dalamnya membantu menurunkan suhu lingkungan dan menyerap air hujan. Namun, manfaat itu berkurang apabila ruang hijau dipenuhi sampah atau dialihfungsikan menjadi lahan parkir.\n\nSimpulan yang tepat adalah ....",
        "options": [
          "Ruang terbuka hijau tidak memerlukan perawatan.",
          "Manfaat ruang terbuka hijau perlu dijaga melalui pengelolaan yang baik.",
          "Lahan parkir lebih bermanfaat daripada pepohonan.",
          "Warga tidak membutuhkan tempat berkumpul.",
          "Sampah tidak memengaruhi fungsi ruang hijau."
        ],
        "answer": 1,
        "a": 0.9,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Bacaan menunjukkan manfaat sosial dan lingkungan ruang terbuka hijau, tetapi manfaat tersebut dapat berkurang oleh sampah dan alih fungsi, sehingga pengelolaannya perlu dijaga."
      },
      {
        "id": "ppu-018",
        "type": "mc",
        "topic": "Pemahaman kalimat",
        "model": "kalimat sumbang",
        "stem": "(1) Membaca secara teratur dapat memperluas kosakata. (2) Kegiatan itu juga melatih kemampuan memahami gagasan. (3) Harga sepeda lipat mengalami kenaikan pada bulan ini. (4) Karena itu, membaca bermanfaat bagi pengembangan kemampuan berbahasa.\n\nKalimat yang tidak padu dalam paragraf tersebut adalah kalimat nomor ....",
        "options": [
          "(3)",
          "(2)",
          "(1)",
          "(4)",
          "(1) dan (4)"
        ],
        "answer": 0,
        "a": 0.8,
        "b": -0.7,
        "c": 0.2,
        "explanation": "Kalimat (1), (2), dan (4) membahas manfaat membaca, sedangkan kalimat (3) membahas harga sepeda sehingga tidak padu dengan topik paragraf."
      },
      {
        "id": "ppu-019",
        "type": "short",
        "topic": "Pemahaman leksikal",
        "model": "kata baku",
        "stem": "Tuliskan bentuk baku dari kata “ijin”.",
        "answer": "izin",
        "accept": [
          "izin"
        ],
        "a": 1.3,
        "b": 0.5,
        "c": 0,
        "explanation": "Bentuk baku kata tersebut adalah “izin”, bukan “ijin”."
      },
      {
        "id": "ppu-020",
        "type": "bool",
        "topic": "Pemahaman leksikal",
        "model": "ejaan",
        "stem": "Tentukan benar atau salah setiap pernyataan berikut tentang penulisan kata.",
        "statements": [
          {
            "text": "Kata tanya “di mana” ditulis terpisah.",
            "correct": true
          },
          {
            "text": "Frasa “ke sekolah” ditulis terpisah.",
            "correct": true
          },
          {
            "text": "Kata “dimakan” ditulis serangkai.",
            "correct": true
          },
          {
            "text": "Penulisan “antar kota” adalah bentuk baku.",
            "correct": false
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1,
        "b": -0.3,
        "c": 0,
        "explanation": "“Di mana” dan “ke sekolah” ditulis terpisah karena “di” dan “ke” berfungsi sebagai kata depan. Awalan “di-” pada “dimakan” ditulis serangkai. Bentuk baku untuk “antar kota” adalah “antarkota”."
      }
    ]
  },
  {
    "id": "pbm",
    "name": "Pemahaman Bacaan dan Menulis",
    "short": "PBM",
    "minutes": 25,
    "count": 20,
    "questions": [
      {
        "id": "pbm-001",
        "type": "mc",
        "topic": "Pemilihan Gagasan",
        "model": "judul paragraf",
        "stem": "Setiap Sabtu, mobil perpustakaan keliling berhenti di balai desa. Anak-anak meminjam buku cerita, sedangkan orang dewasa membaca majalah pertanian. Kehadiran layanan ini membuat warga yang jauh dari perpustakaan kota tetap dapat mengakses bacaan. Judul yang paling tepat untuk paragraf tersebut adalah …",
        "options": [
          "Jadwal Mobil di Balai Desa",
          "Perpustakaan Keliling Mendekatkan Bacaan kepada Warga Desa",
          "Manfaat Majalah Pertanian bagi Petani",
          "Cara Meminjam Buku di Perpustakaan Kota",
          "Kegiatan Anak-Anak pada Hari Sabtu"
        ],
        "answer": 1,
        "a": 1.1,
        "b": -0.6,
        "c": 0.2,
        "explanation": "Seluruh kalimat membahas layanan perpustakaan keliling yang memberi akses bacaan bagi warga desa, sehingga judul tersebut mencakup gagasan utama tanpa terlalu sempit atau meluas.",
        "visual": {
          "type": "flow",
          "title": "Perpustakaan keliling di balai desa",
          "steps": [
            "Berhenti tiap Sabtu",
            "Anak: buku cerita",
            "Dewasa: majalah pertanian"
          ],
          "alt": "Alur perpustakaan keliling yang berhenti tiap Sabtu di balai desa, anak meminjam buku cerita dan orang dewasa membaca majalah pertanian."
        }
      },
      {
        "id": "pbm-002",
        "type": "mc",
        "topic": "Pemilihan Gagasan",
        "model": "diksi",
        "stem": "Rani sangat … terhadap perubahan jadwal; begitu ada pengumuman baru, ia segera menyesuaikan rencana belajarnya. Kata yang paling tepat untuk melengkapi kalimat tersebut adalah …",
        "options": [
          "acuh",
          "peka",
          "enggan",
          "lalai",
          "kebal"
        ],
        "answer": 1,
        "a": 0.9,
        "b": -0.9,
        "c": 0.2,
        "explanation": "Kata 'peka' berarti mudah merasakan atau menanggapi perubahan, sesuai dengan tindakan Rani yang segera menyesuaikan rencana."
      },
      {
        "id": "pbm-003",
        "type": "mc",
        "topic": "Pemilihan Gagasan",
        "model": "pelengkap kalimat",
        "stem": "Meskipun hujan turun deras, pertandingan tetap dilanjutkan karena … . Pelengkap yang paling logis adalah …",
        "options": [
          "panitia membatalkan seluruh pertandingan",
          "lapangan tergenang air setinggi mata kaki",
          "penonton memilih pulang lebih awal",
          "lapangan memiliki drainase yang baik sehingga tidak tergenang",
          "wasit menunda pertandingan hingga besok"
        ],
        "answer": 3,
        "a": 1,
        "b": -0.7,
        "c": 0.2,
        "explanation": "Kata 'karena' menuntut alasan pertandingan dapat dilanjutkan; drainase yang baik menjelaskan lapangan tetap layak digunakan meski hujan deras."
      },
      {
        "id": "pbm-004",
        "type": "mc",
        "topic": "Pemilihan Gagasan",
        "model": "pelengkap paragraf",
        "stem": "Tidur yang cukup membantu otak mengonsolidasikan ingatan. Sebaliknya, siswa yang kurang tidur cenderung sulit berkonsentrasi dan mudah lupa materi yang baru dipelajari. Oleh karena itu, … . Kalimat penutup yang paling tepat adalah …",
        "options": [
          "siswa sebaiknya belajar hingga larut malam setiap hari",
          "ingatan tidak berkaitan dengan kualitas tidur",
          "menjaga jadwal tidur yang teratur penting untuk mendukung proses belajar",
          "konsentrasi hanya ditentukan oleh makanan yang dikonsumsi",
          "materi pelajaran sebaiknya tidak diulang di rumah"
        ],
        "answer": 2,
        "a": 1.2,
        "b": -0.3,
        "c": 0.2,
        "explanation": "Dua kalimat sebelumnya menunjukkan manfaat tidur cukup dan kerugian kurang tidur, sehingga simpulan logisnya adalah pentingnya jadwal tidur teratur bagi belajar."
      },
      {
        "id": "pbm-005",
        "type": "mc",
        "topic": "Penataan",
        "model": "kalimat inti",
        "stem": "Kalimat inti dari kalimat 'Karena ingin menjaga kualitas, para petani memilah biji kopi yang telah dipetik pada pagi hari.' adalah …",
        "options": [
          "Petani menjaga kualitas.",
          "Biji kopi dipetik pada pagi hari.",
          "Kualitas biji kopi terjaga.",
          "Petani memilah biji kopi.",
          "Petani bekerja pada pagi hari."
        ],
        "answer": 3,
        "a": 1.3,
        "b": 0.2,
        "c": 0.2,
        "explanation": "Inti kalimat adalah subjek 'petani' dan predikat 'memilah' dengan objek 'biji kopi'; frasa 'karena ingin menjaga kualitas' dan keterangan waktu adalah unsur tambahan."
      },
      {
        "id": "pbm-006",
        "type": "mc",
        "topic": "Penataan",
        "model": "penggabungan kalimat",
        "stem": "Dua kalimat: (1) Sampah organik dipisahkan dari sampah lain. (2) Sampah organik itu diolah menjadi kompos. Penggabungan kedua kalimat yang tepat tanpa mengubah makna adalah …",
        "options": [
          "Sampah organik dipisahkan dari sampah lain, tetapi diolah menjadi kompos.",
          "Sampah organik diolah menjadi kompos agar dipisahkan dari sampah lain.",
          "Sampah organik dipisahkan dari sampah lain untuk diolah menjadi kompos.",
          "Karena menjadi kompos, sampah organik dipisahkan dari sampah lain.",
          "Sampah organik dipisahkan dari sampah lain, padahal menjadi kompos."
        ],
        "answer": 2,
        "a": 1.2,
        "b": 0,
        "c": 0.2,
        "explanation": "Kata 'untuk' menunjukkan tujuan pemisahan, yaitu pengolahan menjadi kompos, sesuai hubungan makna kedua kalimat asal."
      },
      {
        "id": "pbm-007",
        "type": "mc",
        "topic": "Penataan",
        "model": "tanda baca",
        "stem": "Kalimat dengan penggunaan tanda baca yang tepat adalah …",
        "options": [
          "Jakarta ibu kota Indonesia, memiliki banyak museum.",
          "Jakarta, ibu kota Indonesia memiliki banyak museum.",
          "Jakarta; ibu kota Indonesia, memiliki banyak museum.",
          "Jakarta ibu kota, Indonesia memiliki banyak museum.",
          "Jakarta, ibu kota Indonesia, memiliki banyak museum."
        ],
        "answer": 4,
        "a": 1.1,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Keterangan aposisi 'ibu kota Indonesia' yang menyisip di tengah kalimat harus diapit sepasang tanda koma."
      },
      {
        "id": "pbm-008",
        "type": "mc",
        "topic": "Penataan",
        "model": "urutan kalimat",
        "stem": "Perhatikan kalimat-kalimat acak berikut. (1) Tutup wadah dan aduk isinya seminggu sekali. (2) Masukkan sisa sayur dan daun kering secara berlapis. (3) Siapkan wadah yang dasarnya berlubang. (4) Setelah beberapa minggu, kompos siap digunakan. Urutan yang tepat untuk membentuk paragraf prosedur adalah …",
        "options": [
          "3-2-1-4",
          "2-3-1-4",
          "3-1-2-4",
          "1-2-3-4",
          "2-1-4-3"
        ],
        "answer": 0,
        "a": 1,
        "b": -0.5,
        "c": 0.2,
        "explanation": "Prosedur dimulai dengan menyiapkan wadah (3), memasukkan bahan (2), menutup dan mengaduk (1), lalu kompos siap digunakan (4)."
      },
      {
        "id": "pbm-009",
        "type": "mc",
        "topic": "Penataan",
        "model": "posisi kalimat / kepaduan paragraf",
        "stem": "Perhatikan paragraf berikut. (1) Menghemat air dapat dimulai dari kebiasaan sederhana di rumah. (2) Matikan keran saat menyikat gigi. (3) Perbaiki pipa yang bocor agar air tidak terbuang. (4) Warna cat ruang tamu sebaiknya dipilih yang terang. (5) Gunakan kembali air bekas mencuci sayur untuk menyiram tanaman. Kalimat yang tidak padu dengan paragraf tersebut adalah …",
        "options": [
          "Kalimat (1)",
          "Kalimat (2)",
          "Kalimat (3)",
          "Kalimat (4)",
          "Kalimat (5)"
        ],
        "answer": 3,
        "a": 0.9,
        "b": -1,
        "c": 0.2,
        "explanation": "Kalimat (4) membahas warna cat, sedangkan kalimat lain membahas cara menghemat air, sehingga kalimat (4) merusak kepaduan paragraf."
      },
      {
        "id": "pbm-010",
        "type": "mc",
        "topic": "Penataan",
        "model": "variasi kalimat",
        "stem": "Variasi pasif yang tepat dari kalimat 'Petugas memeriksa dokumen itu dengan cermat.' adalah …",
        "options": [
          "Dokumen itu memeriksa petugas dengan cermat.",
          "Petugas diperiksa dokumen itu dengan cermat.",
          "Dokumen itu diperiksa petugas dengan cermat.",
          "Dengan cermat petugas dokumen itu memeriksa.",
          "Memeriksa dokumen itu petugas dengan cermat."
        ],
        "answer": 2,
        "a": 1,
        "b": -0.4,
        "c": 0.2,
        "explanation": "Dalam kalimat pasif, objek 'dokumen itu' menjadi subjek dan predikat berubah menjadi 'diperiksa', sedangkan pelaku 'petugas' tetap disebutkan."
      },
      {
        "id": "pbm-011",
        "type": "mc",
        "topic": "Perbaikan",
        "model": "kata serapan baku",
        "stem": "Kata serapan yang penulisannya baku adalah …",
        "options": [
          "analisa",
          "ijin",
          "praktek",
          "sistem",
          "resiko"
        ],
        "answer": 3,
        "a": 0.9,
        "b": -0.8,
        "c": 0.2,
        "explanation": "'Sistem' adalah bentuk baku; bentuk baku lainnya adalah analisis, izin, praktik, dan risiko."
      },
      {
        "id": "pbm-012",
        "type": "mc",
        "topic": "Perbaikan",
        "model": "huruf kapital",
        "stem": "Kalimat dengan penggunaan huruf kapital yang tepat adalah …",
        "options": [
          "Ia berlibur ke danau Toba bersama keluarganya.",
          "Paman bekerja di bank Indonesia sejak tahun lalu.",
          "Kami menyeberangi Sungai Bengawan Solo dengan perahu.",
          "Festival itu diadakan pada bulan agustus.",
          "Kakak kuliah di universitas Indonesia."
        ],
        "answer": 2,
        "a": 1.1,
        "b": -0.1,
        "c": 0.2,
        "explanation": "Nama geografis 'Sungai Bengawan Solo' ditulis dengan huruf kapital pada setiap unsur namanya; pilihan lain salah pada Danau Toba, Bank Indonesia, Agustus, dan Universitas Indonesia."
      },
      {
        "id": "pbm-013",
        "type": "mc",
        "topic": "Perbaikan",
        "model": "kata gabung",
        "stem": "Penulisan kata gabung yang tepat terdapat pada …",
        "options": [
          "kerjasama",
          "tandatangan",
          "terimakasih",
          "tanggungjawab",
          "kerja sama"
        ],
        "answer": 4,
        "a": 0.9,
        "b": -0.6,
        "c": 0.2,
        "explanation": "'Kerja sama' adalah gabungan kata yang ditulis terpisah; bentuk tepat lainnya adalah tanda tangan, terima kasih, dan tanggung jawab."
      },
      {
        "id": "pbm-014",
        "type": "mc",
        "topic": "Perbaikan",
        "model": "kata sambung",
        "stem": "Jalan menuju puncak licin setelah hujan. …, pengendara diminta mengurangi kecepatan. Kata sambung yang paling tepat adalah …",
        "options": [
          "Namun",
          "Sedangkan",
          "Oleh karena itu",
          "Padahal",
          "Melainkan"
        ],
        "answer": 2,
        "a": 0.8,
        "b": -1.1,
        "c": 0.2,
        "explanation": "Kalimat kedua merupakan akibat dari jalan yang licin, sehingga kata sambung penanda akibat 'oleh karena itu' paling tepat."
      },
      {
        "id": "pbm-015",
        "type": "mc",
        "topic": "Perbaikan",
        "model": "kemubaziran / kalimat efektif",
        "stem": "Kalimat yang paling efektif adalah …",
        "options": [
          "Para siswa-siswa berkumpul di aula untuk mengikuti upacara.",
          "Siswa berkumpul di aula untuk mengikuti upacara.",
          "Para siswa berkumpul bersama-sama saling berdekatan di aula.",
          "Siswa berkumpul di aula demi untuk mengikuti upacara.",
          "Para siswa-siswa sekalian berkumpul di aula."
        ],
        "answer": 1,
        "a": 1.2,
        "b": -0.3,
        "c": 0.2,
        "explanation": "Kalimat tersebut ringkas dan tidak mengandung kemubaziran seperti 'para siswa-siswa', 'bersama-sama saling', atau 'demi untuk'."
      },
      {
        "id": "pbm-016",
        "type": "bool",
        "topic": "Perbaikan",
        "model": "perbaikan diksi, kemubaziran, dan keringkasan (benar-salah)",
        "stem": "Tentukan benar atau salah pernyataan tentang keefektifan kalimat berikut.",
        "statements": [
          {
            "text": "Kalimat 'Ia mengembalikan buku itu kemarin.' adalah kalimat yang efektif.",
            "correct": true
          },
          {
            "text": "Frasa 'para hadirin sekalian' tidak mengandung kemubaziran.",
            "correct": false
          },
          {
            "text": "Frasa 'demi untuk keamanan' adalah frasa yang ringkas dan baku.",
            "correct": false
          },
          {
            "text": "Ungkapan 'naik ke atas' mengandung kemubaziran karena 'naik' sudah berarti bergerak ke atas.",
            "correct": true
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1.3,
        "b": 0.4,
        "c": 0,
        "explanation": "Pernyataan 1 dan 4 benar. 'Para hadirin sekalian' mubazir karena 'para' dan 'sekalian' sama-sama menandai jamak, dan 'demi untuk' memakai dua kata depan yang bermakna sama."
      },
      {
        "id": "pbm-017",
        "type": "bool",
        "topic": "Perbaikan",
        "model": "tanda baca dan huruf (benar-salah)",
        "stem": "Tentukan benar atau salah pernyataan tentang ejaan berikut.",
        "statements": [
          {
            "text": "Nama hari, misalnya Senin, ditulis dengan huruf kapital.",
            "correct": true
          },
          {
            "text": "Kata depan 'di' pada 'di rumah' ditulis terpisah dari kata yang mengikutinya.",
            "correct": true
          },
          {
            "text": "Tanda titik dipakai pada akhir kalimat tanya.",
            "correct": false
          },
          {
            "text": "Kata 'dirumah' adalah penulisan yang baku untuk menyatakan tempat.",
            "correct": false
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1,
        "b": -0.2,
        "c": 0,
        "explanation": "Nama hari memakai huruf kapital dan kata depan 'di' ditulis terpisah. Kalimat tanya diakhiri tanda tanya, bukan titik, sehingga 'dirumah' tidak baku."
      },
      {
        "id": "pbm-018",
        "type": "bool",
        "topic": "Pemilihan Gagasan",
        "model": "gagasan paragraf (benar-salah)",
        "stem": "Paragraf: 'Pohon di kawasan kota memberi banyak manfaat. Tajuknya menyejukkan udara dan menyerap debu. Akarnya membantu menahan air hujan sehingga genangan berkurang.' Tentukan benar atau salah pernyataan berikut.",
        "statements": [
          {
            "text": "Gagasan utama paragraf adalah manfaat pohon di kawasan kota.",
            "correct": true
          },
          {
            "text": "Paragraf tersebut terutama membahas cara menanam pohon.",
            "correct": false
          },
          {
            "text": "Menyejukkan udara dan menyerap debu adalah gagasan penjelas dalam paragraf.",
            "correct": true
          },
          {
            "text": "Simpulan paragraf adalah pohon hanya bermanfaat untuk menahan air hujan.",
            "correct": false
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1.2,
        "b": 0.1,
        "c": 0,
        "explanation": "Kalimat pertama adalah gagasan utama tentang manfaat pohon kota; kalimat berikutnya adalah penjelas. Paragraf tidak membahas cara menanam dan manfaatnya tidak hanya menahan air.",
        "visual": {
          "type": "flow",
          "title": "Manfaat pohon di kawasan kota",
          "steps": [
            "Tajuk pohon",
            "Menyejukkan udara, menyerap debu",
            "Akar menahan air hujan"
          ],
          "alt": "Diagram manfaat pohon kota: tajuk menyejukkan udara dan menyerap debu, akar menahan air hujan sehingga genangan berkurang."
        }
      },
      {
        "id": "pbm-019",
        "type": "short",
        "topic": "Perbaikan",
        "model": "kata serapan baku (isian singkat)",
        "stem": "Tuliskan bentuk baku dari kata 'apotik'.",
        "answer": "apotek",
        "accept": [
          "apotek"
        ],
        "a": 0.9,
        "b": -0.7,
        "c": 0,
        "explanation": "Bentuk baku kata serapan tersebut menurut kaidah ejaan adalah 'apotek', bukan 'apotik'."
      },
      {
        "id": "pbm-020",
        "type": "short",
        "topic": "Perbaikan",
        "model": "kemubaziran (isian singkat)",
        "stem": "Dalam kalimat 'Ia naik ke atas panggung.', tuliskan bagian yang mubazir (dua kata).",
        "answer": "ke atas",
        "accept": [
          "ke atas",
          "atas"
        ],
        "a": 1.1,
        "b": 0.3,
        "c": 0,
        "explanation": "Kata 'naik' sudah mengandung makna bergerak ke atas, sehingga frasa 'ke atas' mubazir dan dapat dihilangkan."
      }
    ]
  },
  {
    "id": "pk",
    "name": "Pengetahuan Kuantitatif",
    "short": "PK",
    "minutes": 20,
    "count": 20,
    "questions": [
      {
        "id": "pk-001",
        "type": "mc",
        "topic": "Bilangan",
        "model": "operasi pecahan",
        "stem": "Nilai dari 3/4 + 5/6 − 1/3 adalah …",
        "options": [
          "7/12",
          "5/4",
          "13/12",
          "3/2",
          "11/12"
        ],
        "answer": 1,
        "a": 1,
        "b": -0.5,
        "c": 0.2,
        "explanation": "Samakan penyebut menjadi 12: 9/12 + 10/12 − 4/12 = 15/12 = 5/4.",
        "visual": {
          "type": "fraction",
          "title": "Pecahan sebagai bagian dari satu keseluruhan",
          "parts": [
            {
              "label": "3/4",
              "num": 3,
              "den": 4,
              "color": "#8FA83A"
            },
            {
              "label": "5/6",
              "num": 5,
              "den": 6,
              "color": "#E07A3F"
            },
            {
              "label": "1/3",
              "num": 1,
              "den": 3,
              "color": "#3E7CB1"
            }
          ],
          "alt": "Batang pecahan menunjukkan tiga per empat, lima per enam, dan satu per tiga dari keseluruhan yang sama."
        }
      },
      {
        "id": "pk-002",
        "type": "mc",
        "topic": "Bilangan",
        "model": "persentase bertingkat",
        "stem": "Harga sebuah barang Rp500.000,00 naik 20%, kemudian harga baru itu turun 20%. Harga akhir barang tersebut adalah …",
        "options": [
          "Rp500.000,00",
          "Rp520.000,00",
          "Rp480.000,00",
          "Rp460.000,00",
          "Rp440.000,00"
        ],
        "answer": 2,
        "a": 1.3,
        "b": 0.3,
        "c": 0.2,
        "explanation": "Setelah naik 20% harga menjadi Rp600.000,00. Turun 20% dari Rp600.000,00 adalah Rp120.000,00, sehingga harga akhir Rp480.000,00."
      },
      {
        "id": "pk-003",
        "type": "mc",
        "topic": "Bilangan",
        "model": "logaritma",
        "stem": "Nilai dari log₂ 8 + log₃ 27 adalah …",
        "options": [
          "5",
          "6",
          "7",
          "9",
          "35"
        ],
        "answer": 1,
        "a": 1,
        "b": -0.4,
        "c": 0.2,
        "explanation": "log₂ 8 = 3 karena 2³ = 8, dan log₃ 27 = 3 karena 3³ = 27, sehingga jumlahnya 6."
      },
      {
        "id": "pk-004",
        "type": "mc",
        "topic": "Bilangan",
        "model": "barisan aritmetika",
        "stem": "Pada barisan aritmetika, suku ke-5 adalah 17 dan suku ke-10 adalah 32. Suku ke-20 barisan tersebut adalah …",
        "options": [
          "57",
          "59",
          "62",
          "65",
          "67"
        ],
        "answer": 2,
        "a": 1.2,
        "b": 0.2,
        "c": 0.2,
        "explanation": "Beda barisan b = (32 − 17)/(10 − 5) = 3 dan suku pertama a = 17 − 4·3 = 5, sehingga U₂₀ = 5 + 19·3 = 62.",
        "visual": {
          "type": "line",
          "title": "Suku-suku barisan aritmetika yang diketahui",
          "labels": [
            "suku ke-5",
            "suku ke-10"
          ],
          "series": [
            {
              "name": "nilai suku",
              "values": [
                17,
                32
              ]
            }
          ],
          "showValues": true,
          "alt": "Grafik dua titik barisan aritmetika: suku kelima 17 dan suku kesepuluh 32."
        }
      },
      {
        "id": "pk-005",
        "type": "mc",
        "topic": "Aljabar",
        "model": "persamaan linear",
        "stem": "Penyelesaian dari 3x − 7 = 2x + 5 adalah x = …",
        "options": [
          "10",
          "11",
          "12",
          "13",
          "−12"
        ],
        "answer": 2,
        "a": 0.9,
        "b": -0.9,
        "c": 0.2,
        "explanation": "Pindahkan suku sejenis: 3x − 2x = 5 + 7, sehingga x = 12."
      },
      {
        "id": "pk-006",
        "type": "mc",
        "topic": "Aljabar",
        "model": "sistem persamaan linear",
        "stem": "Jika x + y = 10 dan x − y = 4, nilai xy adalah …",
        "options": [
          "16",
          "20",
          "21",
          "24",
          "25"
        ],
        "answer": 2,
        "a": 1.1,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Menjumlahkan kedua persamaan memberi 2x = 14 sehingga x = 7 dan y = 3; dengan demikian xy = 21."
      },
      {
        "id": "pk-007",
        "type": "mc",
        "topic": "Aljabar",
        "model": "fungsi kuadrat",
        "stem": "Nilai minimum fungsi f(x) = x² − 6x + 5 adalah …",
        "options": [
          "−9",
          "−5",
          "−4",
          "3",
          "5"
        ],
        "answer": 2,
        "a": 1.3,
        "b": 0.4,
        "c": 0.2,
        "explanation": "Titik puncak berada di x = 6/2 = 3 dan f(3) = 9 − 18 + 5 = −4, yang merupakan nilai minimum karena koefisien x² positif.",
        "visual": {
          "type": "parabola",
          "title": "Grafik f(x) = x² − 6x + 5",
          "a": 1,
          "b": -6,
          "c": 5,
          "label": "Titik terendah parabola adalah nilai minimum fungsi.",
          "alt": "Grafik parabola f x sama dengan x kuadrat dikurangi 6x ditambah 5, membuka ke atas dengan satu titik minimum."
        }
      },
      {
        "id": "pk-008",
        "type": "mc",
        "topic": "Aljabar",
        "model": "pertidaksamaan linear",
        "stem": "Himpunan penyelesaian dari 2x − 3 < 7 adalah …",
        "options": [
          "x < 2",
          "x < 5",
          "x > 5",
          "x < 10",
          "x > 2"
        ],
        "answer": 1,
        "a": 0.9,
        "b": -0.8,
        "c": 0.2,
        "explanation": "2x − 3 < 7 setara dengan 2x < 10, sehingga x < 5.",
        "visual": {
          "type": "numberline",
          "title": "Penyelesaian 2x − 3 < 7 pada garis bilangan",
          "min": -2,
          "max": 9,
          "shadeTo": 5,
          "openAt": 5,
          "label": "daerah penyelesaian diarsir hijau",
          "alt": "Garis bilangan dengan daerah di kiri 5 diarsir dan lingkaran terbuka di 5, menunjukkan x kurang dari 5."
        }
      },
      {
        "id": "pk-009",
        "type": "mc",
        "topic": "Geometri dan Pengukuran",
        "model": "teorema Pythagoras",
        "stem": "Segitiga siku-siku memiliki panjang sisi siku-siku 6 cm dan 8 cm. Panjang sisi miringnya adalah …",
        "options": [
          "9 cm",
          "10 cm",
          "12 cm",
          "14 cm",
          "48 cm"
        ],
        "answer": 1,
        "a": 0.9,
        "b": -1,
        "c": 0.2,
        "explanation": "Menurut teorema Pythagoras, sisi miring = √(6² + 8²) = √100 = 10 cm.",
        "visual": {
          "type": "shape",
          "kind": "rightTriangle",
          "title": "Segitiga siku-siku",
          "base": "8 cm",
          "height": "6 cm",
          "hyp": "sisi miring = ?",
          "alt": "Gambar segitiga siku-siku dengan sisi siku-siku 6 dan 8 sentimeter, sisi miring ditanyakan."
        }
      },
      {
        "id": "pk-010",
        "type": "mc",
        "topic": "Geometri dan Pengukuran",
        "model": "luas lingkaran",
        "stem": "Luas lingkaran dengan jari-jari 7 cm (gunakan π = 22/7) adalah …",
        "options": [
          "44 cm²",
          "77 cm²",
          "154 cm²",
          "308 cm²",
          "616 cm²"
        ],
        "answer": 2,
        "a": 1,
        "b": -0.6,
        "c": 0.2,
        "explanation": "Luas = πr² = (22/7) × 7 × 7 = 154 cm².",
        "visual": {
          "type": "shape",
          "kind": "circle",
          "title": "Lingkaran",
          "radius": "r = 7 cm",
          "alt": "Gambar lingkaran dengan jari-jari 7 sentimeter."
        }
      },
      {
        "id": "pk-011",
        "type": "mc",
        "topic": "Geometri dan Pengukuran",
        "model": "volume balok",
        "stem": "Volume balok berukuran panjang 5 cm, lebar 4 cm, dan tinggi 3 cm adalah …",
        "options": [
          "12 cm³",
          "20 cm³",
          "47 cm³",
          "60 cm³",
          "94 cm³"
        ],
        "answer": 3,
        "a": 0.8,
        "b": -1.2,
        "c": 0.2,
        "explanation": "Volume balok = p × l × t = 5 × 4 × 3 = 60 cm³.",
        "visual": {
          "type": "shape",
          "kind": "cuboid",
          "title": "Balok",
          "p": "panjang 5 cm",
          "l": "lebar 4 cm",
          "t": "tinggi 3 cm",
          "alt": "Gambar balok berukuran panjang 5, lebar 4, dan tinggi 3 sentimeter."
        }
      },
      {
        "id": "pk-012",
        "type": "mc",
        "topic": "Geometri dan Pengukuran",
        "model": "sudut segitiga",
        "stem": "Dua sudut sebuah segitiga besarnya 50° dan 60°. Besar sudut ketiga adalah …",
        "options": [
          "60°",
          "70°",
          "80°",
          "110°",
          "130°"
        ],
        "answer": 1,
        "a": 0.8,
        "b": -1.1,
        "c": 0.2,
        "explanation": "Jumlah sudut segitiga 180°, sehingga sudut ketiga = 180° − 50° − 60° = 70°.",
        "visual": {
          "type": "shape",
          "kind": "triangle",
          "title": "Sudut-sudut segitiga",
          "angles": [
            "50°",
            "60°",
            "?"
          ],
          "alt": "Gambar segitiga dengan dua sudut 50 dan 60 derajat, sudut ketiga ditanyakan."
        }
      },
      {
        "id": "pk-013",
        "type": "mc",
        "topic": "Analisis Data",
        "model": "rata-rata",
        "stem": "Rata-rata dari data 4, 6, 8, 10, 12 adalah …",
        "options": [
          "7",
          "7,5",
          "8",
          "8,5",
          "9"
        ],
        "answer": 2,
        "a": 0.9,
        "b": -1,
        "c": 0.2,
        "explanation": "Jumlah data = 40 dan banyak data 5, sehingga rata-rata = 40/5 = 8.",
        "visual": {
          "type": "bar",
          "title": "Data nilai",
          "labels": [
            "Data 1",
            "Data 2",
            "Data 3",
            "Data 4",
            "Data 5"
          ],
          "values": [
            4,
            6,
            8,
            10,
            12
          ],
          "alt": "Diagram batang data 4, 6, 8, 10, dan 12."
        }
      },
      {
        "id": "pk-014",
        "type": "mc",
        "topic": "Analisis Data",
        "model": "median",
        "stem": "Median dari data 3, 5, 7, 9, 11, 13 adalah …",
        "options": [
          "7",
          "8",
          "9",
          "10",
          "11"
        ],
        "answer": 1,
        "a": 1.1,
        "b": -0.3,
        "c": 0.2,
        "explanation": "Data sudah terurut dan banyaknya genap, sehingga median adalah rata-rata dua nilai tengah 7 dan 9, yaitu 8.",
        "visual": {
          "type": "bar",
          "title": "Data terurut",
          "labels": [
            "3",
            "5",
            "7",
            "9",
            "11",
            "13"
          ],
          "values": [
            3,
            5,
            7,
            9,
            11,
            13
          ],
          "alt": "Diagram batang data terurut 3, 5, 7, 9, 11, dan 13."
        }
      },
      {
        "id": "pk-015",
        "type": "mc",
        "topic": "Peluang",
        "model": "peluang dadu",
        "stem": "Sebuah dadu bersisi enam dilempar satu kali. Peluang muncul mata dadu genap adalah …",
        "options": [
          "1/6",
          "1/3",
          "1/2",
          "2/3",
          "5/6"
        ],
        "answer": 2,
        "a": 0.9,
        "b": -0.9,
        "c": 0.2,
        "explanation": "Mata genap adalah 2, 4, 6 (3 dari 6 kemungkinan), sehingga peluangnya 3/6 = 1/2.",
        "visual": {
          "type": "dice",
          "mode": "faces",
          "title": "Enam sisi dadu — mata genap ditandai hijau",
          "highlight": [
            2,
            4,
            6
          ],
          "note": "Mata dadu genap: 2, 4, 6",
          "alt": "Gambar enam sisi dadu 1 sampai 6, sisi genap 2, 4, dan 6 ditandai hijau."
        }
      },
      {
        "id": "pk-016",
        "type": "mc",
        "topic": "Peluang",
        "model": "peluang kelereng",
        "stem": "Dalam kantong terdapat 3 kelereng merah dan 5 kelereng biru. Satu kelereng diambil acak. Peluang terambil kelereng merah adalah …",
        "options": [
          "3/5",
          "5/8",
          "3/8",
          "1/3",
          "8/3"
        ],
        "answer": 2,
        "a": 1,
        "b": -0.5,
        "c": 0.2,
        "explanation": "Ada 3 kelereng merah dari total 8 kelereng, sehingga peluangnya 3/8.",
        "visual": {
          "type": "marbles",
          "title": "Isi kantong kelereng",
          "groups": [
            {
              "label": "Merah",
              "count": 3,
              "color": "#C0392B"
            },
            {
              "label": "Biru",
              "count": 5,
              "color": "#3E7CB1"
            }
          ],
          "alt": "Gambar kantong berisi 3 kelereng merah dan 5 kelereng biru."
        }
      },
      {
        "id": "pk-017",
        "type": "bool",
        "topic": "Bilangan",
        "model": "bilangan prima dan keterbagian (benar-salah)",
        "stem": "Tentukan benar atau salah pernyataan berikut.",
        "statements": [
          {
            "text": "2 adalah bilangan prima.",
            "correct": true
          },
          {
            "text": "9 adalah bilangan prima.",
            "correct": false
          },
          {
            "text": "15 habis dibagi 3.",
            "correct": true
          },
          {
            "text": "1 adalah bilangan prima.",
            "correct": false
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1,
        "b": -0.4,
        "c": 0,
        "explanation": "2 prima dan 15 = 3 × 5 sehingga habis dibagi 3. Bilangan 9 = 3 × 3 bukan prima, dan 1 bukan bilangan prima menurut definisi."
      },
      {
        "id": "pk-018",
        "type": "bool",
        "topic": "Aljabar",
        "model": "identitas aljabar (benar-salah)",
        "stem": "Tentukan benar atau salah pernyataan berikut untuk semua bilangan real x.",
        "statements": [
          {
            "text": "(x + 2)² = x² + 4x + 4",
            "correct": true
          },
          {
            "text": "(x + 2)² = x² + 4",
            "correct": false
          },
          {
            "text": "x² − 9 = (x − 3)(x + 3)",
            "correct": true
          },
          {
            "text": "2(x + 3) = 2x + 3",
            "correct": false
          }
        ],
        "labels": [
          "Benar",
          "Salah"
        ],
        "a": 1.2,
        "b": 0.1,
        "c": 0,
        "explanation": "Pengembangan (x + 2)² = x² + 4x + 4 dan selisih kuadrat x² − 9 = (x − 3)(x + 3) benar; dua pernyataan lain salah karena suku tengah dan hasil distribusi 2(x + 3) = 2x + 6."
      },
      {
        "id": "pk-019",
        "type": "short",
        "topic": "Geometri dan Pengukuran",
        "model": "luas persegi (isian singkat)",
        "stem": "Luas persegi dengan panjang sisi 9 cm adalah … cm². Tuliskan bilangan saja.",
        "answer": "81",
        "accept": [
          "81"
        ],
        "a": 0.8,
        "b": -1.3,
        "c": 0,
        "explanation": "Luas persegi = sisi × sisi = 9 × 9 = 81 cm².",
        "visual": {
          "type": "shape",
          "kind": "square",
          "title": "Persegi",
          "side": "sisi 9 cm",
          "inside": "Luas = ?",
          "alt": "Gambar persegi dengan panjang sisi 9 sentimeter, luasnya ditanyakan."
        }
      },
      {
        "id": "pk-020",
        "type": "short",
        "topic": "Analisis Data",
        "model": "modus (isian singkat)",
        "stem": "Modus dari data 5, 7, 7, 8, 9, 7, 10 adalah … . Tuliskan bilangan saja.",
        "answer": "7",
        "accept": [
          "7"
        ],
        "a": 0.9,
        "b": -0.8,
        "c": 0,
        "explanation": "Nilai 7 muncul tiga kali, paling sering dibanding nilai lain, sehingga modusnya 7.",
        "visual": {
          "type": "bar",
          "title": "Frekuensi setiap nilai data",
          "labels": [
            "5",
            "7",
            "8",
            "9",
            "10"
          ],
          "values": [
            1,
            3,
            1,
            1,
            1
          ],
          "yLabel": "frekuensi",
          "alt": "Diagram batang frekuensi data: nilai 5 muncul sekali, 7 muncul tiga kali, 8, 9, dan 10 masing-masing sekali."
        }
      }
    ]
  },
  {
    "id": "libindo",
    "name": "Literasi dalam Bahasa Indonesia",
    "short": "LBI",
    "minutes": 42.5,
    "count": 30,
    "questions": [
      {
        "id": "libindo-001",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Kimia",
        "model": "Memahami informasi",
        "stem": "Abu sekam padi yang selama ini dibuang ternyata kaya silika. Peneliti mengolahnya menjadi zeolit, material berpori yang dapat berperan sebagai katalis, yaitu zat yang mempercepat reaksi tanpa ikut habis bereaksi. Dalam uji laboratorium, zeolit dari abu sekam dipakai untuk mengubah minyak jelantah menjadi bahan bakar nabati melalui reaksi esterifikasi. Konversi minyak mencapai 82%, jauh di atas 54% pada reaksi tanpa katalis. Setelah dipakai lima siklus, konversi turun menjadi 76%; pencucian dengan etanol mengembalikannya ke 80%. Peneliti mencatat dua hal: limbah alkali berkurang karena katalis padat mudah dipisahkan, tetapi pembuatan zeolit masih memerlukan pemanasan 550°C sehingga kebutuhan energinya belum kecil. Uji ini pun baru berskala laboratorium.\n\nGagasan utama teks tersebut adalah …",
        "options": [
          "Abu sekam padi sebaiknya dibakar agar tidak menjadi limbah",
          "Minyak jelantah adalah satu-satunya bahan bakar nabati yang layak dikembangkan",
          "Zeolit dari abu sekam berpotensi menjadi katalis yang efektif, meski masih ada kendala energi dan skala uji",
          "Katalis padat selalu lebih baik daripada katalis cair dalam semua reaksi",
          "Pemanasan 550°C adalah syarat utama esterifikasi minyak jelantah"
        ],
        "answer": 2,
        "a": 1.1,
        "b": -0.6,
        "c": 0.2,
        "explanation": "Teks menunjukkan konversi naik dari 54% menjadi 82% dengan zeolit abu sekam, tetapi juga menyebut pemanasan 550°C dan skala laboratorium sebagai keterbatasan; jadi gagasan utamanya adalah potensi sekaligus kendalanya.",
        "visual": {
          "type": "bar",
          "title": "Konversi minyak jelantah dalam uji laboratorium",
          "labels": [
            "Tanpa katalis",
            "Zeolit abu sekam",
            "Setelah 5 siklus",
            "Setelah dicuci etanol"
          ],
          "values": [
            54,
            82,
            76,
            80
          ],
          "unit": "%",
          "yLabel": "konversi (%)",
          "alt": "Diagram batang konversi minyak jelantah: tanpa katalis 54 persen, dengan zeolit abu sekam 82 persen, setelah lima siklus 76 persen, setelah dicuci etanol kembali 80 persen."
        }
      },
      {
        "id": "libindo-002",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Kimia",
        "model": "Menilai informasi",
        "stem": "Abu sekam padi yang selama ini dibuang ternyata kaya silika. Peneliti mengolahnya menjadi zeolit, material berpori yang dapat berperan sebagai katalis, yaitu zat yang mempercepat reaksi tanpa ikut habis bereaksi. Dalam uji laboratorium, zeolit dari abu sekam dipakai untuk mengubah minyak jelantah menjadi bahan bakar nabati melalui reaksi esterifikasi. Konversi minyak mencapai 82%, jauh di atas 54% pada reaksi tanpa katalis. Setelah dipakai lima siklus, konversi turun menjadi 76%; pencucian dengan etanol mengembalikannya ke 80%. Peneliti mencatat dua hal: limbah alkali berkurang karena katalis padat mudah dipisahkan, tetapi pembuatan zeolit masih memerlukan pemanasan 550°C sehingga kebutuhan energinya belum kecil. Uji ini pun baru berskala laboratorium.\n\nSimpulan yang paling tepat tentang penurunan konversi setelah lima siklus adalah …",
        "options": [
          "Sebagian pori katalis kemungkinan tertutup sisa reaksi, karena pencucian etanol memulihkan kinerjanya",
          "Katalis telah habis bereaksi sehingga tidak dapat dipakai lagi",
          "Minyak jelantah pada siklus kelima pasti berkualitas lebih buruk",
          "Zeolit berubah menjadi alkali setelah lima kali pemakaian",
          "Konversi 76% membuktikan katalis tidak lagi bekerja sama sekali"
        ],
        "answer": 0,
        "a": 1.3,
        "b": 0.4,
        "c": 0.2,
        "explanation": "Konversi turun ke 76% lalu kembali ke 80% setelah dicuci etanol. Pemulihan oleh pencucian menunjukkan pori yang tertutup sisa reaksi, bukan katalis yang habis—teks juga menegaskan katalis tidak ikut habis bereaksi.",
        "visual": {
          "type": "bar",
          "title": "Konversi minyak jelantah dalam uji laboratorium",
          "labels": [
            "Tanpa katalis",
            "Zeolit abu sekam",
            "Setelah 5 siklus",
            "Setelah dicuci etanol"
          ],
          "values": [
            54,
            82,
            76,
            80
          ],
          "unit": "%",
          "yLabel": "konversi (%)",
          "alt": "Diagram batang konversi minyak jelantah: tanpa katalis 54 persen, dengan zeolit abu sekam 82 persen, setelah lima siklus 76 persen, setelah dicuci etanol kembali 80 persen."
        }
      },
      {
        "id": "libindo-003",
        "type": "bool",
        "topic": "Literasi Ilmu Pengetahuan — Kimia",
        "model": "Menilai informasi",
        "stem": "Abu sekam padi yang selama ini dibuang ternyata kaya silika. Peneliti mengolahnya menjadi zeolit, material berpori yang dapat berperan sebagai katalis, yaitu zat yang mempercepat reaksi tanpa ikut habis bereaksi. Dalam uji laboratorium, zeolit dari abu sekam dipakai untuk mengubah minyak jelantah menjadi bahan bakar nabati melalui reaksi esterifikasi. Konversi minyak mencapai 82%, jauh di atas 54% pada reaksi tanpa katalis. Setelah dipakai lima siklus, konversi turun menjadi 76%; pencucian dengan etanol mengembalikannya ke 80%. Peneliti mencatat dua hal: limbah alkali berkurang karena katalis padat mudah dipisahkan, tetapi pembuatan zeolit masih memerlukan pemanasan 550°C sehingga kebutuhan energinya belum kecil. Uji ini pun baru berskala laboratorium.\n\nTentukan benar atau salah pernyataan berikut berdasarkan teks.",
        "statements": [
          {
            "text": "Zeolit dari abu sekam menaikkan konversi minyak jelantah dibandingkan reaksi tanpa katalis.",
            "correct": true
          },
          {
            "text": "Katalis dalam teks ikut habis bereaksi sehingga harus diganti setiap siklus.",
            "correct": false
          },
          {
            "text": "Pembuatan zeolit dari abu sekam sudah terbukti hemat energi pada skala industri.",
            "correct": false
          },
          {
            "text": "Katalis padat dalam teks lebih mudah dipisahkan sehingga limbah alkali berkurang.",
            "correct": true
          }
        ],
        "a": 1.2,
        "b": 0.1,
        "c": 0,
        "explanation": "Bukti teks: konversi 82% berbanding 54% tanpa katalis dan katalis padat mudah dipisahkan sehingga limbah alkali berkurang. Sebaliknya, katalis didefinisikan tidak habis bereaksi, dan pemanasan 550°C serta skala laboratorium menunjukkan belum terbukti hemat energi industri.",
        "visual": {
          "type": "bar",
          "title": "Konversi minyak jelantah dalam uji laboratorium",
          "labels": [
            "Tanpa katalis",
            "Zeolit abu sekam",
            "Setelah 5 siklus",
            "Setelah dicuci etanol"
          ],
          "values": [
            54,
            82,
            76,
            80
          ],
          "unit": "%",
          "yLabel": "konversi (%)",
          "alt": "Diagram batang konversi minyak jelantah: tanpa katalis 54 persen, dengan zeolit abu sekam 82 persen, setelah lima siklus 76 persen, setelah dicuci etanol kembali 80 persen."
        }
      },
      {
        "id": "libindo-004",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Fisika",
        "model": "Menemukan informasi",
        "stem": "Ruang kelas berdinding keras sering membuat suara guru bergema dan sulit dipahami. Sebuah tim memasang panel bambu berlubang dengan rongga udara di belakangnya pada dinding belakang kelas. Lubang dan rongga itu bekerja seperti peredam: gelombang bunyi masuk, bergetar di rongga, dan sebagian energinya berubah menjadi panas akibat gesekan dengan udara dan serat bambu. Hasil pengukuran menunjukkan waktu dengung—lamanya bunyi bertahan setelah sumber berhenti—turun dari 1,8 detik menjadi 0,9 detik, terutama pada frekuensi 500–2.000 Hz, rentang penting bagi kejelasan ucapan manusia. Namun, bunyi berfrekuensi rendah di bawah 250 Hz, seperti dengung kipas besar, hampir tidak berubah. Panel juga kurang efektif bila dipasang rapat menempel dinding tanpa rongga.\n\nMenurut teks, panel bambu berlubang paling efektif meredam bunyi pada …",
        "options": [
          "Frekuensi di bawah 250 Hz",
          "Semua frekuensi secara merata",
          "Frekuensi dengung kipas besar",
          "Bunyi yang berasal dari dinding belakang kelas",
          "Frekuensi 500–2.000 Hz, rentang penting bagi kejelasan ucapan"
        ],
        "answer": 4,
        "a": 0.9,
        "b": -0.9,
        "c": 0.2,
        "explanation": "Teks secara eksplisit menyebut penurunan waktu dengung terutama pada 500–2.000 Hz, sedangkan bunyi di bawah 250 Hz hampir tidak berubah.",
        "visual": {
          "type": "scene",
          "name": "panelAkustik",
          "title": "Panel bambu berlubang dan rongga udara",
          "caption": "Waktu dengung turun 1,8 → 0,9 detik, terutama pada 500–2.000 Hz.",
          "alt": "Diagram penampang panel bambu berlubang dengan rongga udara di belakangnya sebelum dinding kelas; gelombang bunyi masuk dan energinya berubah menjadi panas."
        }
      },
      {
        "id": "libindo-005",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Fisika",
        "model": "Memahami informasi",
        "stem": "Ruang kelas berdinding keras sering membuat suara guru bergema dan sulit dipahami. Sebuah tim memasang panel bambu berlubang dengan rongga udara di belakangnya pada dinding belakang kelas. Lubang dan rongga itu bekerja seperti peredam: gelombang bunyi masuk, bergetar di rongga, dan sebagian energinya berubah menjadi panas akibat gesekan dengan udara dan serat bambu. Hasil pengukuran menunjukkan waktu dengung—lamanya bunyi bertahan setelah sumber berhenti—turun dari 1,8 detik menjadi 0,9 detik, terutama pada frekuensi 500–2.000 Hz, rentang penting bagi kejelasan ucapan manusia. Namun, bunyi berfrekuensi rendah di bawah 250 Hz, seperti dengung kipas besar, hampir tidak berubah. Panel juga kurang efektif bila dipasang rapat menempel dinding tanpa rongga.\n\nMengapa rongga udara di belakang panel penting bagi cara kerja peredam tersebut?",
        "options": [
          "Rongga membuat panel tampak lebih tebal sehingga suara terhalang",
          "Rongga memberi ruang bagi gelombang bunyi bergetar dan kehilangan energi menjadi panas",
          "Rongga udara memantulkan seluruh bunyi kembali ke guru",
          "Rongga menurunkan frekuensi suara guru menjadi di bawah 250 Hz",
          "Rongga mencegah bambu menyerap kelembapan udara kelas"
        ],
        "answer": 1,
        "a": 1.2,
        "b": 0,
        "c": 0.2,
        "explanation": "Teks menjelaskan gelombang bunyi masuk dan bergetar di rongga, lalu sebagian energinya berubah menjadi panas; panel yang menempel rapat tanpa rongga justru kurang efektif.",
        "visual": {
          "type": "scene",
          "name": "panelAkustik",
          "title": "Panel bambu berlubang dan rongga udara",
          "caption": "Waktu dengung turun 1,8 → 0,9 detik, terutama pada 500–2.000 Hz.",
          "alt": "Diagram penampang panel bambu berlubang dengan rongga udara di belakangnya sebelum dinding kelas; gelombang bunyi masuk dan energinya berubah menjadi panas."
        }
      },
      {
        "id": "libindo-006",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Fisika",
        "model": "Merefleksi informasi",
        "stem": "Ruang kelas berdinding keras sering membuat suara guru bergema dan sulit dipahami. Sebuah tim memasang panel bambu berlubang dengan rongga udara di belakangnya pada dinding belakang kelas. Lubang dan rongga itu bekerja seperti peredam: gelombang bunyi masuk, bergetar di rongga, dan sebagian energinya berubah menjadi panas akibat gesekan dengan udara dan serat bambu. Hasil pengukuran menunjukkan waktu dengung—lamanya bunyi bertahan setelah sumber berhenti—turun dari 1,8 detik menjadi 0,9 detik, terutama pada frekuensi 500–2.000 Hz, rentang penting bagi kejelasan ucapan manusia. Namun, bunyi berfrekuensi rendah di bawah 250 Hz, seperti dengung kipas besar, hampir tidak berubah. Panel juga kurang efektif bila dipasang rapat menempel dinding tanpa rongga.\n\nSebuah sekolah ingin mengatasi dengung kipas besar sekaligus gema suara guru. Berdasarkan teks, tindakan yang paling tepat adalah …",
        "options": [
          "Memasang panel bambu berlubang saja karena terbukti meredam semua bunyi",
          "Memasang panel rapat menempel dinding agar rongga tidak membuang ruang",
          "Mengecilkan suara guru agar waktu dengung ikut turun",
          "Memasang panel bambu untuk gema ucapan dan mencari solusi lain untuk bunyi frekuensi rendah kipas",
          "Mengganti dinding kelas dengan bahan yang lebih keras"
        ],
        "answer": 3,
        "a": 1.4,
        "b": 0.7,
        "c": 0.2,
        "explanation": "Panel efektif pada 500–2.000 Hz untuk kejelasan ucapan, tetapi bunyi di bawah 250 Hz seperti dengung kipas hampir tidak berubah, sehingga masalah frekuensi rendah memerlukan solusi tambahan.",
        "visual": {
          "type": "scene",
          "name": "panelAkustik",
          "title": "Panel bambu berlubang dan rongga udara",
          "caption": "Waktu dengung turun 1,8 → 0,9 detik, terutama pada 500–2.000 Hz.",
          "alt": "Diagram penampang panel bambu berlubang dengan rongga udara di belakangnya sebelum dinding kelas; gelombang bunyi masuk dan energinya berubah menjadi panas."
        }
      },
      {
        "id": "libindo-007",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Biologi",
        "model": "Memahami informasi",
        "stem": "Di pesisir berlumpur, mangrove hidup di tanah yang miskin oksigen. Akar napasnya menjulang keluar lumpur untuk mengambil udara, sedangkan akar lainnya menahan sedimen dan meredam gelombang. Daun dan ranting yang gugur menjadi makanan kepiting dan ikan muda, sehingga hutan mangrove berfungsi sebagai tempat pembibitan biota laut. Mangrove juga menyimpan karbon dalam biomassa dan lumpur selama ratusan tahun; karbon yang tersimpan di ekosistem pesisir seperti ini disebut karbon biru. Ketika lahan tambak terbengkalai ditanami kembali, petak dengan campuran beberapa jenis mangrove menunjukkan tingkat hidup 78% setelah tiga tahun, sedangkan petak satu jenis hanya 51%. Jenis tunggal memang tumbuh cepat di awal, tetapi lebih rentan ketika hama menyerang atau salinitas berubah.\n\nHubungan sebab-akibat yang dijelaskan teks adalah …",
        "options": [
          "Guguran daun mangrove menyediakan makanan sehingga kawasan itu menjadi tempat pembibitan biota laut",
          "Akar napas mangrove menyebabkan lumpur menjadi miskin oksigen",
          "Karbon biru membuat salinitas air pesisir berubah",
          "Hama menyerang karena mangrove campuran tumbuh terlalu cepat",
          "Sedimen yang tertahan akar menyebabkan gelombang semakin besar"
        ],
        "answer": 0,
        "a": 1.1,
        "b": -0.3,
        "c": 0.2,
        "explanation": "Teks menyatakan daun dan ranting gugur menjadi makanan kepiting dan ikan muda, sehingga mangrove berfungsi sebagai tempat pembibitan biota laut.",
        "visual": {
          "type": "scene",
          "name": "mangrove",
          "title": "Ekosistem mangrove di pesisir berlumpur",
          "alt": "Diagram hutan mangrove: akar napas mengambil udara, akar lain menahan sedimen, guguran daun menjadi makanan biota, karbon biru tersimpan di lumpur."
        }
      },
      {
        "id": "libindo-008",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Biologi",
        "model": "Menilai informasi",
        "stem": "Di pesisir berlumpur, mangrove hidup di tanah yang miskin oksigen. Akar napasnya menjulang keluar lumpur untuk mengambil udara, sedangkan akar lainnya menahan sedimen dan meredam gelombang. Daun dan ranting yang gugur menjadi makanan kepiting dan ikan muda, sehingga hutan mangrove berfungsi sebagai tempat pembibitan biota laut. Mangrove juga menyimpan karbon dalam biomassa dan lumpur selama ratusan tahun; karbon yang tersimpan di ekosistem pesisir seperti ini disebut karbon biru. Ketika lahan tambak terbengkalai ditanami kembali, petak dengan campuran beberapa jenis mangrove menunjukkan tingkat hidup 78% setelah tiga tahun, sedangkan petak satu jenis hanya 51%. Jenis tunggal memang tumbuh cepat di awal, tetapi lebih rentan ketika hama menyerang atau salinitas berubah.\n\nPenilaian yang paling didukung data dalam teks adalah …",
        "options": [
          "Penanaman satu jenis mangrove lebih unggul karena tumbuh paling cepat",
          "Mangrove tidak perlu ditanam kembali karena tambak terbengkalai pulih sendiri",
          "Karbon biru hanya tersimpan pada mangrove satu jenis",
          "Campuran jenis lebih tangguh untuk pemulihan jangka menengah daripada satu jenis",
          "Tingkat hidup tanaman tidak berkaitan dengan keragaman jenis"
        ],
        "answer": 3,
        "a": 1.2,
        "b": 0.3,
        "c": 0.2,
        "explanation": "Setelah tiga tahun tingkat hidup petak campuran 78% berbanding 51% pada petak satu jenis, dan jenis tunggal disebut lebih rentan terhadap hama serta perubahan salinitas.",
        "visual": {
          "type": "bar",
          "title": "Tingkat hidup mangrove setelah tiga tahun",
          "labels": [
            "Campuran beberapa jenis",
            "Satu jenis saja"
          ],
          "values": [
            78,
            51
          ],
          "unit": "%",
          "yLabel": "tingkat hidup (%)",
          "alt": "Diagram batang tingkat hidup mangrove setelah tiga tahun: petak campuran beberapa jenis 78 persen, petak satu jenis 51 persen."
        }
      },
      {
        "id": "libindo-009",
        "type": "short",
        "topic": "Literasi Ilmu Pengetahuan — Biologi",
        "model": "Menemukan informasi",
        "stem": "Di pesisir berlumpur, mangrove hidup di tanah yang miskin oksigen. Akar napasnya menjulang keluar lumpur untuk mengambil udara, sedangkan akar lainnya menahan sedimen dan meredam gelombang. Daun dan ranting yang gugur menjadi makanan kepiting dan ikan muda, sehingga hutan mangrove berfungsi sebagai tempat pembibitan biota laut. Mangrove juga menyimpan karbon dalam biomassa dan lumpur selama ratusan tahun; karbon yang tersimpan di ekosistem pesisir seperti ini disebut karbon biru. Ketika lahan tambak terbengkalai ditanami kembali, petak dengan campuran beberapa jenis mangrove menunjukkan tingkat hidup 78% setelah tiga tahun, sedangkan petak satu jenis hanya 51%. Jenis tunggal memang tumbuh cepat di awal, tetapi lebih rentan ketika hama menyerang atau salinitas berubah.\n\nApa istilah dalam teks untuk karbon yang tersimpan di ekosistem pesisir seperti mangrove?",
        "answer": "karbon biru",
        "accept": [
          "karbon biru",
          "blue carbon"
        ],
        "a": 0.9,
        "b": -1,
        "c": 0,
        "explanation": "Teks mendefinisikan secara langsung: karbon yang tersimpan di ekosistem pesisir seperti mangrove disebut karbon biru.",
        "visual": {
          "type": "scene",
          "name": "mangrove",
          "title": "Ekosistem mangrove di pesisir berlumpur",
          "alt": "Diagram hutan mangrove: akar napas mengambil udara, akar lain menahan sedimen, guguran daun menjadi makanan biota, karbon tersimpan di lumpur."
        }
      },
      {
        "id": "libindo-010",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Ekonomi",
        "model": "Memahami informasi",
        "stem": "Peternak sapi perah di sebuah desa selama bertahun-tahun menjual susu kepada pengepul dengan harga yang berubah-ubah; susu yang tidak segera terjual mudah basi. Mereka lalu membentuk koperasi yang memiliki tangki pendingin dan mobil pengangkut bersama. Koperasi bernegosiasi langsung dengan pabrik sehingga harga yang diterima peternak lebih stabil dan rata-rata 12% lebih tinggi. Sebagai imbalannya, anggota wajib menyetor sekurang-kurangnya 70% produksinya ke koperasi dan membayar iuran untuk perawatan tangki. Ketika harga pasar melonjak, sebagian anggota tergoda menjual ke pengepul yang menawarkan harga sesaat lebih tinggi. Pengurus mengingatkan: jika setoran turun, volume koperasi menyusut, biaya angkut per liter naik, dan posisi tawar terhadap pabrik melemah untuk semua anggota.\n\nManfaat utama koperasi bagi peternak menurut teks adalah …",
        "options": [
          "Menghilangkan kewajiban membayar iuran perawatan",
          "Memberi harga lebih stabil dan rata-rata lebih tinggi melalui pendinginan, angkutan bersama, dan negosiasi langsung",
          "Menjamin harga sesaat tertinggi setiap hari",
          "Membebaskan peternak dari risiko susu basi tanpa syarat apa pun",
          "Menggantikan pabrik sebagai pembeli susu"
        ],
        "answer": 1,
        "a": 1,
        "b": -0.7,
        "c": 0.2,
        "explanation": "Teks menyebut tangki pendingin, mobil bersama, dan negosiasi langsung dengan pabrik menghasilkan harga lebih stabil dan rata-rata 12% lebih tinggi.",
        "visual": {
          "type": "scene",
          "name": "koperasi",
          "alt": "Diagram alur susu dari peternak ke koperasi bertangki pendingin, lalu angkutan bersama ke pabrik; harga rata-rata 12 persen lebih tinggi dan anggota menyetor sekurang-kurangnya 70 persen produksi."
        }
      },
      {
        "id": "libindo-011",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Ekonomi",
        "model": "Menilai informasi",
        "stem": "Peternak sapi perah di sebuah desa selama bertahun-tahun menjual susu kepada pengepul dengan harga yang berubah-ubah; susu yang tidak segera terjual mudah basi. Mereka lalu membentuk koperasi yang memiliki tangki pendingin dan mobil pengangkut bersama. Koperasi bernegosiasi langsung dengan pabrik sehingga harga yang diterima peternak lebih stabil dan rata-rata 12% lebih tinggi. Sebagai imbalannya, anggota wajib menyetor sekurang-kurangnya 70% produksinya ke koperasi dan membayar iuran untuk perawatan tangki. Ketika harga pasar melonjak, sebagian anggota tergoda menjual ke pengepul yang menawarkan harga sesaat lebih tinggi. Pengurus mengingatkan: jika setoran turun, volume koperasi menyusut, biaya angkut per liter naik, dan posisi tawar terhadap pabrik melemah untuk semua anggota.\n\nMengapa penjualan anggota ke pengepul saat harga melonjak dapat merugikan anggota lain?",
        "options": [
          "Karena pengepul selalu membayar lebih rendah daripada koperasi",
          "Karena susu yang dijual ke pengepul pasti basi",
          "Karena pabrik akan menutup tangki pendingin koperasi",
          "Karena iuran anggota otomatis naik dua kali lipat",
          "Karena setoran yang turun menaikkan biaya angkut per liter dan melemahkan posisi tawar koperasi"
        ],
        "answer": 4,
        "a": 1.3,
        "b": 0.5,
        "c": 0.2,
        "explanation": "Pengurus dalam teks memperingatkan volume yang menyusut membuat biaya angkut per liter naik dan posisi tawar terhadap pabrik melemah bagi semua anggota.",
        "visual": {
          "type": "scene",
          "name": "koperasi",
          "alt": "Diagram alur susu dari peternak ke koperasi bertangki pendingin, lalu angkutan bersama ke pabrik; harga rata-rata 12 persen lebih tinggi dan anggota menyetor sekurang-kurangnya 70 persen produksi."
        }
      },
      {
        "id": "libindo-012",
        "type": "bool",
        "topic": "Literasi Sosial-Humaniora — Ekonomi",
        "model": "Menilai informasi",
        "stem": "Peternak sapi perah di sebuah desa selama bertahun-tahun menjual susu kepada pengepul dengan harga yang berubah-ubah; susu yang tidak segera terjual mudah basi. Mereka lalu membentuk koperasi yang memiliki tangki pendingin dan mobil pengangkut bersama. Koperasi bernegosiasi langsung dengan pabrik sehingga harga yang diterima peternak lebih stabil dan rata-rata 12% lebih tinggi. Sebagai imbalannya, anggota wajib menyetor sekurang-kurangnya 70% produksinya ke koperasi dan membayar iuran untuk perawatan tangki. Ketika harga pasar melonjak, sebagian anggota tergoda menjual ke pengepul yang menawarkan harga sesaat lebih tinggi. Pengurus mengingatkan: jika setoran turun, volume koperasi menyusut, biaya angkut per liter naik, dan posisi tawar terhadap pabrik melemah untuk semua anggota.\n\nTentukan benar atau salah pernyataan berikut berdasarkan teks.",
        "statements": [
          {
            "text": "Anggota koperasi wajib menyetor seluruh produksinya tanpa kecuali.",
            "correct": false
          },
          {
            "text": "Harga dari koperasi rata-rata lebih tinggi daripada sebelumnya.",
            "correct": true
          },
          {
            "text": "Koperasi tetap menguntungkan tanpa iuran perawatan tangki.",
            "correct": false
          },
          {
            "text": "Keputusan individual anggota dapat memengaruhi biaya bersama koperasi.",
            "correct": true
          }
        ],
        "a": 1.1,
        "b": 0,
        "c": 0,
        "explanation": "Kewajiban setor hanya sekurang-kurangnya 70% dan ada iuran perawatan, sedangkan harga rata-rata 12% lebih tinggi; teks juga menunjukkan setoran yang turun menaikkan biaya angkut per liter bagi semua.",
        "visual": {
          "type": "scene",
          "name": "koperasi",
          "alt": "Diagram alur susu dari peternak ke koperasi bertangki pendingin, lalu angkutan bersama ke pabrik; harga rata-rata 12 persen lebih tinggi dan anggota menyetor sekurang-kurangnya 70 persen produksi."
        }
      },
      {
        "id": "libindo-013",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Sejarah",
        "model": "Memahami informasi",
        "stem": "Sejarah perdagangan rempah di sebuah pelabuhan Nusantara sering ditulis hanya dari catatan perusahaan dagang Eropa. Catatan itu rapi mencatat jumlah cengkih dan pala yang diangkut, tetapi menyebut pedagang lokal sekadar sebagai 'pemasok' tanpa nama. Sejarawan kemudian membandingkannya dengan naskah pelabuhan setempat, prasasti pajak pasar, dan kisah lisan keluarga pelaut. Sumber-sumber lokal itu menunjukkan jaringan pedagang perempuan yang membiayai pelayaran, serta aturan adat tentang pembagian hasil. Namun, kisah lisan yang diwariskan turun-temurun kadang mencampur peristiwa dari masa berbeda, dan naskah lokal pun ditulis untuk kepentingan penguasa setempat. Karena itu, sejarawan tidak mengganti satu sumber dengan sumber lain, melainkan mempertemukan ketiganya: angka dari arsip Eropa diuji dengan nama dan aturan dari sumber lokal, dan perbedaan di antara keduanya justru dijadikan petunjuk.\n\nIde pokok teks tersebut adalah …",
        "options": [
          "Catatan Eropa adalah sumber sejarah perdagangan rempah yang paling dapat dipercaya",
          "Kisah lisan harus menggantikan arsip tertulis dalam penulisan sejarah",
          "Sejarah pelabuhan lebih utuh bila arsip Eropa dipertemukan dan diuji dengan sumber lokal yang juga dikritisi",
          "Pedagang perempuan menguasai seluruh perdagangan rempah di Nusantara",
          "Prasasti pajak pasar membuktikan angka arsip Eropa selalu keliru"
        ],
        "answer": 2,
        "a": 1.2,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Teks menekankan sejarawan tidak mengganti satu sumber dengan yang lain, melainkan mempertemukan arsip Eropa, naskah lokal, dan kisah lisan sambil menyadari bias masing-masing.",
        "visual": {
          "type": "scene",
          "name": "pelabuhan",
          "title": "Dua sisi arsip perdagangan rempah",
          "alt": "Diagram pelabuhan Nusantara: perahu pedagang lokal dengan cengkih dan pala serta naskah lokal dan kisah lisan, berhadapan dengan kapal perusahaan Eropa dan arsip jumlah angkutan."
        }
      },
      {
        "id": "libindo-014",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Sejarah",
        "model": "Menemukan informasi",
        "stem": "Sejarah perdagangan rempah di sebuah pelabuhan Nusantara sering ditulis hanya dari catatan perusahaan dagang Eropa. Catatan itu rapi mencatat jumlah cengkih dan pala yang diangkut, tetapi menyebut pedagang lokal sekadar sebagai 'pemasok' tanpa nama. Sejarawan kemudian membandingkannya dengan naskah pelabuhan setempat, prasasti pajak pasar, dan kisah lisan keluarga pelaut. Sumber-sumber lokal itu menunjukkan jaringan pedagang perempuan yang membiayai pelayaran, serta aturan adat tentang pembagian hasil. Namun, kisah lisan yang diwariskan turun-temurun kadang mencampur peristiwa dari masa berbeda, dan naskah lokal pun ditulis untuk kepentingan penguasa setempat. Karena itu, sejarawan tidak mengganti satu sumber dengan sumber lain, melainkan mempertemukan ketiganya: angka dari arsip Eropa diuji dengan nama dan aturan dari sumber lokal, dan perbedaan di antara keduanya justru dijadikan petunjuk.\n\nBukti dalam teks bahwa sumber lokal memperkaya gambaran sejarah adalah …",
        "options": [
          "Catatan jumlah cengkih dan pala yang diangkut perusahaan Eropa",
          "Sebutan 'pemasok' tanpa nama bagi pedagang lokal",
          "Kecenderungan kisah lisan mencampur peristiwa dari masa berbeda",
          "Naskah lokal yang ditulis untuk kepentingan penguasa setempat",
          "Temuan tentang jaringan pedagang perempuan pembiaya pelayaran dan aturan adat pembagian hasil"
        ],
        "answer": 4,
        "a": 1,
        "b": -0.5,
        "c": 0.2,
        "explanation": "Naskah dan kisah lokal mengungkap pedagang perempuan yang membiayai pelayaran serta aturan adat pembagian hasil—hal yang tidak tampak dalam arsip Eropa yang hanya menyebut 'pemasok' tanpa nama.",
        "visual": {
          "type": "scene",
          "name": "pelabuhan",
          "title": "Dua sisi arsip perdagangan rempah",
          "alt": "Diagram pelabuhan Nusantara: perahu pedagang lokal dengan cengkih dan pala serta naskah lokal dan kisah lisan, berhadapan dengan kapal perusahaan Eropa dan arsip jumlah angkutan."
        }
      },
      {
        "id": "libindo-015",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Sejarah",
        "model": "Menilai informasi",
        "stem": "Sejarah perdagangan rempah di sebuah pelabuhan Nusantara sering ditulis hanya dari catatan perusahaan dagang Eropa. Catatan itu rapi mencatat jumlah cengkih dan pala yang diangkut, tetapi menyebut pedagang lokal sekadar sebagai 'pemasok' tanpa nama. Sejarawan kemudian membandingkannya dengan naskah pelabuhan setempat, prasasti pajak pasar, dan kisah lisan keluarga pelaut. Sumber-sumber lokal itu menunjukkan jaringan pedagang perempuan yang membiayai pelayaran, serta aturan adat tentang pembagian hasil. Namun, kisah lisan yang diwariskan turun-temurun kadang mencampur peristiwa dari masa berbeda, dan naskah lokal pun ditulis untuk kepentingan penguasa setempat. Karena itu, sejarawan tidak mengganti satu sumber dengan sumber lain, melainkan mempertemukan ketiganya: angka dari arsip Eropa diuji dengan nama dan aturan dari sumber lokal, dan perbedaan di antara keduanya justru dijadikan petunjuk.\n\nSikap sejarawan dalam teks terhadap perbedaan antar-sumber paling tepat digambarkan sebagai …",
        "options": [
          "Menganggap perbedaan sebagai kesalahan yang harus disembunyikan",
          "Memilih sumber yang paling sesuai dengan kesimpulan awal",
          "Menggunakan perbedaan sebagai petunjuk untuk menguji dan melengkapi gambaran peristiwa",
          "Menolak semua sumber yang mengandung bias kepentingan",
          "Mengutamakan kisah lisan karena berasal dari masyarakat setempat"
        ],
        "answer": 2,
        "a": 1.4,
        "b": 0.8,
        "c": 0.2,
        "explanation": "Teks menutup dengan pernyataan bahwa perbedaan di antara sumber justru dijadikan petunjuk, dan angka arsip Eropa diuji dengan nama serta aturan dari sumber lokal.",
        "visual": {
          "type": "scene",
          "name": "pelabuhan",
          "title": "Dua sisi arsip perdagangan rempah",
          "alt": "Diagram pelabuhan Nusantara: perahu pedagang lokal dengan cengkih dan pala serta naskah lokal dan kisah lisan, berhadapan dengan kapal perusahaan Eropa dan arsip jumlah angkutan."
        }
      },
      {
        "id": "libindo-016",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Sosiogeografi",
        "model": "Memahami informasi",
        "stem": "Di sebuah kota pesisir, banjir rob—genangan air laut saat pasang—kini datang hampir setiap bulan, padahal dulu hanya beberapa kali setahun. Tanah kota perlahan turun karena air tanah dipompa berlebihan untuk rumah tangga dan industri, sementara permukaan laut naik. Pemerintah membangun tanggul dan pompa, tetapi kawasan di balik tanggul tetap tergenang ketika hujan deras bersamaan dengan pasang. Sebagian warga meninggikan lantai rumah dan membuat jalan papan; nelayan menyesuaikan jam melaut. Usulan relokasi ke dataran lebih tinggi ditolak banyak warga karena jauh dari laut tempat mereka bekerja dan dari jaringan kerabat yang membantu saat darurat. Peneliti kota menyimpulkan tanggul saja tidak cukup: pemompaan air tanah harus dikendalikan, drainase diperbaiki, dan adaptasi warga perlu didukung, bukan dianggap tanda menyerah.\n\nMenurut teks, banjir rob di kota tersebut makin sering karena gabungan …",
        "options": [
          "Penurunan tanah akibat pemompaan air tanah dan kenaikan permukaan laut",
          "Hujan deras dan jalan papan warga",
          "Tanggul dan pompa yang dibangun pemerintah",
          "Relokasi warga ke dataran lebih tinggi",
          "Perubahan jam melaut para nelayan"
        ],
        "answer": 0,
        "a": 1,
        "b": -0.8,
        "c": 0.2,
        "explanation": "Teks menyebut tanah turun karena air tanah dipompa berlebihan, sementara permukaan laut naik; kedua proses itulah yang membuat rob kini hampir setiap bulan.",
        "visual": {
          "type": "scene",
          "name": "rob",
          "title": "Penampang kota pesisir yang dilanda banjir rob",
          "alt": "Diagram penampang kota pesisir: laut pasang, tanggul, rumah ditinggikan, tanah turun karena air tanah dipompa berlebihan."
        }
      },
      {
        "id": "libindo-017",
        "type": "bool",
        "topic": "Literasi Sosial-Humaniora — Sosiogeografi",
        "model": "Menilai informasi",
        "stem": "Di sebuah kota pesisir, banjir rob—genangan air laut saat pasang—kini datang hampir setiap bulan, padahal dulu hanya beberapa kali setahun. Tanah kota perlahan turun karena air tanah dipompa berlebihan untuk rumah tangga dan industri, sementara permukaan laut naik. Pemerintah membangun tanggul dan pompa, tetapi kawasan di balik tanggul tetap tergenang ketika hujan deras bersamaan dengan pasang. Sebagian warga meninggikan lantai rumah dan membuat jalan papan; nelayan menyesuaikan jam melaut. Usulan relokasi ke dataran lebih tinggi ditolak banyak warga karena jauh dari laut tempat mereka bekerja dan dari jaringan kerabat yang membantu saat darurat. Peneliti kota menyimpulkan tanggul saja tidak cukup: pemompaan air tanah harus dikendalikan, drainase diperbaiki, dan adaptasi warga perlu didukung, bukan dianggap tanda menyerah.\n\nTentukan benar atau salah pernyataan berikut berdasarkan teks.",
        "statements": [
          {
            "text": "Tanggul dan pompa telah menyelesaikan masalah genangan di kota itu.",
            "correct": false
          },
          {
            "text": "Penolakan relokasi berkaitan dengan pekerjaan dan jaringan kerabat warga.",
            "correct": true
          },
          {
            "text": "Adaptasi warga seperti meninggikan lantai rumah dipandang peneliti sebagai hal yang perlu didukung.",
            "correct": true
          },
          {
            "text": "Banjir rob dalam teks hanya disebabkan oleh hujan deras.",
            "correct": false
          }
        ],
        "a": 1.2,
        "b": 0.2,
        "c": 0,
        "explanation": "Kawasan di balik tanggul tetap tergenang saat hujan bersamaan pasang, dan rob disebabkan penurunan tanah serta kenaikan laut. Sebaliknya, teks menegaskan relokasi ditolak karena jauh dari laut dan kerabat, dan adaptasi warga perlu didukung.",
        "visual": {
          "type": "scene",
          "name": "rob",
          "title": "Penampang kota pesisir yang dilanda banjir rob",
          "alt": "Diagram penampang kota pesisir: laut pasang, tanggul, rumah ditinggikan, tanah turun karena air tanah dipompa berlebihan."
        }
      },
      {
        "id": "libindo-018",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Sosiogeografi",
        "model": "Merefleksi informasi",
        "stem": "Di sebuah kota pesisir, banjir rob—genangan air laut saat pasang—kini datang hampir setiap bulan, padahal dulu hanya beberapa kali setahun. Tanah kota perlahan turun karena air tanah dipompa berlebihan untuk rumah tangga dan industri, sementara permukaan laut naik. Pemerintah membangun tanggul dan pompa, tetapi kawasan di balik tanggul tetap tergenang ketika hujan deras bersamaan dengan pasang. Sebagian warga meninggikan lantai rumah dan membuat jalan papan; nelayan menyesuaikan jam melaut. Usulan relokasi ke dataran lebih tinggi ditolak banyak warga karena jauh dari laut tempat mereka bekerja dan dari jaringan kerabat yang membantu saat darurat. Peneliti kota menyimpulkan tanggul saja tidak cukup: pemompaan air tanah harus dikendalikan, drainase diperbaiki, dan adaptasi warga perlu didukung, bukan dianggap tanda menyerah.\n\nKebijakan yang paling selaras dengan kesimpulan peneliti dalam teks adalah …",
        "options": [
          "Meninggikan tanggul setinggi mungkin tanpa mengubah pemompaan air tanah",
          "Memaksa relokasi seluruh warga pesisir ke dataran tinggi",
          "Melarang nelayan melaut saat pasang",
          "Mengendalikan pemompaan air tanah, memperbaiki drainase, dan mendukung adaptasi warga",
          "Menyerahkan sepenuhnya penanganan rob kepada warga"
        ],
        "answer": 3,
        "a": 1.3,
        "b": 0.4,
        "c": 0.2,
        "explanation": "Kesimpulan peneliti persis menyebut pengendalian pemompaan air tanah, perbaikan drainase, dan dukungan terhadap adaptasi warga, karena tanggul saja tidak cukup.",
        "visual": {
          "type": "scene",
          "name": "rob",
          "title": "Penampang kota pesisir yang dilanda banjir rob",
          "alt": "Diagram penampang kota pesisir: laut pasang, tanggul, rumah ditinggikan, tanah turun karena air tanah dipompa berlebihan."
        }
      },
      {
        "id": "libindo-019",
        "type": "mc",
        "topic": "Personal — Apresiasi Sastra",
        "model": "Memahami informasi",
        "stem": "Bacalah puisi berikut.\n\nDi peron terakhir\nIbu melipat senja ke dalam tasnya,\nseperti melipat baju yang tak lagi muat.\nKereta berangkat membawa namaku,\ntetapi bayangannya tinggal\ndi bangku yang dingin.\nBertahun kemudian, di kota yang asing,\naku membuka tas itu dalam ingatan:\nsenja masih hangat,\ndan tangan Ibu masih sibuk\nmerapikan hal-hal yang tak sempat ia katakan.\n\nTema utama puisi tersebut adalah …",
        "options": [
          "Kesibukan penumpang di stasiun pada sore hari",
          "Kenangan dan kasih ibu yang tetap menyertai anak yang merantau",
          "Keinginan penyair untuk kembali naik kereta",
          "Kehidupan kota asing yang serba dingin",
          "Kebiasaan ibu melipat baju sebelum bepergian"
        ],
        "answer": 1,
        "a": 1.1,
        "b": -0.4,
        "c": 0.2,
        "explanation": "Citra ibu melipat senja, bayangan yang tinggal di peron, dan senja yang masih hangat dalam ingatan di kota asing menunjukkan kenangan serta kasih ibu yang menyertai perantau."
      },
      {
        "id": "libindo-020",
        "type": "mc",
        "topic": "Personal — Apresiasi Sastra",
        "model": "Menilai informasi",
        "stem": "Bacalah puisi berikut.\n\nDi peron terakhir\nIbu melipat senja ke dalam tasnya,\nseperti melipat baju yang tak lagi muat.\nKereta berangkat membawa namaku,\ntetapi bayangannya tinggal\ndi bangku yang dingin.\nBertahun kemudian, di kota yang asing,\naku membuka tas itu dalam ingatan:\nsenja masih hangat,\ndan tangan Ibu masih sibuk\nmerapikan hal-hal yang tak sempat ia katakan.\n\nMakna ungkapan 'melipat senja ke dalam tasnya' yang paling tepat adalah …",
        "options": [
          "Ibu benar-benar memasukkan cahaya matahari ke dalam tas",
          "Ibu menganggap senja sebagai pakaian yang sudah tidak muat",
          "Ibu ingin menghentikan waktu agar kereta tidak berangkat",
          "Ibu menyimpan perpisahan sore itu sebagai kenangan yang dibawa pulang",
          "Ibu menyembunyikan kesedihannya dari petugas stasiun"
        ],
        "answer": 3,
        "a": 1.4,
        "b": 0.6,
        "c": 0.2,
        "explanation": "Perbandingan dengan melipat baju dan bayangan yang tinggal di bangku menunjukkan senja adalah kiasan perpisahan yang disimpan sebagai kenangan, bukan tindakan harfiah."
      },
      {
        "id": "libindo-021",
        "type": "mc",
        "topic": "Personal — Apresiasi Sastra",
        "model": "Merefleksi informasi",
        "stem": "Bacalah puisi berikut.\n\nDi peron terakhir\nIbu melipat senja ke dalam tasnya,\nseperti melipat baju yang tak lagi muat.\nKereta berangkat membawa namaku,\ntetapi bayangannya tinggal\ndi bangku yang dingin.\nBertahun kemudian, di kota yang asing,\naku membuka tas itu dalam ingatan:\nsenja masih hangat,\ndan tangan Ibu masih sibuk\nmerapikan hal-hal yang tak sempat ia katakan.\n\nNada puisi tersebut paling tepat digambarkan sebagai …",
        "options": [
          "Marah dan menuntut",
          "Riang dan jenaka",
          "Sinis terhadap kehidupan kota",
          "Tegang dan penuh kecemasan",
          "Haru dan rindu yang tenang"
        ],
        "answer": 4,
        "a": 1,
        "b": -0.1,
        "c": 0.2,
        "explanation": "Pilihan citra senja yang hangat dan tangan ibu yang merapikan hal yang tak sempat dikatakan menghadirkan keharuan serta kerinduan yang tenang, bukan kemarahan atau kelucuan."
      },
      {
        "id": "libindo-022",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Biologi",
        "model": "Memahami informasi",
        "stem": "Jagung dan tebu termasuk tumbuhan C4. Pada tumbuhan biasa (C3), enzim penangkap karbon dioksida kadang keliru menangkap oksigen ketika cuaca panas dan kering, sehingga fotosintesis boros. Tumbuhan C4 mengatasinya dengan pembagian kerja: sel-sel luar daun menangkap CO2 dan mengubahnya menjadi senyawa berkarbon empat, lalu mengirimnya ke sel seludang di bagian dalam. Di sana CO2 dilepaskan kembali dalam konsentrasi tinggi di sekitar enzim utama, sehingga kesalahan menangkap oksigen jarang terjadi. Stomata pun dapat membuka lebih singkat dan air lebih hemat. Keunggulannya tidak gratis: memompa CO2 dengan cara ini memerlukan energi tambahan berupa ATP. Di daerah sejuk dan basah, tumbuhan C3 yang tidak membayar biaya tambahan itu justru dapat tumbuh lebih efisien.\n\nCara tumbuhan C4 menghindari pemborosan fotosintesis adalah …",
        "options": [
          "Menutup stomata sepanjang hari agar oksigen tidak masuk",
          "Menghilangkan enzim penangkap karbon dioksida dari daunnya",
          "Mengonsentrasikan CO2 di sel seludang sehingga enzim utama jarang keliru menangkap oksigen",
          "Mengubah oksigen menjadi senyawa berkarbon empat",
          "Menyerap ATP dari tanah melalui akar"
        ],
        "answer": 2,
        "a": 1.3,
        "b": 0.3,
        "c": 0.2,
        "explanation": "Teks menjelaskan CO2 dilepaskan kembali dalam konsentrasi tinggi di sel seludang di sekitar enzim utama, sehingga kesalahan menangkap oksigen jarang terjadi.",
        "visual": {
          "type": "scene",
          "name": "c4",
          "title": "Pembagian kerja pada daun tumbuhan C4",
          "alt": "Diagram daun tumbuhan C4: sel luar menangkap karbon dioksida menjadi senyawa berkarbon empat, lalu karbon dioksida pekat dilepaskan di sel seludang di sekitar enzim utama."
        }
      },
      {
        "id": "libindo-023",
        "type": "mc",
        "topic": "Literasi Ilmu Pengetahuan — Biologi",
        "model": "Menilai informasi",
        "stem": "Jagung dan tebu termasuk tumbuhan C4. Pada tumbuhan biasa (C3), enzim penangkap karbon dioksida kadang keliru menangkap oksigen ketika cuaca panas dan kering, sehingga fotosintesis boros. Tumbuhan C4 mengatasinya dengan pembagian kerja: sel-sel luar daun menangkap CO2 dan mengubahnya menjadi senyawa berkarbon empat, lalu mengirimnya ke sel seludang di bagian dalam. Di sana CO2 dilepaskan kembali dalam konsentrasi tinggi di sekitar enzim utama, sehingga kesalahan menangkap oksigen jarang terjadi. Stomata pun dapat membuka lebih singkat dan air lebih hemat. Keunggulannya tidak gratis: memompa CO2 dengan cara ini memerlukan energi tambahan berupa ATP. Di daerah sejuk dan basah, tumbuhan C3 yang tidak membayar biaya tambahan itu justru dapat tumbuh lebih efisien.\n\nPrediksi yang paling sesuai dengan teks adalah …",
        "options": [
          "Di lahan panas dan kering, jagung cenderung lebih hemat air daripada tumbuhan C3",
          "Tumbuhan C4 selalu unggul di semua iklim karena fotosintesisnya paling efisien",
          "Di daerah sejuk dan basah, tumbuhan C4 pasti mengalahkan tumbuhan C3",
          "Tumbuhan C3 tidak dapat hidup di daerah panas sama sekali",
          "Kebutuhan ATP tambahan membuat tumbuhan C4 tidak memerlukan cahaya"
        ],
        "answer": 0,
        "a": 1.2,
        "b": 0.1,
        "c": 0.2,
        "explanation": "Stomata C4 dapat membuka lebih singkat sehingga air hemat di cuaca panas-kering, tetapi biaya ATP tambahan membuat C3 lebih efisien di daerah sejuk dan basah; jadi keunggulan C4 bersifat situasional.",
        "visual": {
          "type": "scene",
          "name": "c4",
          "title": "Pembagian kerja pada daun tumbuhan C4",
          "alt": "Diagram daun tumbuhan C4: sel luar menangkap karbon dioksida menjadi senyawa berkarbon empat, lalu karbon dioksida pekat dilepaskan di sel seludang di sekitar enzim utama."
        }
      },
      {
        "id": "libindo-024",
        "type": "bool",
        "topic": "Literasi Ilmu Pengetahuan — Biologi",
        "model": "Menilai informasi",
        "stem": "Jagung dan tebu termasuk tumbuhan C4. Pada tumbuhan biasa (C3), enzim penangkap karbon dioksida kadang keliru menangkap oksigen ketika cuaca panas dan kering, sehingga fotosintesis boros. Tumbuhan C4 mengatasinya dengan pembagian kerja: sel-sel luar daun menangkap CO2 dan mengubahnya menjadi senyawa berkarbon empat, lalu mengirimnya ke sel seludang di bagian dalam. Di sana CO2 dilepaskan kembali dalam konsentrasi tinggi di sekitar enzim utama, sehingga kesalahan menangkap oksigen jarang terjadi. Stomata pun dapat membuka lebih singkat dan air lebih hemat. Keunggulannya tidak gratis: memompa CO2 dengan cara ini memerlukan energi tambahan berupa ATP. Di daerah sejuk dan basah, tumbuhan C3 yang tidak membayar biaya tambahan itu justru dapat tumbuh lebih efisien.\n\nTentukan benar atau salah pernyataan berikut berdasarkan teks.",
        "statements": [
          {
            "text": "Enzim penangkap CO2 pada tumbuhan C3 dapat keliru menangkap oksigen saat panas dan kering.",
            "correct": true
          },
          {
            "text": "Tumbuhan C4 tidak memerlukan energi tambahan untuk memompa CO2.",
            "correct": false
          },
          {
            "text": "Pembagian kerja antara sel luar daun dan sel seludang adalah ciri mekanisme C4 dalam teks.",
            "correct": true
          },
          {
            "text": "Tumbuhan C3 selalu lebih boros daripada C4 di segala kondisi.",
            "correct": false
          }
        ],
        "a": 1.2,
        "b": 0.4,
        "c": 0,
        "explanation": "Teks menegaskan kesalahan menangkap oksigen pada C3 saat panas-kering dan pembagian kerja sel luar–sel seludang pada C4. Namun, C4 memerlukan ATP tambahan dan C3 dapat lebih efisien di daerah sejuk-basah.",
        "visual": {
          "type": "scene",
          "name": "c4",
          "title": "Pembagian kerja pada daun tumbuhan C4",
          "alt": "Diagram daun tumbuhan C4: sel luar menangkap karbon dioksida menjadi senyawa berkarbon empat, lalu karbon dioksida pekat dilepaskan di sel seludang di sekitar enzim utama."
        }
      },
      {
        "id": "libindo-025",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Sosiologi Bahasa",
        "model": "Memahami informasi",
        "stem": "Di media sosial, remaja di sebuah kota kerap menyelipkan kata bahasa daerah di tengah kalimat bahasa Indonesia, misalnya sapaan akrab atau ungkapan kaget yang terasa lebih pas. Peneliti bahasa menyebut pencampuran unsur dua bahasa dalam satu tuturan ini campur kode. Sebagian guru khawatir kebiasaan itu merusak bahasa Indonesia yang baik. Namun, rekaman percakapan menunjukkan remaja yang sama mampu beralih ke bahasa Indonesia formal saat presentasi kelas. Bagi mereka, kata daerah menandai kedekatan dan identitas, bukan ketidakmampuan. Peneliti menyimpulkan pelestarian bahasa daerah tidak cukup dengan menyusun kamus; bahasa bertahan bila dipakai dalam percakapan sehari-hari, termasuk di ruang digital, sambil tetap melatih ragam formal untuk keperluan resmi.\n\nPandangan peneliti dalam teks terhadap campur kode remaja adalah …",
        "options": [
          "Campur kode membuktikan remaja tidak menguasai bahasa Indonesia",
          "Campur kode adalah penanda kedekatan dan identitas, dan penggunanya tetap mampu beralih ke ragam formal",
          "Campur kode harus dilarang di media sosial agar bahasa daerah lestari",
          "Kamus adalah satu-satunya cara melestarikan bahasa daerah",
          "Bahasa Indonesia formal tidak lagi diperlukan di sekolah"
        ],
        "answer": 1,
        "a": 1.2,
        "b": 0,
        "c": 0.2,
        "explanation": "Rekaman menunjukkan remaja mampu beralih ke bahasa formal saat presentasi, dan kata daerah berfungsi menandai kedekatan serta identitas, bukan ketidakmampuan.",
        "visual": {
          "type": "scene",
          "name": "campurKode",
          "alt": "Diagram dua gelembung percakapan remaja yang sama: sapaan akrab bahasa daerah dengan teman dan bahasa Indonesia formal saat presentasi kelas."
        }
      },
      {
        "id": "libindo-026",
        "type": "mc",
        "topic": "Literasi Sosial-Humaniora — Sosiologi Bahasa",
        "model": "Merefleksi informasi",
        "stem": "Di media sosial, remaja di sebuah kota kerap menyelipkan kata bahasa daerah di tengah kalimat bahasa Indonesia, misalnya sapaan akrab atau ungkapan kaget yang terasa lebih pas. Peneliti bahasa menyebut pencampuran unsur dua bahasa dalam satu tuturan ini campur kode. Sebagian guru khawatir kebiasaan itu merusak bahasa Indonesia yang baik. Namun, rekaman percakapan menunjukkan remaja yang sama mampu beralih ke bahasa Indonesia formal saat presentasi kelas. Bagi mereka, kata daerah menandai kedekatan dan identitas, bukan ketidakmampuan. Peneliti menyimpulkan pelestarian bahasa daerah tidak cukup dengan menyusun kamus; bahasa bertahan bila dipakai dalam percakapan sehari-hari, termasuk di ruang digital, sambil tetap melatih ragam formal untuk keperluan resmi.\n\nProgram pelestarian bahasa daerah yang paling selaras dengan kesimpulan peneliti adalah …",
        "options": [
          "Menyusun kamus tebal lalu menyimpannya di perpustakaan",
          "Mendorong pemakaian bahasa daerah dalam percakapan dan konten digital sehari-hari, di samping latihan ragam formal",
          "Melarang penggunaan bahasa daerah di ruang digital",
          "Mengganti seluruh pelajaran bahasa Indonesia dengan bahasa daerah",
          "Menghukum siswa yang menyelipkan kata daerah dalam obrolan"
        ],
        "answer": 1,
        "a": 1.3,
        "b": 0.5,
        "c": 0.2,
        "explanation": "Kesimpulan peneliti: bahasa bertahan bila dipakai dalam percakapan sehari-hari termasuk ruang digital, sambil tetap melatih ragam formal—bukan sekadar menyusun kamus.",
        "visual": {
          "type": "scene",
          "name": "campurKode",
          "alt": "Diagram dua gelembung percakapan remaja yang sama: sapaan akrab bahasa daerah dengan teman dan bahasa Indonesia formal saat presentasi kelas."
        }
      },
      {
        "id": "libindo-027",
        "type": "short",
        "topic": "Literasi Sosial-Humaniora — Sosiologi Bahasa",
        "model": "Menemukan informasi",
        "stem": "Di media sosial, remaja di sebuah kota kerap menyelipkan kata bahasa daerah di tengah kalimat bahasa Indonesia, misalnya sapaan akrab atau ungkapan kaget yang terasa lebih pas. Peneliti bahasa menyebut pencampuran unsur dua bahasa dalam satu tuturan ini campur kode. Sebagian guru khawatir kebiasaan itu merusak bahasa Indonesia yang baik. Namun, rekaman percakapan menunjukkan remaja yang sama mampu beralih ke bahasa Indonesia formal saat presentasi kelas. Bagi mereka, kata daerah menandai kedekatan dan identitas, bukan ketidakmampuan. Peneliti menyimpulkan pelestarian bahasa daerah tidak cukup dengan menyusun kamus; bahasa bertahan bila dipakai dalam percakapan sehari-hari, termasuk di ruang digital, sambil tetap melatih ragam formal untuk keperluan resmi.\n\nApa istilah dalam teks untuk pencampuran unsur dua bahasa dalam satu tuturan?",
        "answer": "campur kode",
        "accept": [
          "campur kode",
          "code mixing",
          "code-mixing"
        ],
        "a": 0.9,
        "b": -0.8,
        "c": 0,
        "explanation": "Teks mendefinisikan pencampuran unsur dua bahasa dalam satu tuturan sebagai campur kode.",
        "visual": {
          "type": "scene",
          "name": "campurKode",
          "alt": "Diagram dua gelembung percakapan remaja yang sama: sapaan akrab bahasa daerah dengan teman dan bahasa Indonesia formal saat presentasi kelas."
        }
      },
      {
        "id": "libindo-028",
        "type": "mc",
        "topic": "Personal — Apresiasi Sastra",
        "model": "Memahami informasi",
        "stem": "Bacalah kutipan cerpen berikut.\n\nSetiap Jumat, Pak Darma, penjaga perpustakaan tua itu, menyapu lantai dan berhenti lama di rak paling belakang. Di sana tersimpan surat-surat yang tak pernah terkirim, dititipkan warga yang tak berani menyampaikan isi hatinya. Suatu sore, seorang pemuda datang menanyakan surat ayahnya yang ditulis tiga puluh tahun lalu. Pak Darma ragu: aturan perpustakaan melarang membuka titipan orang lain. Namun, ia melihat tangan pemuda itu gemetar. 'Ayahmu menitipkannya untuk dibaca orang yang ia sayangi,' katanya akhirnya, sambil menyerahkan amplop yang menguning. Pemuda itu membaca dalam diam, lalu menangis sambil tertawa kecil. Malamnya, Pak Darma menulis suratnya sendiri—untuk pertama kalinya—dan menaruhnya di rak paling belakang, bukan untuk disembunyikan, melainkan untuk suatu hari ditemukan.\n\nKonflik batin Pak Darma dalam kutipan tersebut adalah …",
        "options": [
          "Keinginan berhenti bekerja melawan kebutuhan ekonomi",
          "Rasa takut terhadap rak paling belakang perpustakaan",
          "Keraguan memilih hari untuk menyapu lantai perpustakaan",
          "Keinginan membaca semua surat titipan warga",
          "Pertentangan antara menaati aturan perpustakaan dan menolong pemuda yang membutuhkan surat ayahnya"
        ],
        "answer": 4,
        "a": 1.1,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Teks menyebut Pak Darma ragu karena aturan melarang membuka titipan orang lain, tetapi ia melihat tangan pemuda gemetar dan akhirnya menyerahkan amplop itu."
      },
      {
        "id": "libindo-029",
        "type": "mc",
        "topic": "Personal — Apresiasi Sastra",
        "model": "Menilai informasi",
        "stem": "Bacalah kutipan cerpen berikut.\n\nSetiap Jumat, Pak Darma, penjaga perpustakaan tua itu, menyapu lantai dan berhenti lama di rak paling belakang. Di sana tersimpan surat-surat yang tak pernah terkirim, dititipkan warga yang tak berani menyampaikan isi hatinya. Suatu sore, seorang pemuda datang menanyakan surat ayahnya yang ditulis tiga puluh tahun lalu. Pak Darma ragu: aturan perpustakaan melarang membuka titipan orang lain. Namun, ia melihat tangan pemuda itu gemetar. 'Ayahmu menitipkannya untuk dibaca orang yang ia sayangi,' katanya akhirnya, sambil menyerahkan amplop yang menguning. Pemuda itu membaca dalam diam, lalu menangis sambil tertawa kecil. Malamnya, Pak Darma menulis suratnya sendiri—untuk pertama kalinya—dan menaruhnya di rak paling belakang, bukan untuk disembunyikan, melainkan untuk suatu hari ditemukan.\n\nMakna tindakan Pak Darma menulis suratnya sendiri di akhir cerita adalah …",
        "options": [
          "Ia belajar bahwa perasaan yang disimpan perlu diberi kesempatan untuk sampai kepada orang yang dituju",
          "Ia ingin meniru ayah pemuda itu agar suratnya ikut terkenal",
          "Ia melanggar aturan perpustakaan untuk membalas dendam",
          "Ia menyembunyikan suratnya agar tidak pernah dibaca siapa pun",
          "Ia berhenti menjadi penjaga perpustakaan sejak malam itu"
        ],
        "answer": 0,
        "a": 1.4,
        "b": 0.7,
        "c": 0.2,
        "explanation": "Suratnya ditaruh bukan untuk disembunyikan, melainkan untuk suatu hari ditemukan—menunjukkan perubahan sikap: perasaan yang disimpan patut diberi jalan sampai kepada orang yang dituju."
      },
      {
        "id": "libindo-030",
        "type": "bool",
        "topic": "Personal — Apresiasi Sastra",
        "model": "Menilai informasi",
        "stem": "Bacalah kutipan cerpen berikut.\n\nSetiap Jumat, Pak Darma, penjaga perpustakaan tua itu, menyapu lantai dan berhenti lama di rak paling belakang. Di sana tersimpan surat-surat yang tak pernah terkirim, dititipkan warga yang tak berani menyampaikan isi hatinya. Suatu sore, seorang pemuda datang menanyakan surat ayahnya yang ditulis tiga puluh tahun lalu. Pak Darma ragu: aturan perpustakaan melarang membuka titipan orang lain. Namun, ia melihat tangan pemuda itu gemetar. 'Ayahmu menitipkannya untuk dibaca orang yang ia sayangi,' katanya akhirnya, sambil menyerahkan amplop yang menguning. Pemuda itu membaca dalam diam, lalu menangis sambil tertawa kecil. Malamnya, Pak Darma menulis suratnya sendiri—untuk pertama kalinya—dan menaruhnya di rak paling belakang, bukan untuk disembunyikan, melainkan untuk suatu hari ditemukan.\n\nTentukan benar atau salah pernyataan berikut berdasarkan kutipan cerpen.",
        "statements": [
          {
            "text": "Surat ayah pemuda itu ditulis sekitar tiga puluh tahun sebelumnya.",
            "correct": true
          },
          {
            "text": "Pak Darma menyerahkan amplop tanpa keraguan sedikit pun.",
            "correct": false
          },
          {
            "text": "Pemuda itu menunjukkan reaksi emosional yang bercampur saat membaca surat.",
            "correct": true
          },
          {
            "text": "Pak Darma menaruh suratnya sendiri agar tidak pernah ditemukan.",
            "correct": false
          }
        ],
        "a": 1.1,
        "b": 0.1,
        "c": 0,
        "explanation": "Surat ditulis tiga puluh tahun lalu dan pemuda menangis sambil tertawa kecil. Sebaliknya, Pak Darma sempat ragu karena aturan, dan suratnya sendiri ditaruh untuk suatu hari ditemukan, bukan disembunyikan selamanya."
      }
    ]
  },
  {
    "id": "libinggris",
    "name": "Literasi dalam Bahasa Inggris",
    "short": "LBE",
    "minutes": 20,
    "count": 20,
    "questions": [
      {
        "id": "libinggris-001",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Lingkungan pesisir (find)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nSeagrass meadows grow in shallow coastal water, where their leaves slow waves and their roots trap sediment. The plants also shelter young fish and store carbon in the mud below them. In a two-year restoration project, researchers replanted seagrass in plots protected from boat anchors. Shoot density in those plots increased steadily. Recovery was much slower, however, near a river mouth where nutrient-rich runoff encouraged algae to cover the young leaves. The team concluded that planting alone was not enough; reducing pollution from land was also necessary for the meadows to survive.\n\nWhy did seagrass recover more slowly near the river mouth?",
        "options": [
          "Boat anchors repeatedly tore up the protected plots.",
          "Nutrient-rich runoff encouraged algae to cover the young leaves.",
          "Young fish ate most of the newly planted shoots.",
          "The water there was too deep for seagrass roots.",
          "Researchers stopped monitoring those plots."
        ],
        "answer": 1,
        "a": 1,
        "b": -0.8,
        "c": 0.2,
        "explanation": "Teks menyatakan limpasan kaya nutrien memicu alga menutupi daun muda di dekat muara, sehingga pemulihan lebih lambat.",
        "visual": {
          "type": "scene",
          "name": "seagrass",
          "title": "Seagrass meadow in shallow coastal water",
          "alt": "Diagram of a seagrass meadow: leaves slow waves, roots trap sediment, young fish shelter among the blades, carbon is stored in the mud."
        }
      },
      {
        "id": "libinggris-002",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Lingkungan pesisir (understand)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nSeagrass meadows grow in shallow coastal water, where their leaves slow waves and their roots trap sediment. The plants also shelter young fish and store carbon in the mud below them. In a two-year restoration project, researchers replanted seagrass in plots protected from boat anchors. Shoot density in those plots increased steadily. Recovery was much slower, however, near a river mouth where nutrient-rich runoff encouraged algae to cover the young leaves. The team concluded that planting alone was not enough; reducing pollution from land was also necessary for the meadows to survive.\n\nWhich statement best expresses the main idea of the text?",
        "options": [
          "Seagrass is valuable mainly because it shelters young fish.",
          "Boat anchors are the only threat to coastal meadows.",
          "Restoring seagrass requires both planting and reducing pollution from land.",
          "Algae should be introduced to help young seagrass grow.",
          "Carbon storage makes seagrass restoration unnecessary."
        ],
        "answer": 2,
        "a": 1.2,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Kesimpulan tim peneliti adalah penanaman saja tidak cukup; perlindungan plot dan pengurangan polusi darat sama-sama diperlukan.",
        "visual": {
          "type": "scene",
          "name": "seagrass",
          "title": "Seagrass meadow in shallow coastal water",
          "alt": "Diagram of a seagrass meadow: leaves slow waves, roots trap sediment, young fish shelter among the blades, carbon is stored in the mud."
        }
      },
      {
        "id": "libinggris-003",
        "type": "bool",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Lingkungan pesisir (evaluate)",
        "model": "Model 2 — Pilihan Majemuk Kompleks",
        "stem": "Read the text.\n\nSeagrass meadows grow in shallow coastal water, where their leaves slow waves and their roots trap sediment. The plants also shelter young fish and store carbon in the mud below them. In a two-year restoration project, researchers replanted seagrass in plots protected from boat anchors. Shoot density in those plots increased steadily. Recovery was much slower, however, near a river mouth where nutrient-rich runoff encouraged algae to cover the young leaves. The team concluded that planting alone was not enough; reducing pollution from land was also necessary for the meadows to survive.\n\nDecide whether each statement is True or False based on the text.",
        "labels": [
          "True",
          "False"
        ],
        "statements": [
          {
            "text": "Shoot density increased steadily in plots protected from boat anchors.",
            "correct": true
          },
          {
            "text": "Seagrass stores carbon only in its leaves.",
            "correct": false
          },
          {
            "text": "The researchers concluded that planting alone was sufficient.",
            "correct": false
          }
        ],
        "a": 1.1,
        "b": 0.1,
        "c": 0,
        "explanation": "Pernyataan pertama sesuai teks. Karbon disimpan di lumpur di bawah tanaman, bukan hanya daun; peneliti justru menyimpulkan penanaman saja tidak cukup.",
        "visual": {
          "type": "scene",
          "name": "seagrass",
          "title": "Seagrass meadow in shallow coastal water",
          "alt": "Diagram of a seagrass meadow: leaves slow waves, roots trap sediment, young fish shelter among the blades, carbon is stored in the mud."
        }
      },
      {
        "id": "libinggris-004",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Soshum — Ekonomi pasar tradisional (find)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nAt a traditional market in Yogyakarta, some stall owners have begun accepting QR-code payments. They say digital records make it easier to track daily sales and apply for small loans. Yet cash remains important: several older customers do not use smartphones, and a weak internet signal can delay transactions during busy hours. A local cooperative therefore offers short training sessions and allows vendors to use both payment methods. Its coordinator argues that technology should widen vendors' choices rather than force them to abandon cash.\n\nAccording to the text, one benefit of QR-code payments for stall owners is that they …",
        "options": [
          "remove the need for an internet connection",
          "make daily sales easier to track",
          "guarantee approval of every loan application",
          "attract only customers who own smartphones",
          "eliminate all transaction delays"
        ],
        "answer": 1,
        "a": 0.9,
        "b": -1,
        "c": 0.2,
        "explanation": "Catatan digital memudahkan pedagang melacak penjualan harian dan mengajukan pinjaman kecil; teks tidak menyebut jaminan persetujuan pinjaman.",
        "visual": {
          "type": "scene",
          "name": "qrMarket",
          "alt": "Illustration of a traditional market stall offering two ways to pay: cash and QR-code payment on a phone."
        }
      },
      {
        "id": "libinggris-005",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Soshum — Ekonomi pasar tradisional (understand)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nAt a traditional market in Yogyakarta, some stall owners have begun accepting QR-code payments. They say digital records make it easier to track daily sales and apply for small loans. Yet cash remains important: several older customers do not use smartphones, and a weak internet signal can delay transactions during busy hours. A local cooperative therefore offers short training sessions and allows vendors to use both payment methods. Its coordinator argues that technology should widen vendors' choices rather than force them to abandon cash.\n\nWhat is the cooperative coordinator's view of payment technology?",
        "options": [
          "It should replace cash as quickly as possible.",
          "It is useful only for younger customers.",
          "It works best when vendors use one method only.",
          "It matters less than training older customers.",
          "It should expand vendors’ choices instead of forcing them to abandon cash."
        ],
        "answer": 4,
        "a": 1.1,
        "b": -0.3,
        "c": 0.2,
        "explanation": "Koordinator berpendapat teknologi harus memperluas pilihan pedagang, bukan memaksa mereka meninggalkan uang tunai.",
        "visual": {
          "type": "scene",
          "name": "qrMarket",
          "alt": "Illustration of a traditional market stall offering two ways to pay: cash and QR-code payment on a phone."
        }
      },
      {
        "id": "libinggris-006",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Soshum — Ekonomi pasar tradisional (evaluate)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nAt a traditional market in Yogyakarta, some stall owners have begun accepting QR-code payments. They say digital records make it easier to track daily sales and apply for small loans. Yet cash remains important: several older customers do not use smartphones, and a weak internet signal can delay transactions during busy hours. A local cooperative therefore offers short training sessions and allows vendors to use both payment methods. Its coordinator argues that technology should widen vendors' choices rather than force them to abandon cash.\n\nWhich policy is most consistent with the approach described in the text?",
        "options": [
          "Require every stall to accept QR-code payments only.",
          "Stop training because cash is still widely used.",
          "Ban digital payments during busy hours.",
          "Support vendors who combine cash and digital payments.",
          "Ask older customers to shop elsewhere."
        ],
        "answer": 3,
        "a": 1.2,
        "b": 0.3,
        "c": 0.2,
        "explanation": "Koperasi melatih pedagang dan mengizinkan kedua metode pembayaran, jadi kebijakan yang sejalan adalah mendukung kombinasi tunai dan digital.",
        "visual": {
          "type": "scene",
          "name": "qrMarket",
          "alt": "Illustration of a traditional market stall offering two ways to pay: cash and QR-code payment on a phone."
        }
      },
      {
        "id": "libinggris-007",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Personal — Strategi belajar (reflect)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nWhen Sinta began preparing for her chemistry exam, she reread her notes every night. The pages felt familiar, so she assumed she understood them, but practice questions exposed many gaps. She changed her method: after studying a topic, she closed the book and wrote everything she could recall, then checked what she had missed. At first, the blank spaces discouraged her. After three weeks, however, she could explain reactions without looking at her notes, and her mistakes became a useful guide for the next study session.\n\nWhat lesson did Sinta learn from her experience?",
        "options": [
          "Familiarity with notes does not always mean real understanding.",
          "Chemistry can be mastered without practice questions.",
          "Mistakes should be ignored during exam preparation.",
          "Reading notes every night is the fastest study method.",
          "Blank spaces prove that a topic cannot be learned."
        ],
        "answer": 0,
        "a": 1.1,
        "b": -0.4,
        "c": 0.2,
        "explanation": "Catatan terasa familier, tetapi soal latihan menunjukkan banyak celah; Sinta belajar bahwa rasa familier bukan bukti penguasaan.",
        "visual": {
          "type": "scene",
          "name": "study",
          "alt": "Diagram comparing rereading notes, which feels familiar, with recalling from memory, which makes gaps visible."
        }
      },
      {
        "id": "libinggris-008",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Personal — Strategi belajar (understand)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nWhen Sinta began preparing for her chemistry exam, she reread her notes every night. The pages felt familiar, so she assumed she understood them, but practice questions exposed many gaps. She changed her method: after studying a topic, she closed the book and wrote everything she could recall, then checked what she had missed. At first, the blank spaces discouraged her. After three weeks, however, she could explain reactions without looking at her notes, and her mistakes became a useful guide for the next study session.\n\nThe word 'exposed' in 'practice questions exposed many gaps' is closest in meaning to …",
        "options": [
          "created",
          "revealed",
          "repaired",
          "hidden",
          "counted"
        ],
        "answer": 1,
        "a": 0.8,
        "b": -0.9,
        "c": 0.2,
        "explanation": "Dalam konteks ini, soal latihan mengungkap (revealed) celah pemahaman yang sebelumnya tidak disadari Sinta.",
        "visual": {
          "type": "scene",
          "name": "study",
          "alt": "Diagram comparing rereading notes, which feels familiar, with recalling from memory, which makes gaps visible."
        }
      },
      {
        "id": "libinggris-009",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Personal — Strategi belajar (understand)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nWhen Sinta began preparing for her chemistry exam, she reread her notes every night. The pages felt familiar, so she assumed she understood them, but practice questions exposed many gaps. She changed her method: after studying a topic, she closed the book and wrote everything she could recall, then checked what she had missed. At first, the blank spaces discouraged her. After three weeks, however, she could explain reactions without looking at her notes, and her mistakes became a useful guide for the next study session.\n\nWhy did Sinta's mistakes become useful?",
        "options": [
          "They showed her exactly what to study next.",
          "They allowed her to skip checking her notes.",
          "They proved that recall practice was unnecessary.",
          "They made the blank spaces disappear immediately.",
          "They replaced the need to explain reactions."
        ],
        "answer": 0,
        "a": 1,
        "b": -0.5,
        "c": 0.2,
        "explanation": "Kesalahan menunjukkan bagian yang belum dikuasai sehingga menjadi panduan untuk sesi belajar berikutnya.",
        "visual": {
          "type": "scene",
          "name": "study",
          "alt": "Diagram comparing rereading notes, which feels familiar, with recalling from memory, which makes gaps visible."
        }
      },
      {
        "id": "libinggris-010",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Panas kota dan ruang publik (find)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nCity researchers placed temperature sensors at 40 bus stops during a hot season. Stops shaded by large trees were, on average, 2.8°C cooler in the afternoon than unshaded stops on similar streets. The difference was smaller on cloudy days. Planting trees, however, requires space for roots and regular watering while the trees are young. The researchers recommend prioritising stops used by many elderly passengers and schoolchildren, rather than planting the same number of trees in every district.\n\nWhat did the sensors show about shaded bus stops?",
        "options": [
          "They were exactly 2.8°C cooler at all times.",
          "They were cooler only on cloudy days.",
          "They were, on average, 2.8°C cooler in the afternoon than similar unshaded stops.",
          "They attracted more elderly passengers than other stops.",
          "They needed no watering once trees were planted."
        ],
        "answer": 2,
        "a": 1,
        "b": -0.6,
        "c": 0.2,
        "explanation": "Angka 2,8°C adalah rata-rata selisih suhu sore hari dibanding halte tanpa naungan di jalan serupa, bukan selisih tetap setiap saat.",
        "visual": {
          "type": "scene",
          "name": "busStop",
          "title": "Temperature sensors at 40 bus stops",
          "alt": "Diagram of a shaded bus stop under a large tree and an unshaded stop in the sun; shaded stops were on average 2.8 degrees Celsius cooler in the afternoon."
        }
      },
      {
        "id": "libinggris-011",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Panas kota dan ruang publik (evaluate)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nCity researchers placed temperature sensors at 40 bus stops during a hot season. Stops shaded by large trees were, on average, 2.8°C cooler in the afternoon than unshaded stops on similar streets. The difference was smaller on cloudy days. Planting trees, however, requires space for roots and regular watering while the trees are young. The researchers recommend prioritising stops used by many elderly passengers and schoolchildren, rather than planting the same number of trees in every district.\n\nWhy do the researchers recommend prioritising certain bus stops?",
        "options": [
          "Those stops have the widest space for tree roots.",
          "Their sensors recorded the smallest temperature difference.",
          "They are located in districts with the fewest trees.",
          "They are used by many elderly passengers and schoolchildren.",
          "They are the easiest stops to water every day."
        ],
        "answer": 3,
        "a": 1,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Prioritas diberikan pada halte yang banyak digunakan lansia dan anak sekolah, kelompok yang lebih rentan terhadap panas.",
        "visual": {
          "type": "scene",
          "name": "busStop",
          "title": "Temperature sensors at 40 bus stops",
          "alt": "Diagram of a shaded bus stop under a large tree and an unshaded stop in the sun; shaded stops were on average 2.8 degrees Celsius cooler in the afternoon."
        }
      },
      {
        "id": "libinggris-012",
        "type": "bool",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Panas kota dan ruang publik (evaluate)",
        "model": "Model 2 — Pilihan Majemuk Kompleks",
        "stem": "Read the text.\n\nCity researchers placed temperature sensors at 40 bus stops during a hot season. Stops shaded by large trees were, on average, 2.8°C cooler in the afternoon than unshaded stops on similar streets. The difference was smaller on cloudy days. Planting trees, however, requires space for roots and regular watering while the trees are young. The researchers recommend prioritising stops used by many elderly passengers and schoolchildren, rather than planting the same number of trees in every district.\n\nDecide whether each statement is True or False based on the text.",
        "labels": [
          "True",
          "False"
        ],
        "statements": [
          {
            "text": "The temperature difference was smaller on cloudy days.",
            "correct": true
          },
          {
            "text": "Young trees need regular watering.",
            "correct": true
          },
          {
            "text": "The researchers recommend planting the same number of trees in every district.",
            "correct": false
          }
        ],
        "a": 1.1,
        "b": 0.2,
        "c": 0,
        "explanation": "Dua pernyataan pertama dinyatakan langsung dalam teks. Peneliti justru menolak pembagian pohon yang sama rata dan menyarankan prioritas halte tertentu.",
        "visual": {
          "type": "scene",
          "name": "busStop",
          "title": "Temperature sensors at 40 bus stops",
          "alt": "Diagram of a shaded bus stop under a large tree and an unshaded stop in the sun; shaded stops were on average 2.8 degrees Celsius cooler in the afternoon."
        }
      },
      {
        "id": "libinggris-013",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Soshum — Arsip budaya dan sejarah lisan (understand)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nA coastal community is creating a digital archive of fishermen's oral histories. Volunteers record interviews in the local dialect, photograph old boats and fishing tools, and ask each narrator for permission before uploading material. Some recordings are difficult to transcribe because speakers use terms for winds and currents that do not exist in standard Indonesian. Rather than replace those terms, the archive keeps the original words and adds short explanations. The project aims to preserve practical knowledge as well as family stories for younger generations.\n\nWhat is the main purpose of the digital archive project?",
        "options": [
          "To replace the local dialect with standard Indonesian",
          "To sell photographs of old boats and fishing tools",
          "To preserve practical knowledge and family stories for younger generations",
          "To teach fishermen how to predict winds and currents",
          "To record interviews without involving the narrators"
        ],
        "answer": 2,
        "a": 1,
        "b": -0.7,
        "c": 0.2,
        "explanation": "Tujuan proyek dinyatakan di akhir teks: melestarikan pengetahuan praktis dan kisah keluarga bagi generasi muda.",
        "visual": {
          "type": "scene",
          "name": "archive",
          "alt": "Diagram of recording fishermen's oral histories in the local dialect and storing them in a digital archive with original terms kept and short explanations added."
        }
      },
      {
        "id": "libinggris-014",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Soshum — Arsip budaya dan sejarah lisan (understand)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nA coastal community is creating a digital archive of fishermen's oral histories. Volunteers record interviews in the local dialect, photograph old boats and fishing tools, and ask each narrator for permission before uploading material. Some recordings are difficult to transcribe because speakers use terms for winds and currents that do not exist in standard Indonesian. Rather than replace those terms, the archive keeps the original words and adds short explanations. The project aims to preserve practical knowledge as well as family stories for younger generations.\n\nWhy does the archive keep the original dialect terms instead of replacing them?",
        "options": [
          "Some terms have no equivalent in standard Indonesian.",
          "The volunteers cannot understand the recordings at all.",
          "Narrators refuse to let their words be explained.",
          "Standard Indonesian terms are considered impolite.",
          "The archive wants younger people to avoid the dialect."
        ],
        "answer": 0,
        "a": 1.1,
        "b": -0.1,
        "c": 0.2,
        "explanation": "Istilah angin dan arus dalam dialek setempat tidak memiliki padanan dalam bahasa Indonesia baku, sehingga kata asli dipertahankan dan diberi penjelasan.",
        "visual": {
          "type": "scene",
          "name": "archive",
          "alt": "Diagram of recording fishermen's oral histories in the local dialect and storing them in a digital archive with original terms kept and short explanations added."
        }
      },
      {
        "id": "libinggris-015",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Soshum — Arsip budaya dan sejarah lisan (evaluate)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nA coastal community is creating a digital archive of fishermen's oral histories. Volunteers record interviews in the local dialect, photograph old boats and fishing tools, and ask each narrator for permission before uploading material. Some recordings are difficult to transcribe because speakers use terms for winds and currents that do not exist in standard Indonesian. Rather than replace those terms, the archive keeps the original words and adds short explanations. The project aims to preserve practical knowledge as well as family stories for younger generations.\n\nWhich action best reflects the values of the project?",
        "options": [
          "Uploading every recording immediately to reach a wider audience",
          "Asking narrators for permission and explaining local terms in the archive",
          "Removing family stories so that only technical knowledge remains",
          "Transcribing interviews only in standard Indonesian",
          "Photographing tools without recording how they were used"
        ],
        "answer": 1,
        "a": 1.3,
        "b": 0.4,
        "c": 0.2,
        "explanation": "Proyek meminta izin narator sebelum mengunggah dan mempertahankan istilah lokal beserta penjelasannya; kedua hal itu mencerminkan etika dan tujuan arsip.",
        "visual": {
          "type": "scene",
          "name": "archive",
          "alt": "Diagram of recording fishermen's oral histories in the local dialect and storing them in a digital archive with original terms kept and short explanations added."
        }
      },
      {
        "id": "libinggris-016",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Sensor lingkungan dan mitigasi (find)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nStudents in a hillside village installed rain gauges and soil-moisture sensors above their school. When heavy rain fell on already saturated soil, the system sent a warning to teachers and village officials. During the first month, two warnings were false alarms because a sensor had not been calibrated after being moved. The students then created a checklist for inspecting the equipment every week. They emphasise that the sensors do not predict landslides by themselves; they provide information that people must combine with local observation.\n\nWhat caused the two false alarms during the first month?",
        "options": [
          "Teachers ignored warnings from the system.",
          "Heavy rain fell before the soil became saturated.",
          "A sensor had not been calibrated after being moved.",
          "Village officials switched off the rain gauges.",
          "Students inspected the equipment too often."
        ],
        "answer": 2,
        "a": 0.9,
        "b": -0.8,
        "c": 0.2,
        "explanation": "Teks menyebut dua alarm palsu terjadi karena sensor belum dikalibrasi setelah dipindahkan.",
        "visual": {
          "type": "scene",
          "name": "sensor",
          "title": "Early-warning sensors above the school",
          "alt": "Diagram of a hillside with rain gauges and soil-moisture sensors above a school, sending a warning when heavy rain falls on saturated soil."
        }
      },
      {
        "id": "libinggris-017",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Sensor lingkungan dan mitigasi (understand)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nStudents in a hillside village installed rain gauges and soil-moisture sensors above their school. When heavy rain fell on already saturated soil, the system sent a warning to teachers and village officials. During the first month, two warnings were false alarms because a sensor had not been calibrated after being moved. The students then created a checklist for inspecting the equipment every week. They emphasise that the sensors do not predict landslides by themselves; they provide information that people must combine with local observation.\n\nUnder what condition did the system send a warning?",
        "options": [
          "Whenever students completed their weekly checklist",
          "When heavy rain fell on soil that was already saturated",
          "Only after a landslide had reached the school",
          "When a sensor was moved to a new location",
          "Whenever local residents disagreed with the data"
        ],
        "answer": 1,
        "a": 1,
        "b": -0.4,
        "c": 0.2,
        "explanation": "Peringatan dikirim ketika hujan lebat turun di atas tanah yang sudah jenuh air.",
        "visual": {
          "type": "scene",
          "name": "sensor",
          "title": "Early-warning sensors above the school",
          "alt": "Diagram of a hillside with rain gauges and soil-moisture sensors above a school, sending a warning when heavy rain falls on saturated soil."
        }
      },
      {
        "id": "libinggris-018",
        "type": "bool",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Saintek — Sensor lingkungan dan mitigasi (evaluate)",
        "model": "Model 2 — Pilihan Majemuk Kompleks",
        "stem": "Read the text.\n\nStudents in a hillside village installed rain gauges and soil-moisture sensors above their school. When heavy rain fell on already saturated soil, the system sent a warning to teachers and village officials. During the first month, two warnings were false alarms because a sensor had not been calibrated after being moved. The students then created a checklist for inspecting the equipment every week. They emphasise that the sensors do not predict landslides by themselves; they provide information that people must combine with local observation.\n\nDecide whether each statement is True or False based on the text.",
        "labels": [
          "True",
          "False"
        ],
        "statements": [
          {
            "text": "The sensors can predict landslides entirely by themselves.",
            "correct": false
          },
          {
            "text": "Students created a weekly checklist for inspecting the equipment.",
            "correct": true
          },
          {
            "text": "Sensor information should be combined with local observation.",
            "correct": true
          }
        ],
        "a": 1.2,
        "b": 0.3,
        "c": 0,
        "explanation": "Siswa menegaskan sensor tidak memprediksi longsor sendiri; datanya harus digabung dengan pengamatan lokal, dan mereka membuat daftar periksa mingguan.",
        "visual": {
          "type": "scene",
          "name": "sensor",
          "title": "Early-warning sensors above the school",
          "alt": "Diagram of a hillside with rain gauges and soil-moisture sensors above a school, sending a warning when heavy rain falls on saturated soil."
        }
      },
      {
        "id": "libinggris-019",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Personal — Komunikasi dan pengalaman memandu (reflect)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nRaka volunteers as a museum guide on weekends. Before his first tour, he memorised long explanations of every object. Visitors, however, asked unexpected questions and quickly lost interest when he recited facts without pause. He now begins with one surprising detail, invites visitors to look closely, and leaves time for discussion. Preparing in this way has also changed how Raka studies history: instead of collecting isolated dates, he asks how objects were used and whose stories they might reveal.\n\nHow did preparing tours change the way Raka studies history?",
        "options": [
          "He memorises longer explanations for every object.",
          "He focuses on collecting isolated dates.",
          "He asks how objects were used and whose stories they reveal.",
          "He avoids questions that visitors might ask.",
          "He studies only objects with surprising details."
        ],
        "answer": 2,
        "a": 1.1,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Raka kini mempelajari sejarah dengan menanyakan fungsi benda dan kisah di baliknya, bukan sekadar menghafal tanggal yang terpisah.",
        "visual": {
          "type": "scene",
          "name": "museum",
          "alt": "Illustration of a museum guide asking visitors how an object was used, with visitors discussing the object."
        }
      },
      {
        "id": "libinggris-020",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Personal — Komunikasi dan pengalaman memandu (understand)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Read the text.\n\nRaka volunteers as a museum guide on weekends. Before his first tour, he memorised long explanations of every object. Visitors, however, asked unexpected questions and quickly lost interest when he recited facts without pause. He now begins with one surprising detail, invites visitors to look closely, and leaves time for discussion. Preparing in this way has also changed how Raka studies history: instead of collecting isolated dates, he asks how objects were used and whose stories they might reveal.\n\nWhy did visitors lose interest during Raka’s first tour?",
        "options": [
          "He invited them to look closely at the objects.",
          "He answered unexpected questions too briefly.",
          "He began with a surprising detail.",
          "He left too much time for discussion.",
          "He recited memorised facts without pausing for interaction."
        ],
        "answer": 4,
        "a": 0.9,
        "b": -0.6,
        "c": 0.2,
        "explanation": "Pengunjung kehilangan minat karena Raka menyampaikan fakta hafalan tanpa jeda; pendekatan barunya memberi ruang pengamatan dan diskusi.",
        "visual": {
          "type": "scene",
          "name": "museum",
          "alt": "Illustration of a museum guide asking visitors how an object was used, with visitors discussing the object."
        }
      }
    ]
  },
  {
    "id": "pm",
    "name": "Penalaran Matematika",
    "short": "PM",
    "minutes": 42.5,
    "count": 20,
    "questions": [
      {
        "id": "pm-001",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Bilangan — Persen bertahap (menggunakan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Sebuah tas seharga Rp480.000 mendapat diskon 25%. Setelah itu, pembeli memakai voucher potongan 10% dari harga setelah diskon dan membayar ongkos kirim Rp20.000. Total yang harus dibayar adalah …",
        "options": [
          "Rp324.000",
          "Rp336.000",
          "Rp344.000",
          "Rp356.000",
          "Rp380.000"
        ],
        "answer": 2,
        "a": 1.1,
        "b": -0.4,
        "c": 0.2,
        "explanation": "Harga setelah diskon 25% adalah 480.000 × 0,75 = Rp360.000. Voucher 10% membuat harga menjadi 360.000 × 0,90 = Rp324.000, lalu ditambah ongkir Rp20.000 menjadi Rp344.000.",
        "visual": {
          "type": "flow",
          "title": "Alur harga tas",
          "steps": [
            "Rp480.000",
            "Diskon 25%",
            "Voucher 10%",
            "Ongkir Rp20.000",
            "Total = ?"
          ],
          "alt": "Alur harga tas 480 ribu rupiah mendapat diskon 25 persen, voucher potongan 10 persen, lalu ditambah ongkos kirim 20 ribu rupiah."
        }
      },
      {
        "id": "pm-002",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Aljabar — Sistem persamaan linear (merumuskan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Harga 3 tiket dewasa dan 2 tiket anak adalah Rp170.000, sedangkan harga 2 tiket dewasa dan 3 tiket anak adalah Rp155.000. Harga 4 tiket dewasa dan 1 tiket anak adalah …",
        "options": [
          "Rp175.000",
          "Rp180.000",
          "Rp185.000",
          "Rp190.000",
          "Rp195.000"
        ],
        "answer": 2,
        "a": 1.3,
        "b": 0.2,
        "c": 0.2,
        "explanation": "Misalkan tiket dewasa D dan anak A. Dari 3D+2A=170.000 dan 2D+3A=155.000 diperoleh D=Rp40.000 dan A=Rp25.000. Jadi 4D+A=160.000+25.000=Rp185.000.",
        "visual": {
          "type": "table",
          "title": "Harga tiket pertunjukan",
          "head": [
            "Pembelian",
            "Tiket dewasa",
            "Tiket anak",
            "Total bayar"
          ],
          "rows": [
            [
              "Paket A",
              "3",
              "2",
              "Rp170.000"
            ],
            [
              "Paket B",
              "2",
              "3",
              "Rp155.000"
            ],
            [
              "Ditanyakan",
              "4",
              "1",
              "?"
            ]
          ],
          "alt": "Tabel harga tiket: 3 dewasa dan 2 anak seharga 170 ribu, 2 dewasa dan 3 anak seharga 155 ribu, ditanyakan harga 4 dewasa dan 1 anak."
        }
      },
      {
        "id": "pm-003",
        "type": "bool",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Data — Ukuran pemusatan (menafsirkan)",
        "model": "Model 2 — Pilihan Majemuk Kompleks",
        "stem": "Penjualan sebuah kedai selama Senin sampai Jumat berturut-turut adalah 12, 15, 15, 18, dan 20 porsi. Tentukan status setiap pernyataan berikut!",
        "labels": [
          "Benar",
          "Salah"
        ],
        "statements": [
          {
            "text": "Rata-rata penjualan adalah 16 porsi per hari.",
            "correct": true
          },
          {
            "text": "Median penjualan adalah 15 porsi.",
            "correct": true
          },
          {
            "text": "Total penjualan selama lima hari adalah 82 porsi.",
            "correct": false
          }
        ],
        "a": 1,
        "b": -0.5,
        "c": 0,
        "explanation": "Total penjualan 12+15+15+18+20=80 porsi, sehingga rata-ratanya 80/5=16 dan pernyataan total 82 salah. Nilai tengah data terurut adalah 15.",
        "visual": {
          "type": "bar",
          "title": "Penjualan kedai Senin–Jumat",
          "labels": [
            "Senin",
            "Selasa",
            "Rabu",
            "Kamis",
            "Jumat"
          ],
          "values": [
            12,
            15,
            15,
            18,
            20
          ],
          "yLabel": "porsi terjual",
          "alt": "Diagram batang penjualan kedai: Senin 12, Selasa 15, Rabu 15, Kamis 18, Jumat 20 porsi."
        }
      },
      {
        "id": "pm-004",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Geometri — Luas gabungan (menggunakan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Sebuah taman persegi panjang berukuran 18 m × 12 m memiliki kolam berbentuk lingkaran berjari-jari 3 m di tengahnya. Jika π = 3,14, luas bagian taman di luar kolam adalah …",
        "options": [
          "159,48 m²",
          "187,74 m²",
          "195,26 m²",
          "216,00 m²",
          "244,26 m²"
        ],
        "answer": 1,
        "a": 1.1,
        "b": -0.1,
        "c": 0.2,
        "explanation": "Luas taman 18×12=216 m². Luas kolam 3,14×3²=28,26 m². Luas di luar kolam adalah 216−28,26=187,74 m².",
        "visual": {
          "type": "shape",
          "kind": "garden",
          "title": "Taman dengan kolam lingkaran di tengah",
          "bottom": "18 m",
          "side": "12 m",
          "radius": "r = 3 m",
          "alt": "Denah taman persegi panjang 18 kali 12 meter dengan kolam lingkaran berjari-jari 3 meter di tengahnya."
        }
      },
      {
        "id": "pm-005",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Peluang — Pengambilan tanpa pengembalian (menggunakan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Sebuah kantong berisi 4 kelereng merah, 5 kelereng biru, dan 3 kelereng kuning. Dua kelereng diambil satu per satu tanpa pengembalian. Peluang keduanya biru adalah …",
        "options": [
          "5/36",
          "5/33",
          "25/144",
          "10/33",
          "4/11"
        ],
        "answer": 1,
        "a": 1.3,
        "b": 0.5,
        "c": 0.2,
        "explanation": "Peluang kelereng pertama biru 5/12 dan kedua biru 4/11. Hasil kalinya 20/132=5/33.",
        "visual": {
          "type": "marbles",
          "title": "Isi kantong — diambil dua kelereng tanpa pengembalian",
          "groups": [
            {
              "label": "Merah",
              "count": 4,
              "color": "#C0392B"
            },
            {
              "label": "Biru",
              "count": 5,
              "color": "#3E7CB1"
            },
            {
              "label": "Kuning",
              "count": 3,
              "color": "#D4A017"
            }
          ],
          "alt": "Gambar kantong berisi 4 kelereng merah, 5 biru, dan 3 kuning."
        }
      },
      {
        "id": "pm-006",
        "type": "short",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Aljabar — Model linear dan batas (merumuskan)",
        "model": "Model 3 — Isian Singkat",
        "stem": "Tarif sebuah layanan antar adalah Rp8.000 untuk biaya awal ditambah Rp4.000 per kilometer. Jika seorang pelanggan menyiapkan Rp68.000, jarak maksimum yang dapat ditempuh dalam kilometer adalah …",
        "answer": "15",
        "accept": [
          "15",
          "15 km"
        ],
        "a": 1,
        "b": -0.3,
        "c": 0,
        "explanation": "Biaya untuk x km adalah 8.000+4.000x. Dari 8.000+4.000x=68.000 diperoleh 4.000x=60.000, sehingga x=15 km.",
        "visual": {
          "type": "line",
          "title": "Tarif layanan antar menurut jarak",
          "labels": [
            "0 km",
            "5 km",
            "10 km",
            "15 km"
          ],
          "series": [
            {
              "name": "tarif (ribu Rp)",
              "values": [
                8,
                28,
                48,
                68
              ]
            }
          ],
          "showValues": true,
          "alt": "Grafik garis tarif layanan antar: biaya awal 8 ribu rupiah, naik 4 ribu per kilometer, mencapai 68 ribu pada 15 kilometer."
        }
      },
      {
        "id": "pm-007",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Bilangan — Perbandingan campuran (merumuskan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Minuman dibuat dengan mencampur sirup dan air dalam perbandingan 2 : 5. Jika total minuman yang dibuat 2,1 liter, volume sirup yang digunakan adalah …",
        "options": [
          "300 ml",
          "420 ml",
          "500 ml",
          "600 ml",
          "840 ml"
        ],
        "answer": 3,
        "a": 1,
        "b": -0.6,
        "c": 0.2,
        "explanation": "Sirup adalah 2 dari 7 bagian total. Volumenya 2/7 × 2,1 liter = 0,6 liter = 600 ml.",
        "visual": {
          "type": "ratio",
          "title": "Perbandingan sirup dan air",
          "totalLabel": "total minuman 2,1 liter",
          "parts": [
            {
              "label": "Sirup",
              "value": 2,
              "color": "#C0392B"
            },
            {
              "label": "Air",
              "value": 5,
              "color": "#3E7CB1"
            }
          ],
          "alt": "Batang perbandingan sirup berbanding air sama dengan 2 berbanding 5, total minuman 2,1 liter."
        }
      },
      {
        "id": "pm-008",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Geometri — Volume silinder (menggunakan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Sebuah tandon air berbentuk silinder berjari-jari 0,7 m dan tinggi 1,2 m. Jika π = 22/7 dan tandon terisi penuh, volume air di dalamnya adalah …",
        "options": [
          "616 liter",
          "924 liter",
          "1.232 liter",
          "1.540 liter",
          "1.848 liter"
        ],
        "answer": 4,
        "a": 1.2,
        "b": 0.1,
        "c": 0.2,
        "explanation": "Volume silinder πr²h = 22/7 × 0,7² × 1,2 = 1,848 m³. Karena 1 m³ = 1.000 liter, volumenya 1.848 liter.",
        "visual": {
          "type": "shape",
          "kind": "cylinder",
          "title": "Tandon air berbentuk silinder",
          "radius": "r = 0,7 m",
          "height": "t = 1,2 m",
          "note": "Tandon terisi penuh.",
          "alt": "Gambar tandon air silinder berjari-jari 0,7 meter dan tinggi 1,2 meter."
        }
      },
      {
        "id": "pm-009",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Data — Rata-rata gabungan (menafsirkan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Rata-rata nilai 5 siswa adalah 72. Seorang siswa lain bergabung dengan nilai 90. Rata-rata nilai keenam siswa sekarang adalah …",
        "options": [
          "73",
          "75",
          "76",
          "78",
          "81"
        ],
        "answer": 1,
        "a": 0.9,
        "b": -0.7,
        "c": 0.2,
        "explanation": "Jumlah nilai awal 5×72=360. Setelah ditambah 90, jumlahnya 450, sehingga rata-rata 6 siswa adalah 450/6=75.",
        "visual": {
          "type": "bar",
          "title": "Nilai siswa sebelum dan sesudah bergabung",
          "labels": [
            "Rata-rata 5 siswa",
            "Siswa baru"
          ],
          "values": [
            72,
            90
          ],
          "yLabel": "nilai",
          "alt": "Diagram batang rata-rata nilai lima siswa 72 dan nilai siswa baru yang bergabung 90."
        }
      },
      {
        "id": "pm-010",
        "type": "bool",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Aljabar — Fungsi biaya (menafsirkan)",
        "model": "Model 2 — Pilihan Majemuk Kompleks",
        "stem": "Biaya mencetak x eksemplar buklet dinyatakan oleh C(x) = 15.000 + 2.500x rupiah. Tentukan status setiap pernyataan berikut!",
        "labels": [
          "Benar",
          "Salah"
        ],
        "statements": [
          {
            "text": "Biaya mencetak 10 eksemplar adalah Rp40.000.",
            "correct": true
          },
          {
            "text": "Menambah 4 eksemplar menaikkan biaya sebesar Rp10.000.",
            "correct": true
          },
          {
            "text": "Dengan anggaran Rp65.000, jumlah maksimum yang dapat dicetak adalah 24 eksemplar.",
            "correct": false
          }
        ],
        "a": 1.1,
        "b": 0,
        "c": 0,
        "explanation": "C(10)=15.000+25.000=Rp40.000 dan tiap eksemplar tambahan berharga Rp2.500 sehingga 4 eksemplar menambah Rp10.000. Dari 15.000+2.500x=65.000 diperoleh x=20, bukan 24.",
        "visual": {
          "type": "line",
          "title": "Biaya mencetak buklet C(x) = 15.000 + 2.500x",
          "labels": [
            "0",
            "10",
            "20"
          ],
          "series": [
            {
              "name": "biaya (ribu Rp)",
              "values": [
                15,
                40,
                65
              ]
            }
          ],
          "showValues": true,
          "alt": "Grafik garis biaya mencetak buklet: 15 ribu rupiah untuk nol eksemplar, 40 ribu untuk 10, dan 65 ribu untuk 20 eksemplar."
        }
      },
      {
        "id": "pm-011",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Geometri — Teorema Pythagoras (menggunakan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Sebuah tangga disandarkan pada dinding vertikal. Kaki tangga berjarak 9 m dari dinding dan ujung atas tangga mencapai ketinggian 12 m. Panjang tangga tersebut adalah …",
        "options": [
          "15 m",
          "16 m",
          "18 m",
          "20 m",
          "21 m"
        ],
        "answer": 0,
        "a": 0.8,
        "b": -1,
        "c": 0.2,
        "explanation": "Panjang tangga adalah sisi miring segitiga siku-siku: √(9²+12²)=√225=15 m.",
        "visual": {
          "type": "shape",
          "kind": "ladder",
          "title": "Tangga disandarkan pada dinding",
          "height": "12 m",
          "distance": "jarak kaki tangga ke dinding 9 m",
          "hyp": "panjang tangga = ?",
          "alt": "Diagram tangga disandarkan pada dinding vertikal, kaki tangga 9 meter dari dinding dan ujung atas mencapai ketinggian 12 meter."
        }
      },
      {
        "id": "pm-012",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Bilangan — Pertumbuhan eksponensial (merumuskan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Suatu kultur bakteri berjumlah 200 sel dan berlipat dua setiap 3 jam. Jika pola ini berlanjut, jumlah bakteri setelah 12 jam adalah …",
        "options": [
          "400 sel",
          "800 sel",
          "1.600 sel",
          "2.400 sel",
          "3.200 sel"
        ],
        "answer": 4,
        "a": 1.1,
        "b": -0.2,
        "c": 0.2,
        "explanation": "Dalam 12 jam terjadi 12/3=4 kali pelipatan. Jumlah akhir 200×2⁴=200×16=3.200 sel.",
        "visual": {
          "type": "bar",
          "title": "Pertumbuhan kultur bakteri (berlipat dua tiap 3 jam)",
          "labels": [
            "0 jam",
            "3 jam",
            "6 jam",
            "9 jam"
          ],
          "values": [
            200,
            400,
            800,
            1600
          ],
          "yLabel": "jumlah sel",
          "alt": "Diagram batang jumlah bakteri: 200 sel pada awal, 400 setelah 3 jam, 800 setelah 6 jam, 1600 setelah 9 jam."
        }
      },
      {
        "id": "pm-013",
        "type": "short",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Geometri — Luas segitiga (menggunakan)",
        "model": "Model 3 — Isian Singkat",
        "stem": "Sebuah papan berbentuk segitiga memiliki alas 14 cm dan tinggi 9 cm. Luas papan tersebut dalam cm² adalah …",
        "answer": "63",
        "accept": [
          "63",
          "63 cm²",
          "63 cm2"
        ],
        "a": 0.8,
        "b": -1.1,
        "c": 0,
        "explanation": "Luas segitiga = ½ × alas × tinggi = ½ × 14 × 9 = 63 cm².",
        "visual": {
          "type": "shape",
          "kind": "triangle",
          "title": "Papan berbentuk segitiga",
          "base": "alas 14 cm",
          "altitude": "tinggi 9 cm",
          "alt": "Gambar segitiga dengan alas 14 sentimeter dan garis tinggi 9 sentimeter."
        }
      },
      {
        "id": "pm-014",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Peluang — Dua dadu (menggunakan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Dua dadu seimbang dilempar bersamaan satu kali. Peluang jumlah mata dadu yang muncul sama dengan 9 adalah …",
        "options": [
          "1/12",
          "1/9",
          "5/36",
          "1/6",
          "2/9"
        ],
        "answer": 1,
        "a": 1.2,
        "b": 0.2,
        "c": 0.2,
        "explanation": "Pasangan berjumlah 9 adalah (3,6), (4,5), (5,4), dan (6,3): 4 dari 36 hasil, sehingga peluangnya 4/36=1/9.",
        "visual": {
          "type": "dice",
          "mode": "sum",
          "title": "Tabel jumlah mata dua dadu",
          "target": 0,
          "note": "Setiap sel adalah jumlah mata dadu pertama dan kedua.",
          "alt": "Tabel 6 kali 6 jumlah mata dua dadu, dari 2 sampai 12."
        }
      },
      {
        "id": "pm-015",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Aljabar — Keliling dan luas (merumuskan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Sebuah kebun berbentuk persegi panjang memiliki keliling 36 m. Panjang kebun 4 m lebih dari lebarnya. Luas kebun tersebut adalah …",
        "options": [
          "77 m²",
          "80 m²",
          "84 m²",
          "88 m²",
          "96 m²"
        ],
        "answer": 0,
        "a": 1.2,
        "b": 0.3,
        "c": 0.2,
        "explanation": "Jika lebar l, panjangnya l+4 dan keliling 2(2l+4)=36 sehingga l=7 m dan panjang 11 m. Luasnya 7×11=77 m².",
        "visual": {
          "type": "shape",
          "kind": "rect",
          "title": "Kebun persegi panjang",
          "top": "panjang = lebar + 4 m",
          "side": "lebar",
          "bottom": "keliling = 36 m",
          "alt": "Gambar kebun persegi panjang dengan panjang sama dengan lebar ditambah 4 meter dan keliling 36 meter."
        }
      },
      {
        "id": "pm-016",
        "type": "bool",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Geometri — Persegi panjang (menafsirkan)",
        "model": "Model 2 — Pilihan Majemuk Kompleks",
        "stem": "Sebuah persegi panjang berukuran 10 cm × 6 cm. Tentukan status setiap pernyataan berikut!",
        "labels": [
          "Benar",
          "Salah"
        ],
        "statements": [
          {
            "text": "Luas persegi panjang adalah 60 cm².",
            "correct": true
          },
          {
            "text": "Keliling persegi panjang adalah 32 cm.",
            "correct": true
          },
          {
            "text": "Panjang diagonal persegi panjang adalah 12 cm.",
            "correct": false
          }
        ],
        "a": 1,
        "b": -0.4,
        "c": 0,
        "explanation": "Luas 10×6=60 cm² dan keliling 2(10+6)=32 cm. Diagonalnya √(10²+6²)=√136≈11,66 cm, bukan 12 cm.",
        "visual": {
          "type": "shape",
          "kind": "rect",
          "title": "Persegi panjang 10 cm × 6 cm",
          "top": "10 cm",
          "side": "6 cm",
          "diagonal": "diagonal",
          "alt": "Gambar persegi panjang 10 kali 6 sentimeter dengan garis diagonal putus-putus."
        }
      },
      {
        "id": "pm-017",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Bilangan — Perubahan persen berurutan (menggunakan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Jumlah pengunjung sebuah pameran pada hari pertama 1.250 orang. Pada hari kedua jumlahnya naik 20%, lalu pada hari ketiga turun 10% dari jumlah hari kedua. Jumlah pengunjung pada hari ketiga adalah …",
        "options": [
          "1.125 orang",
          "1.200 orang",
          "1.250 orang",
          "1.300 orang",
          "1.350 orang"
        ],
        "answer": 4,
        "a": 1.1,
        "b": -0.1,
        "c": 0.2,
        "explanation": "Hari kedua: 1.250×1,20=1.500 orang. Hari ketiga turun 10% menjadi 1.500×0,90=1.350 orang.",
        "visual": {
          "type": "flow",
          "title": "Jumlah pengunjung pameran",
          "steps": [
            "Hari 1: 1.250 orang",
            "Hari 2: naik 20%",
            "Hari 3: turun 10%",
            "Hari 3 = ?"
          ],
          "alt": "Alur jumlah pengunjung pameran: hari pertama 1250 orang, hari kedua naik 20 persen, hari ketiga turun 10 persen."
        }
      },
      {
        "id": "pm-018",
        "type": "short",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Peluang — Kombinasi (menggunakan)",
        "model": "Model 3 — Isian Singkat",
        "stem": "Dari 7 siswa akan dipilih 2 siswa sebagai perwakilan kelas tanpa memperhatikan urutan. Banyak cara pemilihan yang mungkin adalah …",
        "answer": "21",
        "accept": [
          "21",
          "21 cara"
        ],
        "a": 1.2,
        "b": 0.4,
        "c": 0,
        "explanation": "Banyak pilihan adalah kombinasi C(7,2)=7×6/2=21 cara."
      },
      {
        "id": "pm-019",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Aljabar — Barisan aritmetika (merumuskan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Kursi di sebuah aula disusun dalam 12 baris. Baris pertama berisi 18 kursi dan setiap baris berikutnya berisi 3 kursi lebih banyak daripada baris sebelumnya. Total kursi di aula tersebut adalah …",
        "options": [
          "360 kursi",
          "372 kursi",
          "396 kursi",
          "414 kursi",
          "468 kursi"
        ],
        "answer": 3,
        "a": 1.3,
        "b": 0.6,
        "c": 0.2,
        "explanation": "Baris ke-12 berisi 18+11×3=51 kursi. Totalnya 12/2 × (18+51)=6×69=414 kursi.",
        "visual": {
          "type": "rows",
          "title": "Susunan kursi aula (12 baris)",
          "first": 18,
          "step": 3,
          "totalRows": 12,
          "shown": 4,
          "alt": "Diagram susunan kursi aula: baris pertama 18 kursi dan setiap baris berikutnya bertambah 3 kursi, sampai baris ke-12."
        }
      },
      {
        "id": "pm-020",
        "type": "mc",
        "source": "Internal — orisinal, bukan soal resmi SNPMB",
        "topic": "Peluang — Peluang bersyarat dari data (menafsirkan)",
        "model": "Model 1 — Pilihan Ganda Sederhana",
        "stem": "Dari 40 siswa, 24 menyukai matematika, 18 menyukai fisika, dan 10 menyukai keduanya. Jika dipilih secara acak seorang siswa yang menyukai fisika, peluang siswa tersebut juga menyukai matematika adalah …",
        "options": [
          "5/9",
          "3/5",
          "2/3",
          "3/4",
          "5/6"
        ],
        "answer": 0,
        "a": 1.4,
        "b": 0.8,
        "c": 0.2,
        "explanation": "Ruang sampel dibatasi pada 18 siswa penyuka fisika, dan 10 di antaranya juga menyukai matematika. Peluangnya 10/18=5/9.",
        "visual": {
          "type": "venn",
          "title": "Kegemaran 40 siswa",
          "universe": "40 siswa",
          "leftLabel": "Matematika",
          "rightLabel": "Fisika",
          "leftOnly": 14,
          "both": 10,
          "rightOnly": 8,
          "note": "24 menyukai matematika · 18 menyukai fisika · 10 menyukai keduanya",
          "alt": "Diagram Venn 40 siswa: 14 hanya menyukai matematika, 10 menyukai keduanya, 8 hanya menyukai fisika."
        }
      }
    ]
  }
];

const SCORE_MIN = 0;
const SCORE_MAX = 1000;
const THETA_MIN = -4;
const THETA_MAX = 4;
const THETA_STEP = 0.05;

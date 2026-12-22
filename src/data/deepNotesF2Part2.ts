import type { ChapterDeepNotes } from '../types/science';

export const deepNotesF2Part2: Record<string, ChapterDeepNotes> = {
  'f2-8': {
    chapterId: 'f2-8',
    detailedSections: [
      {
        title: 'Jenis Daya, Daya Apungan dan Ketumpatan',
        titleEn: 'Types of Forces, Buoyant Force and Density',
        explanation:
          'Daya ialah tolakan atau tarikan yang dapat mengubah bentuk, kedudukan, kelajuan, dan arah gerakan sesuatu objek, diukur dalam unit newton (N) menggunakan neraca spring. Antara jenis daya utama ialah daya graviti, daya normal, daya geseran yang menentang gerakan, daya elastik, dan daya apungan. Daya apungan ialah daya tujah ke atas yang bertindak ke atas objek yang tenggelam sepenuhnya atau sebahagiannya dalam bendalir. Suatu objek akan terapung apabila daya apungan sama atau lebih besar daripada berat objek tersebut.',
        keyPoints: [
          'Berat (N) ialah daya tarikan graviti ke atas sesuatu jisim (1 kg bersamaan kira-kira 10 N di Bumi) dan berubah mengikut lokasi graviti, berbeza dengan jisim (kg) yang sentiasa tetap.',
          'Daya apungan = Berat sebenar objek di udara - Berat ketara objek ketika ditenggelamkan dalam cecair.',
          'Prinsip keapungan: objek timbul jika ketumpatannya kurang daripada ketumpatan cecair (kapal laut besi terapung kerana struktur berongga besar merendahkan ketumpatan purata).',
          'Daya geseran memperlahankan objek bergerak dan menghasilkan haba; boleh dikurangkan dengan minyak pelincir atau galas bebola, dan ditingkatkan dengan bunga tayar.',
          'Setiap daya bertindak mempunyai pasangan daya tindak balas yang sama magnitud tetapi bertentangan arah.',
        ],
        realLifeExample:
          'Kapal kargo keluli gergasi di Pelabuhan Klang mampu terapung walaupun keluli lebih tumpat daripada air laut kerana ruang udara besar di dalam badan kapal menyesarkan isi padu air yang beratnya menyamai berat kapal.',
      },
      {
        title: 'Tuas Tiga Kelas dan Momen Daya',
        titleEn: 'Three Classes of Levers and Moment of Force',
        explanation:
          'Tuas ialah mesin ringkas yang terdiri daripada sebatang kayu atau bar tegar yang berputar pada satu titik tetap dipanggil fulkrum (F) apabila daya (D) dikenakan untuk menggerakkan beban (B). Susunan kedudukan F, B, dan D menentukan sama ada sesuatu alat tergolong dalam tuas kelas pertama, kedua, atau ketiga. Kesan putaran daya di sekeliling fulkrum dikenali sebagai momen daya yang bergantung pada saiz daya dan jarak tegak dari fulkrum. Menggunakan spana atau pemegang pintu yang lebih panjang membolehkan kerja memutar dilakukan dengan daya yang jauh lebih kecil.',
        keyPoints: [
          'Tuas Kelas 1 (Fulkrum di tengah: B-F-D): gunting, playar, jungkang-jongket, dan kuku kambing pencabut paku.',
          'Tuas Kelas 2 (Beban di tengah: F-B-D): kereta sorong, pemecah buah keras, pembuka tin/botol, dan pemotong kertas.',
          'Tuas Kelas 3 (Daya di tengah: F-D-B): penyepit ais, penyapu sampah, joran pancing, dan lengan manusia mengangkat beban.',
          'Formula momen daya: Momen daya (Nm) = Daya (N) x Jarak tegak dari fulkrum (m).',
          'Prinsip keseimbangan tuas: Beban (N) x Jarak beban dari fulkrum (m) = Daya (N) x Jarak daya dari fulkrum (m).',
        ],
        realLifeExample:
          'Pekerja binaan menggunakan kereta sorong (tuas kelas kedua) untuk mengangkut simen kerana beban berada dekat dengan roda (fulkrum), membolehkan beban berat diangkat dengan daya tangan yang kecil.',
      },
      {
        title: 'Tekanan dan Tekanan Atmosfera',
        titleEn: 'Pressure and Atmospheric Pressure',
        explanation:
          'Tekanan ialah daya yang bertindak secara serenjang ke atas satu unit luas permukaan, diukur dalam pascal (Pa) atau N/m2 melalui rumus P = F / A. Bagi daya yang sama, luas permukaan sentuhan yang kecil menghasilkan tekanan yang tinggi, manakala luas permukaan yang besar mengurangkan tekanan. Di samping itu, udara di atmosfera mempunyai berat yang menekan semua permukaan Bumi ke semua arah sebagai tekanan atmosfera. Pelbagai alat harian seperti penyedut minuman, pam sedut tandas, dan sifon berfungsi berasaskan perbezaan antara tekanan atmosfera luar dengan kawasan bertekanan rendah.',
        keyPoints: [
          'Rumus tekanan: P = F / A. Pisau tajam, paku runcing, dan kasut bola bertapak stud mengecilkan luas permukaan A supaya tekanan menembusi objek menjadi sangat tinggi.',
          'Jentolak berantai besi lebar, tayar traktor besar, dan tapak kaki unta meluaskan luas permukaan A supaya tekanan rendah dan tidak tenggelam dalam lumpur atau pasir.',
          'Penyedut minuman berfungsi apabila sedutan mengurangkan tekanan udara di dalam penyedut, lalu tekanan atmosfera di luar menolak air naik ke mulut.',
          'Pam sedut getah melekat kuat pada jubin kerana udara di bawah mangkuk getah ditolak keluar, menjadikan tekanan atmosfera luar menekan mangkuk itu rapat.',
          'Pada altitud tinggi seperti puncak Gunung Kinabalu, lapisan udara lebih nipis menjadikan tekanan atmosfera lebih rendah daripada aras laut.',
        ],
        realLifeExample:
          'Menoreh pokok getah di Malaysia memerlukan pisau toreh yang diasah sangat tajam supaya luas sentuhan kecil menghasilkan tekanan tinggi bagi membelah kulit pokok dengan mudah.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Tiga Kelas Tuas dan Susunan Komponen',
      headers: ['Kelas Tuas', 'Komponen di Tengah', 'Susunan Umum', 'Contoh Alat Harian'],
      rows: [
        ['Tuas Kelas Pertama', 'Fulkrum (F)', 'Beban - Fulkrum - Daya', 'Gunting, playar, jungkang-jongket'],
        ['Tuas Kelas Kedua', 'Beban (B)', 'Fulkrum - Beban - Daya', 'Kereta sorong, pemecah buah keras, pembuka botol'],
        ['Tuas Kelas Ketiga', 'Daya (D)', 'Fulkrum - Daya - Beban', 'Penyepit ais, penyapu, joran, lengan manusia'],
      ],
    },
    keyExperiment: {
      title: 'Menentukan Kesan Luas Permukaan Sentuhan terhadap Kedalaman Lekukan (Tekanan)',
      aim: 'Mengkaji hubungan antara luas permukaan sentuhan dengan tekanan yang dihasilkan apabila daya tetap dikenakan.',
      materials:
        'Dua blok kayu serupa yang diletakkan di atas paku tekan berlainan luas tapak (1 paku vs 5 paku) atau bongkah plastisin lembut dan pemberat 500 g.',
      pm: 'Luas permukaan sentuhan bongkah kayu yang menyentuh plastisin (hujung tirus vs hujung lebar).',
      pb: 'Kedalaman lekukan yang terbentuk pada plastisin (mewakili tekanan).',
      pd: 'Jisim pemberat (500 g) yang diletakkan di atas bongkah dan jenis plastisin.',
      observation:
        'Bongkah yang diletakkan di atas permukaan yang lebih sempit meninggalkan lekukan yang jauh lebih dalam pada plastisin berbanding permukaan yang lebar.',
      conclusion:
        'Apabila daya yang sama dikenakan, semakin kecil luas permukaan sentuhan, semakin tinggi tekanan yang terhasil.',
    },
    workedExample: {
      title: 'Soalan UASA Bahagian B/C: Pengiraan Keseimbangan Momen Daya dan Tekanan',
      question:
        'Ali yang berjisim 50 kg (berat 500 N) duduk pada jarak 1.5 m dari fulkrum sebatang jongkang-jongket. Di sebelah bertentangan, adiknya Dina duduk pada jarak 2.5 m dari fulkrum dan jongkang-jongket itu berada dalam keadaan seimbang mendatar. Hitung berat Dina dalam newton (N).',
      steps: [
        'Langkah 1: Gunakan prinsip momen daya seimbang: Beban x jarak beban = Daya x jarak daya.',
        'Langkah 2: Gantikan nilai: 500 N x 1.5 m = Berat Dina x 2.5 m.',
        'Langkah 3: Selesaikan persamaan: 750 Nm = Berat Dina x 2.5 m, maka Berat Dina = 750 / 2.5 = 300 N.',
      ],
      finalAnswer: 'Berat Dina ialah 300 N.',
      examinerNote:
        'Perhatikan jarak mesti sentiasa diukur dari fulkrum ke titik beban atau daya, bukan panjang keseluruhan papan jongkang-jongket!',
    },
    quickFaq: [
      {
        question: 'Kenapa kapal selam boleh menyelam ke dasar laut dan timbul semula ke permukaan?',
        answer:
          'Kapal selam mempunyai tangki balast. Untuk menyelam, tangki diisi air laut supaya berat kapal melebihi daya apungan; untuk timbul, udara termampat menolak air keluar supaya berat menjadi lebih ringan daripada daya apungan.',
      },
      {
        question: 'Kenapa kita tidak merasakan tekanan atmosfera yang besar menekan kepala kita setiap saat?',
        answer:
          'Cecair dan udara di dalam sel serta rongga badan kita turut mengenakan tekanan keluar yang sama besar dengan tekanan atmosfera dari luar, menjadikan daya bersihnya seimbang.',
      },
      {
        question: 'Kenapa tuas kelas ketiga seperti penyepit ais memerlukan daya yang lebih besar daripada beban tetapi masih berguna?',
        answer:
          'Tuas kelas ketiga memberi kelebihan kelajuan dan jarak gerakan yang besar di hujung alat dengan hanya pergerakan kecil tangan, di samping lebih selamat dan bersih untuk memegang makanan atau ais.',
      },
    ],
    classify: {
      instruction: 'Kelaskan alat harian berikut mengikut kelas tuas yang betul.',
      buckets: [
        { id: 'kelas1', label: 'Tuas Kelas Pertama' },
        { id: 'kelas2', label: 'Tuas Kelas Kedua' },
        { id: 'kelas3', label: 'Tuas Kelas Ketiga' },
      ],
      items: [
        {
          id: 'd1',
          text: 'Gunting kain',
          bucketId: 'kelas1',
          reason: 'Skru tengah menjadi fulkrum di antara bilah beban dengan pemegang daya.',
        },
        {
          id: 'd2',
          text: 'Kereta sorong pembinaan',
          bucketId: 'kelas2',
          reason: 'Beban di dalam bakul berada di tengah antara roda (fulkrum) dan pemegang tangan.',
        },
        {
          id: 'd3',
          text: 'Penyepit ais atau penyepit kuih',
          bucketId: 'kelas3',
          reason: 'Jari menekan di bahagian tengah (daya) antara sendi hujung (fulkrum) dan ais (beban).',
        },
        {
          id: 'd4',
          text: 'Playar pemotong dawai',
          bucketId: 'kelas1',
          reason: 'Titik putaran berada di tengah antara rahang beban dan pemegang daya.',
        },
        {
          id: 'd5',
          text: 'Pemecah buah keras atau pembuka botol',
          bucketId: 'kelas2',
          reason: 'Buah keras atau penutup botol terletak di tengah antara engsel fulkrum dan daya tangan.',
        },
        {
          id: 'd6',
          text: 'Joran pancing ketika menarik ikan',
          bucketId: 'kelas3',
          reason: 'Tangan bawah menjadi fulkrum, tangan hadapan mengenakan daya di tengah, dan ikan sebagai beban di hujung.',
        },
      ],
    },
    cloze: {
      title: 'Lengkapkan Prinsip Tuas, Daya Apungan dan Tekanan',
      sentenceParts: [
        'Kapal laut terapung apabila ',
        ' menyamai beratnya, manakala pisau tajam menghasilkan ',
        ' yang tinggi kerana luas permukaannya kecil, dan ',
        ' pula mempunyai beban di tengah antara fulkrum dengan daya.',
      ],
      blanks: [
        { id: 'b1', answer: 'daya apungan' },
        { id: 'b2', answer: 'tekanan' },
        { id: 'b3', answer: 'tuas kelas kedua' },
      ],
      wordBank: ['daya apungan', 'tekanan', 'tuas kelas kedua', 'daya geseran', 'tuas kelas pertama'],
      explanation:
        'Daya apungan menyokong objek di air; luas permukaan kecil meningkatkan tekanan P = F/A; beban di tengah ialah ciri tuas kelas kedua.',
    },
    myths: [
      {
        id: 'm1',
        statement: 'Jisim sesuatu objek di Bulan berubah menjadi satu per enam berbanding jisimnya di Bumi.',
        isTrue: false,
        explanation:
          'Salah. Jisim (dalam kg) kekal malar di seluruh alam semesta; yang berkurang kepada satu per enam di Bulan ialah berat (dalam newton) kerana tarikan graviti Bulan lebih lemah.',
      },
      {
        id: 'm2',
        statement: 'Semakin panjang pemegang spana dari nat, semakin kecil daya yang diperlukan untuk melonggarkan nat tersebut.',
        isTrue: true,
        explanation:
          'Benar. Momen daya ialah hasil darab daya dan jarak tegak; jarak yang lebih besar menghasilkan momen putaran sama dengan daya lebih kecil.',
      },
      {
        id: 'm3',
        statement: 'Penyedut minuman menyedut air naik kerana daya tarikan vakum menarik molekul air dari atas.',
        isTrue: false,
        explanation:
          'Salah. Tiada daya tarikan vakum; tekanan atmosfera yang lebih tinggi di luar permukaan air dalam gelas yang menolak air naik ke kawasan tekanan rendah di dalam penyedut.',
      },
      {
        id: 'm4',
        statement: 'Paku yang tumpul memerlukan ketukan lebih kuat kerana luas sentuhannya lebih besar dan mengurangkan tekanan.',
        isTrue: true,
        explanation:
          'Benar. Mengikut P = F/A, apabila luas A meningkat, tekanan P menjadi kecil bagi daya hentaman yang sama.',
      },
    ],
  },

  'f2-9': {
    chapterId: 'f2-9',
    detailedSections: [
      {
        title: 'Haba vs Suhu dan Tiga Kaedah Pemindahan Haba',
        titleEn: 'Heat vs Temperature and Three Modes of Heat Transfer',
        explanation:
          'Haba ialah satu bentuk tenaga yang mengalir dari kawasan bersuhu tinggi ke kawasan bersuhu rendah dan diukur dalam unit joule (J). Suhu pula ialah sukatan darjah kepanasan atau kesejukan sesuatu objek yang diukur dalam darjah Celsius atau kelvin (K) menggunakan termometer. Haba sentiasa berpindah melalui tiga mekanisme utama: konduksi dalam pepejal, perolakan dalam bendalir (cecair dan gas), dan sinaran yang mampu merentasi ruang vakum. Apabila dua objek bersentuhan mencapai suhu yang sama, keseimbangan terma telah tercapai.',
        keyPoints: [
          'Dua objek bersuhu sama tidak semestinya mempunyai jumlah kandungan haba yang sama jika jisim dan jenis bahannya berbeza (secawan air mendidih kurang haba daripada seteko air mendidih).',
          'Konduksi: pemindahan haba melalui pepejal dari zarah ke zarah yang bergetar pantas tanpa pergerakan zarah merentas ruang (logam ialah konduktor haba baik, kayu dan plastik ialah penebat).',
          'Perolakan: pemindahan haba dalam cecair atau gas apabila bendalir panas menjadi kurang tumpat dan naik ke atas, manakala bendalir sejuk lebih tumpat turun menggantikannya.',
          'Sinaran: pemindahan haba dalam bentuk gelombang elektromagnet tanpa memerlukan medium perantaraan, membolehkan haba Matahari sampai ke Bumi melalui vakum.',
          'Fenomena semula jadi bayu laut (siang: darat lebih cepat panas, udara naik, angin sejuk dari laut bertiup ke darat) dan bayu darat (malam: laut masih panas, angin dari darat ke laut).',
        ],
        realLifeExample:
          'Pendingin hawa di dalam bilik tidur dipasang berhampiran siling supaya udara sejuk yang lebih tumpat turun ke bawah melalui arus perolakan dan menyejukkan seluruh bilik secara sekata.',
      },
      {
        title: 'Pengembangan dan Pengecutan Bahan oleh Haba',
        titleEn: 'Thermal Expansion and Contraction of Matter',
        explanation:
          'Apabila pepejal, cecair, atau gas dipanaskan, zarah-zarahnya memperoleh tenaga kinetik, bergetar atau bergerak lebih pantas, lalu jarak purata antara zarah bertambah menyebabkan isi padu bahan mengembang. Sebaliknya, apabila disejukkan, pergerakan zarah menjadi perlahan dan bahan mengecut semula. Logam yang berbeza mempunyai kadar pengembangan yang berlainan, sifat yang dimanfaatkan dalam reka bentuk jalur dwilogam. Jurutera awam juga wajib menyediakan ruang pengembangan pada struktur besar supaya tidak melengkung atau retak apabila cuaca panas.',
        keyPoints: [
          'Gas mengembang paling banyak apabila dipanaskan, diikuti oleh cecair, manakala pepejal mengembang paling sedikit.',
          'Jalur dwilogam (gabungan dua jalur logam seperti loyang dan besi yang dirivet bersama): apabila dipanaskan, loyang mengembang lebih banyak daripada besi menyebabkan jalur melengkung ke arah besi.',
          'Jalur dwilogam berfungsi sebagai suis termostat automatik dalam seterika elektrik, peti sejuk, cerek elektrik, dan sistem penggera kebakaran.',
          'Ruang sela pada landasan kereta api dan sambungan jambatan keluli membenarkan pengembangan logam pada hari panas terik tanpa membengkokkan struktur.',
          'Kabel elektrik di tepi jalan dipasang sedikit kendur supaya tidak putus apabila kabel mengecut pada malam hari yang sejuk.',
        ],
        realLifeExample:
          'Penutup balang kaca jem yang ketat dapat dibuka dengan mudah apabila direndam sekejap dalam air suam kerana penutup logamnya mengembang lebih cepat daripada kaca balang.',
      },
      {
        title: 'Penyerap, Pemancar dan Pemantul Haba yang Baik',
        titleEn: 'Good Absorbers, Radiators and Reflectors of Heat',
        explanation:
          'Keupayaan suatu permukaan menyerap atau memancarkan haba secara sinaran sangat bergantung pada warna dan tekstur permukaannya. Permukaan yang berwarna gelap dan kusam merupakan penyerap haba dan pemancar haba yang sangat baik. Sebaliknya, permukaan berwarna putih, cerah, dan berkilat memantulkan sebahagian besar haba sinaran serta merupakan penyerap dan pemancar haba yang lemah. Pemilihan warna binaan dan pakaian yang tepat membantu menjimatkan tenaga penyejukan dalam iklim tropika seperti Malaysia.',
        keyPoints: [
          'Permukaan hitam dan kusam: cepat panas apabila terdedah kepada Matahari dan cepat menyejuk apabila haba dipancarkan keluar.',
          'Permukaan putih dan berkilat: memantulkan haba sinaran dengan baik supaya isi di dalamnya kekal sejuk lebih lama.',
          'Tangki simpanan petrol dan kapal terbang dicat putih atau perak berkilat untuk memantulkan haba sinaran Matahari dan mengelakkan pemanasan berlebihan.',
          'Sirip penyejuk di belakang peti sejuk dan enjin motosikal dicat hitam serta dibuat nipis berlapis untuk memancarkan haba ke udara dengan lebih pantas.',
          'Kelalang termos vakum menggabungkan dinding berkaca perak (elak sinaran), ruang vakum (elak konduksi dan perolakan), serta penutup plastik penebat.',
        ],
        realLifeExample:
          'Tangki simpanan bahan api di terminal petroleum Port Dickson dicat putih berkilat untuk mengurangkan penyerapan haba sinaran terik dan mengurangkan penyejatan bahan api.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Tiga Kaedah Pemindahan Haba',
      headers: ['Ciri', 'Konduksi', 'Perolakan', 'Sinaran'],
      rows: [
        ['Medium diperlukan', 'Pepejal (terutama logam)', 'Bendalir (cecair dan gas)', 'Tiada (boleh melalui vakum)'],
        ['Pergerakan zarah', 'Zarah bergetar di tempat tetap', 'Zarah bergerak membentuk arus perolakan', 'Tiada pergerakan zarah medium'],
        ['Kelajuan pemindahan', 'Perlahan (paling cepat dalam logam)', 'Sederhana cepat', 'Sangat pantas (kelajuan cahaya)'],
        ['Contoh harian', 'Sudu logam panas dalam sup panas', 'Bayu laut, mendidihkan air dalam cerek', 'Haba Matahari memanaskan Bumi'],
      ],
    },
    keyExperiment: {
      title: 'Mengkaji Warna Permukaan terhadap Penyerapan Haba Sinaran',
      aim: 'Menentukan perbezaan kadar penyerapan haba antara permukaan hitam kusam dengan permukaan putih berkilat.',
      materials:
        'Dua tin aluminium sama saiz (satu dicat hitam kusam, satu dicat putih berkilat), dua termometer, penutup gabus, dan pemanas sinaran atau cahaya Matahari.',
      pm: 'Jenis warna dan permukaan tin (hitam kusam vs putih berkilat).',
      pb: 'Bacaan suhu akhir udara di dalam tin selepas 15 minit.',
      pd: 'Jarak dari sumber haba, saiz tin, dan suhu awal udara di dalam kedua-dua tin.',
      observation:
        'Selepas 15 minit terdedah kepada sumber haba, termometer di dalam tin hitam kusam mencatatkan kenaikan suhu yang jauh lebih tinggi berbanding tin putih berkilat.',
      conclusion:
        'Permukaan hitam dan kusam merupakan penyerap haba yang lebih baik berbanding permukaan putih dan berkilat.',
    },
    workedExample: {
      title: 'Soalan UASA Bahagian C: Prinsip Termos Air Panas dan Bayu Laut',
      question:
        'Mengapakah nelayan tradisional di pantai Timur menggunakan sampan layar keluar ke laut pada waktu malam dan pulang semula ke pantai pada waktu tengah hari? Terangkan berdasarkan perolakan haba.',
      steps: [
        'Langkah 1: Terangkan kejadian bayu darat pada waktu malam. Pada waktu malam, daratan membebaskan haba lebih cepat menjadi sejuk berbanding laut yang masih menyimpan haba lebih panas.',
        'Langkah 2: Nyatakan arah arus perolakan malam. Udara panas di atas permukaan laut yang kurang tumpat naik ke atas, lalu udara sejuk dari darat bergerak ke arah laut sebagai bayu darat yang menolak layar bot ke laut.',
        'Langkah 3: Terangkan kejadian bayu laut pada waktu siang. Pada waktu siang, daratan cepat panas dan udara di atasnya naik; angin sejuk dari laut (bayu laut) bertiup menuju ke darat membantu nelayan pulang dengan mudah.',
      ],
      finalAnswer:
        'Pada waktu malam, bayu darat bertiup dari darat ke laut kerana udara atas laut lebih panas dan naik ke atas, membawa bot ke tengah laut. Pada waktu siang, daratan lebih panas menyebabkan bayu laut bertiup dari laut ke darat untuk menolak bot nelayan pulang ke pantai.',
      examinerNote:
        'Kunci markah penuh ialah membandingkan suhu dan ketumpatan udara di atas darat dan laut sebelum menyatakan arah tiupan angin.',
    },
    quickFaq: [
      {
        question: 'Kenapa lantai jubin terasa lebih sejuk daripada permaidani walaupun kedua-duanya berada dalam bilik yang sama pada suhu yang sama?',
        answer:
          'Jubin ialah konduktor haba yang jauh lebih baik berbanding permaidani, maka ia mengalirkan haba keluar daripada tapak kaki kita dengan lebih pantas lalu memberi rasa sejuk.',
      },
      {
        question: 'Kenapa pemanas air dalam cerek elektrik sentiasa diletakkan di bahagian dasar cerek dan bukan di bahagian atas?',
        answer:
          'Air di dasar yang dipanaskan menjadi kurang tumpat lalu naik ke atas manakala air sejuk dari atas turun ke bawah, mewujudkan arus perolakan yang memanaskan keseluruhan air dengan cepat.',
      },
      {
        question: 'Kenapa kita berasa lebih panas jika memakai baju hitam di tengah padang pada waktu tengah hari?',
        answer:
          'Permukaan hitam dan kusam menyerap sebahagian besar tenaga haba sinaran daripada cahaya Matahari berbanding pakaian putih yang memantulkannya.',
      },
    ],
    classify: {
      instruction: 'Kelaskan situasi berikut mengikut mekanisme pemindahan haba yang dominan.',
      buckets: [
        { id: 'konduksi', label: 'Konduksi' },
        { id: 'perolakan', label: 'Perolakan' },
        { id: 'sinaran', label: 'Sinaran' },
      ],
      items: [
        {
          id: 'h1',
          text: 'Hujung sudu keluli menjadi panas dalam cawan kopi panas',
          bucketId: 'konduksi',
          reason: 'Tenaga haba berpindah melalui getaran zarah logam di sepanjang sudu.',
        },
        {
          id: 'h2',
          text: 'Kejadian bayu laut pada waktu siang di pantai Cherating',
          bucketId: 'perolakan',
          reason: 'Perbezaan ketumpatan udara panas yang naik dan udara sejuk yang turun.',
        },
        {
          id: 'h3',
          text: 'Haba Matahari memanaskan permukaan Bumi merentas angkasa lepas',
          bucketId: 'sinaran',
          reason: 'Angkasa ialah vakum dan hanya sinaran gelombang elektromagnet dapat melaluinya.',
        },
        {
          id: 'h4',
          text: 'Tapak seterika logam memindahkan haba terus ke kain baju',
          bucketId: 'konduksi',
          reason: 'Sentuhan langsung antara pepejal logam panas dengan fabrik.',
        },
        {
          id: 'h5',
          text: 'Asap panas naik ke atas semasa membakar sampah',
          bucketId: 'perolakan',
          reason: 'Gas panas menjadi kurang tumpat dan bergerak naik ke atas.',
        },
        {
          id: 'h6',
          text: 'Rasa hangat pada muka apabila berdiri di hadapan unggun api terbuka',
          bucketId: 'sinaran',
          reason: 'Haba memancar terus ke kulit dalam bentuk sinar inframerah.',
        },
      ],
    },
    cloze: {
      title: 'Lengkapkan Konsep Jalur Dwilogam dan Permukaan Haba',
      sentenceParts: [
        'Dalam termostat seterika, jalur dwilogam melengkung apabila dipanaskan kerana dua logam mempunyai kadar ',
        ' yang berbeza, manakala tangki petrol dicat ',
        ' kerana permukaan tersebut ialah ',
        ' haba sinaran yang baik.',
      ],
      blanks: [
        { id: 'b1', answer: 'pengembangan' },
        { id: 'b2', answer: 'putih berkilat' },
        { id: 'b3', answer: 'pemantul' },
      ],
      wordBank: ['pengembangan', 'putih berkilat', 'pemantul', 'penyerap', 'pengecutan'],
      explanation:
        'Logam berbeza mengembang pada kadar tidak sama menyebabkan lengkungan; cat putih berkilat memantulkan haba sinaran Matahari.',
    },
    myths: [
      {
        id: 'm1',
        statement: 'Haba ialah perkara yang sama dengan suhu dan kedua-duanya diukur dalam darjah Celsius.',
        isTrue: false,
        explanation:
          'Salah. Haba ialah jumlah tenaga (unit joule) manakala suhu ialah darjah kepanasan (unit darjah Celsius atau kelvin).',
      },
      {
        id: 'm2',
        statement: 'Ruang vakum di antara dinding kelalang termos dapat menghalang kehilangan haba melalui konduksi dan perolakan.',
        isTrue: true,
        explanation:
          'Benar. Konduksi dan perolakan memerlukan zarah medium (pepejal atau bendalir), maka ruang vakum menyekat kedua-duanya.',
      },
      {
        id: 'm3',
        statement: 'Bayu darat berlaku pada waktu tengah hari apabila angin bertiup kuat dari pantai ke tengah laut.',
        isTrue: false,
        explanation:
          'Salah. Pada waktu tengah hari berlaku bayu laut (dari laut ke darat); bayu darat berlaku pada waktu malam apabila daratan lebih cepat menyejuk.',
      },
      {
        id: 'm4',
        statement: 'Sirip enjin berwarna hitam membantu melepaskan haba enjin ke persekitaran dengan lebih cepat.',
        isTrue: true,
        explanation:
          'Benar. Permukaan gelap dan kusam bukan sahaja penyerap yang baik, malah merupakan pemancar haba sinaran yang baik.',
      },
    ],
  },

  'f2-10': {
    chapterId: 'f2-10',
    detailedSections: [
      {
        title: 'Penghasilan dan Pemindahan Gelombang Bunyi',
        titleEn: 'Production and Transfer of Sound Waves',
        explanation:
          'Bunyi ialah satu bentuk tenaga yang terhasil apabila sesuatu objek bergetar, seperti getaran peti suara manusia, tali gitar, atau serampang tala. Getaran ini menyebabkan zarah-zarah medium di sekelilingnya bergetar ke hadapan dan ke belakang, memindahkan gelombang bunyi ke telinga pendengar. Oleh sebab pemindahan bunyi bergantung sepenuhnya pada pelanggaran zarah medium, bunyi memerlukan medium (pepejal, cecair, atau gas) dan sama sekali tidak boleh merambat di dalam vakum. Kelajuan bunyi paling pantas dalam pepejal kerana zarahnya tersusun sangat rapat dan paling perlahan dalam gas.',
        keyPoints: [
          'Susunan kelajuan bunyi daripada terpantas ke terperlahan: Pepejal (kira-kira 5,000 m/s dalam keluli) > Cecair (kira-kira 1,500 m/s dalam air) > Gas (kira-kira 330 m/s dalam udara).',
          'Di angkasa lepas yang merupakan vakum, angkasawan berkomunikasi menggunakan gelombang radio kerana tiada zarah udara untuk menghantar bunyi.',
          'Permukaan yang keras, licin, dan rata seperti dinding konkrit memantulkan bunyi menghasilkan gema yang jelas.',
          'Permukaan yang lembut, berongga, dan kasar seperti langsir tebal, permaidani, papan gabus, dan span akustik menyerap gelombang bunyi bagi mengurangkan gema.',
        ],
        realLifeExample:
          'Dewan kuliah universiti dan pawagam di Malaysia memasang panel dinding fabrik berlubang serta karpet tebal untuk menyerap pantulan bunyi supaya suara pembesar suara jelas dan tidak bergema.',
      },
      {
        title: 'Kenyaringan (Amplitud) dan Kelangsingan (Frekuensi)',
        titleEn: 'Loudness (Amplitude) and Pitch (Frequency)',
        explanation:
          'Ciri bunyi yang kita dengar dapat dianalisis secara visual menggunakan osiloskop sinar katod (OSK) berdasarkan bentuk gelombangnya. Kenyaringan (kuat atau perlahan) suatu bunyi ditentukan oleh amplitud getaran, iaitu sesaran maksimum zarah dari kedudukan keseimbangan. Kelangsingan atau pic (tinggi atau rendah) bunyi pula ditentukan oleh frekuensi getaran yang diukur dalam unit hertz (Hz), iaitu bilangan getaran lengkap sesaat. Kedua-dua pemboleh ubah ini bebas antara satu sama lain.',
        keyPoints: [
          'Amplitud tinggi menghasilkan bunyi yang kuat atau nyaring; amplitud kecil menghasilkan bunyi yang perlahan atau lembut.',
          'Frekuensi tinggi (banyak gelombang rapat pada skrin OSK) menghasilkan bunyi langsing atau tinggi seperti wisel dan suara kanak-kanak.',
          'Frekuensi rendah (gelombang jarang) menghasilkan bunyi garau atau rendah seperti bunyi guruh dan gendang besar.',
          'Julat pendengaran manusia biasa ialah antara 20 Hz hingga 20,000 Hz; bunyi melebihi 20,000 Hz dikenali sebagai ultrabunyi.',
          'Kesan Doppler berlaku apabila sumber bunyi bergerak menghampiri pendengar (gelombang dimampatkan, frekuensi dan pic terdengar lebih tinggi) dan menjauhi pendengar (pic turun menjadi lebih rendah).',
        ],
        realLifeExample:
          'Apabila ambulans berbunyi siren bergerak laju melepasi kita di jalan raya, bunyi siren kedengaran langsing ketika menghampiri dan bertukar lebih rendah serta-merta selepas melepasi kita akibat kesan Doppler.',
      },
      {
        title: 'Aplikasi Pantulan Bunyi: Sonar dan Ultrabunyi',
        titleEn: 'Applications of Sound Reflection: Sonar and Ultrasound',
        explanation:
          'Prinsip pantulan gelombang bunyi berfrekuensi tinggi (ultrabunyi melebihi 20,000 Hz) sangat berguna dalam teknologi perubatan, perkapalan, dan alam haiwan. Haiwan seperti kelawar dan ikan lumba-lumba menggunakan gema lokasi (ekolokasi) untuk memburu mangsa dalam gelap atau air keruh tanpa melanggar halangan. Dalam bidang maritim, sistem sonar memancarkan denyutan ultrabunyi ke dasar laut untuk mengukur kedalaman lautan dan mengesan kumpulan ikan. Di hospital pula, pengimejan ultrabunyi digunakan untuk melihat keadaan janin di dalam rahim dengan selamat tanpa sinar-X.',
        keyPoints: [
          'Formula mengira kedalaman laut dengan sonar: Kedalaman d = (Kelajuan bunyi dalam air x Masa pergi balik) / 2 (dibahagi dua kerana isyarat bergerak turun dan naik semula).',
          'Ultrabunyi digunakan dalam perubatan untuk imbasan janin serta memecahkan batu karang dalam buah pinggang tanpa pembedahan.',
          'Kelawar mengeluarkan bunyi ultrabunyi yang terpantul daripada serangga atau dinding gua untuk menentukan jarak serta arah penerbangan.',
          'Alat bantu dengar membesarkan amplitud bunyi bagi membantu pesakit masalah pendengaran menangkap getaran bunyi dengan jelas.',
        ],
        realLifeExample:
          'Bot nelayan moden di kawasan pantai menggunakan alat pencari ikan berasaskan sonar (fish finder) untuk mengesan lokasi kumpulan ikan kembung di bawah laut sebelum melabuhkan pukat.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Ciri Gelombang Bunyi pada Skrin Osiloskop (OSK)',
      headers: ['Ciri Gelombang', 'Kesan Pendengaran', 'Rupa Bentuk pada OSK', 'Contoh Bunyi'],
      rows: [
        ['Amplitud besar', 'Bunyi kuat / nyaring', 'Puncak gelombang tinggi dan dalam', 'Jeritan kuat / gendang dipalu kuat'],
        ['Amplitud kecil', 'Bunyi perlahan / lembut', 'Puncak gelombang rendah', 'Bisikan perlahan'],
        ['Frekuensi tinggi', 'Bunyi langsing / pic tinggi', 'Gelombang sangat rapat', 'Tiupan wisel / bunyi nyamuk'],
        ['Frekuensi rendah', 'Bunyi garau / pic rendah', 'Gelombang jarak jauh / lebar', 'Suara garau / petir jauh'],
      ],
    },
    keyExperiment: {
      title: 'Pembuktian Bunyi Memerlukan Medium (Eksperimen Loceng Elektrik dalam Serkup Kaca)',
      aim: 'Mengkaji sama ada gelombang bunyi dapat merambat melalui ruang vakum.',
      materials:
        'Loceng elektrik yang berfungsi, bateri, suis, serkup kaca lut sinar, plat asas getah, dan pam vakum.',
      pm: 'Kehadiran udara di dalam serkup kaca (berudara vs disedut menjadi vakum).',
      pb: 'Kenyaringan bunyi loceng elektrik yang kedengaran dari luar.',
      pd: 'Bekalan voltan bateri kepada loceng elektrik.',
      observation:
        'Apabila pam vakum dihidupkan dan udara disedut keluar secara beransur-ansur, penukul loceng masih dilihat memukul gong loceng, tetapi bunyi loceng semakin perlahan sehingga langsung tidak kedengaran.',
      conclusion:
        'Bunyi memerlukan medium seperti udara untuk merambat dan tidak dapat merambat melalui ruang vakum.',
    },
    workedExample: {
      title: 'Soalan UASA Bahagian B: Pengiraan Kedalaman Laut Menggunakan Sonar',
      question:
        'Sebuah kapal penyelidik memancarkan gelombang ultrabunyi ke dasar laut. Gema gelombang itu diterima semula selepas 2.4 saat. Jika kelajuan bunyi dalam air laut ialah 1,500 m/s, hitung kedalaman dasar laut di kawasan tersebut.',
      steps: [
        'Langkah 1: Fahami perjalanan gelombang. Masa 2.4 s ialah masa untuk bunyi bergerak turun ke dasar laut DAN terpantul naik semula ke kapal.',
        'Langkah 2: Hitung jarak keseluruhan pergi dan balik: Jarak = Kelajuan x Masa = 1,500 m/s x 2.4 s = 3,600 m.',
        'Langkah 3: Bahagi dua untuk mendapatkan kedalaman sehala: Kedalaman = 3,600 m / 2 = 1,800 m.',
      ],
      finalAnswer: 'Kedalaman dasar laut di kawasan tersebut ialah 1,800 m.',
      examinerNote:
        'Kesilapan paling lazim calon ialah terlupa membahagi jawapan dengan 2. Sentiasa semak sama ada masa yang diberi ialah masa pergi balik (gema).',
    },
    quickFaq: [
      {
        question: 'Kenapa kita melihat kilat terlebih dahulu sebelum mendengar bunyi guruh walaupun kedua-duanya terhasil serentak?',
        answer:
          'Cahaya bergerak pada kelajuan sekitar 300,000,000 m/s manakala bunyi di udara hanya bergerak sekitar 330 m/s, hampir sejuta kali lebih perlahan daripada cahaya.',
      },
      {
        question: 'Kenapa gema jarang kedengaran di dalam bilik tidur kecil yang penuh perabot dan langsir?',
        answer:
          'Pertama, jarak dinding terlalu dekat menyebabkan bunyi pantul tiba terlalu cepat untuk dibezakan telinga; kedua, tilam, sofa, dan langsir menyerap gelombang bunyi.',
      },
      {
        question: 'Kenapa haiwan seperti anjing bertindak balas terhadap bunyi wisel khas yang langsung tidak dapat didengari manusia?',
        answer:
          'Wisel anjing menghasilkan bunyi ultrabunyi melebihi 20,000 Hz, iaitu di luar had atas julat pendengaran manusia (20 Hz hingga 20,000 Hz) tetapi masih dalam julat pendengaran anjing.',
      },
    ],
    classify: {
      instruction: 'Kelaskan contoh aplikasi dan bahan berikut mengikut sifat pantulan atau penyerapan bunyi.',
      buckets: [
        { id: 'pantul', label: 'Pemantul / Kegunaan Gema' },
        { id: 'serap', label: 'Penyerap Bunyi' },
        { id: 'oskil', label: 'Ciri OSK (Amplitud & Frekuensi)' },
      ],
      items: [
        {
          id: 's1',
          text: 'Dinding konkrit licin di dalam gua batu kapur',
          bucketId: 'pantul',
          reason: 'Permukaan keras dan rata memantulkan gelombang bunyi menghasilkan gema kuat.',
        },
        {
          id: 's2',
          text: 'Panel busa berlubang pada dinding studio rakaman',
          bucketId: 'serap',
          reason: 'Permukaan lembut memerangkap tenaga bunyi dan mengelakkan gema.',
        },
        {
          id: 's3',
          text: 'Sistem sonar mengukur kedalaman dasar laut',
          bucketId: 'pantul',
          reason: 'Mengukur masa pantulan balik gelombang ultrabunyi dari dasar laut.',
        },
        {
          id: 's4',
          text: 'Puncak gelombang lebih tinggi bermakna bunyi lebih kuat',
          bucketId: 'oskil',
          reason: 'Ketinggian puncak menunjukkan amplitud yang mengawal kenyaringan bunyi.',
        },
        {
          id: 's5',
          text: 'Langsir baldu tebal dan permaidani di pawagam',
          bucketId: 'serap',
          reason: 'Fabrik lembut menyerap pantulan bunyi yang tidak diingini.',
        },
        {
          id: 's6',
          text: 'Lebih banyak gelombang dalam satu saat menghasilkan pic lebih tinggi',
          bucketId: 'oskil',
          reason: 'Bilangan gelombang sesaat ialah frekuensi yang menentukan kelangsingan.',
        },
      ],
    },
    cloze: {
      title: 'Lengkapkan Konsep Gelombang Bunyi dan OSK',
      sentenceParts: [
        'Bunyi bergerak paling laju melalui medium ',
        ' kerana zarahnya tersusun sangat rapat, manakala kenyaringan bunyi dikawal oleh ',
        ' gelombang dan kelangsingan bunyi ditentukan oleh ',
        ' getaran.',
      ],
      blanks: [
        { id: 'b1', answer: 'pepejal' },
        { id: 'b2', answer: 'amplitud' },
        { id: 'b3', answer: 'frekuensi' },
      ],
      wordBank: ['pepejal', 'amplitud', 'frekuensi', 'vakum', 'kelajuan'],
      explanation:
        'Pepejal menghantar getaran bunyi terpantas; amplitud menentukan kenyaringan dan frekuensi (Hz) menentukan kelangsingan atau pic.',
    },
    myths: [
      {
        id: 'm1',
        statement: 'Bunyi letupan bintang yang sangat kuat di angkasa lepas masih boleh didengari oleh angkasawan di luar stesen angkasa.',
        isTrue: false,
        explanation:
          'Salah. Angkasa lepas ialah ruang vakum yang hampir tiada zarah jirim untuk memindahkan getaran bunyi.',
      },
      {
        id: 'm2',
        statement: 'Kelawar menggunakan pantulan bunyi berfrekuensi tinggi (ultrabunyi) untuk memburu dan mengelakkan halangan dalam gelap.',
        isTrue: true,
        explanation:
          'Benar. Sistem ekolokasi kelawar menganalisis gema ultrabunyi untuk mengesan kedudukan serangga dengan tepat.',
      },
      {
        id: 'm3',
        statement: 'Bunyi bergerak paling laju di dalam udara berbanding di dalam air laut dan batang besi.',
        isTrue: false,
        explanation:
          'Salah. Bunyi bergerak paling perlahan di dalam gas (udara) kerana zarah gas berjauhan dan paling pantas dalam pepejal seperti besi.',
      },
      {
        id: 'm4',
        statement: 'Kesan Doppler menyebabkan bunyi siren kereta polis kedengaran lebih langsing apabila kereta itu bergerak laju menghampiri kita.',
        isTrue: true,
        explanation:
          'Benar. Gelombang bunyi di hadapan kenderaan yang menghampiri termampat menyebabkan frekuensi yang sampai ke telinga meningkat.',
      },
    ],
  },

  'f2-11': {
    chapterId: 'f2-11',
    detailedSections: [
      {
        title: 'Jenis Galaksi dan Bima Sakti',
        titleEn: 'Types of Galaxies and the Milky Way',
        explanation:
          'Alam semesta mengandungi berbilion-bilion galaksi yang merupakan himpunan berjuta-juta bintang, gas, dan debu yang terikat oleh daya graviti. Galaksi dikelaskan kepada tiga bentuk utama iaitu galaksi berpilin (seperti Bima Sakti dan Andromeda), galaksi elips, dan galaksi tidak sekata (seperti Awan Magellan Besar). Sistem Suria kita yang merangkumi Matahari dan Bumi terletak di pinggir salah satu lengan berpilin galaksi Bima Sakti. Memerhati langit malam yang cerah jauh dari pencemaran cahaya bandar membolehkan kita melihat jalur samar bintang Bima Sakti.',
        keyPoints: [
          'Galaksi berpilin mempunyai pusat berkilau padat dengan lengan berputar yang kaya dengan gas dan debu untuk kelahiran bintang baharu.',
          'Galaksi elips berbentuk bulat atau bujur seperti bola, kebanyakannya mengandungi bintang tua dan sedikit gas antara bintang.',
          'Galaksi tidak sekata tiada bentuk khusus dan sering terbentuk akibat tarikan graviti antara galaksi berhampiran.',
          'Bima Sakti ialah galaksi berpilin berpalang dengan diameter kira-kira 100,000 tahun cahaya; Matahari mengambil sekitar 230 juta tahun untuk melengkapkan satu pusingan mengelilingi pusatnya.',
        ],
        realLifeExample:
          'Pada malam tanpa awan di kawasan pedalaman seperti Kuala Kubu Bharu, Pulau Tioman, atau kawasan Gunung Kinabalu, jurugambar astro dapat merakam jalur tengah galaksi Bima Sakti dengan jelas.',
      },
      {
        title: 'Kelahiran dan Kitar Hidup Bintang',
        titleEn: 'Birth and Life Cycle of Stars',
        explanation:
          'Bintang lahir di dalam awan gergasi debu dan gas hidrogen yang dipanggil nebula apabila daya graviti menarik gas tersebut ke dalam sehingga terasnya menjadi sangat padat dan panas. Apabila suhu teras mencecah berjuta-juta darjah Celsius, tindak balas pelakuran nuklear bermula, menukarkan hidrogen kepada helium sambil membebaskan tenaga cahaya dan haba yang amat besar. Cara sesuatu bintang menamatkan riwayatnya bergantung sepenuhnya pada jisim awalnya. Bintang bersaiz sederhana seperti Matahari mati dengan tenang menjadi kerdil putih, manakala bintang raksasa meletup dahsyat sebagai supernova.',
        keyPoints: [
          'Laluan bintang bersaiz sederhana (seperti Matahari): Nebula -> Bintang -> Raksasa merah -> Nebula planet -> Kerdil putih.',
          'Laluan bintang bersaiz besar: Nebula -> Bintang besar -> Super raksasa merah -> Letupan supernova -> Bintang neutron.',
          'Laluan bintang superbesar (jisim paling tinggi): selepas letupan supernova, teras yang amat mampat runtuh membentuk lohong hitam dengan graviti sangat kuat sehingga cahaya pun tidak dapat terlepas.',
          'Semasa fasa raksasa merah, bekalan hidrogen di teras kehabisan dan lapisan luar bintang mengembang luas sambil menyejuk menjadi merah.',
        ],
        realLifeExample:
          'Unsur berat seperti besi di dalam darah kita dan kalsium dalam tulang sebenarnya terhasil di dalam teras bintang purba serta tersebar ke angkasa melalui letupan supernova sebelum membentuk Sistem Suria.',
      },
      {
        title: 'Pengelasan Bintang: Suhu, Warna, Saiz dan Kecerahan',
        titleEn: 'Star Classification: Temperature, Colour, Size and Brightness',
        explanation:
          'Walaupun kelihatan serupa dari Bumi sebagai titik cahaya kecil, bintang berbeza dengan ketara dari segi suhu permukaan, warna, saiz, dan kecerahan. Bintang yang paling panas memancarkan cahaya biru, diikuti oleh putih, kuning seperti Matahari, jingga, dan bintang paling sejuk berwarna merah. Kecerahan bintang yang kita lihat dari Bumi bergantung pada saiz, suhu permukaan, serta jaraknya dari Bumi. Bintang raksasa yang sangat besar kelihatan malap jika terletak ribuan tahun cahaya jauhnya, berbanding Matahari yang bersaiz sederhana tetapi sangat dekat dengan kita.',
        keyPoints: [
          'Urutan kelas spektrum bintang dari paling panas ke paling sejuk: O, B, A, F, G, K, M.',
          'Bintang kelas O dan B berwarna biru hingga biru-putih dengan suhu permukaan melebihi 10,000 K hingga 25,000 K atau lebih (contoh: Rigel, Spica).',
          'Matahari ialah bintang kelas G berwarna kuning dengan suhu permukaan kira-kira 5,500 hingga 6,000 K.',
          'Bintang kelas M berwarna merah dan bersuhu paling rendah iaitu di bawah 3,500 K (contoh: Betelgeuse, Proxima Centauri).',
          'Dari segi saiz, bintang wujud dari saiz kerdil putih (sebesar Bumi), bintang sederhana (Matahari), bintang raksasa, hingga bintang super raksasa merah.',
        ],
        realLifeExample:
          'Dalam buruj Orion yang mudah dilihat dari Malaysia pada awal malam bulan Disember hingga Mac, kita boleh membandingkan warna bintang merah sejuk Betelgeuse di bahu Orion dengan bintang biru panas Rigel di kakinya.',
      },
    ],
    comparisonTable: {
      title: 'Kaitan Warna, Suhu Permukaan dan Contoh Bintang',
      headers: ['Warna Bintang', 'Kelas Spektrum', 'Anggaran Suhu Permukaan', 'Contoh Bintang'],
      rows: [
        ['Biru / Biru-putih', 'O / B', '10,000 K hingga > 25,000 K (Paling panas)', 'Rigel, Spica'],
        ['Putih / Kuning-putih', 'A / F', '6,000 K hingga 10,000 K', 'Sirius, Procyon'],
        ['Kuning', 'G', '5,000 K hingga 6,000 K', 'Matahari, Alpha Centauri A'],
        ['Jingga / Merah', 'K / M', 'Di bawah 3,500 K - 5,000 K (Paling sejuk)', 'Betelgeuse, Antares'],
      ],
    },
    keyExperiment: {
      title: 'Simulasi Perhubungan Warna Api Penunu Bunsen dengan Suhu Bintang',
      aim: 'Menunjukkan hubungan antara warna cahaya yang dipancarkan oleh objek panas dengan suhu relatifnya sebagai model suhu bintang.',
      materials:
        'Penunu Bunsen dengan lubang udara boleh laras, pemetik api, sebatang dawai nikrom, dan penyepit logam.',
      pm: 'Pembukaan lubang udara penunu Bunsen (tertutup vs terbuka penuh).',
      pb: 'Warna nyalaan api dan suhu relatif yang dicapai.',
      pd: 'Bekalan gas ke penunu Bunsen.',
      observation:
        'Apabila lubang udara ditutup, nyalaan berwarna kuning-jingga (pembakaran tidak lengkap, suhu lebih rendah). Apabila lubang udara dibuka penuh, nyalaan bertukar biru terang dan lebih panas (dawai nikrom membara putih-biru lebih cepat).',
      conclusion:
        'Warna nyalaan biru menunjukkan suhu yang jauh lebih tinggi berbanding warna kuning atau merah, selari dengan bintang biru yang lebih panas daripada bintang merah.',
    },
    workedExample: {
      title: 'Soalan UASA Bahagian C: Kitar Hidup Dua Bintang Berlainan Jisim',
      question:
        'Bintang P mempunyai jisim yang hampir sama dengan Matahari, manakala Bintang Q mempunyai jisim 20 kali ganda lebih besar daripada Matahari. Bandingkan peringkat akhir kematian Bintang P dan Bintang Q selepas fasa raksasa merah atau super raksasa merah.',
      steps: [
        'Langkah 1: Kenal pasti laluan Bintang P (jisim sederhana seperti Matahari). Selepas fasa raksasa merah, lapisan luarnya terlepas membentuk nebula planet.',
        'Langkah 2: Nyatakan sisa teras Bintang P. Teras yang tertinggal menjadi bintang kecil yang sangat panas tetapi kian menyejuk dipanggil kerdil putih.',
        'Langkah 3: Kenal pasti laluan Bintang Q (jisim amat besar). Selepas fasa super raksasa merah, bintang meletup dengan dahsyat sebagai supernova dan terasnya runtuh membentuk bintang neutron atau lohong hitam.',
      ],
      finalAnswer:
        'Bintang P akan menanggalkan lapisan luarnya menjadi nebula planet dan berakhir sebagai kerdil putih. Bintang Q pula akan meletup sebagai supernova dan membentuk bintang neutron atau lohong hitam.',
      examinerNote:
        'Jangan nyatakan Matahari akan meletup menjadi supernova atau lohong hitam; jisim Matahari tidak cukup besar untuk mengalami supernova!',
    },
    quickFaq: [
      {
        question: 'Kenapa bintang biru lebih panas daripada bintang merah, sedangkan pada pili air biru bermaksud sejuk dan merah bermaksud panas?',
        answer:
          'Warna paip air hanyalah simbol lukisan manusia, sedangkan dalam fizik sinaran objek panas, gelombang cahaya biru mempunyai tenaga lebih tinggi (panjang gelombang lebih pendek) berbanding cahaya merah.',
      },
      {
        question: 'Adakah Matahari kita akan meletup menjadi lohong hitam pada masa hadapan?',
        answer:
          'Tidak. Matahari tergolong sebagai bintang bersaiz sederhana. Dalam kira-kira 5 bilion tahun lagi, ia akan mengembang menjadi raksasa merah dan akhirnya berakhir sebagai kerdil putih yang tenang.',
      },
      {
        question: 'Kenapa ahli astronomi sukar memerhati lohong hitam secara terus dengan teleskop cahaya biasa?',
        answer:
          'Daya tarikan graviti lohong hitam terlalu kuat sehingga foton cahaya sendiri tidak dapat melepaskan diri daripadanya; kewujudannya dikesan melalui tarikan graviti ke atas bintang berhampiran dan sinaran-X daripada gas panas di sekelilingnya.',
      },
    ],
    classify: {
      instruction: 'Kelaskan objek astronomi dan peringkat berikut mengikut kategori yang tepat.',
      buckets: [
        { id: 'galaksi', label: 'Jenis Galaksi' },
        { id: 'bintang-sederhana', label: 'Kitar Hidup Bintang Sederhana' },
        { id: 'bintang-besar', label: 'Kitar Hidup Bintang Besar / Superbesar' },
      ],
      items: [
        {
          id: 'b1',
          text: 'Bima Sakti dan Andromeda',
          bucketId: 'galaksi',
          reason: 'Kedua-duanya merupakan galaksi berbentuk berpilin yang mengandungi ratusan bilion bintang.',
        },
        {
          id: 'b2',
          text: 'Kerdil putih selepas nebula planet',
          bucketId: 'bintang-sederhana',
          reason: 'Peringkat penamat bagi bintang berjisim sederhana seperti Matahari.',
        },
        {
          id: 'b3',
          text: 'Letupan Supernova',
          bucketId: 'bintang-besar',
          reason: 'Letupan dahsyat yang hanya dialami oleh bintang berjisim besar di hujung hayatnya.',
        },
        {
          id: 'b4',
          text: 'Awan Magellan Besar',
          bucketId: 'galaksi',
          reason: 'Contoh galaksi tidak sekata yang mengorbit berhampiran Bima Sakti.',
        },
        {
          id: 'b5',
          text: 'Lohong hitam atau bintang neutron',
          bucketId: 'bintang-besar',
          reason: 'Sisa teras mampat hasil keruntuhan graviti selepas letupan supernova.',
        },
        {
          id: 'b6',
          text: 'Raksasa merah daripada bintang seperti Matahari',
          bucketId: 'bintang-sederhana',
          reason: 'Bintang sederhana mengembang menjadi raksasa merah apabila hidrogen teras menyusut.',
        },
      ],
    },
    cloze: {
      title: 'Lengkapkan Kitar Hidup dan Pengelasan Bintang',
      sentenceParts: [
        'Bintang terbentuk daripada awan gas dan debu yang dipanggil ',
        ' melalui tindak balas pelakuran nuklear, manakala bintang yang paling panas di alam semesta berwarna ',
        ' dan bintang superbesar berakhir dengan letupan ',
        '.',
      ],
      blanks: [
        { id: 'b1', answer: 'nebula' },
        { id: 'b2', answer: 'biru' },
        { id: 'b3', answer: 'supernova' },
      ],
      wordBank: ['nebula', 'biru', 'supernova', 'merah', 'kerdil putih'],
      explanation:
        'Nebula ialah tapak semaian bintang; bintang terpanas memancarkan cahaya biru; letupan supernova menamatkan fasa super raksasa merah.',
    },
    myths: [
      {
        id: 'm1',
        statement: 'Bintang yang kelihatan paling malap di langit malam semestinya merupakan bintang yang bersaiz paling kecil.',
        isTrue: false,
        explanation:
          'Salah. Kecerahan yang kelihatan dari Bumi dipengaruhi juga oleh jarak; bintang super raksasa boleh kelihatan malap jika berada ribuan tahun cahaya jauhnya.',
      },
      {
        id: 'm2',
        statement: 'Sistem Suria kita terletak di dalam salah satu lengan galaksi berpilin Bima Sakti.',
        isTrue: true,
        explanation:
          'Benar. Bumi dan Matahari berada kira-kira 26,000 tahun cahaya dari pusat galaksi Bima Sakti.',
      },
      {
        id: 'm3',
        statement: 'Bintang berwarna merah mempunyai suhu permukaan yang lebih tinggi daripada bintang berwarna kuning atau biru.',
        isTrue: false,
        explanation:
          'Salah. Bintang merah (kelas M) ialah yang paling sejuk, manakala bintang biru (kelas O dan B) ialah yang paling panas.',
      },
      {
        id: 'm4',
        statement: 'Tenaga cahaya dan haba bintang dijana melalui pelakuran nuklear atom hidrogen menjadi helium di dalam terasnya.',
        isTrue: true,
        explanation:
          'Benar. Suhu dan tekanan ekstrem di teras bintang melakur nukleus hidrogen menjadi helium dengan pembebasan tenaga besar.',
      },
    ],
  },

  'f2-12': {
    chapterId: 'f2-12',
    detailedSections: [
      {
        title: 'Lapan Planet dan Unit Jarak Astronomi',
        titleEn: 'Eight Planets and Astronomical Distance Units',
        explanation:
          'Sistem Suria terdiri daripada Matahari di pusatnya bersama lapan planet yang beredar mengikut orbit elips masing-masing akibat tarikan graviti. Empat planet dalam iaitu Utarid, Zuhrah, Bumi, dan Marikh bersaiz kecil serta berpermukaan batuan keras. Empat planet luar iaitu Musytari, Zuhal, Uranus, dan Neptun pula ialah gergasi gas atau gergasi ais yang amat besar dan mempunyai sistem gelang. Oleh sebab jarak di angkasa lepas terlalu luas untuk diukur dalam kilometer, ahli astronomi menggunakan Unit Astronomi (AU) dan Tahun Cahaya (ly).',
        keyPoints: [
          'Urutan lapan planet dari Matahari: Utarid, Zuhrah, Bumi, Marikh, Musytari, Zuhal, Uranus, dan Neptun.',
          'Unit Astronomi (1 AU) ialah jarak purata antara Bumi dengan Matahari, bersamaan kira-kira 1.5 x 10^8 km (150 juta km).',
          'Tahun Cahaya (1 ly) ialah jarak yang dilalui oleh cahaya dalam masa satu tahun, bersamaan kira-kira 9.5 x 10^12 km (9.5 trilion km).',
          'Zuhrah ialah planet paling panas dalam Sistem Suria (melebihi 460 darjah Celsius) walaupun lebih jauh daripada Utarid kerana atmosfera karbon dioksidanya yang amat tebal memerangkap haba (kesan rumah hijau melampau).',
          'Musytari ialah planet terbesar dalam Sistem Suria dan terkenal dengan Ribut Tompok Merah Besar, manakala Zuhal terkenal dengan sistem gelang ais dan batuannya yang paling ketara.',
        ],
        realLifeExample:
          'Planetarium Negara di Kuala Lumpur memaparkan model skala jarak planet untuk membantu pelajar membayangkan betapa jauhnya Neptun (30 AU) berbanding jarak Bumi (1 AU) dari Matahari.',
      },
      {
        title: 'Putaran, Peredaran Planet dan Keistimewaan Bumi',
        titleEn: 'Planetary Rotation, Orbit and Why Earth Supports Life',
        explanation:
          'Setiap planet melakukan dua gerakan serentak iaitu berputar pada paksinya sendiri dan beredar mengelilingi Matahari. Hampir kesemua planet termasuk Bumi berputar pada paksi dari barat ke timur (lawan arah jam jika dilihat dari Kutub Utara), kecuali Zuhrah yang berputar dari timur ke barat dan Uranus yang berputar dalam keadaan mengiring di atas orbitnya. Semakin jauh sesuatu planet daripada Matahari, semakin rendah suhu puratanya dan semakin lama masa yang diambil untuk melengkapkan satu orbit penuh. Bumi mempunyai gabungan faktor unik yang menjadikannya satu-satunya planet diketahui mampu menyokong pelbagai kehidupan.',
        keyPoints: [
          'Putaran Bumi pada paksi condong 23.5 darjah mengambil masa 24 jam dan menyebabkan kejadian siang dan malam serta matahari terbit di timur.',
          'Peredaran Bumi mengelilingi Matahari mengambil masa 365.25 hari dan kecondongan paksinya menghasilkan empat musim di negara beriklim sederhana.',
          'Lima ciri Bumi yang menyokong hidupan: jarak ideal dari Matahari (suhu sederhana membenarkan air wujud sebagai cecair), atmosfera mengandungi oksigen untuk respirasi, lapisan ozon menyekat sinar UV, medan magnet menangkis angin suria berbahaya, dan tarikan graviti mencukupi untuk mengekalkan atmosfera.',
          'Jejak ekologi mengukur keluasan tanah dan air produktif secara biologi yang diperlukan untuk menampung penggunaan sumber serta penyerapan sisa oleh manusia.',
        ],
        realLifeExample:
          'Oleh sebab Malaysia terletak berhampiran garisan Khatulistiwa, negara kita menerima cahaya Matahari yang konsisten sepanjang tahun tanpa mengalami empat musim ekstrem seperti di Eropah.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Planet Batuan Dalam vs Planet Gergasi Luar',
      headers: ['Aspek', 'Planet Dalam (Utarid, Zuhrah, Bumi, Marikh)', 'Planet Luar (Musytari, Zuhal, Uranus, Neptun)'],
      rows: [
        ['Komposisi utama', 'Permukaan berbatu padat dan teras logam', 'Gergasi gas (hidrogen/helium) dan ais'],
        ['Saiz & Ketumpatan', 'Lebih kecil tetapi berketumpatan tinggi', 'Sangat besar tetapi berketumpatan rendah'],
        ['Gelang & Satelit semula jadi', 'Tiada gelang; tiada atau sedikit bulan (Bumi 1, Marikh 2)', 'Kesemuanya mempunyai gelang dan puluhan bulan'],
        ['Tempoh satu orbit', 'Pendek (88 hari hingga 687 hari Bumi)', 'Sangat panjang (12 tahun hingga 165 tahun Bumi)'],
      ],
    },
    keyExperiment: {
      title: 'Menghubungkan Jarak Planet dari Matahari dengan Suhu dan Tempoh Orbit',
      aim: 'Menggunakan model data astronomi dan lampu sorot untuk mengkaji hubungan antara jarak dari sumber haba dengan keamatan suhu permukaan.',
      materials:
        'Lampu pijar 100 W (mewakili Matahari), tiga termometer digital, pembaris meter, dan jam randik.',
      pm: 'Jarak termometer dari mentol lampu (10 cm, 30 cm, dan 60 cm).',
      pb: 'Bacaan suhu pada termometer selepas 5 minit.',
      pd: 'Kuasa mentol lampu dan tempoh masa penyinaran.',
      observation:
        'Termometer pada jarak 10 cm mencatatkan suhu paling tinggi, diikuti 30 cm (sederhana), manakala termometer paling jauh pada 60 cm mencatatkan suhu paling rendah.',
      conclusion:
        'Semakin jauh kedudukan planet dari Matahari, semakin kurang tenaga haba yang diterima dan semakin rendah suhu purata permukaannya (kecuali kes kesan rumah hijau ekstrem seperti Zuhrah).',
    },
    workedExample: {
      title: 'Soalan UASA Bahagian B/C: Menukar Jarak Planet dalam AU kepada Kilometer',
      question:
        'Jarak purata planet Marikh dari Matahari ialah 1.52 AU, manakala jarak planet Musytari ialah 5.20 AU. Jika 1 AU = 1.5 x 10^8 km, hitung jarak antara orbit Marikh dengan orbit Musytari dalam unit kilometer (km).',
      steps: [
        'Langkah 1: Cari beza jarak dalam AU: 5.20 AU - 1.52 AU = 3.68 AU.',
        'Langkah 2: Tukarkan beza AU kepada kilometer dengan mendarab 1.5 x 10^8 km: 3.68 x 1.5 x 10^8 km.',
        'Langkah 3: Selesaikan pendaraban: 3.68 x 1.5 = 5.52, maka jaraknya ialah 5.52 x 10^8 km.',
      ],
      finalAnswer: 'Jarak antara orbit Marikh dengan orbit Musytari ialah 5.52 x 10^8 km (atau 552,000,000 km).',
      examinerNote:
        'Menolak nilai AU dahulu sebelum mendarab adalah lebih cepat dan mengurangkan risiko kesilapan aritmetik berbanding menukar kedua-duanya secara berasingan.',
    },
    quickFaq: [
      {
        question: 'Kenapa planet Zuhrah lebih panas daripada Utarid walaupun Utarid paling dekat dengan Matahari?',
        answer:
          'Utarid hampir tiada atmosfera untuk menyimpan haba, maka suhu malamnya sangat sejuk. Zuhrah pula diselubungi atmosfera karbon dioksida yang amat tebal sehingga memerangkap haba secara berterusan.',
      },
      {
        question: 'Kenapa kita tidak merasakan Bumi sedang berputar dengan kelajuan melebihi 1,600 km/j di Khatulistiwa?',
        answer:
          'Atmosfera, lautan, dan tubuh kita turut berputar bersama-sama Bumi pada kelajuan malar yang sama, tiada pecutan mengejut yang dapat dirasai oleh deria keseimbangan kita.',
      },
      {
        question: 'Kenapa planet Pluto tidak lagi dikelaskan sebagai salah satu daripada lapan planet utama Sistem Suria?',
        answer:
          'Pada tahun 2006, Kesatuan Astronomi Antarabangsa mengemaskini takrifan planet kepada planet kerdil kerana saiznya terlalu kecil dan ia belum membersihkan laluan orbitnya daripada objek batuan lain di Lingkaran Kuiper.',
      },
    ],
    classify: {
      instruction: 'Kelaskan ciri-ciri berikut kepada Planet Dalam, Planet Luar, atau Ciri Bumi Menyokong Hidupan.',
      buckets: [
        { id: 'dalam', label: 'Planet Batuan Dalam' },
        { id: 'luar', label: 'Planet Gergasi Luar' },
        { id: 'bumi', label: 'Faktor Hidupan di Bumi' },
      ],
      items: [
        {
          id: 'p1',
          text: 'Utarid, Zuhrah, Bumi dan Marikh',
          bucketId: 'dalam',
          reason: 'Empat planet paling hampir dengan Matahari yang berpermukaan batuan keras.',
        },
        {
          id: 'p2',
          text: 'Zuhal dengan gelang ais dan ketumpatan lebih rendah daripada air',
          bucketId: 'luar',
          reason: 'Planet gergasi gas luar yang mempunyai sistem gelang yang paling luas.',
        },
        {
          id: 'p3',
          text: 'Kehadiran lapisan ozon dan medan magnet bumi',
          bucketId: 'bumi',
          reason: 'Melindungi hidupan daripada sinaran ultraungu dan zarah angin suria berbahaya.',
        },
        {
          id: 'p4',
          text: 'Zuhrah berputar dari timur ke barat dengan kesan rumah hijau melampau',
          bucketId: 'dalam',
          reason: 'Planet kedua dari Matahari yang merupakan planet paling panas.',
        },
        {
          id: 'p5',
          text: 'Uranus dan Neptun yang dikelilingi gelang nipis dan puluhan bulan',
          bucketId: 'luar',
          reason: 'Dua gergasi ais paling jauh dalam Sistem Suria.',
        },
        {
          id: 'p6',
          text: 'Suhu sederhana membolehkan kewujudan air dalam keadaan cecair',
          bucketId: 'bumi',
          reason: 'Air cecair merupakan pelarut utama bagi semua tindak balas biokimia sel hidup.',
        },
      ],
    },
    cloze: {
      title: 'Lengkapkan Fakta Sistem Suria dan Gerakan Bumi',
      sentenceParts: [
        'Jarak purata antara Bumi dengan Matahari ditakrifkan sebagai satu ',
        ', manakala planet paling panas dalam Sistem Suria ialah ',
        ' akibat atmosfera karbon dioksida yang tebal, dan kejadian siang serta malam disebabkan oleh ',
        ' Bumi pada paksinya.',
      ],
      blanks: [
        { id: 'b1', answer: 'unit astronomi' },
        { id: 'b2', answer: 'Zuhrah' },
        { id: 'b3', answer: 'putaran' },
      ],
      wordBank: ['unit astronomi', 'Zuhrah', 'putaran', 'Utarid', 'peredaran'],
      explanation:
        '1 AU = jarak Bumi ke Matahari; Zuhrah terpanas akibat kesan rumah hijau; putaran 24 jam menyebabkan siang dan malam manakala peredaran 365.25 hari bersama kecondongan paksi menghasilkan musim.',
    },
    myths: [
      {
        id: 'm1',
        statement: 'Satu tahun cahaya ialah unit ukuran masa yang menunjukkan berapa lama Bumi mengelilingi Matahari.',
        isTrue: false,
        explanation:
          'Salah. Walaupun mengandungi perkataan "tahun", tahun cahaya ialah unit JARAK, iaitu jarak yang ditempuh cahaya dalam masa satu tahun (kira-kira 9.5 trilion km).',
      },
      {
        id: 'm2',
        statement: 'Musim di negara beriklim sederhana berlaku kerana paksi Bumi condong 23.5 darjah semasa beredar mengelilingi Matahari.',
        isTrue: true,
        explanation:
          'Benar. Kecondongan paksi menyebabkan hemisfera Utara dan Selatan menerima keamatan cahaya Matahari yang berbeza sepanjang tahun.',
      },
      {
        id: 'm3',
        statement: 'Semua planet dalam Sistem Suria berputar mengikut arah yang sama iaitu dari barat ke timur.',
        isTrue: false,
        explanation:
          'Salah. Zuhrah berputar songsang dari timur ke barat (ikut arah jam) manakala Uranus berputar dalam keadaan mengiring hampir 98 darjah.',
      },
      {
        id: 'm4',
        statement: 'Zuhal mempunyai ketumpatan purata lebih rendah daripada air walaupun saiznya jauh lebih besar daripada Bumi.',
        isTrue: true,
        explanation:
          'Benar. Ketumpatan purata Zuhal ialah kira-kira 0.69 g/cm3 berbanding air 1.0 g/cm3 kerana komposisinya didominasi gas hidrogen dan helium.',
      },
    ],
  },

  'f2-13': {
    chapterId: 'f2-13',
    detailedSections: [
      {
        title: 'Perbezaan Meteoroid, Meteor dan Meteorit',
        titleEn: 'Differences Between Meteoroid, Meteor and Meteorite',
        explanation:
          'Selain lapan planet utama, Sistem Suria turut dipenuhi jutaan jasad kecil berbatu dan berais yang bergerak mengelilingi Matahari. Serpihan kecil batu atau logam yang masih terapung bebas di angkasa lepas dikenali sebagai meteoroid. Apabila meteoroid memasuki atmosfera Bumi pada kelajuan sangat tinggi, geseran dengan molekul udara menyebabkannya menjadi amat panas dan terbakar mengeluarkan jalur cahaya yang dipanggil meteor (sering digelar tahi bintang). Kebanyakan meteor habis terbakar di atmosfera, namun serpihan lebih besar yang berjaya sampai ke permukaan Bumi dipanggil meteorit.',
        keyPoints: [
          'Meteoroid: serpihan batu atau logam kecil (dari saiz sebutir pasir hingga batu besar) yang berada di ruang angkasa lepas.',
          'Meteor: coretan cahaya terang di langit malam apabila meteoroid terbakar akibat geseran kuat dengan atmosfera Bumi.',
          'Hujan meteor berlaku apabila Bumi melintasi laluan orbit debu yang ditinggalkan oleh sesuatu komet pada tarikh tertentu setiap tahun.',
          'Meteorit: sisa batuan meteoroid yang tidak habis terbakar di atmosfera dan terhempas di permukaan Bumi.',
          'Hentaman meteorit bersaiz besar membentuk kawah hentaman dalam seperti Kawah Barringer di Arizona dan kawah purba zaman kepupusan dinosaur.',
        ],
        realLifeExample:
          'Pencinta astronomi Malaysia sering berkumpul di Pantai Morib atau Tanjung Simpang Mengayau pada pertengahan bulan Ogos dan Disember untuk menyaksikan hujan meteor Perseids dan Geminids dengan mata kasar.',
      },
      {
        title: 'Asteroid dan Komet dalam Sistem Suria',
        titleEn: 'Asteroids and Comets in the Solar System',
        explanation:
          'Asteroid ialah jasad batuan dan logam bersaiz jauh lebih besar daripada meteoroid yang kebanyakannya mengorbit Matahari di dalam Lingkaran Asteroid antara planet Marikh dengan Musytari. Sebaliknya, komet ialah jasad kecil yang terbentuk daripada campuran ais, gas beku, dan debu (sering diumpamakan sebagai "bebola salji kotor") dengan orbit elips yang sangat bujur. Apabila komet bergerak jauh di pinggir Sistem Suria, ia kekal beku tanpa ekor. Namun apabila orbitnya menghampiri Matahari, haba Matahari menyebabkan ais memejalwap membentuk kepulan gas bercahaya dipanggil koma serta ekor panjang yang mengagumkan.',
        keyPoints: [
          'Lingkaran Asteroid terletak antara orbit Marikh dengan Musytari; antara asteroid terkenal ialah Ceres (kini juga planet kerdil), Vesta, dan Pallas.',
          'Sesetengah asteroid mempunyai orbit merentasi orbit Bumi (Near-Earth Asteroids) dan sentiasa dipantau oleh agensi angkasa dunia untuk mencegah perlanggaran.',
          'Komet terdiri daripada nukleus (teras ais dan debu), koma (awan gas di sekeliling nukleus), dan dua ekor (ekor gas ion dan ekor debu).',
          'Fakta paling penting tentang ekor komet: ekor komet SENTIASA menghala menjauhi Matahari, tidak kira sama ada komet itu sedang menghampiri atau menjauhi Matahari, kerana ditiup oleh angin suria dan tekanan sinaran Matahari.',
          'Komet Halley ialah komet berulang terkenal yang melintasi kawasan berhampiran Bumi kira-kira setiap 76 tahun sekali.',
        ],
        realLifeExample:
          'Agensi Angkasa Malaysia (MYSA) dan Balai Cerap Negara Langkawi turut menyertai rangkaian pemantauan global bagi menjejak kedudukan asteroid yang melintas hampir dengan Bumi.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Meteoroid, Asteroid dan Komet',
      headers: ['Aspek', 'Meteoroid', 'Asteroid', 'Komet'],
      rows: [
        ['Komposisi utama', 'Serpihan kecil batu dan logam', 'Batuan besar dan logam (besi, nikel)', 'Campuran ais, gas beku, dan debu'],
        ['Saiz anggaran', 'Mikroskopik hingga beberapa meter', 'Beberapa meter hingga ratusan km', 'Nukleus beberapa km, ekor jutaan km'],
        ['Lokasi / Orbit', 'Merata di angkasa antara planet', 'Kebanyakannya antara Marikh dan Musytari', 'Orbit elips amat bujur dari pinggir Sistem Suria'],
        ['Ciri apabila hampiri Matahari/Bumi', 'Terbakar menjadi meteor di atmosfera Bumi', 'Orbit stabil tanpa ekor gas', 'Ais memejalwap membentuk koma & ekor menjauhi Matahari'],
      ],
    },
    keyExperiment: {
      title: 'Aktiviti Pemodelan Arah Ekor Komet Menggunakan Kipas sebagai Angin Suria',
      aim: 'Menunjukkan mengapa arah ekor komet sentiasa menghala menjauhi Matahari sepanjang pergerakan orbitnya.',
      materials:
        'Bola polistirena (teras komet) yang dilekatkan jalur riben ringan (ekor komet) dan sebuah kipas angin berdiri yang mewakili angin suria dari Matahari.',
      pm: 'Kedudukan bola komet di sekeliling kipas (menghampiri kipas vs bergerak menjauhi kipas).',
      pb: 'Arah kibaran jalur riben (ekor komet).',
      pd: 'Kelajuan angin kipas yang tetap.',
      observation:
        'Tidak kira sama ada bola digerakkan menuju ke arah kipas ataupun menjauhi kipas, jalur riben sentiasa berkibar menghala ke belakang menjauhi kipas.',
      conclusion:
        'Angin suria dan tekanan sinaran daripada Matahari menolak gas dan debu dari koma komet supaya ekor komet sentiasa menjauhi Matahari.',
    },
    workedExample: {
      title: 'Soalan UASA Bahagian B/C: Menentukan Lokasi Meteoroid-Meteor-Meteorit dan Arah Ekor Komet',
      question:
        'Sebuah komet melintasi Matahari mengikut orbit bujur dan melukiskan dua kedudukan P (menghampiri Matahari) dan Q (meninggalkan Matahari). Pada masa sama, sebutir serpihan batu dari angkasa jatuh hingga terbenam ke dalam ladang kelapa sawit di Pahang dan meninggalkan kawah sedalam 1 meter. (a) Namakan serpihan batu tersebut dan (b) nyatakan arah ekor komet pada kedudukan P dan Q.',
      steps: [
        'Langkah 1: Kenal pasti peringkat serpihan batu. Semasa di angkasa ia ialah meteoroid; semasa terbakar di langit ia ialah meteor; setelah berjaya menghentam permukaan Bumi di Pahang, ia dipanggil meteorit.',
        'Langkah 2: Tentukan arah ekor komet di P dan Q. Ingat prinsip angin suria yang sentiasa bertiup keluar dari Matahari.',
        'Langkah 3: Lengkapkan jawapan bagi P dan Q. Pada kedua-dua kedudukan P dan Q, ekor komet sentiasa mengarah menjauhi Matahari (di P ekor di belakang kepala komet; di Q ekor berada di hadapan atau menjauhi Matahari).',
      ],
      finalAnswer:
        '(a) Serpihan batu yang terhempas ke Bumi itu ialah meteorit. (b) Pada kedua-dua kedudukan P dan Q, ekor komet sentiasa menghala menjauhi Matahari akibat tiupan angin suria.',
      examinerNote:
        'Ramai pelajar tersalah melukis ekor komet di belakang kepala komet semasa komet meninggalkan Matahari. Sentiasa lukis ekor mengarah terus menjauhi matahari!',
    },
    quickFaq: [
      {
        question: 'Kenapa kebanyakan meteoroid yang memasuki atmosfera Bumi tidak pernah mengenai rumah atau manusia?',
        answer:
          'Atmosfera Bumi yang tebal menghasilkan geseran haba tinggi sehingga membakar hangus hampir semua meteoroid kecil di ketinggian berpuluh-puluh kilometer sebelum sempat menyentuh permukaan bumi, selain 71 peratus permukaan Bumi ialah lautan.',
      },
      {
        question: 'Adakah komet itu berbahaya seperti meteorit jika ia bergerak melintasi ruang angkasa berhampiran Bumi?',
        answer:
          'Jika hanya melintas jauh dan Bumi sekadar melalui jejak debu halus ekornya, kesannya hanyalah pemandangan hujan meteor yang cantik. Bahaya hanya wujud jika nukleus pejal komet berlanggar secara langsung dengan Bumi.',
      },
      {
        question: 'Kenapa Lingkaran Asteroid di antara Marikh dan Musytari tidak bercantum menjadi sebuah planet penuh?',
        answer:
          'Daya tarikan graviti gergasi planet Musytari yang terlalu kuat di sebelahnya sentiasa mengacau orbit batuan tersebut dan menghalangnya daripada bergabung menjadi satu planet tunggal.',
      },
    ],
    classify: {
      instruction: 'Kelaskan keterangan berikut kepada Meteoroid / Meteor / Meteorit, Asteroid, atau Komet.',
      buckets: [
        { id: 'meteor', label: 'Meteoroid / Meteor / Meteorit' },
        { id: 'asteroid', label: 'Asteroid' },
        { id: 'komet', label: 'Komet' },
      ],
      items: [
        {
          id: 'r1',
          text: 'Jalur cahaya terang di langit malam akibat geseran udara',
          bucketId: 'meteor',
          reason: 'Fenomena meteor berlaku apabila meteoroid terbakar di atmosfera Bumi.',
        },
        {
          id: 'r2',
          text: 'Batu besar berorbit antara planet Marikh dengan Musytari',
          bucketId: 'asteroid',
          reason: 'Majoriti asteroid berkumpul di Lingkaran Asteroid antara kedua-dua planet ini.',
        },
        {
          id: 'r3',
          text: 'Campuran ais dan debu dengan ekor menjauhi Matahari',
          bucketId: 'komet',
          reason: 'Ais komet memejalwap berhampiran Matahari dan ditiup angin suria membentuk ekor.',
        },
        {
          id: 'r4',
          text: 'Sisa batu angkasa yang ditemui di dalam kawah di permukaan Bumi',
          bucketId: 'meteor',
          reason: 'Bahagian batu yang terselamat daripada pembakaran atmosfera ialah meteorit.',
        },
        {
          id: 'r5',
          text: 'Ceres dan Vesta yang terdiri daripada batuan dan logam',
          bucketId: 'asteroid',
          reason: 'Contoh jasad batuan utama yang berada di Lingkaran Asteroid.',
        },
        {
          id: 'r6',
          text: 'Komet Halley yang kembali melintasi langit setiap 76 tahun',
          bucketId: 'komet',
          reason: 'Mempunyai orbit elips amat bujur dan koma bercahaya apabila dekat dengan Matahari.',
        },
      ],
    },
    cloze: {
      title: 'Lengkapkan Perjalanan Serpihan Angkasa dan Komet',
      sentenceParts: [
        'Apabila sesuatu ',
        ' memasuki atmosfera Bumi dan terbakar, ia dilihat sebagai meteor, manakala baki batuan yang terhempas ke tanah ialah ',
        ', dan ekor komet pula sentiasa mengarah ',
        ' Matahari.',
      ],
      blanks: [
        { id: 'b1', answer: 'meteoroid' },
        { id: 'b2', answer: 'meteorit' },
        { id: 'b3', answer: 'menjauhi' },
      ],
      wordBank: ['meteoroid', 'meteorit', 'menjauhi', 'menuju', 'asteroid'],
      explanation:
        'Di angkasa: meteoroid; terbakar di atmosfera: meteor; terhempas ke Bumi: meteorit. Ekor komet sentiasa ditiup menjauhi Matahari oleh angin suria.',
    },
    myths: [
      {
        id: 'm1',
        statement: 'Ekor komet sentiasa berada di belakang kepala komet seperti ekor layang-layang mengikut arah pergerakannya.',
        isTrue: false,
        explanation:
          'Salah. Ekor komet dikawal oleh arah angin suria dari Matahari, maka ekornya sentiasa menghala menjauhi Matahari termasuk apabila komet sedang bergerak meninggalkan Matahari.',
      },
      {
        id: 'm2',
        statement: '"Bintang jatuh" atau "tahi bintang" di langit malam sebenarnya bukan bintang yang gugur tetapi meteor yang terbakar di atmosfera.',
        isTrue: true,
        explanation:
          'Benar. Bintang bersaiz raksasa dan berjarak berbilion kilometer jauhnya; cahaya singkat itu ialah pembakaran serpihan meteoroid kecil.',
      },
      {
        id: 'm3',
        statement: 'Lingkaran Asteroid terletak di antara planet Bumi dengan planet Marikh.',
        isTrue: false,
        explanation:
          'Salah. Lingkaran Asteroid utama terletak di antara orbit planet Marikh dengan planet Musytari.',
      },
      {
        id: 'm4',
        statement: 'Jika sesuatu asteroid bersaiz besar dikesan menuju ke Bumi, trajektorinya perlu dipesongkan lebih awal untuk mengelakkan kemusnahan ekosistem global.',
        isTrue: true,
        explanation:
          'Benar. Hentaman asteroid besar melepaskan tenaga amat dahsyat serta debu tebal yang boleh menyekat cahaya Matahari dan memupuskan hidupan.',
      },
    ],
  },
};

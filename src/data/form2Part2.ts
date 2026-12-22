import type { Chapter } from '../types/science';

export const form2Part2Chapters: Chapter[] = [
  {
    id: 'f2-8',
    form: 2,
    number: 8,
    title: 'Daya dan Gerakan',
    titleEn: 'Force and Motion',
    theme: 'Tema 3: Tenaga dan Kelestarian Hidup',
    summary:
      'Mempelajari jenis daya dan keapungan, pengiraan momen daya serta 3 kelas tuas, dan konsep tekanan pada pepejal, cecair, serta gas.',
    bigIdea:
      'Daya boleh mengubah bentuk, kelajuan, dan arah objek; dengan tuas atau perubahan luas permukaan, kita dapat menggandakan daya atau mengawal tekanan dengan bijak.',
    analogyHook:
      'Kenapa membuka penutup tin cat dengan pemutar skru yang panjang jauh lebih mudah daripada guna kuku jari? Kerana semakin jauh dari fulkrum, semakin besar momen daya yang terhasil!',
    labId: 'force-lever',
    visualDiagram: {
      type: 'parts',
      title: 'Tiga Kelas Tuas & Prinsip Tekanan',
      titleEn: 'Three Classes of Levers & Pressure Principle',
      subtitle: 'Klik setiap komponen untuk membezakan kedudukan Fulkrum, Beban, Daya, dan konsep tekanan.',
      nodes: [
        {
          id: 'tuas-1',
          label: 'Tuas Kelas Pertama',
          labelEn: 'First-Class Lever',
          role: 'Fulkrum (F) di tengah',
          detail:
            'Fulkrum berada di antara beban dan daya. Boleh menghasilkan kelebihan mekanikal jika lengan daya lebih panjang daripada lengan beban.',
          example: 'Gunting, playar, jongkang-jongket, pencabut paku',
          accent: 'primary',
        },
        {
          id: 'tuas-2',
          label: 'Tuas Kelas Kedua',
          labelEn: 'Second-Class Lever',
          role: 'Beban (B) di tengah',
          detail:
            'Beban berada di antara fulkrum dan daya. Sentiasa memerlukan daya yang lebih kecil daripada beban untuk mengangkat objek berat.',
          example: 'Kereta sorong, pemecah kekeras, pembuka penutup botol',
          accent: 'f2',
        },
        {
          id: 'tuas-3',
          label: 'Tuas Kelas Ketiga',
          labelEn: 'Third-Class Lever',
          role: 'Daya (D) di tengah',
          detail:
            'Daya berada di antara fulkrum dan beban. Memerlukan daya yang lebih besar tetapi memberi kelajuan dan julat gerakan yang luas.',
          example: 'Penyepit ais, penyapu, joran pancing, lengan manusia',
          accent: 'gold',
        },
        {
          id: 'momen-daya',
          label: 'Momen Daya (M = F × d)',
          labelEn: 'Moment of Force',
          role: 'Kesan putaran sesuatu daya',
          detail:
            'Momen daya bergantung kepada magnitud daya (N) dan jarak serenjang dari fulkrum (m). Dalam tuas seimbang: Beban × Jarak beban = Daya × Jarak daya.',
          example: 'Pemegang pintu dipasang jauh dari engsel',
          accent: 'f1',
        },
        {
          id: 'tekanan',
          label: 'Tekanan (P = F / A)',
          labelEn: 'Pressure (P = F / A)',
          role: 'Daya per unit luas permukaan',
          detail:
            'Luas permukaan sentuhan kecil menghasilkan tekanan tinggi (mata pisau tajam, paku). Luas permukaan besar mengurangkan tekanan (tayar traktor lebar, tapak kasut salji).',
          example: 'Unit SI tekanan ialah Pascal (Pa) atau N/m²',
          accent: 'danger',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-8-l1',
        title: 'Daya, Pengukuran & Daya Apungan',
        titleEn: 'Force, Measurement & Buoyant Force',
        analogy:
          'Menekan belon ke dalam baldi air terasa seperti ada tangan ghaib menolak belon naik semula ke permukaan. Itulah daya apungan yang menentang berat objek!',
        points: [
          'Daya ialah tarikan atau tolakan yang boleh mengubah bentuk, saiz, kelajuan, dan arah gerakan objek; diukur dengan neraca spring dalam unit Newton (N).',
          'Jenis daya utama: daya graviti, daya normal (tindak balas permukaan), daya geseran, daya elastik, dan daya apungan.',
          'Objek terapung apabila daya apungan sama dengan beratnya (ketumpatan objek < ketumpatan cecair); objek tenggelam apabila berat melebihi daya apungan.',
          'Garisan Plimsoll pada badan kapal menunjukkan had muatan selamat bagi perbezaan ketumpatan air laut (sejuk/masin lebih tumpat daripada air sungai tawar).',
        ],
        keyTerms: [
          {
            bm: 'Daya apungan',
            en: 'Buoyant force',
            meaning: 'Daya tujah ke atas yang bertindak ke atas objek yang tenggelam atau terapung dalam bendalir.',
          },
          {
            bm: 'Daya geseran',
            en: 'Frictional force',
            meaning: 'Daya yang menentang gerakan apabila dua permukaan bersentuhan.',
          },
        ],
        examTip:
          'Bezakan Jisim (kg, sentiasa tetap di mana-mana) dengan Berat (Newton, berubah mengikut tarikan graviti). Berat = Jisim × 10 N/kg di Bumi.',
      },
      {
        id: 'f2-8-l2',
        title: 'Sistem Tuas & Pengiraan Momen Daya',
        titleEn: 'Lever Systems & Moment of Force',
        analogy:
          'Bila guna sepana pendek untuk buka nat tayar kereta yang ketat, sangat susah. Tapi bila sambung paip besi supaya sepana jadi panjang, nat terus berpusing dengan mudah!',
        points: [
          'Tuas terdiri daripada 3 titik: Fulkrum (F, titik pusing), Beban (B, objek yang digerakkan), dan Daya (D, tarikan atau tolakan).',
          'Kelas tuas mengikut komponen di TENGAH: Kelas 1 (F di tengah: gunting), Kelas 2 (B di tengah: kereta sorong), Kelas 3 (D di tengah: penyepit ais).',
          'Momen daya (N m) = Daya (N) × Jarak serenjang dari fulkrum (m).',
          'Prinsip keseimbangan tuas: Beban × Jarak beban dari fulkrum = Daya × Jarak daya dari fulkrum.',
        ],
        keyTerms: [
          {
            bm: 'Fulkrum',
            en: 'Fulcrum',
            meaning: 'Titik tetap tempat palang tuas berputar.',
          },
          {
            bm: 'Momen daya',
            en: 'Moment of force',
            meaning: 'Kesan putaran yang dihasilkan oleh daya terhadap suatu pangsi atau fulkrum.',
          },
        ],
        examTip:
          'Dalam pengiraan momen daya (M = F × d), jika jarak diberi dalam cm, tukar kepada meter (bahagi 100) dahulu supaya unit jawapan ialah N m!',
      },
      {
        id: 'f2-8-l3',
        title: 'Tekanan Pepejal, Cecair & Tekanan Atmosfera',
        titleEn: 'Pressure in Solids, Liquids & Atmospheric Pressure',
        analogy:
          'Gajah yang berat boleh berjalan atas tanah lembut tanpa terbenam sebab tapak kakinya lebar (luas besar, tekanan kecil); tetapi tumit kasut tinggi boleh mencucuk tanah kerana luasnya sangat kecil!',
        points: [
          'Tekanan pepejal: P = F / A (Pascal, Pa = N/m²). Luas sentuhan kecil = tekanan besar (mata pisau, jarum); luas besar = tekanan kecil (tayar lebar, tali beg lebar).',
          'Tekanan gas terhasil apabila molekul gas yang bergerak bebas melanggar dinding bekas secara berterusan (meningkat apabila suhu atau bilangan molekul bertambah).',
          'Tekanan atmosfera (~101 325 Pa di aras laut) membolehkan penyedut minuman, picagari, penyangkut penyedut getah, dan sifon berfungsi apabila tekanan dalaman dikurangkan.',
          'Tekanan cecair meningkat mengikut KEDALAMAN; sebab itu dinding empangan dibina jauh lebih tebal di bahagian dasar untuk menahan tekanan air yang tinggi.',
        ],
        keyTerms: [
          {
            bm: 'Tekanan',
            en: 'Pressure',
            meaning: 'Daya yang bertindak secara serenjang ke atas seunit luas permukaan (P = F / A).',
          },
          {
            bm: 'Tekanan atmosfera',
            en: 'Atmospheric pressure',
            meaning: 'Tekanan yang dikenakan oleh berat lapisan udara atmosfera ke atas permukaan Bumi.',
          },
        ],
        examTip:
          'Apabila menerangkan cara penyedut minuman atau picagari menyedut air, wajib sebut: "tekanan di dalam menjadi lebih rendah berbanding tekanan atmosfera di luar yang menolak cecair masuk".',
      },
    ],
    examTraps: [
      {
        trap: 'Keliru menentukan kelas tuas bagi penyepit ais dan gunting.',
        fix: 'Lukis F, B, D di atas alat: Gunting ada skru (F) di tengah -> Kelas 1. Penyepit ais ditekan di tengah (D) -> Kelas 3.',
      },
      {
        trap: 'Mengatakan penyedut minuman menyedut air kerana "kuasa vakum menarik air ke atas".',
        fix: 'Udara di dalam penyedut disedut keluar menjadikan tekanannya rendah, lalu tekanan ATMOSFERA dari luar yang menolak permukaan air naik ke dalam penyedut.',
      },
    ],
    mnemonics: [
      {
        title: 'Susunan Tengah 3 Kelas Tuas',
        formula: '1-F | 2-B | 3-D (Fu-Be-Da)',
        meaning: 'Kelas 1: Fulkrum di tengah; Kelas 2: Beban di tengah; Kelas 3: Daya di tengah.',
      },
    ],
    questions: [
      {
        id: 'f2-8-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Sebuah kotak seberat 200 N mempunyai luas tapak 0.5 m² di atas lantai. Berapakah tekanan yang dikenakan oleh kotak tersebut ke atas lantai?',
        promptEn:
          'A box weighing 200 N has a base area of 0.5 m² on the floor. What is the pressure exerted by the box on the floor?',
        options: ['100 Pa', '200 Pa', '400 Pa', '1000 Pa'],
        correctIndex: 2,
        hint: 'Gunakan formula P = F / A.',
        explanation: 'Tekanan P = F / A = 200 N / 0.5 m² = 400 N/m² atau 400 Pa.',
      },
      {
        id: 'f2-8-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Alat manakah yang tergolong dalam tuas kelas kedua (beban berada di antara fulkrum dan daya)?',
        promptEn:
          'Which tool belongs to a second-class lever (load between fulcrum and effort)?',
        options: ['Gunting', 'Penyepit ais', 'Kereta sorong', 'Joran pancing'],
        correctIndex: 2,
        hint: 'Ingat kod Fu-Be-Da: Kelas 2 meletakkan Beban di tengah.',
        explanation:
          'Pada kereta sorong, roda ialah fulkrum di hadapan, muatan pasir ialah beban di tengah, dan tangan mengangkat daya di pemegang.',
      },
      {
        id: 'f2-8-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan situasi harian berikut dengan konsep daya atau tekanan yang terlibat.',
        promptEn: 'Match each daily situation with the concept of force or pressure involved.',
        matchingPairs: [
          { left: 'Mengasah pisau supaya lebih tajam', right: 'Mengecilkan luas permukaan untuk menambah tekanan' },
          { left: 'Dinding empangan lebih tebal di dasar', right: 'Tekanan cecair bertambah mengikut kedalaman' },
          { left: 'Penyedut getah melekat kuat pada cermin', right: 'Tekanan atmosfera luar lebih tinggi daripada dalam' },
        ],
        hint: 'Hubungkan luas permukaan dengan P = F/A dan kedalaman air dengan tekanan cecair.',
        explanation:
          'Pisau tajam mengecilkan luas sentuhan untuk tekanan tinggi; dasar empangan menahan tekanan air paling tinggi; penyedut getah ditekan oleh tekanan atmosfera luar.',
      },
      {
        id: 'f2-8-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang pekerja menggunakan sepana sepanjang 0.25 m untuk melonggarkan nat roda dengan daya 40 N, tetapi nat tidak bergerak. Jika dia memanjangkan sepana kepada 0.50 m dengan daya yang sama, berapakah momen daya baharu yang terhasil?',
        promptEn:
          'A worker uses a 0.25 m spanner with a 40 N force to loosen a wheel nut, but it does not move. If he extends the spanner to 0.50 m with the same force, what is the new moment of force?',
        options: ['10 N m', '20 N m', '40 N m', '80 N m'],
        correctIndex: 1,
        hint: 'Kira M = F × d menggunakan panjang baharu 0.50 m.',
        explanation:
          'Momen daya baharu = Daya × Jarak serenjang = 40 N × 0.50 m = 20 N m (dua kali ganda lebih besar daripada 10 N m sebelumnya).',
      },
      {
        id: 'f2-8-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah kapal kargo belayar dari sungai air tawar menuju ke laut air masin dengan membawa muatan penuh yang sama. Terangkan apa yang berlaku kepada paras tenggelam kapal itu berdasarkan ketumpatan dan daya apungan.',
        promptEn:
          'A cargo ship sails from a freshwater river into the salty sea carrying the same full load. Explain what happens to the ship depth level based on density and buoyant force.',
        keywords: ['air laut lebih tumpat/ketumpatan lebih tinggi', 'timbul lebih tinggi/kurang tenggelam', 'daya apungan'],
        modelAnswer:
          'Air laut lebih tumpat daripada air tawar kerana mengandungi garam terlarut. Oleh itu, air laut menghasilkan daya apungan yang mencukupi pada isi padu sesaran air yang lebih kecil, menyebabkan kapal timbul lebih tinggi sedikit di laut.',
        hint: 'Bandingkan ketumpatan air masin dengan air tawar dan kesannya terhadap aras tenggelam kapal.',
        explanation:
          'Air laut berketumpatan lebih tinggi daripada air sungai, jadi kapal memerlukan sesaran air lebih sedikit untuk mengimbangi beratnya dan akan terapung lebih tinggi.',
      },
    ],
  },
  {
    id: 'f2-9',
    form: 2,
    number: 9,
    title: 'Haba',
    titleEn: 'Heat',
    theme: 'Tema 3: Tenaga dan Kelestarian Hidup',
    summary:
      'Membezakan haba dan suhu, memahami tiga cara pengaliran haba (konduksi, perolakan, sinaran), kesan pengembangan dan pengecutan jirim, serta penyerapan dan pembebasan haba.',
    bigIdea:
      'Tenaga haba sentiasa mengalir daripada objek lebih panas ke objek lebih sejuk melalui konduksi, perolakan, atau sinaran sehingga mencapai keseimbangan terma.',
    analogyHook:
      'Memakai baju hitam di tengah panas terik Malaysia cepat berpeluh berbanding memakai baju putih. Baju gelap menyerap sinaran haba matahari, manakala baju putih memantulkannya!',
    labId: 'heat-transfer-lab',
    visualDiagram: {
      type: 'compare',
      title: 'Tiga Kaedah Pengaliran Haba',
      titleEn: 'Three Methods of Heat Transfer',
      subtitle: 'Klik setiap mod pengaliran haba untuk melihat medium, mekanisme, dan contoh harian.',
      nodes: [
        {
          id: 'konduksi',
          label: 'Konduksi',
          labelEn: 'Conduction',
          role: 'Berlaku dalam pepejal (bergetar & berlanggar)',
          detail:
            'Zarah pepejal bergetar lebih cepat apabila dipanaskan dan memindahkan tenaga kepada zarah jiran tanpa zarah berpindah tempat. Paling cepat dalam logam (konduktor).',
          example: 'Sudu logam menjadi panas dalam sup panas',
          accent: 'danger',
        },
        {
          id: 'perolakan',
          label: 'Perolakan',
          labelEn: 'Convection',
          role: 'Berlaku dalam bendalir (cecair & gas)',
          detail:
            'Bendalir panas mengembang, menjadi kurang tumpat dan naik ke atas; bendalir sejuk yang lebih tumpat turun ke bawah membentuk arus perolakan.',
          example: 'Bayu laut waktu siang, bayu darat waktu malam, penyaman udara di atas',
          accent: 'primary',
        },
        {
          id: 'sinaran',
          label: 'Sinaran',
          labelEn: 'Radiation',
          role: 'Boleh merambat melalui vakum',
          detail:
            'Pemindahan haba dalam bentuk gelombang elektromagnet tanpa memerlukan sebarang medium zarah. Bergerak pada kelajuan cahaya.',
          example: 'Haba Matahari sampai ke Bumi melalui angkasa vakum',
          accent: 'gold',
        },
        {
          id: 'pengembangan',
          label: 'Pengembangan & Pengecutan',
          labelEn: 'Expansion & Contraction',
          role: 'Jirim mengembang bila panas, mengecut bila sejuk',
          detail:
            'Zarah bergerak lebih laju dan menjauh apabila dipanaskan. Digunakan dalam jalur dwilogam termostat seterika, celah landasan kereta api, dan kabel elektrik kendur.',
          example: 'Celah antara rel kereta api elak rel bengkok',
          accent: 'f2',
        },
        {
          id: 'permukaan',
          label: 'Penyerap & Pembebas Haba',
          labelEn: 'Heat Absorber & Radiator',
          role: 'Gelap & kusam vs Putih & berkilat',
          detail:
            'Permukaan gelap dan kusam ialah penyerap serta pembebas haba yang baik. Permukaan putih dan berkilat memantulkan haba dengan baik.',
          example: 'Tangki minyak dicat putih berkilat; radiator enjin dicat hitam',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-9-l1',
        title: 'Haba vs Suhu & Pengaliran Haba',
        titleEn: 'Heat vs Temperature & Heat Transfer',
        analogy:
          'Secawan teh panas (80°C) suhunya tinggi, tetapi satu baldi air suam (45°C) menyimpan lebih banyak jumlah tenaga haba kerana jisim airnya jauh lebih besar!',
        points: [
          'Haba ialah satu bentuk tenaga (unit Joule, J) yang mengalir dari panas ke sejuk dan bergantung pada jenis bahan, jisim, dan suhu; Suhu ialah sukatan darjah kepanasan (unit °C atau Kelvin, K).',
          'Konduksi: pengaliran haba melalui pepejal dari zarah ke zarah (logam konduktor baik, kayu/plastik/udara ialah penebat haba).',
          'Perolakan: pengaliran haba dalam cecair dan gas melalui pergerakan bendalir panas naik dan bendalir sejuk turun (menyebabkan bayu laut pada waktu siang dan bayu darat pada waktu malam).',
          'Sinaran: pengaliran haba secara terus tanpa medium (boleh melalui ruang vakum seperti cahaya dan haba Matahari ke Bumi).',
        ],
        keyTerms: [
          {
            bm: 'Arus perolakan',
            en: 'Convection current',
            meaning: 'Edaran bendalir panas yang kurang tumpat naik ke atas dan bendalir sejuk yang lebih tumpat turun ke bawah.',
          },
          {
            bm: 'Penebat haba',
            en: 'Heat insulator',
            meaning: 'Bahan yang mengalirkan haba dengan sangat perlahan seperti plastik, kayu, gabus, dan udara terperangkap.',
          },
        ],
        examTip:
          'Untuk Bayu Laut (Siang): Darat cepat panas -> udara atas darat naik -> udara sejuk dari laut bertiup ke darat. Bayu Darat (Malam): Laut lambat sejuk (lebih panas) -> udara atas laut naik -> udara sejuk dari darat bertiup ke laut.',
      },
      {
        id: 'f2-9-l2',
        title: 'Keseimbangan Terma, Pengembangan & Pengecutan',
        titleEn: 'Thermal Equilibrium, Expansion & Contraction',
        analogy:
          'Jalur dwilogam dalam seterika macam dua kawan yang berlari laju berbeza: bila dipanaskan, loyang mengembang lebih banyak daripada besi lalu jalur itu melengkung dan memutuskan suis secara automatik.',
        points: [
          'Keseimbangan terma tercapai apabila dua objek bersentuhan mencapai suhu yang sama dan tiada pengaliran haba bersih berlaku.',
          'Pepejal, cecair, dan gas mengembang apabila dipanaskan (zarah bergetar lebih kuat dan jarak bertambah) dan mengecut apabila disejukkan.',
          'Aplikasi harian: kabel elektrik dipasang sedikit kendur supaya tidak putus ketika mengecut pada waktu malam sejuk; jambatan keluli dan landasan kereta api ada ruang pengembangan (penggelek & celah) supaya tidak melengkung pada hari panas.',
          'Penutup logam botol jem yang ketat mudah dibuka apabila direndam dalam air panas kerana logam mengembang lebih cepat daripada kaca.',
        ],
        keyTerms: [
          {
            bm: 'Keseimbangan terma',
            en: 'Thermal equilibrium',
            meaning: 'Keadaan apabila dua objek mempunyai suhu yang sama dan kadar pemindahan haba bersih adalah sifar.',
          },
          {
            bm: 'Jalur dwilogam',
            en: 'Bimetallic strip',
            meaning: 'Dua kepingan logam berbeza kadar pengembangan yang digabungkan untuk berfungsi sebagai suis automatik dalam termostat.',
          },
        ],
        examTip:
          'Dalam soalan jalur dwilogam (besi dan loyang/kuprum), sentiasa ingat: loyang/kuprum mengembang LEBIH BANYAK daripada besi apabila dipanaskan, jadi jalur melengkung ke arah besi.',
      },
      {
        id: 'f2-9-l3',
        title: 'Penyerapan, Pembebasan Haba & Bangunan Hijau',
        titleEn: 'Heat Absorption, Radiation & Green Buildings',
        analogy:
          'Termos air panas ibarat perisai tiga serangkai: penyumbat gabus halang konduksi dan perolakan, ruang vakum halang konduksi/perolakan keluar, dan dinding dalam berkilat memantulkan balik sinaran haba ke dalam air.',
        points: [
          'Permukaan GELAP dan KUSAM ialah penyerap haba terbaik dan pembebas haba terbaik (contoh: sirip penyejuk peti sejuk berwarna hitam).',
          'Permukaan PUTIH dan BERKILAT ialah pemantul haba terbaik tetapi penyerap dan pembebas haba yang lemah (contoh: pakaian angkasawan putih, tangki simpanan minyak putih).',
          'Kajian KPS: kelalang kon bercat hitam menunjukkan kenaikan suhu paling tinggi di bawah lampu, dan penurunan suhu paling cepat semasa menyejuk.',
          'Konsep Bangunan Hijau menggunakan bumbung memantul haba, tingkap berkaca berpenebat, dan tingkap atas untuk pengudaraan perolakan semula jadi bagi menjimatkan elektrik.',
        ],
        keyTerms: [
          {
            bm: 'Bangunan hijau',
            en: 'Green building',
            meaning: 'Reka bentuk bangunan mesra alam yang memaksimumkan cahaya semula jadi, pengudaraan, dan penebatan haba untuk menjimatkan tenaga.',
          },
          {
            bm: 'Kelalang vakum',
            en: 'Vacuum flask',
            meaning: 'Bekas yang mengekalkan suhu minuman dengan meminimumkan kehilangan haba melalui konduksi, perolakan, dan sinaran.',
          },
        ],
        examTip:
          'Ingat fakta penting: Bahan gelap/kusam BUKAN sahaja cepat panas apabila menyerap haba, ia juga CEPAT SEJUK apabila membebaskan haba!',
      },
    ],
    examTraps: [
      {
        trap: 'Mengatakan zarah pepejal menjadi lebih besar saiznya apabila logam dipanaskan.',
        fix: 'Saiz zarah TIDAK berubah; yang bertambah ialah tenaga kinetik dan jarak antara zarah ketika ia bergetar lebih kuat.',
      },
      {
        trap: 'Menyangka haba daripada unggun api atau Matahari sampai secara perolakan sahaja.',
        fix: 'Haba Matahari melalui angkasa vakum sampai secara SINARAN sahaja; dari tepi unggun api juga kebanyakannya sinaran kerana udara panas naik ke atas, bukan ke tepi.',
      },
    ],
    mnemonics: [
      {
        title: 'Bayu Laut vs Bayu Darat',
        formula: 'La-Si (Laut waktu Siang) | Da-Ma (Darat waktu Malam)',
        meaning: 'Siang: angin dari Laut ke darat (Bayu Laut). Malam: angin dari Darat ke laut (Bayu Darat).',
      },
    ],
    questions: [
      {
        id: 'f2-9-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Bagaimanakah tenaga haba daripada Matahari dapat sampai ke permukaan Bumi merentasi angkasa lepas yang vakum?',
        promptEn:
          'How does heat energy from the Sun reach the Earth surface across the vacuum of outer space?',
        options: ['Konduksi', 'Perolakan', 'Sinaran', 'Penyejatan'],
        correctIndex: 2,
        hint: 'Hanya satu kaedah pengaliran haba yang tidak memerlukan sebarang medium zarah.',
        explanation:
          'Sinaran memindahkan tenaga haba dalam bentuk gelombang elektromagnet yang boleh merambat melalui vakum tanpa medium.',
      },
      {
        id: 'f2-9-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Mengapakah penyaman udara (air-cond) sentiasa dipasang pada bahagian atas dinding bilik?',
        promptEn:
          'Why is an air conditioner always installed near the top of a room wall?',
        options: [
          'Udara sejuk kurang tumpat dan kekal di siling',
          'Udara sejuk lebih tumpat dan turun ke bawah menggantikan udara panas yang naik melalui perolakan',
          'Untuk membolehkan haba dialirkan secara konduksi melalui simen siling',
          'Supaya bilik hanya sejuk di bahagian bumbung sahaja',
        ],
        correctIndex: 1,
        hint: 'Fikirkan pergerakan arus perolakan antara udara sejuk (lebih tumpat) dengan udara panas (kurang tumpat).',
        explanation:
          'Udara sejuk yang keluar dari penyaman udara lebih tumpat lalu turun ke lantai, manakala udara panas yang kurang tumpat naik ke atas untuk disejukkan dalam kitaran perolakan.',
      },
      {
        id: 'f2-9-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap bahagian kelalang termos vakum dengan cara pengaliran haba yang dihalangnya.',
        promptEn: 'Match each part of a vacuum flask with the heat transfer method it prevents.',
        matchingPairs: [
          { left: 'Ruang vakum antara dinding kaca', right: 'Menghalang konduksi dan perolakan' },
          { left: 'Permukaan dalam kaca berkilat', right: 'Memantulkan haba untuk menghalang sinaran' },
          { left: 'Penyumbat gabus atau plastik', right: 'Penebat yang menghalang konduksi dan perolakan ke udara' },
        ],
        hint: 'Vakum tiada zarah; permukaan berkilat ialah pemantul sinaran yang baik.',
        explanation:
          'Ruang vakum menyekat konduksi/perolakan kerana tiada zarah, dinding perak berkilat mengurangkan sinaran, dan penutup gabus menyekat kehilangan haba ke atas.',
      },
      {
        id: 'f2-9-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Dua tin aluminium yang serupa diisi air panas 80°C: Tin P dicat hitam kusam manakala Tin Q dibalut kerajang aluminium berkilat. Selepas 15 minit, tin manakah yang mempunyai suhu air lebih rendah dan mengapa?',
        promptEn:
          'Two identical aluminium cans are filled with 80°C hot water: Can P is painted dull black while Can Q is wrapped in shiny aluminium foil. After 15 minutes, which can has a lower water temperature and why?',
        options: [
          'Tin P, kerana permukaan hitam kusam membebaskan haba lebih cepat',
          'Tin Q, kerana permukaan berkilat membebaskan haba paling cepat',
          'Tin P, kerana warna hitam memerangkap semua haba di dalam tin',
          'Kedua-duanya sama suhu kerana saiz tin serupa',
        ],
        correctIndex: 0,
        hint: 'Penyerap haba yang baik juga merupakan pembebas (pemancar) haba yang baik.',
        explanation:
          'Permukaan gelap dan kusam (Tin P) ialah pembebas haba yang jauh lebih cekap berbanding permukaan berkilat (Tin Q), maka air dalam Tin P menyejuk lebih cepat.',
      },
      {
        id: 'f2-9-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang jurutera mendapati kabel elektrik di antara tiang elektrik dipasang sedikit kendur dan bukan tegang lurus. Jelaskan tujuan pemasangan ini dari segi konsep fizik haba.',
        promptEn:
          'An engineer notices that overhead electric cables between poles are hung slightly slack rather than pulled tight. Explain the purpose of this based on heat physics.',
        keywords: ['mengecut/pengecutan', 'sejuk/malam', 'elak putus/tidak putus'],
        modelAnswer:
          'Kabel dipasang sedikit kendur untuk memberi ruang apabila kabel logam mengecut pada waktu malam atau cuaca sejuk. Jika dipasang terlalu tegang, pengecutan akan menghasilkan daya tarikan kuat sehingga kabel boleh terputus.',
        hint: 'Apakah yang berlaku kepada panjang kabel logam apabila suhu waktu malam turun menjadi sejuk?',
        explanation:
          'Logam mengecut apabila disejukkan; kelonggaran awal memastikan kabel tidak terputus akibat pengecutan pada waktu malam yang sejuk.',
      },
    ],
  },
  {
    id: 'f2-10',
    form: 2,
    number: 10,
    title: 'Gelombang Bunyi',
    titleEn: 'Sound Waves',
    theme: 'Tema 3: Tenaga dan Kelestarian Hidup',
    summary:
      'Mengkaji penghasilan dan pemindahan bunyi melalui medium berbeza, hubungan amplitud dengan kenyaringan serta frekuensi dengan kelangsingan, dan fenomena pantulan serta Kesan Doppler.',
    bigIdea:
      'Bunyi ialah gelombang mekanikal daripada getaran zarah yang wajib mempunyai medium; kekuatan dan ketinggian nada bunyi dikawal oleh amplitud dan frekuensi.',
    analogyHook:
      'Gelombang bunyi macam barisan domino atau ombak di stadium: bila seorang bangun dan duduk (bergetar), jiran di sebelah ikut bergerak memindahkan tenaga ke seluruh barisan. Kalau tiada orang (vakum), ombak tidak dapat bergerak!',
    labId: 'sound-wave',
    visualDiagram: {
      type: 'parts',
      title: 'Anatomi Gelombang Bunyi & Ciri Pendengaran',
      titleEn: 'Sound Wave Anatomy & Hearing Properties',
      subtitle: 'Klik setiap elemen untuk melihat hubungan getaran dengan apa yang kita dengar.',
      nodes: [
        {
          id: 'medium-bunyi',
          label: 'Medium Pemindahan',
          labelEn: 'Propagation Medium',
          role: 'Pepejal > Cecair > Gas (Tiada dalam Vakum)',
          detail:
            'Bunyi bergerak paling laju dalam pepejal (~5000 m/s dalam keluli) kerana zarahnya sangat rapat, diikuti cecair (~1500 m/s), dan paling perlahan dalam udara (~340 m/s).',
          example: 'Angkasawan di angkasa lepas guna radio, bukan jeritan',
          accent: 'primary',
        },
        {
          id: 'amplitud',
          label: 'Amplitud -> Kenyaringan',
          labelEn: 'Amplitude -> Loudness',
          role: 'Tinggi puncak gelombang',
          detail:
            'Semakin besar amplitud getaran, semakin kuat atau nyaring bunyi yang terhasil (unit kenyaringan: desibel, dB). Frekuensi kekal sama jika nada sama.',
          example: 'Memukul gendang dengan kuat menghasilkan amplitud besar',
          accent: 'gold',
        },
        {
          id: 'frekuensi',
          label: 'Frekuensi -> Kelangsingan',
          labelEn: 'Frequency -> Pitch',
          role: 'Bilangan gelombang lengkap per saat (Hz)',
          detail:
            'Semakin tinggi frekuensi (gelombang lebih rapat pada skrin OSK), semakin tinggi kelangsingan atau nyaring nada bunyi.',
          example: 'Suara wisel berfrekuensi tinggi vs bunyi guruh frekuensi rendah',
          accent: 'f2',
        },
        {
          id: 'pantulan-gema',
          label: 'Pantulan & Penyerapan',
          labelEn: 'Reflection & Absorption',
          role: 'Permukaan keras vs lembut',
          detail:
            'Permukaan keras, rata, dan licin memantulkan bunyi menghasilkan gema (aplikasi SONAR). Permukaan lembut dan berliang seperti karpet serta langsir menyerap bunyi untuk kurangkan gema di pawagam.',
          example: 'Gema di dalam gua atau dewan kosong',
          accent: 'f1',
        },
        {
          id: 'ultrabunyi-doppler',
          label: 'Had Pendengaran & Doppler',
          labelEn: 'Hearing Limit & Doppler Effect',
          role: '20 Hz - 20 000 Hz & sumber bergerak',
          detail:
            'Manusia mendengar 20 Hz hingga 20 000 Hz. Di atas 20 000 Hz ialah ultrabunyi (kelawar, imbasan bayi). Kesan Doppler menyebabkan bunyi siren terdengar lebih langsing ketika mendekati dan lebih rendah apabila menjauhi.',
          example: 'Siren ambulans berubah nada ketika melintas',
          accent: 'danger',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-10-l1',
        title: 'Penghasilan, Medium & Pantulan Bunyi',
        titleEn: 'Production, Medium & Reflection of Sound',
        analogy:
          'Dalam eksperimen loceng elektrik di dalam serkup kaca yang dipam keluar udaranya, bunyi loceng semakin perlahan dan hilang terus bila jadi vakum walaupun pengetuk masih dilihat bergetar!',
        points: [
          'Bunyi dihasilkan oleh objek yang bergetar (contoh: peti suara manusia, tali gitar, tala bunyi) dan memindahkan tenaga melalui getaran zarah medium.',
          'Kelajuan bunyi mengikut susunan: Pepejal (paling laju) > Cecair > Gas (paling perlahan); bunyi TIDAK boleh merambat dalam vakum.',
          'Pantulan bunyi pada permukaan keras dan licin menghasilkan gema; berguna dalam SONAR untuk mengesan kedalaman laut dan kawanan ikan.',
          'Bahan lembut dan berliang seperti permaidani, langsir tebal, dan papan busa menyerap bunyi bagi mengurangkan gema di studio rakaman atau dewan kuliah.',
        ],
        keyTerms: [
          {
            bm: 'Gema',
            en: 'Echo',
            meaning: 'Bunyi pantulan yang kedengaran jelas selepas bunyi asal dipantulkan oleh permukaan keras yang jauh.',
          },
          {
            bm: 'SONAR',
            en: 'SONAR',
            meaning: 'Teknik navigasi dan pengukuran kedalaman laut menggunakan pantulan gelombang ultrabunyi.',
          },
        ],
        examTip:
          'Dalam pengiraan kedalaman laut guna SONAR (d = v × t / 2), jangan lupa BAHAGI 2 kerana masa t yang dicatat adalah untuk gelombang pergi DAN balik!',
      },
      {
        id: 'f2-10-l2',
        title: 'Kenyaringan (Amplitud) & Kelangsingan (Frekuensi)',
        titleEn: 'Loudness (Amplitude) & Pitch (Frequency)',
        analogy:
          'Bayangkan tali gitar: memetik tali kuat-kuat membuatkan tali berayun lebar (Amplitud besar = bunyi Kuat). Menekan fret supaya tali lebih pendek membuatkannya bergetar sangat pantas (Frekuensi tinggi = bunyi Langsing/Tinggi).',
        points: [
          'Amplitud ialah sesaran maksimum zarah daripada kedudukan keseimbangan; semakin besar amplitud, semakin NYARING (kuat) bunyi.',
          'Frekuensi ialah bilangan getaran lengkap dalam satu saat (unit Hertz, Hz); semakin tinggi frekuensi, semakin LANGSING (tinggi nada) bunyi.',
          'Pada skrin Osiloskop Sinar Katod (OSK): ketinggian puncak gelombang mewakili amplitud, manakala bilangan puncak/kerapatan gelombang dalam masa tertentu mewakili frekuensi.',
          'Tali nipis, pendek, dan tegang menghasilkan frekuensi tinggi (bunyi langsing); tali tebal, panjang, dan kendur menghasilkan bunyi bernada rendah.',
        ],
        keyTerms: [
          {
            bm: 'Amplitud',
            en: 'Amplitude',
            meaning: 'Ketinggian maksimum gelombang dari garis keseimbangan yang menentukan kenyaringan bunyi.',
          },
          {
            bm: 'Frekuensi',
            en: 'Frequency',
            meaning: 'Bilangan ayunan lengkap sesaat dalam unit Hertz (Hz) yang menentukan kelangsingan bunyi.',
          },
        ],
        examTip:
          'Kaitkan terus dua pasangan ini dalam jawapan peperiksaan: Amplitud -> Kenyaringan (kuat/perlahan); Frekuensi -> Kelangsingan (tinggi/rendah nada).',
      },
      {
        id: 'f2-10-l3',
        title: 'Had Pendengaran, Ultrabunyi & Kesan Doppler',
        titleEn: 'Hearing Limit, Ultrasound & Doppler Effect',
        analogy:
          'Pernah dengar bunyi ambulans "NIII-NUUU" bertukar nada bila melintas depan kita? Masa datang dekat, gelombang bunyi termampat (frekuensi tinggi); bila sudah lepas, gelombang meregang (frekuensi rendah). Itulah Kesan Doppler!',
        points: [
          'Julat pendengaran manusia ialah antara 20 Hz hingga 20 000 Hz dan julat atas berkurangan apabila usia meningkat.',
          'Gelombang bunyi melebihi 20 000 Hz dipanggil ultrabunyi; digunakan oleh kelawar untuk navigasi gelap, ikan lumba-lumba, serta bidang perubatan untuk mengimbas janin dalam rahim dan memecahkan batu karang.',
          'Kesan Doppler ialah perubahan frekuensi ketara yang didengar apabila wujud gerakan relatif antara sumber bunyi dengan pendengar.',
          'Alat bantu pendengaran dan stetoskop digunakan untuk mengatasi had keupayaan pendengaran manusia.',
        ],
        keyTerms: [
          {
            bm: 'Ultrabunyi',
            en: 'Ultrasound',
            meaning: 'Gelombang bunyi berfrekuensi lebih tinggi daripada 20 000 Hz yang tidak dapat didengari manusia.',
          },
          {
            bm: 'Kesan Doppler',
            en: 'Doppler effect',
            meaning: 'Perubahan kelangsingan (frekuensi ketara) bunyi akibat pergerakan relatif antara sumber bunyi dan pemerhati.',
          },
        ],
        examTip:
          'Semasa sumber bunyi mendekati pemerhati, panjang gelombang menjadi lebih pendek dan frekuensi ketara meningkat (bunyi kedengaran lebih langsing).',
      },
    ],
    examTraps: [
      {
        trap: 'Keliru antara bunyi kuat (amplitud) dengan bunyi langsing/nada tinggi (frekuensi) pada graf OSK.',
        fix: 'Tinggi gelombang = Kenyaringan (Amplitud). Rapat gelombang = Kelangsingan (Frekuensi). Gelombang rendah tetapi rapat bermakna bunyi perlahan tetapi bernada langsing!',
      },
      {
        trap: 'Lupa membahagi dua dalam pengiraan jarak pantulan bunyi gema atau SONAR.',
        fix: 'Masa t ialah masa pergi dan pantul balik, jadi Jarak = (Laju × Masa) / 2.',
      },
    ],
    mnemonics: [
      {
        title: 'Graf Gelombang Bunyi OSK',
        formula: 'Am-Kuat (Tinggi) | Frek-Lang (Rapat)',
        meaning: 'Amplitud menentukan Kekuatan bunyi (ketinggian gelombang); Frekuensi menentukan Kelangsingan (kerapatan gelombang).',
      },
    ],
    questions: [
      {
        id: 'f2-10-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Antara medium berikut, dalam medium manakah gelombang bunyi merambat paling LAJU?',
        promptEn:
          'In which of the following media do sound waves travel the FASTEST?',
        options: ['Udara kering', 'Air laut', 'Batang besi', 'Ruang vakum'],
        correctIndex: 2,
        hint: 'Zarah yang tersusun paling rapat memindahkan getaran bunyi paling pantas.',
        explanation:
          'Bunyi merambat paling laju dalam pepejal (batang besi) kerana zarah-zarahnya tersusun sangat rapat untuk memindahkan getaran dengan cepat.',
      },
      {
        id: 'f2-10-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Apakah ciri gelombang bunyi yang perlu ditingkatkan untuk menghasilkan bunyi yang lebih NYARING (kuat) tanpa mengubah kelangsingannya?',
        promptEn:
          'Which property of a sound wave needs to be increased to produce a LOUDER sound without changing its pitch?',
        options: ['Frekuensi', 'Amplitud', 'Panjang gelombang', 'Kelajuan bunyi'],
        correctIndex: 1,
        hint: 'Ingat kod Am-Kuat, Frek-Lang.',
        explanation:
          'Kenyaringan bunyi bergantung secara langsung kepada amplitud gelombang. Frekuensi yang tetap mengekalkan kelangsingan yang sama.',
      },
      {
        id: 'f2-10-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan fenomena atau ciri gelombang bunyi berikut dengan penerangan yang tepat.',
        promptEn: 'Match each sound wave phenomenon or property with its accurate description.',
        matchingPairs: [
          { left: 'Julat pendengaran manusia', right: '20 Hz hingga 20 000 Hz' },
          { left: 'Kesan Doppler', right: 'Nada siren berubah apabila ambulans mendekati dan menjauhi' },
          { left: 'Penyerap bunyi di pawagam', right: 'Langsir tebal dan karpet mengurangkan gema' },
        ],
        hint: 'Ultrabunyi melebihi 20 000 Hz tidak termasuk dalam julat pendengaran manusia.',
        explanation:
          'Julat pendengaran manusia ialah 20-20 000 Hz, Kesan Doppler menerangkan perubahan nada objek bergerak, dan bahan berliang menyerap bunyi bagi mengelakkan gema.',
      },
      {
        id: 'f2-10-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah kapal penyelidik memancarkan isyarat ultrabunyi ke dasar laut. Isyarat pantulan diterima semula selepas 4 saat. Jika laju bunyi dalam air laut ialah 1500 m/s, berapakah kedalaman dasar laut tersebut?',
        promptEn:
          'A research ship transmits an ultrasound signal to the seabed. The reflected echo is received after 4 seconds. If the speed of sound in seawater is 1500 m/s, what is the depth of the seabed?',
        options: ['1500 m', '3000 m', '6000 m', '12000 m'],
        correctIndex: 1,
        hint: 'Masa 4 saat ialah masa gelombang pergi ke dasar DAN pantul balik ke kapal.',
        explanation:
          'Kedalaman laut = (Laju × Masa) / 2 = (1500 m/s × 4 s) / 2 = 6000 / 2 = 3000 m.',
      },
      {
        id: 'f2-10-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah dewan kuliah baharu mempunyai dinding konkrit licin dan lantai jubin kosong sehingga menyebabkan bunyi pensyarah bergema kuat. Cadangkan dua pengubahsuaian bahan pada dewan itu dan jelaskan kesannya.',
        promptEn:
          'A new lecture hall has smooth concrete walls and bare tiled floors causing strong echoes. Suggest two material modifications to the hall and explain their effect.',
        keywords: ['permaidani/karpet/langsir/papan lembut/span', 'menyerap bunyi', 'mengurangkan pantulan/mengurangkan gema'],
        modelAnswer:
          'Pasangkan permaidani di lantai serta langsir tebal atau panel akustik berliang pada dinding. Permukaan lembut dan berliang ini menyerap gelombang bunyi lalu mengurangkan pantulan bunyi dan gema.',
        hint: 'Namakan dua bahan lembut/berliang dan nyatakan fungsinya terhadap gelombang bunyi.',
        explanation:
          'Permukaan lembut dan berliang seperti karpet, langsir tebal, dan papan akustik berkesan menyerap bunyi dan mengurangkan gema.',
      },
    ],
  },
  {
    id: 'f2-11',
    form: 2,
    number: 11,
    title: 'Bintang dan Galaksi dalam Alam Semesta',
    titleEn: 'Stars and Galaxies in the Universe',
    theme: 'Tema 4: Penerokaan Bumi dan Angkasa Lepas',
    summary:
      'Mengenali jenis galaksi termasuk Bima Sakti, kitar hidup bintang daripada nebula hingga kerdil putih atau lohong hitam, serta pengelasan bintang mengikut suhu, warna, dan saiz.',
    bigIdea:
      'Bintang lahir daripada awan nebula, bersinar melalui tindak balas pelakuran nuklear, dan mengakhiri riwayat mengikut jisim asalnya.',
    analogyHook:
      'Kitar hidup bintang macam unggun api: saiz kayu api menentukan pengakhirannya. Bintang sederhana seperti Matahari padam perlahan menjadi bara kecil (Kerdil Putih), manakala bintang raksasa meletup hebat seperti bunga api raksasa (Supernova)!',
    visualDiagram: {
      type: 'cycle',
      title: 'Kitar Hidup Bintang Berdasarkan Saiz',
      titleEn: 'Life Cycle of Stars by Mass',
      subtitle: 'Klik setiap peringkat daripada kelahiran nebula hingga pengakhiran bintang.',
      nodes: [
        {
          id: 'nebula',
          label: 'Nebula',
          labelEn: 'Nebula',
          role: 'Tapak semaian bintang',
          detail:
            'Awan besar gas hidrogen dan debu angkasa yang ditarik memadat oleh daya graviti hingga teras menjadi sangat panas dan mencetuskan pelakuran nuklear.',
          example: 'Nebula Orion',
          accent: 'primary',
        },
        {
          id: 'bintang-sederhana',
          label: 'Bintang Sederhana (Matahari)',
          labelEn: 'Medium Star (Sun)',
          role: 'Laluan 1: Bintang bersaiz sederhana',
          detail:
            'Apabila hidrogen habis, bintang mengembang menjadi Raksasa Merah, melepaskan lapisan gas menjadi Nebula Planet, dan akhirnya mengecut menjadi Kerdil Putih.',
          example: 'Matahari -> Raksasa Merah -> Kerdil Putih',
          accent: 'gold',
        },
        {
          id: 'bintang-besar',
          label: 'Bintang Besar & Superbesar',
          labelEn: 'Massive & Supermassive Star',
          role: 'Laluan 2: Bintang berjisim sangat besar',
          detail:
            'Mengembang menjadi Super Raksasa Merah sebelum meletup secara dahsyat yang dipanggil Supernova.',
          example: 'Betelgeuse',
          accent: 'danger',
        },
        {
          id: 'neutron-lohong',
          label: 'Bintang Neutron / Lohong Hitam',
          labelEn: 'Neutron Star / Black Hole',
          role: 'Teras peninggalan selepas Supernova',
          detail:
            'Bintang besar meninggalkan Bintang Neutron yang sangat tumpat; bintang superbesar runtuh menjadi Lohong Hitam dengan graviti amat kuat sehingga cahaya pun tidak dapat terlepas.',
          example: 'Sagittarius A* di pusat Bima Sakti',
          accent: 'f3',
        },
        {
          id: 'bima-sakti',
          label: 'Galaksi Bima Sakti',
          labelEn: 'Milky Way Galaxy',
          role: 'Galaksi berpilin rumah kita',
          detail:
            'Mengandungi berbilion-bilion bintang. Sistem Suria terletak pada salah satu lengan berpilin di pinggir galaksi, bukan di pusatnya.',
          example: 'Jenis galaksi lain: Elips dan Tidak Seragam',
          accent: 'f2',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-11-l1',
        title: 'Jenis Galaksi & Kedudukan Sistem Suria',
        titleEn: 'Types of Galaxies & Solar System Location',
        analogy:
          'Galaksi Bima Sakti ibarat roda bunga api berpusing gergasi (berpilin) dengan berbilion titik cahaya, dan Sistem Suria kita hanyalah satu titik kecil di bahagian lengan luarnya.',
        points: [
          'Galaksi ialah himpunan jutaan hingga bilion bintang bersama gas, debu, dan jasad angkasa yang terikat oleh daya graviti.',
          'Tiga bentuk utama galaksi: Galaksi Berpilin (contoh: Bima Sakti, Andromeda), Galaksi Elips (berbentuk bujur dan mengandungi banyak bintang tua), dan Galaksi Tidak Seragam (bentuk tidak menentu, contoh: Awan Magellan Besar).',
          'Sistem Suria kita berada di salah satu lengan berpilin Galaksi Bima Sakti, kira-kira dua pertiga jarak dari pusat galaksi.',
          'Semua galaksi terus menjauhi antara satu sama lain menandakan alam semesta sedang mengembang.',
        ],
        keyTerms: [
          {
            bm: 'Galaksi berpilin',
            en: 'Spiral galaxy',
            meaning: 'Galaksi berbentuk cakera dengan lengan-lengan berpilin yang memancar keluar dari teras tengah, seperti Bima Sakti.',
          },
          {
            bm: 'Bima Sakti',
            en: 'Milky Way',
            meaning: 'Galaksi berpilin yang menempatkan Matahari dan seluruh Sistem Suria kita.',
          },
        ],
        examTip:
          'Soalan kerap menguji lokasi Sistem Suria: ia terletak di LENGAN BERPILIN Galaksi Bima Sakti, BUKAN di pusat galaksi!',
      },
      {
        id: 'f2-11-l2',
        title: 'Kelahiran & Kematian Bintang',
        titleEn: 'Birth & Death of Stars',
        analogy:
          'Pelakuran nuklear di teras bintang macam dapur tenaga yang membakar gas hidrogen menjadi helium. Bila bahan api habis, bintang tidak lagi stabil lalu mengembang dan mati.',
        points: [
          'Bintang terbentuk daripada nebula (awan gas hidrogen dan debu) yang dimampatkan oleh daya graviti sehingga suhu teras sangat tinggi dan berlaku pelakuran nuklear.',
          'Laluan bintang bersaiz sederhana (seperti Matahari): Nebula -> Bintang sederhana -> Raksasa merah -> Kerdil putih.',
          'Laluan bintang besar: Nebula -> Bintang besar -> Super raksasa merah -> Supernova -> Bintang neutron.',
          'Laluan bintang superbesar: Nebula -> Bintang superbesar -> Super raksasa merah -> Supernova -> Lohong hitam.',
        ],
        keyTerms: [
          {
            bm: 'Nebula',
            en: 'Nebula',
            meaning: 'Awan raksasa yang terdiri daripada debu dan gas hidrogen serta helium tempat lahirnya bintang baharu.',
          },
          {
            bm: 'Supernova',
            en: 'Supernova',
            meaning: 'Letupan amat kuat yang berlaku pada akhir hayat bintang berjisim besar atau superbesar.',
          },
        ],
        examTip:
          'Hanya bintang BESAR dan SUPERBESAR yang mengalami letupan SUPERNOVA; bintang bersaiz sederhana seperti Matahari berakhir sebagai Kerdil Putih tanpa meletup sebagai supernova.',
      },
      {
        id: 'f2-11-l3',
        title: 'Ciri Pengelasan Bintang: Warna, Suhu & Kecerahan',
        titleEn: 'Star Classification: Colour, Temperature & Brightness',
        analogy:
          'Perhatikan nyalaan api penunu Bunsen di makmal: api kuning lebih sejuk dan kurang tenaga, manakala api biru jauh lebih panas. Sama seperti warna bintang di langit!',
        points: [
          'Warna bintang ditentukan secara langsung oleh suhu permukaannya.',
          'Urutan suhu dari PALING PANAS ke PALING SEJUK: Biru (> 25 000 K) > Putih-biru > Putih > Kuning-putih > Kuning (Matahari ~6000 K) > Jingga > Merah (< 3500 K).',
          'Saiz relatif bintang dari kecil ke besar: Kerdil -> Sederhana (Matahari) -> Raksasa -> Super raksasa.',
          'Kecerahan sesuatu bintang yang kelihatan dari Bumi bergantung pada suhu permukaan, saiz bintang, dan jaraknya dari Bumi.',
        ],
        keyTerms: [
          {
            bm: 'Pelakuran nuklear',
            en: 'Nuclear fusion',
            meaning: 'Tindak balas penggabungan nukleus hidrogen menjadi helium di teras bintang yang membebaskan tenaga haba dan cahaya amat besar.',
          },
          {
            bm: 'Lohong hitam',
            en: 'Black hole',
            meaning: 'Objek berketumpatan infiniti dengan tarikan graviti sangat kuat sehingga cahaya tidak dapat melepaskannya.',
          },
        ],
        examTip:
          'Awas perangkap logik harian: dalam kehidupan biasa kita anggap merah itu panas dan biru itu sejuk, tetapi dalam Sains/Bintang, BIRU paling panas dan MERAH paling sejuk!',
      },
    ],
    examTraps: [
      {
        trap: 'Menganggap bintang berwarna merah paling panas kerana api biasa berwarna merah-jingga.',
        fix: 'Bintang BIRU mempunyai suhu permukaan paling tinggi (>25 000 K), manakala bintang MERAH paling sejuk (<3500 K).',
      },
      {
        trap: 'Menulis bahawa Matahari akan berakhir menjadi Lohong Hitam.',
        fix: 'Matahari ialah bintang bersaiz sederhana, jadi ia akan menjadi Raksasa Merah dan berakhir sebagai KERDIL PUTIH.',
      },
    ],
    mnemonics: [
      {
        title: 'Suhu Bintang (Panas ke Sejuk)',
        formula: 'Bi-Pu-Ku-Ji-Me',
        meaning: 'Biru (paling panas) -> Putih -> Kuning (Matahari) -> Jingga -> Merah (paling sejuk).',
      },
    ],
    questions: [
      {
        id: 'f2-11-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Apakah bentuk galaksi Bima Sakti yang menempatkan Sistem Suria kita?',
        promptEn:
          'What is the shape of the Milky Way galaxy that houses our Solar System?',
        options: ['Galaksi elips', 'Galaksi berpilin', 'Galaksi tidak seragam', 'Galaksi sfera'],
        correctIndex: 1,
        hint: 'Galaksi ini mempunyai teras tengah dan lengan-lengan melengkung seperti pusaran.',
        explanation:
          'Bima Sakti ialah galaksi berpilin (spiral galaxy), dan Sistem Suria kita terletak pada salah satu lengan berpilinnya.',
      },
      {
        id: 'f2-11-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Bintang manakah yang mempunyai suhu permukaan paling tinggi berdasarkan warnanya?',
        promptEn:
          'Which star has the highest surface temperature based on its colour?',
        options: [
          'Bintang berwarna merah (Betelgeuse)',
          'Bintang berwarna jingga (Aldebaran)',
          'Bintang berwarna kuning (Matahari)',
          'Bintang berwarna biru (Rigel)',
        ],
        correctIndex: 3,
        hint: 'Ingat urutan Bi-Pu-Ku-Ji-Me dari paling panas ke paling sejuk.',
        explanation:
          'Bintang biru (Rigel) mempunyai suhu permukaan paling tinggi (>25 000 K) berbanding kuning (~6000 K) dan merah (<3500 K).',
      },
      {
        id: 'f2-11-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan peringkat dalam kitar hidup bintang dengan penerangannya yang betul.',
        promptEn: 'Match each stage in a star life cycle with its correct description.',
        matchingPairs: [
          { left: 'Nebula', right: 'Awan gas hidrogen dan debu tempat bintang terbentuk' },
          { left: 'Kerdil putih', right: 'Peringkat akhir bagi bintang bersaiz sederhana seperti Matahari' },
          { left: 'Supernova', right: 'Letupan dahsyat pada akhir hayat bintang berjisim besar' },
        ],
        hint: 'Bintang sederhana tidak meletup sebagai supernova.',
        explanation:
          'Bintang lahir daripada nebula; bintang sederhana menjadi kerdil putih manakala bintang besar meletup sebagai supernova.',
      },
      {
        id: 'f2-11-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Bintang X mempunyai saiz 30 kali ganda lebih besar daripada Matahari. Apakah peringkat akhir yang paling mungkin terhasil selepas Bintang X mengalami letupan supernova?',
        promptEn:
          'Star X is 30 times more massive than the Sun. What final stage is most likely formed after Star X undergoes a supernova explosion?',
        options: ['Nebula planet', 'Kerdil putih', 'Lohong hitam', 'Raksasa merah'],
        correctIndex: 2,
        hint: 'Bintang yang amat besar (superbesar) runtuh dengan graviti melampau selepas supernova.',
        explanation:
          'Bintang superbesar selepas meletup sebagai supernova akan runtuh menjadi lohong hitam yang mempunyai tarikan graviti amat kuat.',
      },
      {
        id: 'f2-11-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Bintang Sirius kelihatan sangat terang dari Bumi berbanding bintang Rigel walaupun Rigel sebenarnya jauh lebih besar dan lebih panas. Terangkan mengapa.',
        promptEn:
          'Star Sirius appears brighter from Earth than Rigel even though Rigel is actually much larger and hotter. Explain why.',
        keywords: ['jarak', 'lebih dekat/hampir dengan Bumi', 'lebih jauh'],
        modelAnswer:
          'Kecerahan ketara sesuatu bintang bergantung pada saiz, suhu, dan jaraknya dari Bumi. Bintang Sirius kelihatan lebih terang kerana jaraknya jauh lebih dekat dengan Bumi berbanding bintang Rigel.',
        hint: 'Selain saiz dan suhu, apakah faktor ketiga yang mempengaruhi kecerahan bintang yang dilihat dari Bumi?',
        explanation:
          'Walaupun Rigel lebih panas dan besar, kedudukannya sangat jauh dari Bumi menyebabkan cahayanya sampai lebih malap berbanding Sirius yang lebih dekat.',
      },
    ],
  },
  {
    id: 'f2-12',
    form: 2,
    number: 12,
    title: 'Sistem Suria',
    titleEn: 'The Solar System',
    theme: 'Tema 4: Penerokaan Bumi dan Angkasa Lepas',
    summary:
      'Mengenal pasti urutan 8 planet, pengiraan jarak menggunakan Unit Astronomi (AU) dan Tahun Cahaya (ly), ciri istimewa setiap planet, serta keunikan Bumi menyokong hidupan.',
    bigIdea:
      'Setiap planet dalam Sistem Suria mempunyai suhu, atmosfera, dan tempoh orbit berbeza mengikut jaraknya dari Matahari; Bumi berada di zon ideal yang membenarkan air kekal sebagai cecair.',
    analogyHook:
      'Sistem Suria macam lapan orang pelari mengelilingi unggun api (Matahari). Pelari paling dekat berlari sangat pantas dan paling panas; pelari paling jauh pula mengambil masa bertahun-tahun untuk habis satu pusingan dan hampir beku!',
    visualDiagram: {
      type: 'scale',
      title: 'Zon & Ciri Planet dalam Sistem Suria',
      titleEn: 'Zones & Planet Features in the Solar System',
      subtitle: 'Klik setiap kumpulan planet atau unit ukuran untuk menguasai fakta UASA.',
      nodes: [
        {
          id: 'unit-jarak',
          label: 'Unit Astronomi (AU) & Tahun Cahaya',
          labelEn: 'Astronomical Unit & Light Year',
          role: 'Skala jarak angkasa',
          detail:
            '1 AU ialah jarak purata antara Bumi dengan Matahari (~150 juta km / 1.5 × 10^8 km). 1 Tahun Cahaya (ly) ialah jarak yang dilalui cahaya dalam masa setahun (~9.5 × 10^12 km).',
          example: 'Utarid: 0.39 AU; Bumi: 1.0 AU; Neptun: 30.1 AU',
          accent: 'gold',
        },
        {
          id: 'planet-batuan',
          label: 'Planet Dalaman (Utarid, Zuhrah, Bumi, Marikh)',
          labelEn: 'Inner Rocky Planets',
          role: 'Permukaan berbatu & saiz kecil',
          detail:
            'Utarid paling kecil dan hampir dengan Matahari. Zuhrah paling panas kerana kesan rumah hijau CO2 dan berputar ikut arah jam. Marikh dikenali sebagai Planet Merah kerana oksida besi.',
          example: 'Semua planet dalaman berpermukaan pepejal',
          accent: 'danger',
        },
        {
          id: 'bumi-unik',
          label: 'Bumi (Zon Boleh Didiami)',
          labelEn: 'Earth (Habitable Zone)',
          role: 'Satu-satunya planet diketahui ada hidupan',
          detail:
            'Mempunyai suhu sederhana, air dalam 3 keadaan jirim, atmosfera beroksigen dengan lapisan ozon, dan medan magnet yang melindungi daripada angin suria.',
          example: 'Jarak tepat 1.0 AU dari Matahari',
          accent: 'f2',
        },
        {
          id: 'gergasi-gas',
          label: 'Musytari & Zuhal (Gergasi Gas)',
          labelEn: 'Jupiter & Saturn (Gas Giants)',
          role: 'Planet terbesar & bergelang',
          detail:
            'Terdiri terutamanya daripada gas hidrogen dan helium. Musytari ialah planet terbesar dengan Tompok Merah Besar; Zuhal mempunyai sistem gelang ais dan batu yang paling jelas.',
          example: 'Tiada permukaan pepejal untuk berpijak',
          accent: 'primary',
        },
        {
          id: 'gergasi-ais',
          label: 'Uranus & Neptun (Gergasi Ais)',
          labelEn: 'Uranus & Neptune (Ice Giants)',
          role: 'Planet terluar yang sangat sejuk',
          detail:
            'Uranus unik kerana berputar mengiring hampir selari dengan satah orbitnya (dan arah jam). Neptun paling jauh dari Matahari dengan angin ribut terpantas dan orbit paling lama (~165 tahun Bumi).',
          example: 'Warna kebiruan akibat gas metana',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-12-l1',
        title: 'Urutan Planet & Skala Jarak Angkasa (AU & ly)',
        titleEn: 'Planet Order & Space Distance Units (AU & ly)',
        analogy:
          'Mengukur jarak planet dengan kilometer macam mengukur jarak Kuala Lumpur ke London menggunakan milimeter! Jadi ahli astronomi guna Unit Astronomi (AU) untuk Sistem Suria dan Tahun Cahaya (ly) untuk bintang jauh.',
        points: [
          'Urutan 8 planet dari Matahari: Utarid, Zuhrah, Bumi, Marikh, Musytari, Zuhal, Uranus, Neptun.',
          '1 Unit Astronomi (AU) = jarak purata Bumi dari Matahari = 1.5 × 10^8 km (150 juta km). Formula: Jarak (AU) = Jarak (km) / (1.5 × 10^8).',
          '1 Tahun Cahaya (ly) = jarak yang ditempuh cahaya dalam satu tahun = 9.5 × 10^12 km. Formula: Jarak (ly) = Jarak (km) / (9.5 × 10^12).',
          'Semakin bertambah jarak planet dari Matahari: suhu permukaan menurun (kecuali Zuhrah), tempoh masa satu orbit lengkap semakin lama, dan kelajuan orbit semakin perlahan.',
        ],
        keyTerms: [
          {
            bm: 'Unit Astronomi (AU)',
            en: 'Astronomical Unit (AU)',
            meaning: 'Jarak purata antara Bumi dan Matahari, bersamaan kira-kira 150 juta km.',
          },
          {
            bm: 'Tahun cahaya (ly)',
            en: 'Light year (ly)',
            meaning: 'Jarak yang dilalui cahaya dalam vakum selama satu tahun (~9.5 trilion km).',
          },
        ],
        examTip:
          'Sentiasa semak pengecualian paling popular dalam peperiksaan: Planet paling PANAS ialah ZUHRAH (bukan Utarid yang paling dekat dengan Matahari)!',
      },
      {
        id: 'f2-12-l2',
        title: 'Ciri Istimewa & Arah Putaran Planet',
        titleEn: 'Special Characteristics & Planet Rotation',
        analogy:
          'Tujuh daripada lapan planet berpusing pada paksinya seperti gasing yang diputar lawan arah jam, tetapi Zuhrah berpusing songsang ikut arah jam dan Uranus pula tergolek mengiring!',
        points: [
          'Zuhrah planet paling panas (~460°C) kerana atmosferanya mengandungi 96% gas karbon dioksida yang memerangkap haba (kesan rumah hijau melampau), dan ia berputar dari timur ke barat (ikut arah jam).',
          'Marikh digelar Planet Merah kerana permukaannya kaya dengan oksida besi (karat) dan mempunyai gunung berapi terbesar (Olympus Mons).',
          'Musytari ialah planet terbesar dalam Sistem Suria dengan tarikan graviti terkuat, manakala Zuhal paling kurang tumpat (lebih kurang tumpat daripada air) dan terkenal dengan gelang aisnya.',
          'Uranus mempunyai paksi putaran condong hampir 98° sehingga kelihatan bergolek mengiring mengelilingi Matahari.',
        ],
        keyTerms: [
          {
            bm: 'Putaran songsang',
            en: 'Retrograde rotation',
            meaning: 'Putaran planet pada paksinya dari timur ke barat (ikut arah jam), berlaku pada Zuhrah dan Uranus.',
          },
          {
            bm: 'Kesan rumah hijau',
            en: 'Greenhouse effect',
            meaning: 'Pemerangkapan haba oleh gas atmosfera seperti karbon dioksida yang meningkatkan suhu permukaan planet.',
          },
        ],
        examTip:
          'Jika soalan bertanya planet manakah mengalami matahari terbit di sebelah BARAT? Jawapannya ZUHRAH kerana ia berputar dari timur ke barat!',
      },
      {
        id: 'f2-12-l3',
        title: 'Mengapa Bumi Ideal untuk Hidupan & Jejak Ekologi',
        titleEn: 'Why Earth Supports Life & Ecological Footprint',
        analogy:
          'Bumi terletak dalam "Zon Goldilocks": tidak terlalu dekat sehingga air mendidih kering seperti di Zuhrah, dan tidak terlalu jauh sehingga air membeku keras seperti di Neptun.',
        points: [
          'Faktor Bumi menyokong hidupan: jarak ideal dari Matahari mengekalkan suhu sederhana; wujud air dalam bentuk cecair, pepejal, dan gas; graviti cukup kuat menahan atmosfera.',
          'Atmosfera Bumi mengandungi oksigen untuk respirasi, karbon dioksida untuk fotosintesis, serta lapisan ozon yang menapis sinaran ultraungu (UV) berbahaya.',
          'Medan magnet Bumi menangkis zarah bercas angin suria berbahaya supaya atmosfera tidak terhakis.',
          'Jejak ekologi mengukur kesan penggunaan sumber dan penghasilan sisa manusia berbanding keupayaan Bumi menjana semula sumber tersebut.',
        ],
        keyTerms: [
          {
            bm: 'Zon boleh didiami',
            en: 'Habitable zone',
            meaning: 'Julat jarak orbit dari bintang di mana suhu membolehkan air wujud dalam bentuk cecair di permukaan planet.',
          },
          {
            bm: 'Jejak ekologi',
            en: 'Ecological footprint',
            meaning: 'Nisbah ukuran penggunaan sumber semula jadi oleh manusia berbanding keupayaan Bumi memulihkannya.',
          },
        ],
        examTip:
          'Apabila menjawab soalan kesan kecondongan paksi Bumi 23.5°, sebutkan kejadian EMPAT MUSIM dan perbezaan panjang siang serta malam.',
      },
    ],
    examTraps: [
      {
        trap: 'Menjawab Utarid sebagai planet paling panas kerana paling hampir dengan Matahari.',
        fix: 'ZUHRAH ialah planet paling panas (~460°C) kerana atmosfera karbon dioksida yang sangat tebal menyebabkan kesan rumah hijau melampau, manakala Utarid tiada atmosfera.',
      },
      {
        trap: 'Menganggap Tahun Cahaya (light year) ialah unit masa.',
        fix: 'Tahun Cahaya ialah unit JARAK (kira-kira 9.5 × 10^12 km), iaitu jarak yang ditempuh cahaya dalam tempoh setahun.',
      },
    ],
    mnemonics: [
      {
        title: 'Urutan 8 Planet dari Matahari',
        formula: 'U.Z.B.M.M.Z.U.N (Utusan Zuhrah Bawa Makan Malam Zaman Unta Naik)',
        meaning: 'Utarid, Zuhrah, Bumi, Marikh, Musytari, Zuhal, Uranus, Neptun.',
      },
    ],
    questions: [
      {
        id: 'f2-12-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Planet manakah yang merupakan planet paling panas dalam Sistem Suria disebabkan oleh kesan rumah hijau daripada atmosfera karbon dioksida yang tebal?',
        promptEn:
          'Which planet is the hottest planet in the Solar System due to the greenhouse effect from its thick carbon dioxide atmosphere?',
        options: ['Utarid', 'Zuhrah', 'Marikh', 'Musytari'],
        correctIndex: 1,
        hint: 'Planet ini kedua paling hampir dengan Matahari dan sering digelar bintang kejora.',
        explanation:
          'Zuhrah ialah planet paling panas (~460°C) kerana atmosferanya yang padat dengan karbon dioksida memerangkap haba dengan amat kuat.',
      },
      {
        id: 'f2-12-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Sebuah planet kerdil terletak pada jarak 6.0 × 10^8 km dari Matahari. Berapakah jaraknya dalam Unit Astronomi (AU)? (1 AU = 1.5 × 10^8 km)',
        promptEn:
          'A dwarf planet is located at 6.0 × 10^8 km from the Sun. What is its distance in Astronomical Units (AU)? (1 AU = 1.5 × 10^8 km)',
        options: ['2.0 AU', '4.0 AU', '6.0 AU', '9.0 AU'],
        correctIndex: 1,
        hint: 'Bahagikan jarak dalam km dengan 1.5 × 10^8 km.',
        explanation:
          'Jarak dalam AU = (6.0 × 10^8 km) / (1.5 × 10^8 km) = 4.0 AU.',
      },
      {
        id: 'f2-12-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap planet berikut dengan ciri uniknya yang betul.',
        promptEn: 'Match each planet with its correct unique characteristic.',
        matchingPairs: [
          { left: 'Musytari', right: 'Planet terbesar dengan daya graviti paling kuat' },
          { left: 'Uranus', right: 'Berputar mengiring pada paksinya yang condong ~98°' },
          { left: 'Marikh', right: 'Planet merah berpermukaan berkarat (oksida besi)' },
        ],
        hint: 'Ingat gelaran: Musytari gergasi terbesar, Marikh planet merah, Uranus tergolek mengiring.',
        explanation:
          'Musytari planet terbesar, Uranus unik dengan putaran mengiring, dan Marikh berwarna merah akibat oksida besi di permukaannya.',
      },
      {
        id: 'f2-12-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Mengapakah tempoh satu tahun di planet Neptun (165 tahun Bumi) jauh lebih lama berbanding satu tahun di Bumi (365 hari)?',
        promptEn:
          'Why is one year on Neptune (165 Earth years) much longer than one year on Earth (365 days)?',
        options: [
          'Neptun berputar pada paksinya dengan sangat perlahan',
          'Neptun mempunyai jisim lebih kecil daripada Bumi',
          'Neptun terletak sangat jauh dari Matahari sehingga laluan orbitnya lebih panjang dan kelajuan orbitnya lebih perlahan',
          'Neptun tidak mempunyai satelit semula jadi',
        ],
        correctIndex: 2,
        hint: 'Tempoh satu tahun ditentukan oleh masa melengkapkan satu pusingan mengelilingi Matahari.',
        explanation:
          'Neptun berada pada jarak 30 AU dari Matahari, jadi lilitan orbitnya amat panjang dan tarikan graviti Matahari yang lebih lemah menyebabkan ia bergerak perlahan.',
      },
      {
        id: 'f2-12-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sekiranya orbit Bumi dipindahkan menjadi dua kali lebih jauh daripada Matahari (2.0 AU), ramalkan apakah yang berlaku kepada air di lautan dan kemandirian hidupan di Bumi.',
        promptEn:
          'If Earth orbit were moved twice as far from the Sun (2.0 AU), predict what would happen to the ocean water and the survival of life on Earth.',
        keywords: ['suhu turun/terlalu sejuk', 'air membeku/menjadi ais', 'hidupan mati/pupus'],
        modelAnswer:
          'Bumi akan menerima tenaga haba dan cahaya matahari yang jauh lebih sedikit menyebabkan suhu turun mendadak. Semua air di lautan akan membeku menjadi ais, fotosintesis terhenti, dan kebanyakan hidupan akan mati.',
        hint: 'Kaitkan jarak lebih jauh dengan kejatuhan suhu, keadaan jirim air, dan kesan kepada hidupan.',
        explanation:
          'Pada jarak 2.0 AU, Bumi berada di luar zon boleh didiami yang panas, menjadikan suhu sangat sejuk sehingga air membeku dan hidupan tidak dapat terus hidup.',
      },
    ],
  },
  {
    id: 'f2-13',
    form: 2,
    number: 13,
    title: 'Meteoroid, Asteroid, Komet',
    titleEn: 'Meteoroid, Asteroid, Comet',
    theme: 'Tema 4: Penerokaan Bumi dan Angkasa Lepas',
    summary:
      'Membandingkan jasad kecil Sistem Suria iaitu meteoroid, asteroid, dan komet, menjejaki transformasi meteoroid menjadi meteor dan meteorit, serta memahami kesan perlanggaran dengan Bumi.',
    bigIdea:
      'Selain planet, Sistem Suria mengandungi serpihan batuan, logam, dan bebola ais yang bergerak dalam orbit masing-masing dan kadang-kadang melintasi atmosfera Bumi.',
    analogyHook:
      'Bayangkan perbezaan tiga "tetamu angkasa": Asteroid ialah lori batu besar yang tinggal di lebuh raya antara Marikh dan Musytari; Komet ialah bebola salji kotor berekor panjang; Meteoroid pula batu kecil yang jika masuk ke atmosfera Bumi akan menyala menjadi tahi bintang (Meteor)!',
    visualDiagram: {
      type: 'compare',
      title: 'Perbandingan Meteoroid, Asteroid & Komet',
      titleEn: 'Comparison of Meteoroid, Asteroid & Comet',
      subtitle: 'Klik setiap jasad angkasa untuk membezakan komposisi, orbit, dan fenomena.',
      nodes: [
        {
          id: 'meteoroid',
          label: 'Meteoroid (Di Angkasa)',
          labelEn: 'Meteoroid (In Space)',
          role: 'Serpihan kecil batu & logam',
          detail:
            'Bersaiz dari sebutir pasir hingga beberapa meter, terapung di angkasa lepas tanpa orbit tetap seperti planet.',
          example: 'Terhasil daripada serpihan asteroid atau komet',
          accent: 'primary',
        },
        {
          id: 'meteor',
          label: 'Meteor (Di Atmosfera)',
          labelEn: 'Meteor (In Atmosphere)',
          role: 'Jalur cahaya "bintang jatuh"',
          detail:
            'Apabila meteoroid memasuki atmosfera Bumi pada kelajuan tinggi, geseran dengan molekul udara menyebabkan ia panas dan terbakar menghasilkan jalur cahaya terang.',
          example: 'Hujan meteor Perseids setiap bulan Ogos',
          accent: 'gold',
        },
        {
          id: 'meteorit',
          label: 'Meteorit (Di Permukaan Bumi)',
          labelEn: 'Meteorite (On Earth Surface)',
          role: 'Baki batuan yang jatuh ke tanah',
          detail:
            'Meteoroid bersaiz agak besar yang tidak habis terbakar di atmosfera dan berjaya menghentam permukaan Bumi, kadangkala membentuk kawah impak.',
          example: 'Kawah Barringer di Arizona',
          accent: 'danger',
        },
        {
          id: 'asteroid',
          label: 'Asteroid',
          labelEn: 'Asteroid',
          role: 'Planet minor berbatu & berlogam',
          detail:
            'Jasad besar berdiameter beberapa meter hingga ratusan kilometer yang kebanyakannya mengorbit Matahari di dalam Jalur Asteroid antara Marikh dan Musytari.',
          example: 'Ceres, Vesta, Pallas',
          accent: 'f1',
        },
        {
          id: 'komet',
          label: 'Komet',
          labelEn: 'Comet',
          role: 'Bebola ais, gas beku & debu',
          detail:
            'Mempunyai orbit elips yang sangat bujur. Apabila menghampiri Matahari, ais memejalwap menjadi koma dan ekor bercahaya yang SENTIASA menghala menjauhi Matahari akibat angin suria.',
          example: 'Komet Halley (muncul setiap ~76 tahun)',
          accent: 'f2',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-13-l1',
        title: 'Ciri & Orbit Meteoroid, Asteroid dan Komet',
        titleEn: 'Characteristics & Orbits of Meteoroid, Asteroid and Comet',
        analogy:
          'Komet mempunyai dua wajah: di kawasan jauh yang sejuk ia hanyalah ketulan ais gelap dan sunyi, tetapi bila mendekati Matahari, angin suria meniup wap dan debunya membentuk ekor bercahaya seperti rambut panjang.',
        points: [
          'Meteoroid: serpihan kecil batuan dan logam (saiz mikrometer hingga meter) yang bergerak bebas di ruang angkasa.',
          'Asteroid: jasad batuan dan logam besar yang mempunyai orbit sendiri di antara planet Marikh dan Musytari (kawasan Jalur Asteroid).',
          'Komet: gabungan ais, gas beku, dan debu (kepala/koma dan ekor) yang bergerak dalam orbit elips sangat bujur mengelilingi Matahari.',
          'Ekor komet sentiasa menghala MENJAUHI Matahari tanpa mengira arah pergerakan komet kerana ditolak oleh angin suria dan tekanan sinaran matahari.',
        ],
        keyTerms: [
          {
            bm: 'Jalur Asteroid',
            en: 'Asteroid Belt',
            meaning: 'Kawasan antara orbit Marikh dan Musytari yang dipenuhi ribuan asteroid mengorbit Matahari.',
          },
          {
            bm: 'Komet',
            en: 'Comet',
            meaning: 'Jasad kecil terdiri daripada ais, gas beku, dan debu yang membentuk ekor bercahaya apabila menghampiri Matahari.',
          },
        ],
        examTip:
          'Dalam soalan gambar rajah orbit komet mengelilingi Matahari, sentiasa lukis atau pilih ekor komet yang menghala KELUAR/MENJAUHI Matahari (bukan semestinya di belakang arah gerakan komet)!',
      },
      {
        id: 'f2-13-l2',
        title: 'Transformasi Meteoroid -> Meteor -> Meteorit',
        titleEn: 'Transformation: Meteoroid -> Meteor -> Meteorite',
        analogy:
          'Bayangkan satu batu angkasa dalam tiga lokasi berbeza: di angkasa namanya Meteoroid, bila menyala di langit namanya Meteor, dan bila sudah selamat mendarat di atas padang sekolah namanya Meteorit!',
        points: [
          'Peringkat 1 (Meteoroid): batu kecil terapung di ruang angkasa sebelum masuk ke atmosfera Bumi.',
          'Peringkat 2 (Meteor): apabila masuk ke atmosfera Bumi, geseran udara memanaskan meteoroid sehingga terbakar dan menyala membentuk jalur cahaya singkat (sering digelar tahi bintang).',
          'Hujan meteor berlaku apabila Bumi melintasi laluan debu dan serpihan yang ditinggalkan oleh komet.',
          'Peringkat 3 (Meteorit): serpihan yang terlalu besar untuk terbakar habis lalu menghentam tanah dan membentuk kawah impak.',
        ],
        keyTerms: [
          {
            bm: 'Meteor',
            en: 'Meteor',
            meaning: 'Jalur cahaya yang kelihatan di langit apabila meteoroid terbakar akibat geseran di atmosfera Bumi.',
          },
          {
            bm: 'Meteorit',
            en: 'Meteorite',
            meaning: 'Bahagian meteoroid yang tidak habis terbakar di atmosfera dan jatuh ke permukaan Bumi.',
          },
        ],
        examTip:
          'Sebab utama meteoroid terbakar menjadi meteor ialah GESERAN dengan udara atmosfera pada kelajuan amat tinggi (bukan kerana haba matahari).',
      },
      {
        id: 'f2-13-l3',
        title: 'Impak Perlanggaran Asteroid & Pemantauan Angkasa',
        titleEn: 'Asteroid Impact & Space Monitoring',
        analogy:
          'Atmosfera Bumi bertindak seperti baju perisai semula jadi yang membakar jutaan batu kecil setiap hari. Tetapi untuk asteroid gergasi, kita perlukan teleskop amaran awal!',
        points: [
          'Kesan hentaman asteroid besar ke atas Bumi: membentuk kawah gergasi, gelombang tsunami jika jatuh ke laut, dan melontarkan debu tebal ke atmosfera.',
          'Debu tebal menghalang cahaya matahari selama berbulan-bulan, menyebabkan suhu Bumi jatuh mendadak (musim sejuk impak) serta menghentikan fotosintesis lalu mencetuskan kepupusan hidupan.',
          'Saintis memantau Objek Dekat Bumi (NEO) menggunakan teleskop dan radar untuk mengesan asteroid yang melintasi orbit Bumi lebih awal.',
          'Langkah mitigasi jika ancaman dikesan: mengubah haluan orbit asteroid menggunakan hentaman kapal angkasa pemesong (seperti misi DART) lebih awal di angkasa.',
        ],
        keyTerms: [
          {
            bm: 'Kawah impak',
            en: 'Impact crater',
            meaning: 'Lekukan berbentuk mangkuk pada permukaan planet akibat hentaman meteorit atau asteroid.',
          },
          {
            bm: 'Objek Dekat Bumi (NEO)',
            en: 'Near-Earth Object (NEO)',
            meaning: 'Asteroid atau komet yang orbitnya melintasi berhampiran orbit Bumi dan berpotensi melanggar Bumi.',
          },
        ],
        examTip:
          'Jika ditanya kenapa permukaan Bulan ada jauh lebih banyak kawah berbanding Bumi? Kerana Bulan TIADA atmosfera untuk membakar meteoroid sebelum sampai ke permukaan!',
      },
    ],
    examTraps: [
      {
        trap: 'Melukis ekor komet sentiasa mengekor di belakang arah gerakannya sahaja.',
        fix: 'Ekor komet sentiasa ditolak oleh angin suria sehingga sentiasa menghala MENJAUHI Matahari, walaupun ketika komet sedang bergerak menjauhi Matahari (ekornya di hadapan!).',
      },
      {
        trap: 'Tertukar ejaan dan lokasi antara Meteoroid, Meteor, dan Meteorit.',
        fix: 'OID = Orbit/Angkasa; OR = udara/cahaya di langit; IT = Terhempas di Tanah.',
      },
    ],
    mnemonics: [
      {
        title: '3 Nama Batu Angkasa Ikut Lokasi',
        formula: 'O-I-D (Angkasa) -> E-O-R (Udara menyala) -> R-I-T (Terhempas di Tanah)',
        meaning: 'Meteoroid di angkasa, Meteor terbakar di udara, Meteorit jatuh mencecah tanah.',
      },
    ],
    questions: [
      {
        id: 'f2-13-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Di manakah terletaknya Jalur Asteroid dalam Sistem Suria kita?',
        promptEn:
          'Where is the Asteroid Belt located in our Solar System?',
        options: [
          'Di antara Bumi dan Marikh',
          'Di antara Marikh dan Musytari',
          'Di antara Musytari dan Zuhal',
          'Di luar orbit planet Neptun',
        ],
        correctIndex: 1,
        hint: 'Jalur ini memisahkan 4 planet batuan dalaman daripada 4 planet gergasi luaran.',
        explanation:
          'Jalur Asteroid terletak di antara orbit planet Marikh (planet ke-4) dan planet Musytari (planet ke-5).',
      },
      {
        id: 'f2-13-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Apakah nama yang diberikan kepada batuan angkasa yang berjaya menembusi atmosfera tanpa terbakar habis lalu jatuh ke permukaan Bumi?',
        promptEn:
          'What name is given to a space rock that survives passing through the atmosphere and lands on Earth surface?',
        options: ['Komet', 'Asteroid', 'Meteor', 'Meteorit'],
        correctIndex: 3,
        hint: 'Ingat kod lokasi: R-I-T = Terhempas di Tanah.',
        explanation:
          'Meteoroid yang menyala di atmosfera dipanggil meteor, manakala baki batuan yang jatuh sampai ke permukaan Bumi dipanggil meteorit.',
      },
      {
        id: 'f2-13-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap jasad kecil Sistem Suria berikut dengan komposisi utamanya.',
        promptEn: 'Match each small Solar System body with its main composition.',
        matchingPairs: [
          { left: 'Komet', right: 'Ais, gas beku, dan debu dengan orbit elips sangat bujur' },
          { left: 'Asteroid', right: 'Batuan dan logam besar di antara Marikh dan Musytari' },
          { left: 'Meteor', right: 'Meteoroid terbakar di atmosfera menghasilkan jalur cahaya' },
        ],
        hint: 'Hanya komet yang mengandungi banyak ais dan gas beku yang membentuk ekor berhampiran Matahari.',
        explanation:
          'Komet ialah gabungan ais dan debu berorbit bujur; asteroid ialah batuan dan logam besar; meteor ialah fenomena cahaya apabila meteoroid terbakar di udara.',
      },
      {
        id: 'f2-13-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Mengapakah ekor komet sentiasa menghala menjauhi Matahari semasa komet bergerak mengelilingi Matahari?',
        promptEn:
          'Why does a comet tail always point away from the Sun as the comet orbits the Sun?',
        options: [
          'Kerana tarikan graviti planet Neptun menarik ekor komet ke luar',
          'Kerana tekanan angin suria dan sinaran matahari meniup gas serta debu komet menjauhi Matahari',
          'Kerana komet sentiasa bergerak secara mengundur',
          'Kerana atmosfera Bumi menolak ekor komet',
        ],
        correctIndex: 1,
        hint: 'Matahari memancarkan zarah bercas dan cahaya yang menolak gas ringan komet.',
        explanation:
          'Angin suria dan tekanan sinaran dari Matahari menolak gas terpejalwap dan zarah debu pada koma komet supaya sentiasa menghala menjauhi Matahari.',
      },
      {
        id: 'f2-13-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Permukaan Bulan mempunyai ribuan kawah impak yang jelas kelihatan berbanding permukaan Bumi yang jauh lebih sedikit kawahnya. Berikan dua sebab saintifik bagi perbezaan ini.',
        promptEn:
          'The Moon surface has thousands of visible impact craters compared to Earth which has far fewer. Give two scientific reasons for this difference.',
        keywords: ['tiada atmosfera/atmosfera nipis', 'meteoroid tidak terbakar', 'hakisan/cuaca/air/tumbuhan di Bumi'],
        modelAnswer:
          'Pertama, Bulan tidak mempunyai atmosfera untuk membakar meteoroid melalui geseran udara, jadi hampir semua meteoroid terus menghentam permukaan Bulan. Kedua, Bumi mengalami hakisan angin, hujan, dan aktiviti geologi yang memadamkan kesan kawah lama.',
        hint: 'Fikirkan peranan lapisan atmosfera di langit Bumi dan proses luluhawa/hakisan di permukaan Bumi.',
        explanation:
          'Atmosfera Bumi membakar kebanyakan meteoroid menjadi meteor sebelum sempat menghentam tanah, manakala cuaca dan hakisan di Bumi turut menghapuskan kawah lama.',
      },
    ],
  },
];

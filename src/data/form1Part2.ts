import type { Chapter } from '../types/science';

export const form1Part2Chapters: Chapter[] = [
  {
    id: 'f1-6',
    form: 1,
    number: 6,
    title: 'Jadual Berkala',
    titleEn: 'Periodic Table',
    theme: 'Tema 3: Penerokaan Unsur dalam Alam',
    summary:
      'Pengelasan unsur logam dan bukan logam dalam Jadual Berkala, perbezaan unsur, sebatian, dan campuran, serta teknik pengasingan campuran.',
    bigIdea:
      'Semua bahan di alam semesta terbina daripada atom dan unsur yang tersusun rapi dalam Jadual Berkala; unsur boleh bergabung secara fizik menjadi campuran atau secara kimia menjadi sebatian.',
    analogyHook:
      'Jadual Berkala ibarat rak pasar raya: barang yang serupa sifatnya diletakkan dalam satu lorong menegak (Kumpulan) supaya ahli kimia mudah meneka sifatnya.',
    labId: 'periodic-table-lab',
    visualDiagram: {
      type: 'classify',
      title: 'Peta Pengelasan Jirim: Unsur, Sebatian & Campuran',
      titleEn: 'Matter Classification: Elements, Compounds & Mixtures',
      subtitle: 'Klik setiap kategori untuk membezakan atom, sifat, dan cara pengasingannya.',
      nodes: [
        {
          id: 'f1-6-n1',
          label: 'Atom & Molekul',
          labelEn: 'Atoms & Molecules',
          role: 'Binaan Asas',
          detail:
            'Atom ialah zarah paling kecil sesuatu unsur (proton positif di nukleus, neutron neutral di nukleus, elektron negatif mengelilingi nukleus). Molekul ialah gabungan dua atau lebih atom.',
          example: 'Gas oksigen O2 terdiri daripada dua atom oksigen yang bergabung.',
          accent: 'primary',
        },
        {
          id: 'f1-6-n2',
          label: 'Unsur Logam',
          labelEn: 'Metal Elements',
          role: 'Kiri Jadual Berkala',
          detail:
            'Permukaan berkilau, boleh ditempa, mulur (boleh ditarik jadi dawai), konduktor haba dan elektrik yang baik, serta takat lebur tinggi.',
          example: 'Besi, kuprum, aluminium, dan emas (merkuri cecair pada suhu bilik).',
          accent: 'gold',
        },
        {
          id: 'f1-6-n3',
          label: 'Unsur Bukan Logam',
          labelEn: 'Non-metal Elements',
          role: 'Kanan Jadual Berkala',
          detail:
            'Permukaan pudar, rapuh apabila pepejal, penebat haba dan elektrik (kecuali karbon/grafit), serta takat lebur dan ketumpatan rendah.',
          example: 'Oksigen, sulfur, karbon, klorin, dan gas nadir helium.',
          accent: 'f1',
        },
        {
          id: 'f1-6-n4',
          label: 'Campuran',
          labelEn: 'Mixture',
          role: 'Gabungan Secara Fizik',
          detail:
            'Dua atau lebih unsur/sebatian bercampur tanpa tindak balas kimia. Sifat asal bahan dikekalkan dan boleh diasingkan secara fizik.',
          example: 'Air laut, udara, teh tarik, dan serbuk besi bercampur sulfur.',
          accent: 'f2',
        },
        {
          id: 'f1-6-n5',
          label: 'Sebatian',
          labelEn: 'Compound',
          role: 'Gabungan Secara Kimia',
          detail:
            'Dua atau lebih unsur berlainan bergabung secara kimia membentuk bahan baharu dengan sifat berbeza daripada unsur asal; hanya diasingkan secara kimia (elektrolisis).',
          example: 'Air (H2O), garam biasa (NaCl), dan besi sulfida (FeS).',
          accent: 'danger',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-6-l1',
        title: 'Struktur Atom & Pengelasan Logam vs Bukan Logam',
        titleEn: 'Atomic Structure & Metals vs Non-metals',
        analogy:
          'Atom ibarat sistem suria mini: nukleus yang mengandungi proton (+) dan neutron (0) duduk di tengah seperti matahari, manakala elektron (-) berputar di orbit seperti planet.',
        points: [
          'Atom neutral kerana bilangan proton bercas positif sama dengan bilangan elektron bercas negatif.',
          'Jadual Berkala menyusun unsur mengikut nombor proton: baris mendatar ialah Kala (1-7) dan lajur menegak ialah Kumpulan (1-18).',
          'Logam berada di sebelah kiri dan tengah: berkilau, mulur (boleh ditarik jadi wayar), boleh ditempa (boleh diketuk jadi kepingan), dan mengkonduksi elektrik.',
          'Bukan logam berada di sebelah kanan: pudar, rapuh, dan penebat elektrik kecuali grafit (sejenis karbon yang menjadi konduktor elektrik).',
        ],
        keyTerms: [
          {
            bm: 'Unsur',
            en: 'Element',
            meaning: 'Bahan paling ringkas yang terdiri daripada satu jenis atom sahaja.',
          },
          {
            bm: 'Mulur',
            en: 'Ductile',
            meaning: 'Sifat logam yang boleh ditarik menjadi dawai halus tanpa putus.',
          },
          {
            bm: 'Boleh Ditempa',
            en: 'Malleable',
            meaning: 'Sifat logam yang boleh diketuk atau digelek menjadi kepingan nipis tanpa pecah.',
          },
        ],
        examTip:
          'Pengecualian kegemaran soalan UASA: Logam yang berbentuk cecair pada suhu bilik ialah MERKURI; bukan logam yang boleh mengkonduksi elektrik ialah KARBON (GRAFiT)!',
      },
      {
        id: 'f1-6-l2',
        title: 'Perbezaan Unsur, Sebatian dan Campuran',
        titleEn: 'Differences Between Elements, Compounds & Mixtures',
        analogy:
          'Rojak buah ialah campuran (anda masih nampak nanas, timun dan boleh asingkan satu per satu dengan garpu), tetapi kek yang sudah dibakar ialah sebatian (rasa telur dan tepung sudah bertukar menjadi bahan baharu).',
        points: [
          'Pembentukan campuran tidak menghasilkan bahan baharu dan tiada perubahan haba berlaku; pembentukan sebatian membebaskan atau menyerap haba dan membentuk bahan baharu.',
          'Campuran mengekalkan sifat asal komponen (serbuk besi dalam campuran besi + sulfur masih ditarik magnet); sebatian (besi sulfida selepas dipanaskan) TIDAK lagi ditarik magnet.',
          'Nisbah bahan dalam campuran boleh berubah-ubah, tetapi unsur dalam sebatian sentiasa bergabung dalam nisbah jisim yang tetap (contoh: air sentiasa H2O).',
          'Mengikut Hukum Keabadian Jisim, jumlah jisim bahan sebelum tindak balas kimia sama dengan jumlah jisim hasil selepas tindak balas.',
        ],
        keyTerms: [
          {
            bm: 'Sebatian',
            en: 'Compound',
            meaning: 'Bahan yang terbentuk apabila dua atau lebih unsur berlainan bergabung secara kimia.',
          },
          {
            bm: 'Elektrolisis',
            en: 'Electrolysis',
            meaning: 'Kaedah kimia menggunakan arus elektrik untuk menguraikan sebatian kepada unsurnya.',
          },
        ],
        examTip:
          'Apabila serbuk besi dan sulfur dipanaskan bersama, ia membentuk sebatian hitam besi(II) sulfida yang TIDAK tertarik kepada magnet lagi!',
      },
      {
        id: 'f1-6-l3',
        title: '7 Kaedah Pengasingan Campuran Secara Fizik',
        titleEn: '7 Physical Methods to Separate Mixtures',
        analogy:
          'Menapis santan kelapa guna penapis kain sama seperti teknik penurasan di makmal: hampas kelapa tertinggal sebagai baki, manakala santan mengalir sebagai hasil turasan.',
        points: [
          'Penurasan: mengasingkan pepejal tidak larut daripada cecair (contoh: pasir + air).',
          'Penyulingan: mengasingkan dua cecair terlarut campur berbeza takat didih atau mendapat air tulen daripada air garam melalui pendidihan dan kondensasi.',
          'Pemisahan menggunakan magnet: menarik bahan magnetik (besi, keluli, kobalt, nikel) daripada bahan bukan magnetik (sulfur, pasir).',
          'Teknik lain: Pengenapan (zarah berat mendap), Pengapungan (minyak terapung atas air guna corong pemisah), Kromatografi (mengasingkan pewarna makanan/dakwat), dan Pengayakan (saiz berbeza seperti tepung + batu).',
        ],
        keyTerms: [
          {
            bm: 'Penurasan',
            en: 'Filtration',
            meaning: 'Kaedah mengasingkan pepejal tidak larut daripada cecair menggunakan kertas turas.',
          },
          {
            bm: 'Penyulingan',
            en: 'Distillation',
            meaning: 'Pengasingan cecair berdasarkan perbezaan takat didih melalui pendidihan diikuti kondensasi.',
          },
          {
            bm: 'Kromatografi',
            en: 'Chromatography',
            meaning: 'Kaedah mengasingkan sejumlah kecil campuran pewarna yang terlarut dalam pelarut.',
          },
        ],
        examTip:
          'Ingat perbezaan hasil: untuk dapatkan GARAM daripada air garam guna penyejatan/penghabluran; untuk dapatkan AIR TULEN daripada air garam guna penyulingan!',
      },
    ],
    examTraps: [
      {
        trap: 'Menggunakan penurasan untuk mengasingkan garam terlarut daripada air garam.',
        fix: 'Garam terlarut melepasi liang kertas turas. Penurasan hanya untuk pepejal TIDAK larut seperti pasir; air garam perlu disejat atau disuling.',
      },
      {
        trap: 'Menganggap semua bukan logam adalah penebat elektrik dan semua logam adalah pepejal.',
        fix: 'Ingat dua pengecualian utama: grafit (bukan logam) mengkonduksi elektrik, dan merkuri (logam) ialah cecair pada suhu bilik.',
      },
    ],
    mnemonics: [
      {
        title: 'Zarah Subatom dalam Atom (P.N.E)',
        formula: 'Proton (+) & Neutron (0) di Nukleus, Elektron (-) di Orbit',
        meaning: 'Bilangan Proton = Bilangan Elektron dalam atom neutral.',
      },
    ],
    questions: [
      {
        id: 'f1-6-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Antara zarah subatom berikut, yang manakah bercas negatif dan bergerak mengelilingi nukleus?',
        promptEn: 'Which subatomic particle is negatively charged and moves around the nucleus?',
        options: ['Proton', 'Neutron', 'Elektron', 'Molekul'],
        correctIndex: 2,
        hint: 'Proton positif, neutron neutral, dan satu lagi berada di orbit luar.',
        explanation:
          'Elektron bercas negatif (-) dan bergerak pantas dalam petala mengelilingi nukleus atom.',
      },
      {
        id: 'f1-6-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Bahan bukan logam manakah yang boleh mengkonduksikan elektrik dan digunakan sebagai elektrod sel kering?',
        promptEn: 'Which non-metal substance can conduct electricity and is used as dry cell electrodes?',
        options: ['Sulfur', 'Grafit (karbon)', 'Fosforus', 'Iodin'],
        correctIndex: 1,
        hint: 'Ia juga digunakan sebagai mata pensel.',
        explanation:
          'Grafit ialah bentuk karbon (bukan logam) yang unik kerana mempunyai elektron bebas untuk mengkonduksikan elektrik.',
      },
      {
        id: 'f1-6-q3',
        tier: 2,
        uasaSection: 'B',
        prompt: 'Padankan campuran berikut dengan kaedah pengasingan fizik yang paling sesuai.',
        promptEn: 'Match each mixture with the most suitable physical separation method.',
        matchingPairs: [
          { left: 'Campuran pasir dan air', right: 'Penurasan menggunakan kertas turas' },
          { left: 'Pewarna berbeza dalam dakwat pen', right: 'Kromatografi kertas' },
          { left: 'Minyak masak dan air', right: 'Pengapungan menggunakan corong pemisah' },
        ],
        hint: 'Perhatikan sifat keterlarutan dan ketumpatan bahan yang hendak diasingkan.',
        explanation:
          'Pasir tidak larut dituras, dakwat diasingkan melalui kadar pergerakan berbeza pada kertas kromatografi, dan minyak terapung diasingkan dengan corong pemisah.',
      },
      {
        id: 'f1-6-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Serbuk besi dicampur dengan serbuk sulfur di dalam piring petri tanpa pemanasan (Bekas X). Kemudian, campuran serupa dipanaskan dengan kuat di dalam tabung uji sehingga menjadi bahan hitam (Bekas Y). Apakah yang berlaku apabila magnet didekatkan kepada X dan Y?',
        promptEn:
          'Iron filings are mixed with sulphur powder in a petri dish without heating (Container X). A similar mixture is heated strongly into a black solid (Container Y). What happens when a magnet is brought near X and Y?',
        options: [
          'Serbuk besi tertarik dalam kedua-dua X dan Y',
          'Serbuk besi tertarik dalam X sahaja, manakala Y tidak tertarik kepada magnet',
          'Y tertarik kepada magnet dengan lebih kuat daripada X',
          'Tiada apa-apa tertarik dalam kedua-dua X dan Y',
        ],
        correctIndex: 1,
        hint: 'X ialah campuran, manakala pemanasan dalam Y membentuk sebatian baharu besi(II) sulfida.',
        explanation:
          'Dalam campuran X, besi mengekalkan sifat magnetnya. Selepas dipanaskan, besi bertindak balas kimia dengan sulfur membentuk sebatian besi(II) sulfida yang tiada lagi sifat magnet.',
      },
      {
        id: 'f1-6-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Anda terjatuhkan secawan garam halus ke dalam baldi berisi pasir kering. Jelaskan langkah demi langkah cara mengasingkan garam dan pasir itu supaya anda memperoleh kedua-dua garam tulen dan pasir kering semula.',
        promptEn:
          'You accidentally spilled fine salt into a bucket of dry sand. Explain step by step how to separate them to recover both pure salt and dry sand.',
        keywords: ['larutkan/air', 'penurasan/turas', 'penyejatan/sejat'],
        modelAnswer:
          'Pertama, masukkan air ke dalam campuran dan kacau supaya garam melarut manakala pasir kekal tidak larut. Kedua, jalankan penurasan untuk mendapatkan pasir sebagai baki turasan dan air garam sebagai hasil turasan. Ketiga, panaskan air garam untuk penyejatan bagi memperoleh hablur garam tulen, dan keringkan pasir.',
        hint: 'Gunakan perbezaan keterlarutan dalam air diikuti penurasan dan penyejatan.',
        explanation:
          'Gabungan 3 langkah fizik ini (melarut -> menuras -> menyejat) adalah soalan KBAT klasik pengasingan campuran.',
      },
    ],
  },
  {
    id: 'f1-7',
    form: 1,
    number: 7,
    title: 'Udara',
    titleEn: 'Air',
    theme: 'Tema 3: Penerokaan Unsur dalam Alam',
    summary:
      'Komposisi gas dalam udara, kitar oksigen dan kitar karbon, syarat pembakaran serta alat pemadam api, dan kawalan pencemaran udara.',
    bigIdea:
      'Udara ialah campuran gas yang mengekalkan kehidupan di Bumi melalui keseimbangan kitar oksigen dan karbon, namun boleh tercemar oleh pembakaran tidak terkawal.',
    analogyHook:
      'Udara di sekeliling kita seperti sebungkus nasi lemak: bahagian paling banyak ialah nasi (Nitrogen 78%), lauk utama yang memberi tenaga ialah sambal (Oksigen 21%), dan selebihnya ikan bilis serta kacang (1%).',
    visualDiagram: {
      type: 'parts',
      title: 'Komposisi Udara, Segi Tiga Api & Kitaran Gas',
      titleEn: 'Air Composition, Fire Triangle & Gas Cycles',
      subtitle: 'Klik setiap komponen untuk menguasai peratusan udara dan konsep pembakaran.',
      nodes: [
        {
          id: 'f1-7-n1',
          label: 'Nitrogen (78%)',
          labelEn: 'Nitrogen (78%)',
          role: 'Gas Terbanyak',
          detail:
            'Gas tidak reaktif yang mencairkan oksigen supaya pembakaran tidak berlaku terlalu ganas, dan penting untuk penghasilan baja nitrat.',
          example: 'Digunakan dalam bungkusan makanan ringan untuk mengelakkan kerepek lemau.',
          accent: 'f1',
        },
        {
          id: 'f1-7-n2',
          label: 'Oksigen (21%)',
          labelEn: 'Oxygen (21%)',
          role: 'Penyokong Hidup & Pembakaran',
          detail:
            'Diperlukan untuk respirasi sel semua hidupan dan sebagai syarat wajib pembakaran serta pengaratan besi.',
          example: 'Menyalakan semula kayu uji berbara apabila diuji di makmal.',
          accent: 'f2',
        },
        {
          id: 'f1-7-n3',
          label: 'Gas Nadir (0.97%) & CO2 (0.03%)',
          labelEn: 'Inert Gases & Carbon Dioxide',
          role: 'Baki 1% Udara',
          detail:
            'Karbon dioksida (0.03%) digunakan tumbuhan untuk fotosintesis dan menukarkan air kapur menjadi keruh. Gas nadir seperti argon digunakan dalam mentol.',
          example: 'Helium mengisi belon kaji cuaca kerana sangat ringan dan tidak mudah terbakar.',
          accent: 'primary',
        },
        {
          id: 'f1-7-n4',
          label: 'Segi Tiga Api',
          labelEn: 'Fire Triangle',
          role: 'Bahan Api + Oksigen + Haba',
          detail:
            'Pembakaran hanya berlaku jika ketiga-tiga unsur hadir. Memadam api bermakna menyingkirkan sekurang-kurangnya satu unsur daripada segi tiga ini.',
          example: 'Selimut api menyekat bekalan oksigen daripada sampai ke api.',
          accent: 'danger',
        },
        {
          id: 'f1-7-n5',
          label: 'Kawal Pencemaran Udara',
          labelEn: 'Air Pollution Control',
          role: 'Penipisan Ozon, Hujan Asid & Rumah Hijau',
          detail:
            'Gas beracun seperti sulfur dioksida menyebabkan hujan asid, CFC menipiskan lapisan ozon, dan lebihan CO2 meningkatkan kesan rumah hijau.',
          example: 'Penukar bermangkin pada ekzos kereta mengurangkan gas beracun.',
          accent: 'gold',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-7-l1',
        title: 'Komposisi Udara & Kitar Oksigen dan Karbon',
        titleEn: 'Composition of Air & Oxygen/Carbon Cycles',
        analogy:
          'Tumbuhan dan haiwan saling bertukar gas seperti pasangan perniagaan: kita bebaskan karbon dioksida, tumbuhan ambilnya untuk fotosintesis dan kembalikan oksigen segar kepada kita.',
        points: [
          'Udara ialah campuran gas (bukan sebatian) yang terdiri daripada 78% nitrogen, 21% oksigen, 0.97% gas nadir/wap air/habuk, dan 0.03% karbon dioksida.',
          'Udara hembusan mengandungi lebih banyak karbon dioksida (4%) dan wap air serta kurang oksigen (16%) berbanding udara sedutan.',
          'Proses yang membebaskan karbon dioksida dan menggunakan oksigen: respirasi, pembakaran bahan api, dan pereputan oleh pengurai.',
          'Satu-satunya proses semula jadi utama yang menyerap karbon dioksida dan membebaskan oksigen ialah fotosintesis.',
        ],
        keyTerms: [
          {
            bm: 'Udara sebagai Campuran',
            en: 'Air as a Mixture',
            meaning: 'Komposisi gas dalam udara boleh berbeza mengikut tempat dan diasingkan secara penyulingan berperingkat.',
          },
          {
            bm: 'Kitar Karbon',
            en: 'Carbon Cycle',
            meaning: 'Kitaran semula jadi yang mengekalkan peratusan karbon dioksida seimbang di atmosfera.',
          },
        ],
        examTip:
          'Ujian makmal wajib hafal: Oksigen menyalakan semula kayu uji BERBARA; Hidrogen menghasilkan bunyi POP dengan kayu uji BERNYALA; Karbon dioksida mengeruhkan air kapur.',
      },
      {
        id: 'f1-7-l2',
        title: 'Pembakaran & Alat Pemadam Api',
        titleEn: 'Combustion & Fire Extinguishers',
        analogy:
          'Api ibarat kerusi berkaki tiga (Bahan api, Oksigen, Haba): patahkan satu kaki sahaja, kerusi api terus tumbang padam!',
        points: [
          'Pembakaran ialah tindak balas kimia bahan api dengan oksigen yang membebaskan haba dan cahaya.',
          'Memadam kebakaran dilakukan dengan memutus satu unsur segi tiga api: sejukkan dengan air (singkir haba), selimutkan dengan buih/CO2 (singkir oksigen), atau jauhkan kayu/gas (singkir bahan api).',
          'Pemilihan alat pemadam api: Air (untuk kertas/kayu/kain sahaja, JANGAN guna untuk elektrik atau minyak!), Buih (minyak/cat/petrol), Karbon dioksida dan Serbuk kering (sesuai untuk kebakaran elektrik).',
          'Karbon dioksida lebih tumpat daripada udara dan tidak menyokong pembakaran, jadi ia menyelubungi api dan menyekat oksigen.',
        ],
        keyTerms: [
          {
            bm: 'Pembakaran',
            en: 'Combustion',
            meaning: 'Tindak balas kimia antara bahan api dengan oksigen yang menghasilkan haba dan cahaya.',
          },
          {
            bm: 'Segi Tiga Api',
            en: 'Fire Triangle',
            meaning: 'Tiga syarat wajib pembakaran iaitu bahan api, oksigen, dan haba.',
          },
        ],
        examTip:
          'Jangan sekali-kali menyiram air ke atas minyak panas yang terbakar di kuali atau litar pintas elektrik! Air lebih tumpat menyebabkan minyak terpercik merebak dan air paip mengkonduksi elektrik.',
      },
      {
        id: 'f1-7-l3',
        title: 'Pencemaran Udara & Langkah Mengawal',
        titleEn: 'Air Pollution & Control Measures',
        analogy:
          'Kesan rumah hijau ibarat kereta yang diletakkan di bawah matahari dengan tingkap tertutup rapat: haba matahari masuk tetapi terperangkap oleh gas rumah hijau sehingga suhu dalaman melonjak panas.',
        points: [
          'Sulfur dioksida dan nitrogen dioksida daripada kilang dan ekzos kenderaan larut dalam air hujan membentuk HUJAN ASID (mengakis bangunan, merosakkan daun, mengasidkan sungai).',
          'Klorofluorokarbon (CFC) daripada penyaman udara lama dan aerosol merosakkan LAPISAN OZON, membenarkan sinar ultraungu (UV) berbahaya menembusi Bumi (kanser kulit dan katarak).',
          'Lebihan gas rumah hijau seperti karbon dioksida dan metana memerangkap haba menyebabkan PEMANASAN GLOBAL dan pencairan ais kutub.',
          'Langkah kawalan: gunakan pengangkutan awam, pasang penukar bermangkin pada ekzos, hentikan pembakaran terbuka, dan guna produk bebas CFC.',
        ],
        keyTerms: [
          {
            bm: 'Hujan Asid',
            en: 'Acid Rain',
            meaning: 'Air hujan berasid akibat pelarutan gas sulfur dioksida dan nitrogen dioksida.',
          },
          {
            bm: 'Penipisan Ozon',
            en: 'Ozone Depletion',
            meaning: 'Kemusnahan lapisan ozon di stratosfera oleh bahan kimia CFC.',
          },
        ],
        examTip:
          'Pastikan anda TIDAK tertukar punca pencemaran: CFC -> Lapisan Ozon; Sulfur dioksida -> Hujan Asid; Karbon dioksida -> Pemanasan Global (Kesan Rumah Hijau).',
      },
    ],
    examTraps: [
      {
        trap: 'Menganggap karbon dioksida adalah punca utama penipisan lapisan ozon.',
        fix: 'Penipisan lapisan ozon disebabkan oleh CFC (klorofluorokarbon), manakala karbon dioksida menyebabkan kesan rumah hijau dan pemanasan global.',
      },
      {
        trap: 'Memilih alat pemadam api jenis air untuk kebakaran minyak di dapur atau peralatan elektrik.',
        fix: 'Air mengkonduksi elektrik (bahaya renjatan) dan tenggelam di bawah minyak panas; gunakan pemadam api karbon dioksida, serbuk kering, atau selimut api.',
      },
    ],
    mnemonics: [
      {
        title: 'Peratusan Gas Udara (N.O.G.K)',
        formula: 'Nasi 78, Opor 21, Garam 0.97, Kicap 0.03',
        meaning: 'Nitrogen 78%, Oksigen 21%, Gas nadir/lain 0.97%, Karbon dioksida 0.03%.',
      },
      {
        title: 'Padanan Pencemar Udara (C.S.K)',
        formula: 'CFC -> Ozon, Sulfur dioksida -> Hujan Asid, Karbon dioksida -> Rumah Hijau',
        meaning: 'Pasangan tetap bahan pencemar dengan kesan alam sekitarnya.',
      },
    ],
    questions: [
      {
        id: 'f1-7-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Gas manakah yang merangkumi 78% daripada komposisi udara bersih dan membantu mencairkan oksigen?',
        promptEn: 'Which gas makes up 78% of clean air and helps dilute oxygen?',
        options: ['Oksigen', 'Karbon dioksida', 'Nitrogen', 'Argon'],
        correctIndex: 2,
        hint: 'Ia gas paling banyak dalam atmosfera Bumi.',
        explanation:
          'Nitrogen membentuk 78% udara dan mengawal kadar pembakaran supaya tidak berlaku terlalu pantas.',
      },
      {
        id: 'f1-7-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Bahan pencemar udara manakah yang bertindak balas dengan air hujan untuk menghasilkan hujan asid?',
        promptEn: 'Which air pollutant reacts with rainwater to produce acid rain?',
        options: ['Klorofluorokarbon (CFC)', 'Sulfur dioksida', 'Gas helium', 'Wap air'],
        correctIndex: 1,
        hint: 'Gas berasid ini banyak dibebaskan daripada pembakaran arang batu dan kilang.',
        explanation:
          'Sulfur dioksida dan nitrogen dioksida larut dalam air hujan membentuk asid sulfurus/sulfurik dan asid nitrik.',
      },
      {
        id: 'f1-7-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Seorang murid meletakkan dua lilin menyala di atas meja. Lilin P dibiarkan terdedah manakala Lilin Q ditutup dengan balang kaca. Selepas 15 saat, Lilin Q padam. Apakah pemboleh ubah yang dimanipulasi dan inferens bagi pemerhatian ini?',
        promptEn:
          'A student places two lit candles on a table. Candle P is left uncovered while Candle Q is covered with a glass jar. After 15 seconds, Candle Q goes out. What is the manipulated variable and inference?',
        options: [
          'PM: Saiz lilin; Inferens: Lilin Q kehabisan haba',
          'PM: Kehadiran / bekalan oksigen; Inferens: Lilin Q padam kerana semua oksigen telah habis digunakan',
          'PM: Masa nyalaan; Inferens: Nitrogen dalam balang meletup',
          'PM: Jenis balang kaca; Inferens: Lilin Q terlalu sejuk',
        ],
        correctIndex: 1,
        hint: 'Menutup lilin dengan balang kaca mengehadkan bekalan satu gas penyokong pembakaran.',
        explanation:
          'Keadaan yang berbeza ialah bekalan oksigen (PM). Lilin Q padam kerana oksigen di dalam balang tertutup telah habis digunakan untuk pembakaran.',
      },
      {
        id: 'f1-7-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah peti agihan elektrik di makmal komputer tiba-tiba terbakar dengan percikan api. Mengapakah guru melarang murid menyiram air ke atas kebakaran tersebut dan memilih pemadam api karbon dioksida?',
        promptEn:
          'An electrical distribution box in the computer lab catches fire with sparks. Why does the teacher forbid pouring water and choose a carbon dioxide extinguisher instead?',
        options: [
          'Air boleh menyebabkan renjatan elektrik, manakala karbon dioksida tidak mengkonduksi elektrik dan menyekat oksigen',
          'Air membekukan wayar tembaga menjadi rapuh',
          'Karbon dioksida bertindak balas dengan api menghasilkan oksigen segar',
          'Air menghasilkan terlalu banyak karbon monoksida',
        ],
        correctIndex: 0,
        hint: 'Fikirkan sifat kekonduksian elektrik air paip dan ketumpatan gas CO2.',
        explanation:
          'Air mengkonduksi elektrik dan berbahaya kepada pemadam api. Gas karbon dioksida selamat untuk alat elektrik, lebih tumpat daripada udara, dan menyesarkan oksigen dari segi tiga api.',
      },
      {
        id: 'f1-7-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Penebangan hutan secara besar-besaran untuk pembangunan menjejaskan kitar karbon di Bumi. Jelaskan bagaimana aktiviti ini menyebabkan suhu Bumi meningkat.',
        promptEn:
          'Large-scale deforestation affects the carbon cycle on Earth. Explain how this activity causes global temperatures to rise.',
        keywords: ['fotosintesis', 'karbon dioksida', 'haba/rumah hijau'],
        modelAnswer:
          'Kurang pokok bermakna kadar fotosintesis berkurang, menyebabkan lebih sedikit karbon dioksida diserap dari udara. Kepekatan karbon dioksida yang tinggi di atmosfera memerangkap lebih banyak haba (kesan rumah hijau), lalu meningkatkan suhu Bumi.',
        hint: 'Kaitkan kekurangan pokok dengan fotosintesis, paras karbon dioksida, dan pemerangkapan haba.',
        explanation:
          'Markah penuh menghubungkan tiga rantaian sebab-akibat: kurang fotosintesis -> CO2 meningkat -> lebih banyak haba terperangkap oleh kesan rumah hijau.',
      },
    ],
  },
  {
    id: 'f1-8',
    form: 1,
    number: 8,
    title: 'Cahaya dan Optik',
    titleEn: 'Light and Optics',
    theme: 'Tema 4: Tenaga dan Kelestarian Hidup',
    summary:
      'Ciri imej cermin satah, cekung dan cembung, hukum pantulan, pembiasan cahaya, penyebaran pelangi ROYGBIV, penyerakan cahaya, serta penambahan dan penolakan warna.',
    bigIdea:
      'Cahaya bergerak dalam garis lurus pada kelajuan tinggi, tetapi boleh dipantul, dibias, disebar, dan diserak apabila menemui permukaan atau medium berbeza.',
    analogyHook:
      'Penyebaran cahaya dalam prisma sama seperti motosikal dan lori masuk ke jalan berpasir secara serong: kenderaan yang lebih perlahan (cahaya ungu) membelok paling tajam!',
    labId: 'optics-prism',
    visualDiagram: {
      type: 'flow',
      title: 'Fenomena Utama Cahaya & Optik',
      titleEn: 'Key Light & Optics Phenomena',
      subtitle: 'Klik setiap fenomena untuk membezakan pantulan, pembiasan, penyebaran, dan penyerakan.',
      nodes: [
        {
          id: 'f1-8-n1',
          label: 'Pantulan Cahaya (i = r)',
          labelEn: 'Light Reflection (i = r)',
          role: 'Cermin Satah, Cekung, Cembung',
          detail:
            'Sudut tuju (i) sentiasa sama dengan sudut pantulan (r). Cermin satah membentuk imej maya, tegak, sama saiz, jarak sama, dan songsang sisi.',
          example: 'Cermin cembung di selekoh tajam jalan raya memberi medan penglihatan luas.',
          accent: 'primary',
        },
        {
          id: 'f1-8-n2',
          label: 'Pembiasan Cahaya',
          labelEn: 'Refraction of Light',
          role: 'Perubahan Kelajuan Antara Medium',
          detail:
            'Cahaya membengkok mendekati garis normal apabila masuk ke medium lebih tumpat (udara -> kaca/air) kerana kelajuannya berkurang.',
          example: 'Kolam renang kelihatan lebih cetek dan pensel dalam gelas air kelihatan bengkok.',
          accent: 'f1',
        },
        {
          id: 'f1-8-n3',
          label: 'Penyebaran Cahaya (ROYGBIV)',
          labelEn: 'Dispersion of Light',
          role: 'Prisma & Pelangi',
          detail:
            'Cahaya putih dipecahkan kepada 7 warna spektrum. Cahaya merah bergerak paling laju dalam kaca (paling kurang dibias), manakala ungu paling perlahan (paling banyak dibias).',
          example: 'Pelangi terbentuk selepas hujan apabila titisan air bertindak seperti prisma.',
          accent: 'gold',
        },
        {
          id: 'f1-8-n4',
          label: 'Penyerakan Cahaya',
          labelEn: 'Scattering of Light',
          role: 'Langit Biru & Senja Merah',
          detail:
            'Zarah gas dan habuk di atmosfera menyerakkan cahaya biru (panjang gelombang pendek) ke semua arah waktu tengah hari; waktu senja cahaya merah terus menembusi atmosfera tebal.',
          example: 'Langit kelihatan merah jingga ketika matahari terbenam.',
          accent: 'danger',
        },
        {
          id: 'f1-8-n5',
          label: 'Penambahan & Penolakan Warna',
          labelEn: 'Addition & Subtraction of Colours',
          role: 'Warna Primer: Merah, Hijau, Biru',
          detail:
            'Gabungan cahaya Merah + Hijau + Biru menghasilkan cahaya putih. Penapis warna hanya membenarkan warna sendiri melaluinya dan menyerap warna lain.',
          example: 'Objek merah di bawah cahaya hijau kelihatan hitam kerana warna hijau diserap.',
          accent: 'f2',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-8-l1',
        title: 'Ciri Imej Cermin & Hukum Pantulan',
        titleEn: 'Mirror Image Characteristics & Law of Reflection',
        analogy:
          'Perkataan AMBULANCE ditulis terbalik di hadapan van supaya pemandu di hadapan membacanya betul dalam cermin pandang belakang kerana cermin satah menghasilkan imej songsang sisi.',
        points: [
          'Cermin satah menghasilkan imej: maya (tidak dapat ditayangkan pada skrin), tegak, sama saiz dengan objek, jarak imej sama dengan jarak objek, dan songsang sisi.',
          'Cermin cembung (melengkung ke luar) sentiasa menghasilkan imej maya, tegak, dan DIPERKECIL untuk medan penglihatan luas (cermin sisi kereta, cermin keselamatan kedai).',
          'Cermin cekung (melengkung ke dalam) membesarkan imej apabila objek dekat (cermin solek, cermin doktor gigi).',
          'Menurut Hukum Pantulan: sinar tuju, sinar pantulan, dan garis normal berada pada satah sama, serta sudut tuju (i) = sudut pantulan (r) diukur dari garis NORMAL.',
        ],
        keyTerms: [
          {
            bm: 'Imej Maya',
            en: 'Virtual Image',
            meaning: 'Imej yang hanya boleh dilihat dalam cermin dan tidak dapat terbentuk di atas skrin.',
          },
          {
            bm: 'Garis Normal',
            en: 'Normal Line',
            meaning: 'Garis bayangan yang berserenjang (90°) dengan permukaan cermin pada titik tuju.',
          },
          {
            bm: 'Songsang Sisi',
            en: 'Laterally Inverted',
            meaning: 'Keadaan di mana bahagian kanan objek kelihatan di sebelah kiri dalam imej.',
          },
        ],
        examTip:
          'Perangkap kiraan sudut pantulan: jika sinar tuju membuat sudut 30° dengan PERMUKAAN CERMIN, sudut tuju i bukan 30°! Tolak daripada 90°: i = 90° - 30° = 60°, maka r = 60°.',
      },
      {
        id: 'f1-8-l2',
        title: 'Pembiasan Cahaya & Penyebaran Spektrum Prisma',
        titleEn: 'Refraction of Light & Prism Dispersion',
        analogy:
          'Cahaya masuk dari udara ke air seperti orang berlari dari padang rumput ke dalam air cetek: langkahnya terus menjadi perlahan dan arahnya membengkok mendekati garis tegak.',
        points: [
          'Pembiasan berlaku apabila cahaya merambat secara serong melalui dua medium berbeza ketumpatan optik kerana kelajuan cahaya berubah.',
          'Dari kurang tumpat (udara) ke lebih tumpat (air/kaca): cahaya perlahan dan membengkok MENDEKATI garis normal.',
          'Dari lebih tumpat (air/kaca) ke kurang tumpat (udara): cahaya bertambah laju dan membengkok MENJAUHI garis normal (sebab itulah ikan dalam kolam kelihatan lebih dekat dengan permukaan).',
          'Dalam penyebaran melalui prisma, cahaya putih terpecah kepada 7 warna dari atas ke bawah: Merah, Jingga, Kuning, Hijau, Biru, Indigo, Ungu (Merah paling kurang dibias, Ungu paling banyak dibias).',
        ],
        keyTerms: [
          {
            bm: 'Pembiasan Cahaya',
            en: 'Refraction of Light',
            meaning: 'Pembengkokan alur cahaya apabila merentas sempadan dua medium berbeza ketumpatan optik.',
          },
          {
            bm: 'Penyebaran Cahaya',
            en: 'Dispersion of Light',
            meaning: 'Pemecahan cahaya putih kepada tujuh juzuk warna spektrum.',
          },
        ],
        examTip:
          'Jika cahaya masuk pada sudut 0° dengan garis normal (tegak tepat 90° pada permukaan kaca), cahaya TIDAK membengkok walaupun kelajuannya berubah!',
      },
      {
        id: 'f1-8-l3',
        title: 'Penyerakan Cahaya & Penambahan/Penolakan Warna',
        titleEn: 'Scattering of Light & Colour Addition/Subtraction',
        analogy:
          'Ombak kecil (cahaya biru) mudah terhalang dan terpantul oleh batu kecil di laut (zarah udara), sedangkan ombak panjang (cahaya merah) terus melepasi halangan hingga sampai ke mata pada waktu senja.',
        points: [
          'Penyerakan cahaya berlaku apabila sinaran cahaya dipantul dan disebar ke semua arah oleh zarah gas dan habuk di atmosfera.',
          'Waktu tengah hari, cahaya biru berpanjang gelombang pendek paling banyak diserakkan menjadikan langit kelihatan biru; waktu senja, jarak atmosfera lebih jauh menyebabkan cahaya merah/jingga mendominasi.',
          'Tiga warna primer cahaya ialah Merah, Hijau, dan Biru (RGB): Merah + Hijau = Kuning; Merah + Biru = Magenta; Hijau + Biru = Sian; ketiga-tiganya = Putih.',
          'Penolakan cahaya berlaku pada penapis warna dan pigmen objek: penapis warna primer hanya meluluskan warnanya sendiri, manakala objek berwarna memantulkan warnanya sendiri dan menyerap warna lain.',
        ],
        keyTerms: [
          {
            bm: 'Penyerakan Cahaya',
            en: 'Scattering of Light',
            meaning: 'Pemantulan sinaran cahaya ke pelbagai arah oleh molekul udara dan habuk.',
          },
          {
            bm: 'Warna Primer Cahaya',
            en: 'Primary Colours of Light',
            meaning: 'Merah, hijau, dan biru yang tidak boleh dihasilkan melalui pencampuran warna lain.',
          },
        ],
        examTip:
          'Jangan keliru antara warna primer CAHAYA (Merah, Hijau, Biru) dengan warna primer CAT/PIGMEN di kelas seni (Merah, Biru, Kuning)!',
      },
    ],
    examTraps: [
      {
        trap: 'Menganggap sudut antara sinar tuju dan permukaan cermin sebagai sudut tuju (i).',
        fix: 'Sudut tuju (i) dan sudut pantulan (r) MESTI diukur dari GARIS NORMAL (garis 90° dengan cermin).',
      },
      {
        trap: 'Menyangka warna kuning ialah warna primer cahaya dalam Sains.',
        fix: 'Dalam optik Sains, warna primer cahaya ialah Merah, Hijau, dan Biru (MGB). Kuning ialah warna sekunder hasil Merah + Hijau.',
      },
    ],
    mnemonics: [
      {
        title: '7 Warna Pelangi dari Atas ke Bawah (M.J.K.H.B.I.U)',
        formula: 'Mat Jual Kacang Hijau Bersama Isteri Udin',
        meaning: 'Merah (kurang dibias), Jingga, Kuning, Hijau, Biru, Indigo, Ungu (paling banyak dibias).',
      },
      {
        title: 'Pembiasan Cahaya (Ku.Le.De / Le.Ku.Ja)',
        formula: 'Kurang ke Lebih = Dekati Normal; Lebih ke Kurang = Jauhi Normal',
        meaning: 'Ingat arah pembengkokan sinar cahaya berbanding garis normal.',
      },
    ],
    questions: [
      {
        id: 'f1-8-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Apakah ciri imej yang sentiasa terbentuk oleh cermin cembung yang dipasang di selekoh jalan raya?',
        promptEn: 'What are the characteristics of the image always formed by a convex mirror at a road bend?',
        options: [
          'Nyata, songsang, dan dibesarkan',
          'Maya, tegak, dan diperkecil',
          'Maya, tegak, dan sama saiz',
          'Nyata, tegak, dan diperkecil',
        ],
        correctIndex: 1,
        hint: 'Cermin cembung membolehkan pemandu melihat kawasan yang luas.',
        explanation:
          'Cermin cembung sentiasa membentuk imej maya, tegak, dan lebih kecil daripada objek untuk memberi medan penglihatan yang luas.',
      },
      {
        id: 'f1-8-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Apabila lampu suluh cahaya merah dan cahaya hijau dipancarkan serentak ke atas skrin putih, apakah warna yang terbentuk di kawasan pertindihan?',
        promptEn: 'When red and green spotlights are shone together on a white screen, what colour appears in the overlapping region?',
        options: ['Sian', 'Magenta', 'Kuning', 'Putih'],
        correctIndex: 2,
        hint: 'Merah + Hijau menghasilkan warna sekunder yang cerah.',
        explanation:
          'Dalam penambahan cahaya berwarna, Merah + Hijau = Kuning, Merah + Biru = Magenta, dan Hijau + Biru = Sian.',
      },
      {
        id: 'f1-8-q3',
        tier: 2,
        uasaSection: 'B',
        prompt: 'Padankan fenomena optik berikut dengan kejadian harian yang betul.',
        promptEn: 'Match each optical phenomenon with the correct daily occurrence.',
        matchingPairs: [
          {
            left: 'Pembiasan cahaya',
            right: 'Dasar kolam renang kelihatan lebih cetek daripada kedalaman sebenar',
          },
          {
            left: 'Penyebaran cahaya',
            right: 'Pembentukan pelangi 7 warna selepas hujan',
          },
          {
            left: 'Penyerakan cahaya',
            right: 'Langit berwarna biru pada waktu tengah hari',
          },
        ],
        hint: 'Bezakan perubahan kelajuan medium, pemecahan spektrum, dan pantulan oleh habuk/gas udara.',
        explanation:
          'Kolam kelihatan cetek akibat pembiasan, pelangi akibat penyebaran melalui titisan air, dan langit biru akibat penyerakan cahaya biru.',
      },
      {
        id: 'f1-8-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebiji bola berwarna biru diletakkan di dalam bilik gelap dan disinari hanya dengan cahaya lampu merah. Apakah warna bola itu kelihatan kepada pemerhati?',
        promptEn:
          'A blue ball is placed in a dark room and illuminated only with red light. What colour does the ball appear to an observer?',
        options: ['Biru gelap', 'Magenta', 'Hitam', 'Merah'],
        correctIndex: 2,
        hint: 'Objek biru hanya dapat memantulkan cahaya biru; apakah yang berlaku kepada cahaya merah?',
        explanation:
          'Pigmen biru pada bola hanya memantulkan cahaya biru dan menyerap semua warna lain. Apabila disinari cahaya merah sahaja, cahaya merah diserap sepenuhnya dan tiada cahaya dipantulkan ke mata, maka bola kelihatan hitam.',
      },
      {
        id: 'f1-8-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seekor ikan berenang pada kedalaman 1.5 meter di dalam sungai, tetapi seorang pemancing melihat ikan itu seolah-olah berada lebih hampir dengan permukaan air. Terangkan fenomena ini berdasarkan perambatan cahaya.',
        promptEn:
          'A fish swims 1.5 metres deep in a river, yet a fisherman sees it appearing closer to the water surface. Explain this phenomenon based on light propagation.',
        keywords: ['pembiasan', 'menjauhi normal', 'lebih laju', 'cetek'],
        modelAnswer:
          'Fenomena ini disebabkan oleh pembiasan cahaya. Cahaya dari ikan bergerak dari air (medium lebih tumpat) ke udara (medium kurang tumpat), lalu bergerak lebih laju dan membengkok menjauhi garis normal. Mata melihat imej ikan pada kedudukan yang lebih cetek daripada kedudukan sebenar.',
        hint: 'Nyatakan arah perjalanan cahaya (air ke udara), kelajuan cahaya, dan arah pembengkokan berbanding garis normal.',
        explanation:
          'Jawapan tepat menerangkan pembiasan cahaya dari medium lebih tumpat ke kurang tumpat yang membengkok menjauhi garis normal.',
      },
    ],
  },
  {
    id: 'f1-9',
    form: 1,
    number: 9,
    title: 'Bumi',
    titleEn: 'Earth',
    theme: 'Tema 5: Penerokaan Bumi dan Angkasa Lepas',
    summary:
      'Sistem dan struktur lapisan Bumi serta atmosfera, jenis batuan igneus, sedimen dan metamorfik, proses eksogen dan endogen, geobencana, serta sumber Bumi.',
    bigIdea:
      'Bumi ialah planet dinamik yang terdiri daripada empat sfera saling berinteraksi dan sentiasa berubah melalui proses dari dalam kerak (endogen) serta di permukaan (eksogen).',
    analogyHook:
      'Struktur Bumi persis sebiji telur rebus: kulit luar yang nipis dan retak-retak ialah kerak bumi, putih telur yang tebal ialah mantel, dan kuning telur yang panas di tengah ialah teras bumi.',
    visualDiagram: {
      type: 'layers',
      title: 'Struktur Lapisan Bumi & Sfera Alam',
      titleEn: 'Earth Layers & Systems Structure',
      subtitle: 'Klik setiap lapisan dari luar ke dalam untuk memahami sifat dan peranannya.',
      nodes: [
        {
          id: 'f1-9-n1',
          label: 'Atmosfera, Hidrosfera & Biosfera',
          labelEn: 'Atmosphere, Hydrosphere & Biosphere',
          role: 'Sfera Kehidupan di Luar',
          detail:
            'Atmosfera ialah zon udara (troposfera hingga eksosfera), hidrosfera ialah zon air (lautan, sungai, glasier), dan biosfera ialah zon semua hidupan.',
          example: 'Lapisan ozon berada di stratosfera; cuaca berlaku di troposfera.',
          accent: 'f1',
        },
        {
          id: 'f1-9-n2',
          label: 'Kerak Bumi (Litosfera)',
          labelEn: 'Earth Crust',
          role: 'Lapisan Paling Luar & Nipis',
          detail:
            'Lapisan pepejal paling luar dan paling sejuk, terbahagi kepada kepingan plat tektonik yang bergerak perlahan.',
          example: 'Terdiri daripada kerak benua dan kerak lautan.',
          accent: 'gold',
        },
        {
          id: 'f1-9-n3',
          label: 'Mantel',
          labelEn: 'Mantle',
          role: 'Lapisan Paling Tebal',
          detail:
            'Terdiri daripada batuan separa cecair (magma) yang sangat panas dengan arus perolakan yang menggerakkan plat tektonik kerak.',
          example: 'Merangkumi lebih 80% isi padu Bumi.',
          accent: 'danger',
        },
        {
          id: 'f1-9-n4',
          label: 'Teras Luar (Cecair)',
          labelEn: 'Outer Core (Liquid)',
          role: 'Besi & Nikel Lebur',
          detail:
            'Lapisan cecair logam besi dan nikel yang sangat panas; pergerakannya menjana medan magnet Bumi.',
          example: 'Medan magnet melindungi Bumi daripada angin suria.',
          accent: 'primary',
        },
        {
          id: 'f1-9-n5',
          label: 'Teras Dalam (Pepejal)',
          labelEn: 'Inner Core (Solid)',
          role: 'Pusat Paling Panas & Tekanan Tertinggi',
          detail:
            'Walaupun paling panas, teras dalam kekal dalam keadaan PEPEJAL (besi dan nikel) kerana tekanan yang amat tinggi daripada lapisan di atasnya.',
          example: 'Suhu mencecah lebih 5000°C.',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-9-l1',
        title: 'Sistem Bumi, Struktur Lapisan & Lapisan Atmosfera',
        titleEn: 'Earth Systems, Internal Structure & Atmosphere',
        analogy:
          'Empat sistem Bumi macam kumpulan kugiran: Atmosfera (udara), Hidrosfera (air), Geosfera (batuan/tanah), dan Biosfera (hidupan) bermain serentak untuk mengekalkan kehidupan.',
        points: [
          'Bumi mempunyai 4 komponen sistem: Atmosfera (gas), Hidrosfera (air), Geosfera (batuan dan tanah), dan Biosfera (semua benda hidup).',
          'Atmosfera mempunyai 5 lapisan dari bawah ke atas: Troposfera (berlaku cuaca, awan, hujan), Stratosfera (lapisan ozon, kapal terbang), Mesosfera (membakar meteor), Termosfera (ionosfera pantul gelombang radio, aurora), dan Eksosfera (satelit).',
          'Dari permukaan ke pusat Bumi: Kerak (pepejal nipis) -> Mantel (paling tebal, magma separa cecair) -> Teras Luar (cecair besi/nikel) -> Teras Dalam (pepejal besi/nikel akibat tekanan tinggi).',
          'Lautan juga terbahagi kepada Zon Permukaan (cukup cahaya untuk tumbuhan laut), Zon Tengah Malam (gelap dan sejuk), dan Zon Gelap (tekanan sangat tinggi, hidupan bercahaya sendiri).',
        ],
        keyTerms: [
          {
            bm: 'Stratosfera',
            en: 'Stratosphere',
            meaning: 'Lapisan atmosfera kedua yang mengandungi lapisan ozon untuk menyerap sinar UV.',
          },
          {
            bm: 'Teras Dalam',
            en: 'Inner Core',
            meaning: 'Pusat Bumi yang berbentuk pepejal besi dan nikel akibat tekanan amat tinggi.',
          },
        ],
        examTip:
          'Soalan kegemaran UASA tentang lapisan atmosfera: pembakaran meteor berlaku di MESOSFERA, cuaca di TROPOSFERA, dan ozon di STRATOSFERA!',
      },
      {
        id: 'f1-9-l2',
        title: 'Jenis Batuan & Proses Eksogen vs Endogen',
        titleEn: 'Rock Types & Exogenic vs Endogenic Processes',
        analogy:
          'Batuan Igneus macam agar-agar panas yang membeku, batuan Sedimen macam kuih lapis yang ditekan berlapis-lapis, dan batuan Metamorfik macam kuih yang dibakar semula dengan haba dan tekanan tinggi.',
        points: [
          'Batuan Igneus terbentuk daripada penyejukan dan pemejalan magma atau lava gunung berapi (contoh: granit, basalt); keras dan tidak mengandungi fosil.',
          'Batuan Sedimen terbentuk daripada pemendapan serpihan batuan, pasir, dan sisa hidupan di dasar laut/sungai dalam bentuk lapisan (contoh: batu kapur, batu pasir, syal) dan BOLEH mengandungi fosil.',
          'Batuan Metamorfik terbentuk apabila batuan igneus atau sedimen mengalami haba dan tekanan sangat tinggi (contoh: batu kapur menjadi marmar; syal menjadi slat).',
          'Proses Eksogen berlaku di permukaan Bumi (luluhawa, hakisan, susutan darat, angkutan dan pemendapan); Proses Endogen berpunca dari dalam Bumi (perolakan mantel, aktiviti magma, pergerakan plat tektonik).',
        ],
        keyTerms: [
          {
            bm: 'Batuan Sedimen',
            en: 'Sedimentary Rock',
            meaning: 'Batuan berlapis daripada pemendapan bahan terhakis yang kerap mengandungi fosil.',
          },
          {
            bm: 'Proses Endogen',
            en: 'Endogenic Process',
            meaning: 'Proses yang berpunca dari dalam Bumi seperti pergerakan kerak dan gunung berapi.',
          },
        ],
        examTip:
          'Jika soalan sebut batu berlapis atau ada Fosil, jawapannya pasti Batuan SEDIMEN! Batuan Igneus terlalu panas semasa terbentuk untuk mengekalkan fosil.',
      },
      {
        id: 'f1-9-l3',
        title: 'Geobencana, Usia Bumi & Sumber Bumi',
        titleEn: 'Geohazards, Age of Earth & Earth Resources',
        analogy:
          'Arang batu dan petroleum ibarat bateri tenaga matahari purba yang disimpan di bawah tanah selama berjuta-juta tahun: sekali habis dibakar, ia tidak boleh diganti dalam hayat kita.',
        points: [
          'Geobencana ialah bencana alam akibat proses bumi seperti gempa bumi, tsunami, letusan gunung berapi, tanah runtuh, lubang benam, dan pemanasan global.',
          'Alat amaran awal seperti seismometer (mengesan gegaran gempa) dan pelampung pengesan tsunami di laut membantu mengurangkan kehilangan nyawa.',
          'Skala masa geologi dan fosil menunjukkan usia Bumi sekitar 4.5 bilion tahun; fosil ialah sisa atau kesan hidupan purba yang terawet dalam batuan sedimen.',
          'Sumber Bumi termasuk air permukaan (sungai/tasik), air bawah tanah (akuifer, berisiko tercemar oleh resapan racun/sampah), mineral ekonomi (bijih timah, emas, kuarza), dan bahan api fosil (petroleum, gas asli, arang batu).',
        ],
        keyTerms: [
          {
            bm: 'Geobencana',
            en: 'Geohazard',
            meaning: 'Fenomena semula jadi berbahaya yang berpunca daripada proses geologi Bumi.',
          },
          {
            bm: 'Fosil',
            en: 'Fossil',
            meaning: 'Sisa atau kesan tumbuhan dan haiwan purba yang terawet dalam batuan sedimen.',
          },
          {
            bm: 'Hidroterma',
            en: 'Hydrothermal',
            meaning: 'Proses air bawah tanah dipanaskan oleh haba magma untuk menghasilkan kolam air panas atau tenaga geoterma.',
          },
        ],
        examTip:
          'Ingat kebaikan pembinaan kawasan tadahan dan larangan penebangan pokok di lereng bukit: akar pokok mencengkam tanah untuk mencegah geobencana TANAH RUNTUH.',
      },
    ],
    examTraps: [
      {
        trap: 'Menyangka Teras Dalam adalah cecair kerana paling panas di pusat Bumi.',
        fix: 'Teras Luar ialah cecair, manakala Teras Dalam adalah PEPEJAL kerana tekanan luar biasa daripada semua lapisan Bumi di atasnya memaksa atom besi kekal rapat.',
      },
      {
        trap: 'Mengelaskan luluhawa dan hakisan sungai sebagai proses endogen.',
        fix: 'Eksogen = luar/permukaan (hakisan, luluhawa, pemendapan); Endogen = dalam (magma, pergerakan plat tektonik, gempa bumi).',
      },
    ],
    mnemonics: [
      {
        title: '5 Lapisan Atmosfera dari Bawah ke Atas (T.S.M.T.E)',
        formula: 'Tolong Saya Makan Tempe Enak',
        meaning: 'Troposfera (cuaca) -> Stratosfera (ozon) -> Mesosfera (meteor) -> Termosfera (aurora/radio) -> Eksosfera (satelit).',
      },
      {
        title: '3 Jenis Batuan (I.S.M)',
        formula: 'Ikan Segar Masak',
        meaning: 'Igneus (magma sejuk), Sedimen (mendapan & fosil), Metamorfik (haba & tekanan).',
      },
    ],
    questions: [
      {
        id: 'f1-9-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Di lapisan atmosfera manakah kebanyakan meteor terbakar dan hancur sebelum sampai ke permukaan Bumi?',
        promptEn: 'In which atmospheric layer do most meteors burn up before reaching the Earth surface?',
        options: ['Troposfera', 'Stratosfera', 'Mesosfera', 'Eksosfera'],
        correctIndex: 2,
        hint: 'Ia lapisan ketiga (tengah-tengah) dalam susunan T.S.M.T.E.',
        explanation:
          'Mesosfera ialah lapisan atmosfera paling sejuk di tengah yang membakar dan memusnahkan meteor akibat geseran udara.',
      },
      {
        id: 'f1-9-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Jenis batuan manakah yang terbentuk secara berlapis-lapis daripada pemendapan pasir dan kerap mengandungi fosil?',
        promptEn: 'Which type of rock forms in layers from sediment deposition and often contains fossils?',
        options: ['Batuan igneus', 'Batuan sedimen', 'Batuan metamorfik', 'Batuan granit'],
        correctIndex: 1,
        hint: 'Batu kapur dan batu pasir tergolong dalam kumpulan ini.',
        explanation:
          'Batuan sedimen terbentuk daripada pemendapan bahan terhakis dan bangkai organisma tanpa suhu lebur, membolehkan fosil terpelihara.',
      },
      {
        id: 'f1-9-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Penduduk kampung di kaki bukit mendapati air telaga bawah tanah mereka mula berbau busuk beberapa bulan selepas sebuah tapak pelupusan sampah tanpa alas kalis dibuka berhampiran. Apakah punca pencemaran sumber air bawah tanah tersebut?',
        promptEn:
          'Villagers at the foot of a hill find their well water smelling foul months after an unlined landfill opens nearby. What causes this groundwater contamination?',
        options: [
          'Gas ozon dari stratosfera turun terus ke dalam telaga',
          'Air hujan melarutkan bahan toksik sampah (larut lesap) dan meresap melalui tanah ke akuifer',
          'Batuan igneus teras dalam meletup ke permukaan',
          'Kadar fotosintesis pokok bukit terlalu tinggi',
        ],
        correctIndex: 1,
        hint: 'Air hujan boleh membawa bahan terlarut meresap ke dalam tanah.',
        explanation:
          'Air hujan yang melalui timbunan sampah menghasilkan cecair larut lesap beracun yang meresap melalui tanah berliang mencemari air bawah tanah (akuifer).',
      },
      {
        id: 'f1-9-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Mengapakah Teras Dalam Bumi kekal dalam keadaan pepejal walaupun suhunya melebihi 5000°C (lebih panas daripada takat lebur besi di permukaan)?',
        promptEn:
          'Why does the Earth Inner Core remain solid even though its temperature exceeds 5000°C (hotter than iron melting point at the surface)?',
        options: [
          'Teras dalam diperbuat daripada batu kapur yang tidak boleh cair',
          'Tekanan amat tinggi daripada lapisan Bumi di atas memampatkan atom besi kekal pepejal',
          'Air lautan menyejukkan teras dalam secara berterusan',
          'Tiada haba dihasilkan di pusat Bumi',
        ],
        correctIndex: 1,
        hint: 'Tekanan tinggi meningkatkan takat lebur sesuatu bahan.',
        explanation:
          'Walaupun suhu ekstrem, tekanan melampau di pusat Bumi memaksa zarah besi dan nikel kekal rapat dalam keadaan pepejal.',
      },
      {
        id: 'f1-9-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Aktiviti pembalakan dan perataan lereng bukit sering mengundang geobencana tanah runtuh ketika musim hujan lebat. Jelaskan peranan akar tumbuhan dalam mencegah tanah runtuh dan cadangkan satu langkah kejuruteraan untuk mengukuhkan cerun.',
        promptEn:
          'Logging and hill-slope clearing often trigger landslides during heavy rain. Explain the role of plant roots in preventing landslides and suggest one engineering measure to stabilise slopes.',
        keywords: ['akar', 'mencengkam/mengikat tanah', 'dinding penahan/saliran/teras'],
        modelAnswer:
          'Akar tumbuhan mencengkam dan mengikat zarah tanah supaya tidak mudah terhakis atau menggelongsor apabila tepu dengan air hujan. Langkah kejuruteraan yang sesuai ialah membina dinding penahan konkrit, membina sistem saliran air di cerun, atau menanam rumput penutup bumi secara teres.',
        hint: 'Nyatakan fungsi mekanikal akar terhadap tanah dan satu struktur binaan pada cerun.',
        explanation:
          'Kombinasi penjelasan biologi (akar mencengkam tanah) dan penyelesaian praktikal (dinding penahan / sistem saliran cerun) memberi markah penuh Bahagian C.',
      },
    ],
  },
];

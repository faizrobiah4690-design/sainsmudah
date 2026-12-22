import type { Chapter } from '../types/science';

export const form3Part2Chapters: Chapter[] = [
  {
    id: 'f3-6',
    form: 3,
    number: 6,
    title: 'Elektrik dan Kemagnetan',
    titleEn: 'Electricity and Magnetism',
    theme: 'Tema 3: Sains Fizik',
    summary:
      'Memahami penjanaan elektrik daripada sumber boleh baharu dan tidak boleh baharu, perbezaan arus terus dan arus ulang-alik, cara kerja transformer injak naik dan injak turun, grid nasional, serta pengiraan kuasa, tenaga, kos TNB dan pemilihan fius.',
    bigIdea:
      'Transformer membolehkan tenaga elektrik dihantar pada voltan sangat tinggi merentasi Grid Nasional bagi mengurangkan kehilangan haba dalam kabel, sebelum diturunkan semula ke 240 V yang selamat untuk rumah.',
    analogyHook:
      'Grid Nasional umpama penghantaran air melalui paip besar bertekanan tinggi dari empangan ke bandar, dan transformer di pencawang ialah injap penurun tekanan supaya paip di bilik mandi rumah anda tidak pecah.',
    labId: 'transformer-lab',
    visualDiagram: {
      type: 'flow',
      title: 'Penghantaran Elektrik dari Stesen Janakuasa ke Rumah',
      titleEn: 'Electricity Transmission from Power Station to Home',
      subtitle: 'Klik setiap peringkat untuk menjejaki perubahan voltan oleh transformer dan fungsinya',
      nodes: [
        {
          id: 'f3-6-n1',
          label: 'Penjana (11 kV / 25 kV AC)',
          labelEn: 'Generator (11 kV / 25 kV AC)',
          role: 'Penjanaan arus ulang-alik',
          detail:
            'Turbin yang diputar oleh stim, air, atau angin memutarkan magnet/gegelung dalam penjana untuk menghasilkan arus ulang-alik (AC) melalui aruhan elektromagnet.',
          example: 'Empangan Bakun dan stesen terma menjana voltan awal sekitar 11 kV hingga 25 kV.',
          accent: 'f3',
        },
        {
          id: 'f3-6-n2',
          label: 'Transformer Injak Naik (132-500 kV)',
          labelEn: 'Step-Up Transformer',
          role: 'Menaikkan voltan, menurunkan arus',
          detail:
            'Bilangan lilitan gegelung sekunder lebih banyak daripada primer (Ns > Np). Menaikkan voltan mengurangkan arus dalam kabel penghantaran supaya kehilangan tenaga haba (I²R) menjadi minimum.',
          example: 'Kabel Rangkaian Grid Nasional membawa voltan 132 kV, 275 kV atau 500 kV.',
          accent: 'danger',
        },
        {
          id: 'f3-6-n3',
          label: 'Transformer Injak Turun (Pencawang)',
          labelEn: 'Step-Down Transformer',
          role: 'Menurunkan voltan mengikut keperluan',
          detail:
            'Bilangan lilitan gegelung sekunder lebih sedikit daripada primer (Ns < Np). Menurunkan voltan secara berperingkat kepada 33 kV (industri berat), 11 kV (industri ringan), dan 240 V untuk rumah.',
          example: 'Pencawang TNB di kawasan perumahan menurunkan voltan ke 240 V.',
          accent: 'primary',
        },
        {
          id: 'f3-6-n4',
          label: 'Pendawaian Rumah & Keselamatan',
          labelEn: 'Home Wiring & Safety',
          role: 'Fius, MCB, dawai bumi dan ELCB',
          detail:
            'Peralatan rumah disambung pada 240 V secara selari. Dawai hidup (perang, 240 V), dawai neutral (biru, 0 V), dawai bumi (belang kuning-hijau) serta fius melindungi pengguna daripada renjatan dan litar pintas.',
          example: 'Fius 13 A dalam palam 3-pin melebur jika arus melebihi 13 A.',
          accent: 'gold',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-6-l1',
        title: 'Penjanaan Elektrik, Arus Terus (DC) dan Arus Ulang-Alik (AC)',
        titleEn: 'Electricity Generation, Direct Current (DC) and Alternating Current (AC)',
        analogy:
          'Arus Terus (DC) seperti kereta api satu hala yang sentiasa bergerak ke depan; Arus Ulang-Alik (AC) pula seperti gergaji kayu yang bergerak ulang-alik ke depan dan ke belakang dengan laju (50 kali sesaat di Malaysia).',
        points: [
          'Sumber tenaga boleh baharu: hidro, solar, angin, ombak, geoterma, biojisim. Sumber tidak boleh baharu: arang batu, gas asli, petroleum, tenaga nuklear.',
          'Penjanaan elektrik berlaku melalui aruhan elektromagnet apabila terdapat gerakan relatif antara konduktor (gegelung) dan medan magnet yang memotong garisan medan magnet.',
          'Arus Terus (DC): arus mengalir satu arah sahaja (contoh: sel kering, bateri kereta, panel solar). Paparan Osiloskop Sinar Katod (OSK) menunjukkan garis lurus mendatar.',
          'Arus Ulang-Alik (AC): arah aliran arus sentiasa berubah-ubah secara berkala (contoh: bekalan sesalur rumah 240 V, 50 Hz). Paparan OSK menunjukkan bentuk gelombang sinusoidal.',
        ],
        keyTerms: [
          {
            bm: 'Arus Terus (DC)',
            en: 'Direct Current',
            meaning: 'Arus elektrik yang mengalir dalam satu arah yang tetap sahaja.',
          },
          {
            bm: 'Arus Ulang-Alik (AC)',
            en: 'Alternating Current',
            meaning: 'Arus elektrik yang arah pengalirannya sentiasa berbalik-balik secara berkala.',
          },
          {
            bm: 'Osiloskop Sinar Katod (OSK)',
            en: 'Cathode Ray Oscilloscope (CRO)',
            meaning: 'Alat makmal yang memaparkan bentuk gelombang voltan DC dan AC.',
          },
        ],
        examTip:
          'Transformer HANYA berfungsi dengan Arus Ulang-Alik (AC) kerana AC menghasilkan medan magnet berubah-ubah dalam teras besi lembut; bateri DC tidak akan mengaruh arus pada gegelung sekunder!',
      },
      {
        id: 'f3-6-l2',
        title: 'Transformer Injak Naik, Injak Turun dan Grid Nasional',
        titleEn: 'Step-Up, Step-Down Transformers and National Grid',
        analogy:
          'Transformer seperti kotak gear basikal: gegelung primer ialah gear kayuhan, gegelung sekunder ialah gear roda belakang. Jika gegelung sekunder ada lebih banyak lilitan (Ns > Np), voltan "dinaikkan" ke gear lebih tinggi!',
        points: [
          'Persamaan transformer unggul: Vp / Vs = Np / Ns (Vp = voltan primer, Vs = voltan sekunder, Np = bilangan lilitan primer, Ns = bilangan lilitan sekunder).',
          'Transformer injak naik (Ns > Np, Vs > Vp): menaikkan voltan sebelum dihantar melalui kabel Grid Nasional supaya arus kecil dan tenaga haba yang hilang dapat diminimumkan.',
          'Transformer injak turun (Ns < Np, Vs < Vp): menurunkan voltan tinggi kepada tahap selamat (240 V bagi rumah, 5 V-12 V bagi pengecas telefon).',
          'Teras besi lembut berlamina digunakan dalam transformer kerana mudah dimagnetkan dan dinyahmagnetkan serta mengurangkan kehilangan tenaga haba akibat arus pusar.',
        ],
        keyTerms: [
          {
            bm: 'Transformer Injak Naik',
            en: 'Step-Up Transformer',
            meaning: 'Transformer yang meningkatkan voltan output dengan bilangan lilitan sekunder lebih banyak daripada primer.',
          },
          {
            bm: 'Transformer Injak Turun',
            en: 'Step-Down Transformer',
            meaning: 'Transformer yang menurunkan voltan output dengan bilangan lilitan sekunder lebih sedikit daripada primer.',
          },
          {
            bm: 'Rangkaian Grid Nasional',
            en: 'National Grid Network',
            meaning: 'Sistem kabel voltan tinggi yang menyambungkan semua stesen janakuasa dan pencawang di seluruh negara.',
          },
        ],
        examTip:
          'Kira guna nisbah mudah: Jika Np = 100, Ns = 500 (5 kali ganda) dan Vp = 20 V, maka Vs juga 5 kali ganda = 100 V!',
      },
      {
        id: 'f3-6-l3',
        title: 'Pendawaian Rumah, Pemilihan Fius dan Pengiraan Kos TNB',
        titleEn: 'Home Wiring, Fuse Selection and TNB Cost Calculation',
        analogy:
          'Fius ibarat pengawal keselamatan yang sanggup mengorbankan dirinya sendiri: jika arus tiba-tiba melimpah terlalu besar akibat litar pintas, wayar halus fius akan putus dahulu supaya mesin basuh tidak terbakar.',
        points: [
          'Palam 3-pin: Dawai Hidup (Perang/Coklat, 240 V, bersambung dengan fius), Dawai Neutral (Biru, 0 V), Dawai Bumi (Belang Kuning-Hijau, mengalirkan arus bocor ke bumi).',
          'Rumus Kuasa Elektrik: P = V x I (Unit: Watt, W atau kW). Rumus Tenaga: E = P x t (Unit: Joule jika W dan s; atau kWj jika kW dan jam).',
          'Memilih fius: Kira arus kerja I = P / V. Pilih nilai fius piawai (1 A, 2 A, 3 A, 5 A, 10 A, 13 A) yang SEDIKIT LEBIH TINGGI daripada arus kerja.',
          'Mengira kos elektrik TNB: Bilangan unit (kWj) = Kuasa (kW) x Masa (jam). Jumlah Kos = Jumlah unit (kWj) x Kadar tarif per unit.',
        ],
        keyTerms: [
          {
            bm: 'Fius',
            en: 'Fuse',
            meaning: 'Dawai logam nipis bertakat lebur rendah yang melebur dan memutuskan litar apabila arus berlebihan mengalir.',
          },
          {
            bm: 'Dawai Bumi',
            en: 'Earth Wire',
            meaning: 'Dawai keselamatan berwarna kuning-hijau yang menyalurkan kebocoran arus dari badan logam alat elektrik ke bumi.',
          },
          {
            bm: 'Kilowatt-jam (kWj)',
            en: 'Kilowatt-hour (kWh)',
            meaning: 'Unit tenaga elektrik komersial yang digunakan dalam bil elektrik TNB (1 kWj = 1 unit).',
          },
        ],
        examTip:
          'Jangan lupa tukar Watt kepada kilowatt (bahagi 1000) dan minit kepada jam (bahagi 60) SEBELUM mendarab untuk mencari unit kWj bil TNB!',
      },
    ],
    examTraps: [
      {
        trap: 'Memilih nilai fius yang sama tepat dengan arus kerja (contohnya arus kerja 10 A lalu memilih fius 10 A) atau lebih rendah.',
        fix: 'Fius mestilah SEDIKIT LEBIH TINGGI daripada arus kerja normal supaya tidak putus semasa kegunaan biasa. Contoh: Arus kerja 10 A -> pilih fius 13 A; Arus kerja 4.2 A -> pilih fius 5 A.',
      },
      {
        trap: 'Lupa menukar unit Watt kepada kW ketika mengira tenaga dalam kWj untuk bil elektrik.',
        fix: 'Sentiasa bahagi kuasa (W) dengan 1000 menjadi kW. Contoh: Seterika 1500 W digunakan selama 2 jam = 1.5 kW x 2 jam = 3.0 kWj.',
      },
    ],
    mnemonics: [
      {
        title: 'Warna Wayar Palam 3-Pin',
        formula: 'Hi-Pe, Ne-Bi, Bu-KuHi',
        meaning:
          'HIdap = PErang (kanan, ada fius), NEutral = BIru (kiri), BUmi = KUning-HIjau (atas).',
      },
      {
        title: 'Rumus Kuasa & Tenaga Elektrik',
        formula: 'P = V I   dan   E = P t',
        meaning:
          'Kuasa = Voltan x Arus (Watt); Tenaga = Kuasa x Masa (Joule atau kWj).',
      },
    ],
    questions: [
      {
        id: 'f3-6-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Apakah fungsi utama dawai bumi dalam sebuah mesin basuh berbingkai logam?',
        promptEn: 'What is the main function of the earth wire in a metal-cased washing machine?',
        options: [
          'Membekalkan voltan 240 V kepada motor mesin basuh',
          'Mengalirkan arus elektrik bocor dari bingkai logam terus ke bumi bagi mengelakkan renjatan',
          'Mengurangkan bil elektrik bulanan',
          'Menukarkan arus ulang-alik kepada arus terus',
        ],
        correctIndex: 1,
        hint: 'Jika dawai hidup tertanggal dan menyentuh badan logam mesin basuh, dawai ini menyelamatkan pengguna.',
        explanation:
          'Dawai bumi menyediakan laluan berintangan sangat rendah untuk mengalirkan arus bocor ke bumi dan menyebabkan fius terputus, sekali gus melindungi pengguna daripada renjatan elektrik.',
      },
      {
        id: 'f3-6-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Sebuah transformer mempunyai 200 lilitan pada gegelung primer dan 1000 lilitan pada gegelung sekunder. Jika voltan input ialah 12 V AC, berapakah voltan outputnya?',
        promptEn:
          'A transformer has 200 turns on the primary coil and 1000 turns on the secondary coil. If the input voltage is 12 V AC, what is its output voltage?',
        options: ['2.4 V', '12 V', '60 V', '120 V'],
        correctIndex: 2,
        hint: 'Gunakan formula Vp / Vs = Np / Ns. Nisbah lilitan meningkat 5 kali ganda.',
        explanation:
          '12 / Vs = 200 / 1000 -> Vs = (12 x 1000) / 200 = 60 V. Ini ialah transformer injak naik.',
      },
      {
        id: 'f3-6-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap komponen pada sistem pendawaian dan Rangkaian Grid Nasional berikut dengan fungsinya yang betul.',
        promptEn:
          'Match each component in home wiring and the National Grid Network with its correct function.',
        matchingPairs: [
          {
            left: 'Transformer injak naik',
            right: 'Menaikkan voltan penghantaran bagi mengurangkan kehilangan haba dalam kabel',
          },
          {
            left: 'Pemutus Litar Bocor ke Bumi (ELCB)',
            right: 'Memutuskan bekalan utama secara automatik apabila mengesan kebocoran arus ke bumi',
          },
          {
            left: 'Meter elektrik (kWj)',
            right: 'Menyukat jumlah tenaga elektrik yang digunakan oleh premis rumah',
          },
        ],
        hint: 'Bezakan fungsi kabel penghantaran grid, suis keselamatan automatik, dan alat pengukur bil.',
        explanation:
          'Transformer injak naik mengurangkan arus penghantaran supaya haba berkurang, ELCB menjaga keselamatan daripada renjatan kebocoran arus, manakala meter menyukat penggunaan dalam kWj.',
      },
      {
        id: 'f3-6-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah penghawa dingin berlabel 2000 W, 240 V digunakan selama 5 jam setiap hari selama 30 hari. Jika kadar tarif elektrik ialah RM 0.25 per kWj, berapakah kos elektrik untuk tempoh 30 hari itu?',
        promptEn:
          'An air conditioner rated 2000 W, 240 V is used for 5 hours daily for 30 days. If the electricity tariff is RM 0.25 per kWh, what is the electricity cost for 30 days?',
        options: ['RM 2.50', 'RM 25.00', 'RM 75.00', 'RM 150.00'],
        correctIndex: 2,
        hint: 'Tukar 2000 W kepada 2 kW dahulu, darabkan jumlah jam (5 x 30), kemudian darab RM 0.25.',
        explanation:
          'Kuasa = 2000 W / 1000 = 2 kW. Jumlah masa = 5 jam x 30 hari = 150 jam. Tenaga = 2 kW x 150 jam = 300 kWj. Kos = 300 x RM 0.25 = RM 75.00.',
      },
      {
        id: 'f3-6-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Pemanas air elektrik berkuasa 2400 W beroperasi pada voltan 240 V. Hitungkan arus kerja yang mengalir melaluinya, nyatakan nilai fius yang sesuai (antara 5 A, 10 A, atau 13 A), dan jelaskan pilihan anda.',
        promptEn:
          'A 2400 W electric water heater operates at 240 V. Calculate the working current flowing through it, state the suitable fuse rating (among 5 A, 10 A, or 13 A), and explain your choice.',
        keywords: [
          '10 a/10a',
          '13 a/13a',
          'sedikit lebih tinggi/lebih besar daripada arus kerja',
        ],
        modelAnswer:
          'Arus kerja I = P / V = 2400 W / 240 V = 10 A. Nilai fius yang sesuai ialah 13 A kerana nilai fius mestilah sedikit lebih tinggi daripada arus kerja supaya fius tidak melebur semasa operasi normal tetapi akan putus apabila arus berlebihan berlaku.',
        hint: 'Guna I = P / V untuk mencari arus, kemudian pilih fius yang setingkat lebih tinggi daripada nilai arus itu.',
        explanation:
          'Menjawab soalan fius 3 markah memerlukan: (1) pengiraan I = P / V = 10 A, (2) nilai fius 13 A, dan (3) alasan nilai fius perlu sedikit melebihi arus kerja normal.',
      },
    ],
  },
  {
    id: 'f3-7',
    form: 3,
    number: 7,
    title: 'Tenaga dan Kuasa',
    titleEn: 'Energy and Power',
    theme: 'Tema 3: Sains Fizik',
    summary:
      'Menguasai pengiraan Kerja (W = Fs), Kuasa (P = W/t), Tenaga Keupayaan Graviti (Ep = mgh), Tenaga Keupayaan Kenyal (1/2 Fx), Tenaga Kinetik (Ek = 1/2 mv²), serta Prinsip Keabadian Tenaga.',
    bigIdea:
      'Tenaga tidak boleh dicipta atau dimusnahkan, ia hanya bertukar daripada satu bentuk kepada bentuk lain seperti daripada tenaga keupayaan graviti kepada tenaga kinetik semasa objek jatuh.',
    analogyHook:
      'Tenaga ibarat wang simpanan dalam akaun bank: apabila anda mengangkat buku ke rak tinggi, wang masuk ke akaun "Keupayaan Graviti"; apabila buku terjatuh, wang itu ditukar serta-merta kepada wang tunai "Kinetik" tanpa hilang satu sen pun!',
    visualDiagram: {
      type: 'cycle',
      title: 'Pertukaran Tenaga pada Bandul Berayun (Keabadian Tenaga)',
      titleEn: 'Energy Transformation in an Oscillating Pendulum',
      subtitle: 'Klik setiap kedudukan bandul untuk melihat nilai Tenaga Keupayaan Graviti dan Kinetik',
      nodes: [
        {
          id: 'f3-7-n1',
          label: 'Puncak Kiri (Maksimum Ep)',
          labelEn: 'Left Peak (Max Ep)',
          role: 'Berhenti seketika pada tinggi maksimum',
          detail:
            'Pada kedudukan tertinggi, halaju v = 0 m/s maka Tenaga Kinetik = 0 J. Semua tenaga tersimpan sebagai Tenaga Keupayaan Graviti (Ep = mgh) maksimum.',
          example: 'Sama seperti puncak tertinggi laluan roller coaster sebelum menjunam.',
          accent: 'f3',
        },
        {
          id: 'f3-7-n2',
          label: 'Sedang Turun ke Tengah',
          labelEn: 'Swinging Downward',
          role: 'Ep bertukar menjadi Ek',
          detail:
            'Ketinggian h berkurang manakala halaju v bertambah. Tenaga keupayaan graviti semakin berkurang dan ditukarkan kepada tenaga kinetik.',
          example: 'Jumlah Ep + Ek sentiasa malar jika tiada rintangan udara.',
          accent: 'primary',
        },
        {
          id: 'f3-7-n3',
          label: 'Titik Terendah (Maksimum Ek)',
          labelEn: 'Lowest Point (Max Ek)',
          role: 'Halaju maksimum di titik tengah',
          detail:
            'Pada titik keseimbangan paling rendah (h = 0), Ep = 0 J dan semua tenaga telah bertukar menjadi Tenaga Kinetik (Ek = 1/2 mv²) yang maksimum.',
          example: 'Kelajuan bandul paling laju tepat semasa melintasi garisan tengah.',
          accent: 'gold',
        },
        {
          id: 'f3-7-n4',
          label: 'Kerja & Kuasa (W = Fs, P = W/t)',
          labelEn: 'Work & Power',
          role: 'Kadar pemindahan tenaga',
          detail:
            'Kerja dilakukan apabila daya menggerakkan objek mengikut arah daya (1 Joule = 1 N x 1 m). Kuasa ialah kadar melakukan kerja (1 Watt = 1 J/s).',
          example: 'Dua orang mengangkat beg sama ke tingkat 2: yang lebih cepat mempunyai kuasa lebih besar.',
          accent: 'danger',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-7-l1',
        title: 'Kerja (W = Fs) dan Kuasa (P = W/t)',
        titleEn: 'Work (W = Fs) and Power (P = W/t)',
        analogy:
          'Dalam Sains, menolak dinding batu sekuat hati selama sejam sehingga berpeluh dikira SIFAR kerja jika dinding tidak bergerak langsung! Kerja hanya wujud jika ada daya DAN sesaran dalam arah daya itu.',
        points: [
          'Kerja (W) = Daya (F, Newton) x Sesaran dalam arah daya (s, meter). Unit SI bagi kerja ialah Joule (J), di mana 1 J = 1 N m.',
          'Jika seseorang mengangkat beban berjisim m ke atas setinggi h, daya yang diperlukan ialah berat objek (F = m x g, dengan g = 10 N/kg atau 9.81 m/s²), maka kerja W = mgh.',
          'Jika tiada sesaran berlaku (s = 0) atau daya berserenjang dengan arah gerakan (contoh: membawa beg secara mengufuk di atas lantai rata tanpa naik tangga), kerja terhadap graviti ialah 0 J.',
          'Kuasa (P) = Kerja dilakukan (W) / Masa diambil (t). Unit SI ialah Watt (W) atau J/s. Semakin singkat masa diambil untuk melakukan kerja yang sama, semakin tinggi kuasanya.',
        ],
        keyTerms: [
          {
            bm: 'Kerja (W)',
            en: 'Work',
            meaning: 'Hasil darab daya dengan sesaran objek dalam arah daya tersebut (W = F x s), diukur dalam Joule (J).',
          },
          {
            bm: 'Kuasa (P)',
            en: 'Power',
            meaning: 'Kadar melakukan kerja atau kadar pemindahan tenaga per unit masa (P = W / t), diukur dalam Watt (W).',
          },
        ],
        examTip:
          'Apabila soalan memberi jisim (kg) untuk diangkat naik tangga, tukar jisim kepada berat (N) dahulu dengan mendarab g = 10 m/s² (atau ikut nilai g yang diberi dalam soalan).',
      },
      {
        id: 'f3-7-l2',
        title: 'Tenaga Keupayaan Graviti, Keupayaan Kenyal dan Kinetik',
        titleEn: 'Gravitational Potential, Elastic Potential and Kinetic Energy',
        analogy:
          'Tenaga Keupayaan Graviti seperti air tangki di atas bumbung rumah; Tenaga Keupayaan Kenyal seperti getah lastik yang ditarik tegang; dan Tenaga Kinetik seperti batu yang sedang meluncur laju di udara.',
        points: [
          'Tenaga Keupayaan Graviti: Ep = mgh (m = jisim dalam kg, g = pecutan graviti 10 m/s², h = ketinggian dalam m). Lebih berat dan lebih tinggi objek, lebih besar Ep.',
          'Tenaga Keupayaan Kenyal: Ee = 1/2 Fx (F = daya regangan/mampatan dalam N, x = pemanjangan/mampatan spring dalam m). Hanya dimiliki oleh bahan kenyal yang diregang atau dimampat.',
          'Tenaga Kinetik: Ek = 1/2 mv² (m = jisim dalam kg, v = halaju dalam m/s). Tenaga kinetik sangat bergantung pada halaju (kuasa dua).',
          'Pastikan semua unit ditukar kepada unit SI sebelum mengira: jisim dalam kg (bahagi 1000 jika gram), jarak/tinggi dalam m (bahagi 100 jika cm).',
        ],
        keyTerms: [
          {
            bm: 'Tenaga Keupayaan Graviti',
            en: 'Gravitational Potential Energy',
            meaning: 'Tenaga yang tersimpan dalam objek disebabkan kedudukannya pada sesuatu ketinggian dari permukaan Bumi.',
          },
          {
            bm: 'Tenaga Keupayaan Kenyal',
            en: 'Elastic Potential Energy',
            meaning: 'Tenaga yang tersimpan dalam objek kenyal seperti spring atau getah apabila diregangkan atau dimampatkan.',
          },
          {
            bm: 'Tenaga Kinetik',
            en: 'Kinetic Energy',
            meaning: 'Tenaga yang dimiliki oleh sesuatu objek yang sedang bergerak.',
          },
        ],
        examTip:
          'Kesilapan paling kerap dalam Ek = 1/2 mv² ialah terlupa mengkuasaduakan halaju v! Sentiasa semak: 1/2 x m x v x v.',
      },
      {
        id: 'f3-7-l3',
        title: 'Prinsip Keabadian Tenaga dalam Sistem Tertutup',
        titleEn: 'Principle of Conservation of Energy',
        analogy:
          'Dalam sistem tanpa geseran, jumlah Ep + Ek sentiasa sama sepanjang masa, macam dua gelas air yang dituang berulang-alik: apabila gelas Ep kosong, gelas Ek penuh tepat sebanyak itu juga!',
        points: [
          'Prinsip Keabadian Tenaga menyatakan bahawa tenaga tidak boleh dicipta atau dimusnahkan, tetapi hanya boleh bertukar daripada satu bentuk ke bentuk yang lain.',
          'Bagi jasad yang jatuh bebas dari ketinggian h: kehilangan Ep = pertambahan Ek (mgh = 1/2 mv²).',
          'Dalam ayunan bandul atau spring berayun di dunia sebenar, ketinggian ayunan lama-kelamaan berkurang dan akhirnya berhenti kerana sebahagian tenaga bertukar kepada tenaga haba dan bunyi akibat rintangan udara dan geseran.',
          'Prinsip ini juga diaplikasikan dalam empangan hidroelektrik: Ep (air di empangan tinggi) -> Ek (air mengalir memutar turbin) -> Tenaga elektrik (penjana).',
        ],
        keyTerms: [
          {
            bm: 'Prinsip Keabadian Tenaga',
            en: 'Principle of Conservation of Energy',
            meaning: 'Hukum fizik yang menyatakan jumlah tenaga dalam suatu sistem tertutup kekal malar dan hanya berubah bentuk.',
          },
          {
            bm: 'Ayunan Bandul Ringkas',
            en: 'Simple Pendulum Oscillation',
            meaning: 'Gerakan berulang-alik pemberat bandul yang menukar Ep kepada Ek dan sebaliknya secara berterusan.',
          },
        ],
        examTip:
          'Jika soalan bertanya "Mengapakah bandul akhirnya berhenti selepas beberapa minit?", jawapan mesti menyebut: "Tenaga hilang sebagai haba dan bunyi untuk mengatasi rintangan udara dan geseran pada titik sangkutan".',
      },
    ],
    examTraps: [
      {
        trap: 'Menggunakan pemanjangan spring x dalam sentimeter (cm) terus ke dalam formula Ee = 1/2 Fx.',
        fix: 'Wajib tukar cm kepada meter (bahagi 100) terlebih dahulu! Begitu juga jika jisim diberi dalam gram (bahagi 1000 menjadi kg).',
      },
      {
        trap: 'Menganggap kerja dilakukan apabila seorang pelajar memegang kotak berat dan berdiri pegun.',
        fix: 'Kerja W = F x s. Jika kotak tidak bergerak (sesaran s = 0), kerja yang dilakukan ke atas kotak ialah 0 J walaupun pelajar itu berasa penat!',
      },
    ],
    mnemonics: [
      {
        title: 'Tiga Rumus Tenaga Utama',
        formula: 'Ep = mgh  |  Ek = 1/2 mv^2  |  Ee = 1/2 Fx',
        meaning:
          'Graviti guna tinggi (h), Kinetik guna laju kuasa dua (v^2), Kenyal guna pemanjangan spring (x).',
      },
    ],
    questions: [
      {
        id: 'f3-7-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Seorang pekerja menolak sebuah troli dengan daya 80 N sejauh 15 m di sepanjang lantai rata. Berapakah kerja yang dilakukan oleh pekerja itu?',
        promptEn:
          'A worker pushes a trolley with a force of 80 N for a distance of 15 m along a flat floor. How much work is done by the worker?',
        options: ['5.3 J', '95 J', '1200 J', '2400 J'],
        correctIndex: 2,
        hint: 'Gunakan rumus Kerja W = F x s.',
        explanation: 'W = F x s = 80 N x 15 m = 1200 J.',
      },
      {
        id: 'f3-7-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Sebuah spring diregangkan sebanyak 0.2 m oleh suatu daya 40 N. Berapakah tenaga keupayaan kenyal yang tersimpan di dalam spring itu?',
        promptEn:
          'A spring is stretched by 0.2 m by a force of 40 N. How much elastic potential energy is stored in the spring?',
        options: ['4 J', '8 J', '20 J', '80 J'],
        correctIndex: 0,
        hint: 'Gunakan rumus tenaga keupayaan kenyal Ee = 1/2 x F x x.',
        explanation: 'Ee = 1/2 x 40 N x 0.2 m = 4 J.',
      },
      {
        id: 'f3-7-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Farah (jisim 50 kg) berlari menaiki tangga setinggi 6 m dalam masa 10 s, manakala Aina (jisim 50 kg) berjalan menaiki tangga yang sama dalam masa 20 s. Bandingkan kerja dan kuasa antara Farah dengan Aina. (g = 10 m/s²)',
        promptEn:
          'Farah (mass 50 kg) runs up a 6 m staircase in 10 s, while Aina (mass 50 kg) walks up the same staircase in 20 s. Compare the work and power between Farah and Aina. (g = 10 m/s²)',
        options: [
          'Kerja Farah lebih besar daripada Aina, tetapi kuasa mereka sama',
          'Kerja kedua-duanya sama (3000 J), tetapi kuasa Farah (300 W) dua kali ganda kuasa Aina (150 W)',
          'Kerja kedua-duanya sama (300 J), dan kuasa Aina lebih tinggi',
          'Kedua-dua kerja dan kuasa Farah lebih kecil daripada Aina',
        ],
        correctIndex: 1,
        hint: 'Kerja bergantung pada berat dan ketinggian (W = mgh), manakala Kuasa = Kerja / Masa.',
        explanation:
          'Oleh sebab jisim dan tinggi tangga sama, kerja dilakukan kedua-duanya ialah W = 50 x 10 x 6 = 3000 J. Kuasa Farah = 3000 / 10 = 300 W, manakala Kuasa Aina = 3000 / 20 = 150 W.',
      },
      {
        id: 'f3-7-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebiji bola besi berjisim 2 kg dilepaskan dari keadaan rehat dari puncak bangunan setinggi 20 m. Dengan mengabaikan rintangan udara (g = 10 m/s²), berapakah tenaga kinetik bola tepat sebelum menyentuh tanah?',
        promptEn:
          'A 2 kg iron ball is released from rest from the top of a 20 m building. Ignoring air resistance (g = 10 m/s²), what is the kinetic energy of the ball just before hitting the ground?',
        options: ['40 J', '200 J', '400 J', '800 J'],
        correctIndex: 2,
        hint: 'Berdasarkan Prinsip Keabadian Tenaga, seluruh Tenaga Keupayaan Graviti di puncak bertukar menjadi Tenaga Kinetik di bawah.',
        explanation:
          'Ep di puncak = mgh = 2 kg x 10 m/s² x 20 m = 400 J. Tanpa rintangan udara, seluruh 400 J bertukar kepada Tenaga Kinetik tepat sebelum menyentuh tanah.',
      },
      {
        id: 'f3-7-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah bandul diayunkan dan dibiarkan berayun bebas di dalam makmal. Selepas 5 minit, amplitud ayunan bandul semakin mengecil dan akhirnya berhenti. Terangkan fenomena ini berdasarkan Prinsip Keabadian Tenaga.',
        promptEn:
          'A pendulum is swung and left to oscillate freely in the laboratory. After 5 minutes, the amplitude of the pendulum decreases and it eventually stops. Explain this phenomenon based on the Principle of Conservation of Energy.',
        keywords: [
          'tidak dimusnahkan/bertukar bentuk',
          'haba/bunyi',
          'rintangan udara/geseran',
        ],
        modelAnswer:
          'Tenaga tidak hilang atau dimusnahkan, tetapi sebahagian tenaga kinetik dan keupayaan graviti bertukar menjadi tenaga haba dan bunyi untuk mengatasi rintangan udara dan geseran pada titik sangkutan. Lama-kelamaan semua tenaga mekanikal habis ditukar sehingga bandul berhenti.',
        hint: 'Nyatakan tenaga bertukar bentuk (bukan hilang), sebut bentuk tenaga baharu (haba/bunyi), dan faktor penentang (rintangan udara/geseran).',
        explanation:
          'Jawapan yang tepat mesti merujuk Prinsip Keabadian Tenaga (tenaga bertukar bentuk kepada haba/bunyi) serta puncanya (rintangan udara dan geseran).',
      },
    ],
  },
  {
    id: 'f3-8',
    form: 3,
    number: 8,
    title: 'Keradioaktifan',
    titleEn: 'Radioactivity',
    theme: 'Tema 3: Sains Fizik',
    summary:
      'Mempelajari sejarah penemuan keradioaktifan, konsep separuh hayat pereputan radioaktif, perbezaan sinaran mengion (alfa, beta, gama), pembentukan ion, serta kegunaan selamat dan langkah perlindungan sinaran radioaktif.',
    bigIdea:
      'Nukleus atom yang tidak stabil mereput secara rawak dan spontan dengan memancarkan sinaran mengion (alfa, beta, atau gama) untuk menjadi nukleus yang lebih stabil, mengikut kadar separuh hayat yang malar.',
    analogyHook:
      'Separuh hayat ibarat sebungkus keropok yang sentiasa dimakan separuh setiap jam: jam pertama tinggal 1/2 bungkus, jam kedua tinggal 1/4, jam ketiga tinggal 1/8, tidak kisah berapa besar saiz asal bungkusan itu!',
    visualDiagram: {
      type: 'compare',
      title: 'Perbandingan Sinaran Alfa, Beta dan Gama',
      titleEn: 'Comparison of Alpha, Beta and Gamma Radiation',
      subtitle: 'Klik setiap jenis sinaran untuk membandingkan cas, kuasa pengionan, dan kuasa penembusan',
      nodes: [
        {
          id: 'f3-8-n1',
          label: 'Sinar Alfa (α)',
          labelEn: 'Alpha Ray (α)',
          role: 'Nukleus helium (+2), paling berat',
          detail:
            'Bercas positif, bergerak perlahan dan berat. Kuasa pengionan SANGAT TINGGI, tetapi kuasa penembusan paling rendah: boleh disekat oleh sehelai kertas atau kulit luar.',
          example: 'Terpesong sedikit ke arah plat negatif dalam medan elektrik.',
          accent: 'danger',
        },
        {
          id: 'f3-8-n2',
          label: 'Sinar Beta (β)',
          labelEn: 'Beta Ray (β)',
          role: 'Elektron laju (-1), ringan',
          detail:
            'Bercas negatif, sangat ringan dan laju. Kuasa pengionan dan kuasa penembusan sederhana: boleh menembusi kertas tetapi disekat oleh kepingan aluminium setebal beberapa milimeter.',
          example: 'Terpesong tajam ke arah plat positif dalam medan elektrik.',
          accent: 'primary',
        },
        {
          id: 'f3-8-n3',
          label: 'Sinar Gama (γ)',
          labelEn: 'Gamma Ray (γ)',
          role: 'Gelombang elektromagnet neutral',
          detail:
            'Tiada cas dan tiada jisim, bergerak pada kelajuan cahaya. Kuasa pengionan paling rendah tetapi kuasa penembusan PALING TINGGI: memerlukan blok plumbum atau konkrit tebal untuk menghalangnya.',
          example: 'Tidak terpesong dalam medan elektrik atau medan magnet.',
          accent: 'gold',
        },
        {
          id: 'f3-8-n4',
          label: 'Separuh Hayat (T1/2)',
          labelEn: 'Half-life (T1/2)',
          role: 'Masa untuk separuh nukleus mereput',
          detail:
            'Setiap radioisotop mempunyai separuh hayat tetap yang tidak dipengaruhi suhu atau tekanan. Contoh: Karbon-14 (5730 tahun) digunakan untuk menentukan usia fosil.',
          example: 'Jika T1/2 = 4 hari, 80 g bahan menjadi 40 g (4 hari) -> 20 g (8 hari) -> 10 g (12 hari).',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-8-l1',
        title: 'Sejarah Penemuan, Pereputan Radioaktif dan Separuh Hayat',
        titleEn: 'Discovery History, Radioactive Decay and Half-Life',
        analogy:
          'Nukleus radioaktif umpama menara blok kayu yang disusun terlalu tinggi dan goyah; ia akan meruntuhkan sebahagian bloknya secara spontan (pereputan) untuk menjadi lebih stabil sambil membebaskan sinaran tenaga.',
        points: [
          'Tiga tokoh perintis: Wilhelm Roentgen (menemui sinar-X), Henri Becquerel (menemui keradioaktifan secara tidak sengaja pada garam uranium), serta Marie & Pierre Curie (menemui polonium dan radium).',
          'Keradioaktifan ialah proses pereputan nukleus tidak stabil secara rawak dan spontan dengan memancarkan sinaran radioaktif (alfa, beta, atau gama) untuk membentuk nukleus yang lebih stabil.',
          'Unit keaktifan keradioaktifan ialah Becquerel (Bq), bersamaan 1 pereputan sesaat (dahulu unit Curie, Ci).',
          'Separuh hayat (T1/2) ialah tempoh masa yang diambil untuk separuh daripada bilangan nukleus asal dalam sesuatu sampel radioaktif mereput.',
        ],
        keyTerms: [
          {
            bm: 'Keradioaktifan',
            en: 'Radioactivity',
            meaning: 'Proses pereputan spontan nukleus atom yang tidak stabil dengan memancarkan sinaran mengion.',
          },
          {
            bm: 'Separuh Hayat',
            en: 'Half-life',
            meaning: 'Masa yang diambil untuk keaktifan atau jisim sesuatu bahan radioaktif berkurang menjadi separuh daripada nilai asalnya.',
          },
          {
            bm: 'Becquerel (Bq)',
            en: 'Becquerel (Bq)',
            meaning: 'Unit SI bagi keaktifan bahan radioaktif (1 Bq = 1 pereputan per saat).',
          },
        ],
        examTip:
          'Untuk mengira baki jisim selepas beberapa separuh hayat, gunakan kaedah anak panah berangkai: 100 g -> 50 g -> 25 g -> 12.5 g (setiap anak panah mewakili 1 separuh hayat). Jangan sekali-kali bahagi terus dengan bilangan hari!',
      },
      {
        id: 'f3-8-l2',
        title: 'Sinaran Mengion: Alfa, Beta, Gama dan Atom Terion',
        titleEn: 'Ionising Radiation: Alpha, Beta, Gamma and Ion Formation',
        analogy:
          'Kuasa penembusan umpama saiz peluru: Sinar Alfa macam bola boling besar (senang sangkut pada kertas tetapi merempuh udara dengan kuat menghasilkan banyak ion); Sinar Gama pula macam sinar laser halus yang menembusi papan dan hanya berhenti di dinding plumbum tebal.',
        points: [
          'Atom neutral mempunyai bilangan proton (+) sama dengan elektron (-). Apabila sinaran mengion menyingkirkan elektron daripada atom, terbentuk ion positif (kation); jika atom menerima elektron, terbentuk ion negatif (anion).',
          'Sinar Alfa (α): cas +2, kuasa pengionan tertinggi, kuasa penembusan terendah (disekat oleh kertas), pesongan kecil ke plat negatif.',
          'Sinar Beta (β): cas -1, kuasa pengionan sederhana, kuasa penembusan sederhana (disekat oleh kepingan aluminium 3 mm), pesongan besar ke plat positif.',
          'Sinar Gama (γ): neutral (0), kuasa pengionan terendah, kuasa penembusan tertinggi (disekat oleh blok plumbum atau konkrit tebal), tidak terpesong dalam medan elektrik.',
        ],
        keyTerms: [
          {
            bm: 'Sinaran Mengion',
            en: 'Ionising Radiation',
            meaning: 'Sinaran bertenaga tinggi yang berupaya menyingkirkan elektron daripada atom atau molekul untuk membentuk ion.',
          },
          {
            bm: 'Kation & Anion',
            en: 'Cation & Anion',
            meaning: 'Kation ialah ion bercas positif (kehilangan elektron); Anion ialah ion bercas negatif (menerima elektron).',
          },
        ],
        examTip:
          'Ingat hubungan songsang yang penting ini: Kuasa pengionan TINGGI bermakna Kuasa penembusan RENDAH (Alfa). Kuasa penembusan TINGGI bermakna Kuasa pengionan RENDAH (Gama).',
      },
      {
        id: 'f3-8-l3',
        title: 'Kegunaan Radioisotop dan Langkah Keselamatan Sinaran',
        titleEn: 'Uses of Radioisotopes and Radiation Safety',
        analogy:
          'Sinaran radioaktif umpama pisau bedah tajam: jika dikawal dengan teknik betul ia menyembuhkan kanser dan mengesan kebocoran paip bawah tanah, tetapi jika cuai ia boleh memudaratkan sel sihat.',
        points: [
          'Bidang Perubatan: Kobalt-60 memancarkan sinar gama untuk membunuh sel kanser (radioterapi) dan mensterilkan peralatan pembedahan; Iodin-131 mengesan masalah kelenjar tiroid.',
          'Bidang Arkeologi & Pertanian: Karbon-14 menentukan usia fosil dan artifak purba; Fosforus-32 mengesan kadar penyerapan baja oleh akar tumbuhan.',
          'Bidang Perindustrian: Natrium-24 mengesan kebocoran paip air bawah tanah; sinaran beta mengawal ketebalan kepingan kertas, plastik, atau logam di kilang.',
          'Langkah keselamatan: Simpan sumber radioaktif dalam kotak plumbum tebal berlabel simbol amaran sinaran, gunakan penyepit robot/lengan panjang, pakai pakaian perlindungan plumbum dan lencana filem dosimeter.',
        ],
        keyTerms: [
          {
            bm: 'Radioterapi',
            en: 'Radiotherapy',
            meaning: 'Rawatan perubatan menggunakan sinar gama daripada Kobalt-60 untuk memusnahkan sel kanser.',
          },
          {
            bm: 'Dosimeter',
            en: 'Dosimeter',
            meaning: 'Lencana khas yang dipakai oleh pekerja makmal nuklear untuk memantau jumlah pendedahan sinaran mengion.',
          },
        ],
        examTip:
          'Dalam soalan pemilihan radioisotop terbaik untuk penyiasatan kebocoran paip bawah tanah atau perubatan dalam badan: pilih radioisotop yang memancarkan sinar GAMA atau BETA dengan SEPARUH HAYAT PENDEK (supaya cepat hilang dan tidak merosakkan tisu/air untuk jangka panjang).',
      },
    ],
    examTraps: [
      {
        trap: 'Mengira baki bahan radioaktif selepas 2 kali separuh hayat sebagai "habis 100% menjadi 0 g".',
        fix: 'Salah! Selepas 1 separuh hayat = 50% (1/2); selepas 2 separuh hayat = separuh daripada 50% iaitu 25% (1/4); selepas 3 separuh hayat = 12.5% (1/8).',
      },
      {
        trap: 'Tertukar arah pesongan sinar alfa dan sinar beta dalam medan elektrik.',
        fix: 'Cas berlawanan menarik! Alfa (+2) tertarik ke plat NEGATIF; Beta (-1) tertarik ke plat POSITIF; Gama (tiada cas) bergerak lurus tanpa terpesong.',
      },
    ],
    mnemonics: [
      {
        title: 'Penghalang Sinaran (Penembusan)',
        formula: 'Alfa -> Kertas | Beta -> Aluminium | Gama -> Plumbum',
        meaning:
          'Susunan mengikut peningkatan kuasa penembusan: Kertas (Alfa), Aluminium (Beta), Plumbum tebal (Gama).',
      },
      {
        title: 'Kegunaan Radioisotop Popular',
        formula: 'Ko-Kanser (Co-60), Ka-Fosil (C-14), Na-Paip (Na-24)',
        meaning:
          'Kobalt-60 rawat kanser, Karbon-14 ukur usia fosil, Natrium-24 kesan kebocoran paip.',
      },
    ],
    questions: [
      {
        id: 'f3-8-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Antara sinaran berikut, yang manakah TIDAK terpesong apabila melalui medan elektrik?',
        promptEn: 'Which of the following radiations is NOT deflected when passing through an electric field?',
        options: ['Sinar alfa sahaja', 'Sinar beta sahaja', 'Sinar gama sahaja', 'Sinar alfa dan beta'],
        correctIndex: 2,
        hint: 'Hanya gelombang elektromagnet yang neutral tidak tertarik ke plat positif atau negatif.',
        explanation:
          'Sinar gama tidak mempunyai cas elektrik (neutral), jadi ia bergerak lurus tanpa terpesong di dalam medan elektrik dan medan magnet.',
      },
      {
        id: 'f3-8-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Jisim asal suatu sampel radioisotop ialah 160 g dengan separuh hayat selama 5 jam. Berapakah jisim sampel yang tinggal selepas 15 jam?',
        promptEn:
          'The original mass of a radioisotope sample is 160 g with a half-life of 5 hours. What is the remaining mass after 15 hours?',
        options: ['80 g', '40 g', '20 g', '10 g'],
        correctIndex: 2,
        hint: '15 jam dibahagi 5 jam bermaksud 3 kali separuh hayat telah berlalu.',
        explanation:
          'Bilangan separuh hayat = 15 / 5 = 3. 160 g -> 80 g (5 jam) -> 40 g (10 jam) -> 20 g (15 jam).',
      },
      {
        id: 'f3-8-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap jenis radioisotop berikut dengan kegunaan utamanya yang betul.',
        promptEn:
          'Match each radioisotope below with its correct main application.',
        matchingPairs: [
          {
            left: 'Kobalt-60',
            right: 'Membunuh sel kanser dalam rawatan radioterapi',
          },
          {
            left: 'Karbon-14',
            right: 'Menentukan usia fosil haiwan atau artifak purba',
          },
          {
            left: 'Natrium-24',
            right: 'Mengesan kebocoran paip air di bawah tanah',
          },
        ],
        hint: 'Kobalt untuk perubatan/pensterilan, Karbon untuk arkeologi, Natrium untuk kejuruteraan paip.',
        explanation:
          'Kobalt-60 memancarkan sinar gama untuk radioterapi, Karbon-14 untuk pentarikhan karbon fosil, dan Natrium-24 digunakan sebagai penyurih dalam paip bawah tanah.',
      },
      {
        id: 'f3-8-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah kilang pengeluar kepingan aluminium nipis mahu mengawal ketebalan kepingan aluminium secara automatik menggunakan pengesan sinaran di bawah kepingan tersebut. Sinaran manakah paling sesuai digunakan dan mengapa?',
        promptEn:
          'A factory producing thin aluminium sheets wants to control the thickness automatically using a radiation detector below the sheet. Which radiation is most suitable and why?',
        options: [
          'Sinar alfa kerana ia mampu menembusi kepingan logam tebal',
          'Sinar beta kerana kuasa penembusannya sederhana dan sebahagiannya dapat menembusi kepingan aluminium nipis mengikut ketebalan',
          'Sinar gama kerana ia diserap sepenuhnya oleh aluminium nipis',
          'Sinar ultraungu kerana ia menghasilkan ion positif paling banyak',
        ],
        correctIndex: 1,
        hint: 'Alfa disekat sepenuhnya walaupun oleh kertas; Gama pula menembusi aluminium nipis terlalu mudah tanpa perubahan bacaan ketara.',
        explanation:
          'Sinar beta mempunyai kuasa penembusan sederhana yang sensitif terhadap perubahan ketebalan kepingan nipis kertas, plastik, atau aluminium. Jika terlalu tebal, bacaan pengesan turun.',
      },
      {
        id: 'f3-8-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang jurutera ingin mengesan kebocoran paip air di bawah jalan raya bertar dengan memasukkan radioisotop ke dalam aliran air paip. Cadangkan ciri separuh hayat (pendek atau panjang) dan jenis sinaran yang sesuai bagi radioisotop itu serta jelaskan sebabnya.',
        promptEn:
          'An engineer wants to detect a leak in an underground water pipe by injecting a radioisotope into the water flow. Suggest the suitable half-life (short or long) and type of radiation for the radioisotope and explain why.',
        keywords: [
          'separuh hayat pendek/singkat',
          'sinar gama/gama',
          'menembusi tanah/jalan',
          'tidak memudaratkan/cepat mereput/selamat',
        ],
        modelAnswer:
          'Gunakan radioisotop dengan separuh hayat yang pendek dan memancarkan sinar gama. Sinar gama mempunyai kuasa penembusan tinggi untuk menembusi lapisan tanah dan tar agar dapat dikesan dari permukaan oleh tiub Geiger-Muller, manakala separuh hayat pendek memastikan keradioaktifan air cepat berkurang dan selamat digunakan.',
        hint: 'Fikirkan dua persoalan: (1) Sinar apa mampu tembus tanah hingga ke permukaan? (2) Mengapa air paip tidak boleh kekal radioaktif terlalu lama?',
        explanation:
          'Penyurih paip bawah tanah wajib menggunakan sinar gama (penembusan tinggi) dan separuh hayat pendek (cepat hilang demi keselamatan pengguna air).',
      },
    ],
  },
  {
    id: 'f3-9',
    form: 3,
    number: 9,
    title: 'Cuaca Angkasa Lepas',
    titleEn: 'Space Weather',
    theme: 'Tema 4: Bumi dan Angkasa Lepas',
    summary:
      'Memahami struktur lapisan Matahari, fenomena di permukaan Matahari seperti granul, tompok matahari, prominen, nyalaan suria dan lentingan jisim korona, serta bagaimana magnetosfera Bumi melindungi kita daripada angin suria.',
    bigIdea:
      'Aktiviti magnetik Matahari menghasilkan angin suria dan ribut geomagnet yang boleh mengganggu satelit dan grid elektrik Bumi, namun medan magnet Bumi (magnetosfera) bertindak sebagai perisai semula jadi.',
    analogyHook:
      'Magnetosfera Bumi umpama payung halimunan gergasi di angkasa lepas yang menepis hujan ribut zarah bercas daripada Matahari supaya tidak mengenai telefon, satelit GPS, dan tubuh kita di permukaan Bumi.',
    visualDiagram: {
      type: 'layers',
      title: 'Struktur Matahari dan Perisai Magnetosfera Bumi',
      titleEn: 'Structure of the Sun and Earth Magnetosphere Shield',
      subtitle: 'Klik setiap lapisan atau fenomena untuk memahami ciri suhu, rupa dan kesannya ke Bumi',
      nodes: [
        {
          id: 'f3-9-n1',
          label: 'Teras, Zon Radiasi & Zon Perolakan',
          labelEn: 'Core, Radiation & Convection Zones',
          role: 'Bahagian dalaman Matahari',
          detail:
            'Teras ialah pusat pelakuran nuklear hidrogen kepada helium bersuhu 15 juta °C. Tenaga dipancarkan melalui zon radiasi lalu dibawa naik oleh arus perolakan gas panas di zon perolakan.',
          example: 'Pelakuran nuklear membebaskan cahaya dan haba yang memanaskan Bumi.',
          accent: 'danger',
        },
        {
          id: 'f3-9-n2',
          label: 'Fotosfera (Permukaan Kelihatan)',
          labelEn: 'Photosphere',
          role: 'Tempat wujudnya granul & tompok matahari',
          detail:
            'Lapisan permukaan Matahari bersuhu sekitar 6000 °C yang memancarkan cahaya kelihatan. Mempunyai struktur berbutir (granul) dan kawasan gelap lebih sejuk dikenali sebagai tompok matahari.',
          example: 'Kitaran suria tompok matahari berlaku setiap 11 tahun.',
          accent: 'gold',
        },
        {
          id: 'f3-9-n3',
          label: 'Kromosfera & Korona',
          labelEn: 'Chromosphere & Corona',
          role: 'Atmosfera luar Matahari',
          detail:
            'Kromosfera kelihatan merah jambu semasa gerhana Matahari penuh, manakala Korona ialah lapisan terluar putih berkilau yang bersuhu jutaan darjah dan merupakan punca angin suria.',
          example: 'Prominen (gelung gas) dan nyalaan suria tercetus dari kawasan ini.',
          accent: 'f3',
        },
        {
          id: 'f3-9-n4',
          label: 'Magnetosfera & Aurora',
          labelEn: 'Magnetosphere & Aurora',
          role: 'Perisai magnet Bumi',
          detail:
            'Magnetosfera terhasil daripada teras luar besi cecair Bumi yang berputar. Ia memesongkan angin suria ke arah kutub, menghasilkan cahaya aurora apabila zarah bertembung dengan atmosfera atas.',
          example: 'Aurora Borealis di kutub utara dan Aurora Australis di kutub selatan.',
          accent: 'primary',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-9-l1',
        title: 'Struktur Matahari dan Fenomena Permukaan Suria',
        titleEn: 'Structure of the Sun and Solar Surface Phenomena',
        analogy:
          'Matahari seperti periuk sup mendidih raksasa: di dasar paling dalam (Teras) api nuklear menyala 15 juta darjah, buih panas naik bergolak membentuk corak biji jagung (granul) di permukaan (Fotosfera), dan wap panas memercik keluar ke luar (Korona).',
        points: [
          'Susunan lapisan Matahari dari dalam ke luar: Teras -> Zon Radiasi -> Zon Perolakan -> Fotosfera -> Kromosfera -> Korona.',
          'Granul: struktur berbutir terang di fotosfera akibat arus perolakan plasma panas yang naik ke permukaan.',
          'Tompok matahari: kawasan gelap di fotosfera yang kelihatan gelap kerana suhunya lebih rendah berbanding kawasan sekeliling akibat gangguan medan magnet kuat (mengikut kitaran 11 tahun).',
          'Prominen (semarak suria): gelung gas panas sangat besar yang melengkung keluar dari kromosfera ke korona dan boleh bertahan berhari-hari atau berbulan-bulan.',
        ],
        keyTerms: [
          {
            bm: 'Fotosfera',
            en: 'Photosphere',
            meaning: 'Lapisan permukaan Matahari yang memancarkan cahaya dan mengandungi granul serta tompok matahari.',
          },
          {
            bm: 'Tompok Matahari',
            en: 'Sunspot',
            meaning: 'Kawasan gelap dan lebih sejuk di fotosfera yang berkaitan dengan aktiviti medan magnet kuat.',
          },
          {
            bm: 'Prominen (Semarak Suria)',
            en: 'Solar Prominence',
            meaning: 'Gelung plasma gas panas bercahaya yang menjulur keluar dari permukaan Matahari.',
          },
        ],
        examTip:
          'Jangan keliru susunan 3 lapisan atmosfera Matahari dari dalam ke luar: Fotosfera -> Kromosfera -> Korona (ingat akronim Fo-Kro-Ko).',
      },
      {
        id: 'f3-9-l2',
        title: 'Nyalaan Suria, Lentingan Jisim Korona (CME) dan Angin Suria',
        titleEn: 'Solar Flares, Coronal Mass Ejection and Solar Wind',
        analogy:
          'Angin suria seperti hembusan angin biasa yang sentiasa bertiup dari Matahari; Nyalaan Suria dan Lentingan Jisim Korona (CME) pula seperti letupan taufan angkasa mengejut yang melontar jutaan tan zarah bercas ke arah planet-planet.',
        points: [
          'Nyalaan suria (Solar Flare): letusan kuat dan pantas berhampiran tompok matahari yang membebaskan sinaran-X, sinaran ultraungu, dan zarah bercas bertenaga tinggi dalam beberapa minit.',
          'Lentingan Jisim Korona (CME): letusan awan plasma bermagnet gergasi yang dihamburkan dari korona Matahari ke angkasa lepas dan mengambil masa 1-3 hari untuk sampai ke Bumi.',
          'Angin suria ialah aliran berterusan zarah bercas (elektron dan proton) daripada korona Matahari ke seluruh Sistem Suria pada kelajuan supersonik.',
          'Gabungan aktiviti ini mencetuskan cuaca angkasa lepas yang boleh mempengaruhi keadaan persekitaran angkasa di sekitar Bumi.',
        ],
        keyTerms: [
          {
            bm: 'Nyalaan Suria',
            en: 'Solar Flare',
            meaning: 'Letusan tenaga cahaya dan zarah bertenaga tinggi secara tiba-tiba di permukaan Matahari berhampiran tompok matahari.',
          },
          {
            bm: 'Lentingan Jisim Korona (CME)',
            en: 'Coronal Mass Ejection',
            meaning: 'Letusan awan besar gas bermagnet (plasma) daripada korona Matahari yang bergerak merentasi angkasa.',
          },
          {
            bm: 'Angin Suria',
            en: 'Solar Wind',
            meaning: 'Aliran zarah bercas (plasma) yang sentiasa terpancar keluar dari korona Matahari.',
          },
        ],
        examTip:
          'Bezakan Prominen (berbentuk GELUNG gas melengkung yang kekal lama) dengan Nyalaan Suria / CME (LETUSAN ganas yang menghamburkan sinaran dan plasma terus ke angkasa).',
      },
      {
        id: 'f3-9-l3',
        title: 'Magnetosfera Bumi dan Kesan Ribut Geomagnet',
        titleEn: 'Earth Magnetosphere and Effects of Geomagnetic Storms',
        analogy:
          'Bayangkan magnetosfera seperti haluan kapal pemecah ais di laut: apabila gelombang angin suria melanggar bahagian hadapan Bumi, magnetosfera menolak arus zarah bercas itu mengelilingi Bumi tanpa membenarkannya merempuh atmosfera kita secara langsung.',
        points: [
          'Magnetosfera ialah ruang di sekeliling Bumi yang dikawal oleh medan magnet Bumi (terhasil daripada perolakan logam besi lebur di teras luar Bumi).',
          'Bentuk magnetosfera tidak simetri: bahagian menghadap Matahari termampat oleh tekanan angin suria, manakala bahagian membelakangi Matahari memanjang membentuk ekor magnet.',
          'Kepentingan magnetosfera: melindungi Bumi daripada sinaran berbahaya angin suria dan menghalang atmosfera Bumi daripada dihakis oleh angin suria.',
          'Apabila ribut geomagnet kuat berlaku (kesan CME/nyalaan suria), ia menyebabkan fenomena aurora berwarna-warni di kutub, gangguan komunikasi radio, kerosakan litar satelit/GPS, serta kerosakan transformer grid kuasa elektrik di Bumi.',
        ],
        keyTerms: [
          {
            bm: 'Magnetosfera',
            en: 'Magnetosphere',
            meaning: 'Rantau ruang sekeliling Bumi di mana medan magnet Bumi melindungi planet daripada zarah bercas angin suria.',
          },
          {
            bm: 'Aurora',
            en: 'Aurora',
            meaning: 'Jalur cahaya berwarna-warni di langit kawasan kutub apabila zarah bercas angin suria bertembung dengan molekul gas atmosfera Bumi.',
          },
        ],
        examTip:
          'Jika soalan KBAT bertanya apakah kesan jika magnetosfera Bumi lenyap: (1) atmosfera Bumi terhakis oleh angin suria, (2) hidupan terdedah kepada sinaran kosmik berbahaya, dan (3) sistem telekomunikasi serta grid kuasa lumpuh.',
      },
    ],
    examTraps: [
      {
        trap: 'Menyangka tompok matahari adalah sejuk beku (0 C) kerana kelihatan berwarna hitam dalam gambar.',
        fix: 'Tompok matahari tetap sangat panas (sekitar 3500-4500 C), cuma kelihatan gelap berbanding kawasan fotosfera di sekelilingnya yang lebih panas (6000 C).',
      },
      {
        trap: 'Menganggap magnetosfera Bumi berbentuk bulat sekata seperti sebiji bola.',
        fix: 'Magnetosfera berbentuk seperti titisan air mata atau komet: mampat di sebelah yang menghadap Matahari dan memanjang di sebelah yang membelakangi Matahari akibat tiupan angin suria.',
      },
    ],
    mnemonics: [
      {
        title: 'Lapisan Matahari (Dalam ke Luar)',
        formula: 'Te - Ra - Pe - Fo - Kro - Ko',
        meaning:
          'Teras -> Zon Radiasi -> Zon Perolakan -> Fotosfera -> Kromosfera -> Korona.',
      },
    ],
    questions: [
      {
        id: 'f3-9-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Lapisan Matahari manakah yang kelihatan sebagai gelang putih berkilau semasa gerhana Matahari penuh dan merupakan punca angin suria?',
        promptEn:
          'Which layer of the Sun appears as a pearly white ring during a total solar eclipse and is the source of solar wind?',
        options: ['Teras', 'Fotosfera', 'Kromosfera', 'Korona'],
        correctIndex: 3,
        hint: 'Ini ialah lapisan atmosfera Matahari yang paling luar.',
        explanation:
          'Korona ialah lapisan paling luar atmosfera Matahari yang memancarkan angin suria dan hanya dapat dilihat dengan mata kasar semasa gerhana Matahari penuh.',
      },
      {
        id: 'f3-9-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Mengapakah tompok matahari kelihatan lebih gelap daripada kawasan fotosfera di sekelilingnya?',
        promptEn: 'Why do sunspots appear darker than the surrounding photosphere?',
        options: [
          'Kawasan itu tidak mengandungi sebarang gas hidrogen',
          'Suhunya lebih rendah daripada kawasan fotosfera di sekelilingnya',
          'Bayang-bayang Bulan jatuh ke atas permukaan Matahari',
          'Tompok matahari terdiri daripada batu pejal gelap',
        ],
        correctIndex: 1,
        hint: 'Objek yang bersuhu lebih rendah memancarkan kurang cahaya berbanding kawasan sekeliling yang lebih panas.',
        explanation:
          'Tompok matahari terbentuk apabila medan magnet kuat menghalang perolakan haba dari bawah, menjadikan suhunya lebih rendah (~4000 C) berbanding fotosfera sekeliling (~6000 C).',
      },
      {
        id: 'f3-9-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Pada tahun 1989, satu Lentingan Jisim Korona (CME) gergasi daripada Matahari menyebabkan gangguan bekalan elektrik selama 9 jam di wilayah Quebec, Kanada serta kemunculan cahaya aurora yang terang. Bagaimanakah fenomena Matahari ini boleh melumpuhkan grid elektrik di Bumi?',
        promptEn:
          'In 1989, a massive Coronal Mass Ejection (CME) from the Sun caused a 9-hour blackout in Quebec, Canada and bright auroras. How could this solar phenomenon disrupt power grids on Earth?',
        options: [
          'Zarah bercas CME memanaskan kabel elektrik sehingga mencair secara terus di atas tanah',
          'Ribut geomagnet mengaruh arus elektrik berlebihan dalam kabel penghantaran panjang dan merosakkan transformer',
          'Cahaya aurora memantulkan sinaran suria dan memadamkan panel solar di seluruh dunia',
          'Angin suria menghentikan putaran Bumi buat sementara waktu',
        ],
        correctIndex: 1,
        hint: 'Perubahan medan magnet yang drastik pada kabel elektrik panjang boleh mengaruh arus elektrik yang tidak diingini.',
        explanation:
          'Apabila awan plasma CME menghentam magnetosfera Bumi, ia mencetuskan ribut geomagnet yang mengaruh arus berlebihan dalam talian penghantaran voltan tinggi, menyebabkan transformer terbakar atau terpelantik.',
      },
      {
        id: 'f3-9-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Apakah yang akan berlaku kepada bentuk magnetosfera Bumi jika kelajuan angin suria meningkat dua kali ganda secara mendadak?',
        promptEn:
          'What will happen to the shape of Earths magnetosphere if the speed of solar wind suddenly doubles?',
        options: [
          'Magnetosfera mengembang lebih besar ke arah Matahari',
          'Bahagian magnetosfera yang menghadap Matahari menjadi lebih termampat ke arah Bumi',
          'Magnetosfera bertukar menjadi bulat sempurna',
          'Magnetosfera berputar ke arah bertentangan',
        ],
        correctIndex: 1,
        hint: 'Angin suria yang lebih kuat menolak sempadan hadapan magnetosfera dengan tekanan lebih besar.',
        explanation:
          'Tekanan dinamik angin suria yang lebih tinggi memampatkan sempadan hadapan magnetosfera lebih rapat ke permukaan Bumi.',
      },
      {
        id: 'f3-9-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Jelaskan dua kepentingan utama magnetosfera Bumi kepada kelangsungan hidup manusia dan teknologi moden di Bumi.',
        promptEn:
          'Explain two main importances of Earths magnetosphere to the survival of humans and modern technology on Earth.',
        keywords: [
          'angin suria/zarah bercas/sinaran berbahaya',
          'melindungi/memesongkan',
          'atmosfera/telekomunikasi/satelit/grid elektrik',
        ],
        modelAnswer:
          'Pertama, magnetosfera bertindak sebagai perisai yang memesongkan zarah bercas berbahaya daripada angin suria agar tidak membahayakan hidupan dan tidak menghakis atmosfera Bumi. Kedua, ia melindungi satelit komunikasi, sistem navigasi GPS, dan grid bekalan kuasa elektrik di Bumi daripada gangguan atau kerosakan teruk ribut geomagnet.',
        hint: 'Nyatakan perlindungan biologi/atmosfera dan perlindungan infrastruktur teknologi (satelit/komunikasi/grid kuasa).',
        explanation:
          'Jawapan perlu menyatakan peranan magnetosfera memesongkan angin suria demi melindungi hidupan/atmosfera serta menjaga satelit dan sistem telekomunikasi/kuasa.',
      },
    ],
  },
  {
    id: 'f3-10',
    form: 3,
    number: 10,
    title: 'Penerokaan Angkasa Lepas',
    titleEn: 'Space Exploration',
    theme: 'Tema 4: Bumi dan Angkasa Lepas',
    summary:
      'Menjejaki evolusi model Sistem Suria daripada geosentrik kepada heliosentrik oleh Ptolemy, Copernicus dan Kepler, perkembangan teknologi roket, satelit, kuar angkasa, serta peranan penderiaan jauh (remote sensing) di Malaysia.',
    bigIdea:
      'Pemahaman manusia tentang alam semesta berubah daripada meletakkan Bumi di tengah kepada Matahari di pusat orbit elips melalui bukti pemerhatian teleskop, dan kini diterokai menggunakan roket, kuar tanpa pemandu, dan satelit penderiaan jauh.',
    analogyHook:
      'Model geosentrik Ptolemy seperti penumpang kereta api yang menyangka pokok di luar yang bergerak laju mengelilingi dirinya; model heliosentrik Copernicus dan Kepler pula menyedari bahawa kitalah yang sedang mengelilingi Matahari di pusat sistem!',
    visualDiagram: {
      type: 'flow',
      title: 'Evolusi Model Sistem Suria & Penerokaan Angkasa',
      titleEn: 'Evolution of Solar System Models & Space Exploration',
      subtitle: 'Klik setiap fasa untuk melihat perbezaan model Ptolemy, Copernicus, Kepler dan teknologi angkasa',
      nodes: [
        {
          id: 'f3-10-n1',
          label: 'Model Geosentrik (Ptolemy)',
          labelEn: 'Geocentric Model (Ptolemy)',
          role: 'Bumi pegun di pusat Sistem Suria',
          detail:
            'Ptolemy mencadangkan Bumi berada tetap di tengah alam semesta manakala Matahari dan planet-planet lain beredar mengelilingi Bumi dalam orbit bulat.',
          example: 'Geo = Bumi; dipercayai selama lebih 1400 tahun sebelum dibuktikan silap.',
          accent: 'danger',
        },
        {
          id: 'f3-10-n2',
          label: 'Model Heliosentrik (Copernicus)',
          labelEn: 'Heliocentric Model (Copernicus)',
          role: 'Matahari di pusat, orbit bulat',
          detail:
            'Nicolaus Copernicus meletakkan Matahari di pusat Sistem Suria dengan planet mengelilingi Matahari dalam orbit membulat, disokong oleh pemerhatian teleskop Galileo Galilei.',
          example: 'Helios = Matahari; Galileo menemui fasa planet Zuhrah dan empat bulan Musytari.',
          accent: 'gold',
        },
        {
          id: 'f3-10-n3',
          label: 'Hukum Kepler (Orbit Elips)',
          labelEn: 'Keplers Model (Elliptical Orbits)',
          role: 'Matahari di satu fokus orbit bujur (elips)',
          detail:
            'Johannes Kepler mengubah suai model heliosentrik dengan membuktikan planet beredar mengelilingi Matahari dalam orbit berbentuk elips (bujur), bukan bulatan sempurna.',
          example: 'Planet bergerak lebih laju apabila berada lebih dekat dengan Matahari.',
          accent: 'f3',
        },
        {
          id: 'f3-10-n4',
          label: 'Roket, Satelit & Penderiaan Jauh',
          labelEn: 'Rockets, Satellites & Remote Sensing',
          role: 'Penerokaan moden & aplikasi Bumi',
          detail:
            'Roket melancarkan satelit komunikasi (MEASAT), satelit penderiaan jauh (TiungSAT-1, RazakSAT), stesen angkasa ISS, dan kuar angkasa (Voyager, Juno) tanpa pemandu ke planet jauh.',
          example: 'Penderiaan jauh mengesan hutan terbakar, banjir, peta guna tanah dan cuaca.',
          accent: 'primary',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-10-l1',
        title: 'Sejarah Perubahan Model Sistem Suria',
        titleEn: 'History of Solar System Models',
        analogy:
          'Bayangkan tiga orang pelukis melukis padang lumba: Ptolemy meletakkan Bumi di tengah; Copernicus membetulkannya dengan meletakkan Matahari di tengah bulat sempurna; dan Kepler menyempurnakan bentuk trek lumba itu menjadi bujur (elips)!',
        points: [
          'Model Geosentrik (Claudius Ptolemy): Bumi berada di pusat alam semesta dan tidak bergerak, manakala Matahari, Bulan, dan planet beredar mengelilingi Bumi dalam orbit bulat.',
          'Model Heliosentrik (Nicolaus Copernicus): Matahari berada di pusat Sistem Suria manakala Bumi dan planet lain beredar mengelilingi Matahari dalam orbit bulat; Bumi juga berputar pada paksinya.',
          'Bukti Galileo Galilei: Menggunakan teleskop ciptaannya untuk memerhatikan fasa penuh Zuhrah dan empat bulan yang mengelilingi Musytari (membuktikan bukan semua objek mengelilingi Bumi).',
          'Model Kepler (Johannes Kepler): Memperbaiki model Copernicus dengan membuktikan bahawa orbit planet berbentuk elips (bujur) dengan Matahari berada di salah satu fokus elips itu.',
        ],
        keyTerms: [
          {
            bm: 'Model Geosentrik',
            en: 'Geocentric Model',
            meaning: 'Model sejarah yang meletakkan Bumi sebagai pusat Sistem Suria (geo = Bumi).',
          },
          {
            bm: 'Model Heliosentrik',
            en: 'Heliocentric Model',
            meaning: 'Model Sistem Suria yang meletakkan Matahari di pusat sistem (helios = Matahari).',
          },
          {
            bm: 'Orbit Elips',
            en: 'Elliptical Orbit',
            meaning: 'Laluan berbentuk bujur yang dilalui oleh planet mengelilingi Matahari mengikut Hukum Kepler.',
          },
        ],
        examTip:
          'Beza paling penting antara model Copernicus dan Kepler: Copernicus = orbit BULAT; Kepler = orbit ELIPS (bujur).',
      },
      {
        id: 'f3-10-l2',
        title: 'Perkembangan Teknologi Angkasa: Roket, Satelit dan Kuar Angkasa',
        titleEn: 'Space Technology: Rockets, Satellites and Space Probes',
        analogy:
          'Roket ibarat lori pengangkut barang berat untuk melepasi graviti Bumi; satelit pula pengawal trafik yang kekal berlegar mengelilingi Bumi; manakala kuar angkasa ialah pengembara solo yang pergi jauh ke Marikh dan Zuhal tanpa pulang.',
        points: [
          '1957: Sputnik 1 (satelit buatan pertama, USSR). 1961: Yuri Gagarin (manusia pertama ke angkasa). 1969: Neil Armstrong melalui misi Apollo 11 (manusia pertama menjejakkan kaki di Bulan).',
          '1981: Pesawat ulang-alik Space Shuttle; 1990: Teleskop Angkasa Hubble; 2007: Sheikh Muszaphar Shukor (Angkasawan Malaysia pertama ke ISS).',
          'Satelit buatan mengelilingi Bumi (contoh Malaysia: MEASAT untuk penyiaran/telekomunikasi, TiungSAT-1 dan RazakSAT untuk penderiaan jauh).',
          'Kuar angkasa (space probe) seperti Voyager 1, Curiosity (rover Marikh), dan James Webb (JWST) dihantar ke angkasa jauh tanpa angkasawan untuk mengumpul data dan gambar planet atau galaksi.',
        ],
        keyTerms: [
          {
            bm: 'Kuar Angkasa',
            en: 'Space Probe',
            meaning: 'Kapal angkasa tanpa pemandu yang dilengkapi kamera dan penderia saintifik untuk mengkaji planet atau objek jauh.',
          },
          {
            bm: 'Teleskop Angkasa Hubble / JWST',
            en: 'Hubble / James Webb Space Telescope',
            meaning: 'Teleskop yang diletakkan di angkasa lepas bagi merakam imej alam semesta tanpa gangguan atmosfera dan awan Bumi.',
          },
        ],
        examTip:
          'Mengapakah teleskop angkasa seperti Hubble dan James Webb menghasilkan gambar lebih jelas daripada teleskop di darat? Kerana di angkasa tiada atmosfera, awan, atau pencemaran cahaya yang menyerakkan cahaya bintang.',
      },
      {
        id: 'f3-10-l3',
        title: 'Aplikasi Teknologi Penderiaan Jauh (Remote Sensing)',
        titleEn: 'Applications of Remote Sensing Technology',
        analogy:
          'Penderiaan jauh umpama mengambil gambar bumi dari tingkap pesawat menggunakan kamera khas yang mampu mengesan haba kebakaran hutan, ketumpatan hutan hijau, dan kawasan banjir tanpa perlu menjejakkan kaki ke kawasan itu.',
        points: [
          'Penderiaan jauh ialah kaedah mengumpul dan merakam maklumat tentang permukaan Bumi dari jarak jauh (biasanya menggunakan satelit atau dron) tanpa sentuhan fizikal.',
          'Pertanian: Mengesan kawasan tanaman subur atau diserang perosak serta memetakan kawasan sesuai untuk penanaman.',
          'Geologi & Pengurusan Bencana: Mengesan kawasan pembalakan haram, kebakaran hutan, tumpahan minyak di laut, banjir kilat, serta sumber mineral dan air bawah tanah.',
          'Pertahanan & Perancangan Bandar: Memantau sempadan negara dan merancang pembinaan jalan raya atau kawasan perumahan baharu.',
        ],
        keyTerms: [
          {
            bm: 'Penderiaan Jauh',
            en: 'Remote Sensing',
            meaning: 'Teknik mengumpul data dan imej sesuatu objek atau kawasan permukaan Bumi dari jauh menggunakan penderia pada satelit atau pesawat.',
          },
          {
            bm: 'Agensi Angkasa Malaysia (MYSA)',
            en: 'Malaysian Space Agency',
            meaning: 'Agensi kebangsaan yang mengurus pembangunan teknologi angkasa dan aplikasi data satelit penderiaan jauh di Malaysia.',
          },
        ],
        examTip:
          'Untuk soalan KBAT tentang penderiaan jauh, kaitkan kegunaannya dengan bidang spesifik dalam soalan: Pertanian (kesihatan tanaman), Bencana (pantau banjir/kebakaran hutan), atau Geologi (kesan mineral/tumpahan minyak).',
      },
    ],
    examTraps: [
      {
        trap: 'Keliru antara sumbangan Nicolaus Copernicus dan Johannes Kepler dalam model heliosentrik.',
        fix: 'Copernicus memperkenalkan model Heliosentrik dengan orbit BULAT. Kepler membetulkannya kepada orbit ELIPS (bujur).',
      },
      {
        trap: 'Menyangka kuar angkasa (space probe) membawa angkasawan manusia seperti pesawat ulang-alik.',
        fix: 'Kuar angkasa TIDAK membawa manusia (tanpa pemandu) supaya boleh mengembara bertahun-tahun ke planet jauh seperti Musytari dan Pluto tanpa risau bekalan oksigen dan makanan.',
      },
    ],
    mnemonics: [
      {
        title: 'Evolusi Model Sistem Suria',
        formula: 'Pto-Geo (Bumi, Bulat) -> Co-Helio (Matahari, Bulat) -> Kep-Elips (Matahari, Bujur)',
        meaning:
          'Ptolemy (Geosentrik), Copernicus (Heliosentrik bulat), Kepler (Heliosentrik elips).',
      },
    ],
    questions: [
      {
        id: 'f3-10-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Ahli astronomi manakah yang membuktikan bahawa planet beredar mengelilingi Matahari dalam orbit berbentuk elips?',
        promptEn: 'Which astronomer proved that planets orbit the Sun in elliptical orbits?',
        options: ['Claudius Ptolemy', 'Nicolaus Copernicus', 'Johannes Kepler', 'Galileo Galilei'],
        correctIndex: 2,
        hint: 'Copernicus mencadangkan orbit bulat, manakala tokoh ini membetulkannya menjadi bentuk bujur (elips).',
        explanation:
          'Johannes Kepler menggubal Hukum Gerakan Planet yang menyatakan semua planet bergerak dalam orbit berbentuk elips dengan Matahari pada satu fokus.',
      },
      {
        id: 'f3-10-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Apakah fungsi utama teknologi penderiaan jauh (remote sensing) yang dijalankan oleh satelit RazakSAT?',
        promptEn: 'What is the main function of remote sensing technology carried out by the RazakSAT satellite?',
        options: [
          'Membawa angkasawan dari Bumi ke Bulan',
          'Merakam imej dan maklumat permukaan Bumi dari jauh untuk pemantauan alam sekitar dan pertanian',
          'Menghantar kuar ke planet Neptun',
          'Menghasilkan tenaga elektrik untuk kilang di Bumi',
        ],
        correctIndex: 1,
        hint: 'Remote sensing bermaksud mengumpul data permukaan Bumi dari angkasa tanpa menyentuhnya.',
        explanation:
          'Satelit penderiaan jauh seperti TiungSAT-1 dan RazakSAT mengambil imej permukaan Bumi bagi tujuan pemetaan tanah, pemantauan kebakaran hutan, banjir, dan pertanian.',
      },
      {
        id: 'f3-10-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap alat atau teknologi penerokaan angkasa lepas berikut dengan peranan utamanya.',
        promptEn:
          'Match each space exploration tool or technology below with its main role.',
        matchingPairs: [
          {
            left: 'Teleskop Angkasa Hubble',
            right: 'Merakam gambar galaksi jauh tanpa gangguan atmosfera dan awan Bumi',
          },
          {
            left: 'Kuar Angkasa (Voyager)',
            right: 'Mengumpul data planet luar Sistem Suria tanpa membawa angkasawan',
          },
          {
            left: 'Satelit MEASAT',
            right: 'Memancarkan siaran televisyen dan isyarat telekomunikasi ke seluruh negara',
          },
        ],
        hint: 'Bezakan alat pemerhati bintang, pengembara tanpa pemandu ke planet jauh, dan satelit siaran TV Malaysia.',
        explanation:
          'Ketiga-tiga teknologi ini mempunyai tugas khusus: Hubble memerhati angkasa jauh dari orbit Bumi, Voyager bergerak jauh ke luar Sistem Suria, dan MEASAT mengendalikan telekomunikasi.',
      },
      {
        id: 'f3-10-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Mengapakah saintis lebih gemar menghantar kuar angkasa tanpa pemandu (robotik) seperti Curiosity berbanding angkasawan manusia untuk meneroka planet Marikh dan Musytari?',
        promptEn:
          'Why do scientists prefer sending unmanned robotic space probes like Curiosity rather than human astronauts to explore Mars and Jupiter?',
        options: [
          'Robot boleh bernafas dalam atmosfera karbon dioksida tanpa bateri',
          'Misi lebih selamat, kos lebih rendah, dan tidak memerlukan bekalan oksigen, air, serta makanan untuk perjalanan bertahun-tahun',
          'Kuar angkasa bergerak lebih laju daripada cahaya',
          'Undang-undang antarabangsa melarang manusia meninggalkan orbit Bumi',
        ],
        correctIndex: 1,
        hint: 'Fikirkan risiko keselamatan, tempoh perjalanan yang lama, dan kos sistem sokongan hayat manusia.',
        explanation:
          'Perjalanan ke planet lain memakan masa berbulan-bulan hingga bertahun-tahun dalam persekitaran suhu ekstrem dan sinaran tinggi. Kuar robotik menghapuskan risiko nyawa dan kos sokongan hayat manusia.',
      },
      {
        id: 'f3-10-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah kawasan hutan simpan di pedalaman Sarawak sukar dipantau melalui jalan darat akibat muka bumi berbukit dan luas. Terangkan bagaimana teknologi penderiaan jauh membantu Jabatan Perhutanan memantau kawasan tersebut dan berikan dua contoh maklumat yang boleh dikesan.',
        promptEn:
          'A forest reserve in the interior of Sarawak is difficult to monitor by road due to hilly terrain and vast area. Explain how remote sensing technology helps the Forestry Department monitor the area and give two examples of information that can be detected.',
        keywords: [
          'satelit/dari jauh/tanpa sentuhan',
          'imej/data permukaan bumi',
          'kebakaran hutan/pembalakan haram/pencerobohan/banjir/tanah runtuh',
        ],
        modelAnswer:
          'Teknologi penderiaan jauh menggunakan penderia pada satelit untuk merakam imej dan data permukaan hutan dari angkasa secara berkala tanpa perlu memasuki kawasan pedalaman. Melalui imej satelit ini, pihak berkuasa dapat mengesan pembalakan haram (perubahan litupan pokok) serta titik panas kebakaran hutan atau kawasan tanah runtuh dengan cepat.',
        hint: 'Jelaskan cara penderiaan jauh bekerja dari satelit tanpa perlu ke lokasi, lalu berikan dua contoh isu hutan yang boleh dikesan.',
        explanation:
          'Soalan aplikasi penderiaan jauh memerlukan penerangan mekanisme (rakaman imej satelit dari jauh) dan dua contoh pemantauan nyata seperti pembalakan haram, kebakaran hutan, atau tanah runtuh.',
      },
    ],
  },
];

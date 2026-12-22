import type { Chapter } from '../types/science';

export const form1Part1Chapters: Chapter[] = [
  {
    id: 'f1-1',
    form: 1,
    number: 1,
    title: 'Pengenalan kepada Penyiasatan Saintifik',
    titleEn: 'Introduction to Scientific Investigation',
    theme: 'Tema 1: Kaedah Saintifik',
    summary:
      'Mengenali makmal sains, kuantiti fizik serta unit SI, alat pengukur jitu, ketumpatan bahan, dan langkah menyiasat seperti saintis.',
    bigIdea:
      'Sains bermula dengan pemerhatian dan pengukuran jitu menggunakan unit SI piawai supaya keputusan eksperimen adil, boleh diulang, dan dipercayai.',
    analogyHook:
      'Membancuh air sirap di warung memerlukan sukatan cawan yang konsisten, sama seperti eksperimen sains memerlukan alat pengukur jitu, dan kita tahu ais terapung kerana ketumpatannya lebih rendah daripada air.',
    labId: 'density-lab',
    visualDiagram: {
      type: 'flow',
      title: 'Aliran Penyiasatan Saintifik & Ketumpatan',
      titleEn: 'Scientific Investigation & Density Flow',
      subtitle: 'Klik setiap langkah untuk memahami bagaimana saintis menyiasat dan mengukur.',
      nodes: [
        {
          id: 'f1-1-n1',
          label: '1. Masalah & Hipotesis',
          labelEn: 'Problem & Hypothesis',
          role: 'Titik Permulaan',
          detail:
            'Kenal pasti soalan kajian dan bina pernyataan awal yang menghubungkan pemboleh ubah dimanipulasi (PM) dengan pemboleh ubah bergerak balas (PB).',
          example: 'Semakin panjang tali bandul, semakin lama masa 10 ayunan lengkap.',
          accent: 'f1',
        },
        {
          id: 'f1-1-n2',
          label: '2. Kawal Pemboleh Ubah',
          labelEn: 'Control Variables',
          role: 'Ujian Adil',
          detail:
            'Ubah satu pemboleh ubah sahaja (PM), ukur kesan (PB), dan kekalkan faktor lain (PD) supaya eksperimen adil.',
          example: 'Ubah panjang tali, ukur masa ayunan, kekalkan jisim ladung 50 g.',
          accent: 'primary',
        },
        {
          id: 'f1-1-n3',
          label: '3. Alat Pengukur Jitu',
          labelEn: 'Precision Instruments',
          role: 'Mengelak Ralat',
          detail:
            'Pilih alat mengikut kejituan: pembaris (0.1 cm), angkup vernier (0.01 cm), tolok skru mikrometer (0.01 mm). Mata mesti serenjang untuk elak ralat paralaks.',
          example: 'Mengukur diameter guli dengan angkup vernier selepas menolak ralat sifar.',
          accent: 'gold',
        },
        {
          id: 'f1-1-n4',
          label: '4. Unit SI Piawai',
          labelEn: 'Standard SI Units',
          role: 'Bahasa Seragam',
          detail:
            'Gunakan 5 kuantiti asas SI: panjang (m), jisim (kg), masa (s), suhu (K), dan arus elektrik (A).',
          example: '1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm.',
          accent: 'f1',
        },
        {
          id: 'f1-1-n5',
          label: '5. Ketumpatan (ρ = m/V)',
          labelEn: 'Density (ρ = m/V)',
          role: 'Terapung atau Tenggelam',
          detail:
            'Ketumpatan ialah jisim per unit isi padu. Bahan kurang tumpat daripada cecair akan terapung di atasnya.',
          example: 'Minyak masak (0.8 g/cm³) terapung di atas air (1.0 g/cm³).',
          accent: 'danger',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-1-l1',
        title: 'Makmal Sains, Simbol Amaran & Unit SI',
        titleEn: 'Science Lab, Hazard Symbols & SI Units',
        analogy:
          'Unit SI ibarat saiz kasut standard antarabangsa: jika semua orang guna meter dan kilogram, tiada kekeliruan bila bertukar resipi eksperimen.',
        points: [
          'Simbol amaran wajib dikenal pasti sebelum guna bahan: mengakis (asid pekat), mudah terbakar (alkohol), beracun (merkuri), merengsa (ammonia), dan radioaktif (uranium).',
          'Lima kuantiti asas SI yang wajib dihafal ialah panjang (meter, m), jisim (kilogram, kg), masa (saat, s), suhu (Kelvin, K), dan arus elektrik (Ampere, A).',
          'Imbuhan menukar skala nombor besar atau kecil: kilo (k = ×1000), senti (c = ×0.01), mili (m = ×0.001), dan mikro (μ = ×0.000001).',
          'Bikar dan kelalang kon hanya untuk mengisi atau mencampur bahan, manakala silinder penyukat, pipet, dan buret digunakan untuk menyukat isi padu cecair dengan tepat.',
        ],
        keyTerms: [
          {
            bm: 'Kuantiti Asas',
            en: 'Base Quantity',
            meaning: 'Kuantiti fizik yang tidak dapat diterbitkan daripada kuantiti lain seperti jisim dan panjang.',
          },
          {
            bm: 'Unit SI',
            en: 'SI Unit',
            meaning: 'Sistem Unit Antarabangsa yang seragam di seluruh dunia.',
          },
          {
            bm: 'Bahan Mengakis',
            en: 'Corrosive Substance',
            meaning: 'Bahan kimia seperti asid hidroklorik pekat yang boleh melecurkan kulit dan tisu.',
          },
        ],
        examTip:
          'Dalam soalan UASA, jangan jawab unit suhu asas SI sebagai darjah Celsius (°C); unit SI rasmi bagi suhu ialah Kelvin (K)!',
      },
      {
        id: 'f1-1-l2',
        title: 'Pengukuran Jitu, Kepekaan & Ralat',
        titleEn: 'Precision, Sensitivity & Measurement Errors',
        analogy:
          'Mengukur ketebalan sehelai kertas dengan pembaris kayu macam menimbang sebiji gula-gula atas penimbang lori: alat itu tidak cukup peka!',
        points: [
          'Pembaris meter mengukur hingga 0.1 cm, angkup vernier hingga 0.01 cm, dan tolok skru mikrometer hingga 0.01 mm (paling jitu untuk dawai atau kertas).',
          'Kepekaan ialah kebolehan alat mengesan perubahan kecil; kepersisan ialah bacaan yang rapat antara satu sama lain; kejituan ialah bacaan yang hampir dengan nilai sebenar.',
          'Ralat paralaks berlaku apabila kedudukan mata tidak berserenjang (90°) dengan skala atau bahagian bawah meniskus cecair.',
          'Ralat sifar perlu ditolak daripada bacaan alat: Bacaan sebenar = Bacaan diperhatikan - Ralat sifar.',
        ],
        keyTerms: [
          {
            bm: 'Ralat Paralaks',
            en: 'Parallax Error',
            meaning: 'Ralat rawak apabila mata melihat skala dari sudut serong.',
          },
          {
            bm: 'Ralat Sifar',
            en: 'Zero Error',
            meaning: 'Ralat sistematik apabila jarum atau skala tidak bermula pada tanda sifar.',
          },
          {
            bm: 'Kejituan',
            en: 'Accuracy',
            meaning: 'Darjah kehampiran nilai ukuran kepada nilai sebenar.',
          },
        ],
        examTip:
          'Jika soalan tunjuk angkup vernier ada ralat sifar positif +0.02 cm dan bacaan 2.45 cm, kira 2.45 - (+0.02) = 2.43 cm. Jika negatif -0.02 cm, tolak negatif jadi tambah (+0.02)!',
      },
      {
        id: 'f1-1-l3',
        title: 'Ketumpatan & Langkah Kaedah Saintifik',
        titleEn: 'Density & Scientific Method Steps',
        analogy:
          'Mengapa kapal besi gergasi terapung sedangkan paku besi kecil tenggelam? Kerana bentuk kapal memerangkap ruang udara besar sehingga ketumpatan puratanya lebih rendah daripada air laut!',
        points: [
          'Ketumpatan (ρ) = Jisim (m) / Isi padu (V), dengan unit biasa g/cm³ atau kg/m³.',
          'Objek atau cecair yang kurang tumpat akan terapung di atas cecair yang lebih tumpat (contoh: gabus 0.25 g/cm³ terapung atas air 1.0 g/cm³).',
          'Isi padu objek bentuk tidak sekata seperti batu diukur menggunakan kaedah sesaran air dalam silinder penyukat atau tin Eureka.',
          'Kaedah saintifik mengenal pasti tiga pemboleh ubah: Dimanipulasi (diubah), Bergerak balas (diukur), dan Dimalarkan (ditetapkan sama).',
        ],
        keyTerms: [
          {
            bm: 'Ketumpatan',
            en: 'Density',
            meaning: 'Jisim per unit isi padu sesuatu bahan (ρ = m / V).',
          },
          {
            bm: 'Kaedah Sesaran Air',
            en: 'Water Displacement Method',
            meaning: 'Cara mengukur isi padu pepejal tidak sekata berdasarkan kenaikan paras air.',
          },
          {
            bm: 'Hipotesis',
            en: 'Hypothesis',
            meaning: 'Pernyataan awal tentang hubungan antara pemboleh ubah yang boleh diuji.',
          },
        ],
        examTip:
          'Sentiasa semak unit sebelum mengira ρ = m / V: jisim dalam gram (g) mesti berpasangan dengan isi padu dalam cm³.',
      },
    ],
    examTraps: [
      {
        trap: 'Menganggap objek lebih berat sentiasa tenggelam dalam air.',
        fix: 'Terapung atau tenggelam bergantung pada KETUMPATAN (g/cm³), bukan jisim semata-mata. Batang kayu balak yang berat masih terapung kerana ketumpatannya kurang daripada 1.0 g/cm³.',
      },
      {
        trap: 'Menulis unit SI suhu sebagai °C dan jisim sebagai gram (g).',
        fix: 'Ingat jadual rasmi SI: Suhu = Kelvin (K), Jisim = kilogram (kg), Panjang = meter (m), Masa = saat (s).',
      },
    ],
    mnemonics: [
      {
        title: '5 Kuantiti Asas SI (P.J.M.S.A)',
        formula: 'Pak Jamali Makan Sate Ayam',
        meaning: 'Panjang (m), Jisim (kg), Masa (s), Suhu (K), Arus elektrik (A).',
      },
      {
        title: 'Segi Tiga Ketumpatan (J.K.I)',
        formula: 'Jisim di atas = Ketumpatan × Isi padu',
        meaning: 'Tutup huruf yang dicari: ρ = m / V, V = m / ρ, m = ρ × V.',
      },
    ],
    questions: [
      {
        id: 'f1-1-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Apakah unit SI rasmi bagi kuantiti asas suhu dan jisim?',
        promptEn: 'What are the official SI units for the base quantities temperature and mass?',
        options: [
          'Darjah Celsius dan gram',
          'Kelvin dan kilogram',
          'Kelvin dan gram',
          'Darjah Celsius dan kilogram',
        ],
        correctIndex: 1,
        hint: 'Ingat mnemonik P.J.M.S.A: suhu bukan Celsius dan jisim guna imbuhan kilo.',
        explanation:
          'Dalam Sistem Unit Antarabangsa (SI), suhu diukur dalam Kelvin (K) dan jisim diukur dalam kilogram (kg).',
      },
      {
        id: 'f1-1-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Alat pengukur manakah yang paling sesuai dan jitu untuk mengukur ketebalan sehelai dawai kuprum?',
        promptEn:
          'Which measuring instrument is most suitable and accurate to measure the thickness of a copper wire?',
        options: [
          'Pembaris meter',
          'Pita pengukur',
          'Angkup vernier',
          'Tolok skru mikrometer',
        ],
        correctIndex: 3,
        hint: 'Pilih alat yang mempunyai kepekaan sehingga 0.01 mm.',
        explanation:
          'Tolok skru mikrometer mempunyai kejituan sehingga 0.01 mm (0.001 cm), menjadikannya paling tepat untuk objek sangat nipis seperti dawai dan kertas.',
      },
      {
        id: 'f1-1-q3',
        tier: 2,
        uasaSection: 'B',
        prompt: 'Padankan jenis ralat pengukuran atau alat dengan penerangan yang betul.',
        promptEn: 'Match each measurement error or instrument with the correct description.',
        matchingPairs: [
          {
            left: 'Ralat paralaks',
            right: 'Mata tidak berserenjang dengan skala semasa membaca meniskus',
          },
          {
            left: 'Ralat sifar positif',
            right: 'Skala bermula melebihi 0.00 dan perlu ditolak daripada bacaan',
          },
          {
            left: 'Silinder penyukat',
            right: 'Menyukat isi padu batu menggunakan kaedah sesaran air',
          },
        ],
        hint: 'Bezakan ralat kedudukan mata dengan ralat penentukuran awal pada alat.',
        explanation:
          'Ralat paralaks berpunca daripada sudut penglihatan mata, ralat sifar berpunca daripada alat tidak bermula di sifar, dan sesaran air menyukat pepejal tidak sekata.',
      },
      {
        id: 'f1-1-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang murid memasukkan tiga bahan ke dalam bekas berisi air (1.0 g/cm³): Bahan P (0.6 g/cm³), Bahan Q (1.4 g/cm³), dan cecair R (0.8 g/cm³) yang tidak larut dalam air. Susunan dari paling atas ke paling bawah ialah...',
        promptEn:
          'A student puts three substances into water (1.0 g/cm³): P (0.6 g/cm³), Q (1.4 g/cm³), and insoluble liquid R (0.8 g/cm³). The order from top to bottom is...',
        options: [
          'Q, Air, R, P',
          'P, R, Air, Q',
          'R, P, Air, Q',
          'P, Air, R, Q',
        ],
        correctIndex: 1,
        hint: 'Susun nilai ketumpatan daripada paling kecil (paling atas) ke paling besar (paling bawah).',
        explanation:
          'Bahan paling kurang tumpat berada di atas sekali: P (0.6) di atas R (0.8), diikuti Air (1.0), dan paling bawah ialah Q (1.4 g/cm³).',
      },
      {
        id: 'f1-1-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah bongkah kayu berjisim 180 g mempunyai isi padu 200 cm³. Hitung ketumpatannya dan nyatakan sama ada bongkah itu terapung atau tenggelam di dalam air (1.0 g/cm³). Jelaskan jawapan anda.',
        promptEn:
          'A wooden block has a mass of 180 g and volume of 200 cm³. Calculate its density and state whether it floats or sinks in water (1.0 g/cm³). Explain your answer.',
        keywords: ['0.9', 'terapung', 'kurang tumpat'],
        modelAnswer:
          'Ketumpatan = 180 g / 200 cm³ = 0.9 g/cm³. Bongkah kayu itu terapung kerana ketumpatannya (0.9 g/cm³) lebih kurang tumpat daripada air (1.0 g/cm³).',
        hint: 'Gunakan rumus ρ = m / V dahulu, kemudian bandingkan dengan ketumpatan air 1.0 g/cm³.',
        explanation:
          'Markah penuh diberikan untuk nilai ketumpatan tepat (0.9 g/cm³), ramalan betul (terapung), dan sebab saintifik (kurang tumpat daripada air).',
      },
    ],
  },
  {
    id: 'f1-2',
    form: 1,
    number: 2,
    title: 'Sel sebagai Unit Asas Hidupan',
    titleEn: 'Cell as the Basic Unit of Life',
    theme: 'Tema 2: Penyenggaraan dan Kesinambungan Hidup',
    summary:
      'Struktur sel haiwan dan sel tumbuhan, organisasi sel kepada organisma, serta proses respirasi sel dan fotosintesis.',
    bigIdea:
      'Semua benda hidup terbina daripada sel; bentuk sel dan organel di dalamnya disesuaikan mengikut fungsi hidup yang dijalankan.',
    analogyHook:
      'Sel ibarat sebuah kilang kerepek pisang: nukleus ialah pengurus kilang, mitokondria ialah generator elektrik, dan dinding sel tumbuhan ialah pagar konkrit yang kukuh.',
    labId: 'cell-explorer',
    visualDiagram: {
      type: 'parts',
      title: 'Peta Organel Sel Haiwan & Sel Tumbuhan',
      titleEn: 'Animal & Plant Cell Organelle Map',
      subtitle: 'Klik setiap organel untuk melihat fungsi dan perbezaan antara kedua-dua sel.',
      nodes: [
        {
          id: 'f1-2-n1',
          label: 'Nukleus',
          labelEn: 'Nucleus',
          role: 'Pusat Kawalan (Kedua-dua Sel)',
          detail:
            'Mengawal semua aktiviti sel dan mengandungi kromosom (DNA) yang membawa maklumat genetik.',
          example: 'Seperti pengurus kilang yang memberi arahan kepada semua pekerja.',
          accent: 'primary',
        },
        {
          id: 'f1-2-n2',
          label: 'Mitokondria',
          labelEn: 'Mitochondria',
          role: 'Penjana Tenaga (Kedua-dua Sel)',
          detail:
            'Menjalankan respirasi sel untuk mengoksidakan glukosa bagi menghasilkan tenaga.',
          example: 'Sel otot dan sel sperma mempunyai banyak mitokondria.',
          accent: 'gold',
        },
        {
          id: 'f1-2-n3',
          label: 'Membran Sel',
          labelEn: 'Cell Membrane',
          role: 'Pengawal Pintu (Kedua-dua Sel)',
          detail:
            'Membran separa telap yang mengawal pergerakan bahan masuk dan keluar dari sel.',
          example: 'Membenarkan oksigen masuk tetapi menghalang bahan berbahaya.',
          accent: 'f2',
        },
        {
          id: 'f1-2-n4',
          label: 'Sitoplasma',
          labelEn: 'Cytoplasm',
          role: 'Tapak Tindak Balas (Kedua-dua Sel)',
          detail:
            'Medium seperti jeli tempat berlakunya pelbagai tindak balas kimia dan menyimpan bahan terlarut.',
          example: 'Seperti ruang lantai kilang tempat mesin beroperasi.',
          accent: 'f1',
        },
        {
          id: 'f1-2-n5',
          label: 'Dinding Sel & Vakuol Besar',
          labelEn: 'Cell Wall & Large Vacuole',
          role: 'Eksklusif Sel Tumbuhan',
          detail:
            'Dinding sel daripada selulosa memberi bentuk tetap dan sokongan mekanikal; vakuol menyimpan sap sel untuk kesegahan.',
          example: 'Sebab itulah sel tumbuhan berbentuk sekata berbanding sel haiwan.',
          accent: 'f2',
        },
        {
          id: 'f1-2-n6',
          label: 'Kloroplas',
          labelEn: 'Chloroplast',
          role: 'Dapur Matahari (Sel Tumbuhan)',
          detail:
            'Mengandungi pigmen hijau klorofil yang menyerap cahaya matahari untuk menjalankan fotosintesis.',
          example: 'Banyak terdapat pada sel palisad daun, tiada pada sel akar.',
          accent: 'f2',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-2-l1',
        title: 'Struktur & Fungsi Sel Haiwan vs Sel Tumbuhan',
        titleEn: 'Animal Cell vs Plant Cell Structure',
        analogy:
          'Sel haiwan macam khemah yang lembut dan fleksibel bentuknya, manakala sel tumbuhan macam rumah bata yang ada dinding tetap dan panel suria di bumbung.',
        points: [
          'Kedua-dua sel haiwan dan sel tumbuhan berkongsi 4 struktur asas: nukleus, sitoplasma, membran sel, dan mitokondria.',
          'Sel tumbuhan ada 3 ciri khas tambahan: dinding sel (memberi bentuk tetap), kloroplas (mengandungi klorofil untuk fotosintesis), dan vakuol besar berisi sap sel.',
          'Sel haiwan tidak mempunyai bentuk tetap, tiada dinding sel, dan tiada kloroplas.',
          'Mikroskop cahaya digunakan untuk melihat sel (seperti sel bawang dan sel pipi) selepas diwarnakan dengan larutan iodin atau metilena biru.',
        ],
        keyTerms: [
          {
            bm: 'Dinding Sel',
            en: 'Cell Wall',
            meaning: 'Lapisan luar tegar daripada selulosa yang menyokong dan mengekalkan bentuk sel tumbuhan.',
          },
          {
            bm: 'Kloroplas',
            en: 'Chloroplast',
            meaning: 'Organel hijau dalam sel tumbuhan yang memerangkap cahaya untuk fotosintesis.',
          },
          {
            bm: 'Membran Sel',
            en: 'Cell Membrane',
            meaning: 'Lapisan nipis yang mengawal keluar masuk bahan dari sel.',
          },
        ],
        examTip:
          'Jika soalan beri gambar sel berbentuk heksagon dengan dinding tebal tetapi TIADA kloroplas, ia tetap sel tumbuhan (contoh: sel bawang atau sel epidermis akar)!',
      },
      {
        id: 'f1-2-l2',
        title: 'Organisma Unisel, Multisel & Organisasi Sel',
        titleEn: 'Unicellular, Multicellular & Cell Organisation',
        analogy:
          'Organisma unisel macam peniaga gerai seorang diri yang buat semua kerja; organisma multisel macam restoran besar yang ada chef, pelayan, dan juruwang.',
        points: [
          'Organisma unisel terdiri daripada satu sel sahaja (contoh: Amoeba, Paramecium, Euglena, yis, Chlamydomonas).',
          'Organisma multisel terbina daripada banyak sel yang mengalami pengkhususan fungsi (contoh: manusia, pokok durian, Spirogyra, Mukor, Hydra).',
          'Sel khusus manusia termasuk sel darah merah (tiada nukleus, angkut oksigen), sel saraf (panjang, bawa impuls), sel otot (mengecut), dan sel pengawal pada daun (kawal stoma).',
          'Urutan organisasi sel dari ringkas ke kompleks: Sel -> Tisu -> Organ -> Sistem -> Organisma.',
        ],
        keyTerms: [
          {
            bm: 'Organisma Unisel',
            en: 'Unicellular Organism',
            meaning: 'Organisma yang terdiri daripada satu sel tunggal yang menjalankan semua proses hidup.',
          },
          {
            bm: 'Tisu',
            en: 'Tissue',
            meaning: 'Sekumpulan sel jenis sama yang bekerjasama menjalankan satu fungsi khusus.',
          },
          {
            bm: 'Organ',
            en: 'Organ',
            meaning: 'Gabungan beberapa tisu berbeza yang menjalankan fungsi tertentu (contoh: jantung, daun).',
          },
        ],
        examTip:
          'Hati-hati dengan Mukor (kulat roti) dan Spirogyra: kedua-duanya ialah organisma MULTISEL walaupun bersaiz kecil, bukan unisel!',
      },
      {
        id: 'f1-2-l3',
        title: 'Respirasi Sel dan Fotosintesis',
        titleEn: 'Cellular Respiration and Photosynthesis',
        analogy:
          'Fotosintesis ialah proses memasak gula di dapur tumbuhan menggunakan tenaga matahari, manakala respirasi sel ialah proses membakar gula itu untuk mendapat tenaga.',
        points: [
          'Respirasi sel berlaku dalam mitokondria semua sel hidup: Glukosa + Oksigen -> Karbon dioksida + Air + Tenaga.',
          'Fotosintesis berlaku dalam kloroplas tumbuhan hijau dengan kehadiran cahaya dan klorofil: Karbon dioksida + Air -> Glukosa + Oksigen.',
          'Untuk menguji kehadiran kanji dalam daun selepas fotosintesis: didihkan daun dalam air, nyahwarna dalam etanol panas (kukus air), lembutkan dalam air suam, dan titiskan iodin (bertukar biru tua).',
          'Respirasi sel dan fotosintesis saling melengkapi untuk mengekalkan keseimbangan gas oksigen dan karbon dioksida di atmosfera.',
        ],
        keyTerms: [
          {
            bm: 'Respirasi Sel',
            en: 'Cellular Respiration',
            meaning: 'Proses penguraian glukosa dengan oksigen di dalam sel untuk membebaskan tenaga.',
          },
          {
            bm: 'Fotosintesis',
            en: 'Photosynthesis',
            meaning: 'Proses tumbuhan hijau mensintesis glukosa daripada air dan karbon dioksida menggunakan cahaya.',
          },
        ],
        examTip:
          'Dalam eksperimen ujian kanji daun, etanol TIDAK boleh dipanaskan terus di atas penunu Bunsen kerana etanol mudah terbakar; gunakan kukus air!',
      },
    ],
    examTraps: [
      {
        trap: 'Menyangka tumbuhan hanya menjalankan fotosintesis dan tidak menjalankan respirasi sel.',
        fix: 'Tumbuhan hidup menjalankan respirasi sel 24 jam sehari (siang dan malam), manakala fotosintesis hanya berlaku apabila ada cahaya.',
      },
      {
        trap: 'Tertukar urutan organisasi sel atau menyangka darah ialah satu sel.',
        fix: 'Ikut urutan S.T.O.S.O (Sel -> Tisu -> Organ -> Sistem -> Organisma). Darah ialah tisu penghubung, manakala jantung ialah organ.',
      },
    ],
    mnemonics: [
      {
        title: '3 Struktur Khas Sel Tumbuhan (D.K.V)',
        formula: 'Daun Kuat Hijau = Dinding Sel, Kloroplas, Vakuol Besar',
        meaning: 'Tiga komponen yang membezakan sel tumbuhan daripada sel haiwan.',
      },
      {
        title: 'Organisasi Sel (S.T.O.S.O)',
        formula: 'Saya Tolong Orang Susah Orang',
        meaning: 'Sel -> Tisu -> Organ -> Sistem -> Organisma.',
      },
    ],
    questions: [
      {
        id: 'f1-2-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Organel manakah yang berfungsi menjana tenaga melalui proses respirasi sel?',
        promptEn: 'Which organelle generates energy through cellular respiration?',
        options: ['Nukleus', 'Mitokondria', 'Vakuol', 'Membran sel'],
        correctIndex: 1,
        hint: 'Organel ini digelar stesen janakuasa sel.',
        explanation:
          'Mitokondria mengoksidakan glukosa untuk menghasilkan tenaga yang diperlukan oleh sel.',
      },
      {
        id: 'f1-2-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Manakah antara berikut ialah pasangan organisma unisel yang betul?',
        promptEn: 'Which of the following is a correct pair of unicellular organisms?',
        options: [
          'Amoeba dan Spirogyra',
          'Paramecium dan Yis',
          'Hydra dan Chlamydomonas',
          'Mukor dan Euglena',
        ],
        correctIndex: 1,
        hint: 'Singkirkan Spirogyra, Hydra, dan Mukor kerana ketiga-tiganya ialah organisma multisel.',
        explanation:
          'Paramecium dan yis terdiri daripada satu sel tunggal sahaja, menjadikannya organisma unisel.',
      },
      {
        id: 'f1-2-q3',
        tier: 2,
        uasaSection: 'B',
        prompt: 'Padankan langkah dalam ujian kanji pada daun dengan tujuan yang betul.',
        promptEn: 'Match each step in the leaf starch test with its correct purpose.',
        matchingPairs: [
          {
            left: 'Mendidihkan daun dalam air',
            right: 'Memecahkan dinding sel dan mematikan sel daun',
          },
          {
            left: 'Memanaskan daun dalam etanol (kukus air)',
            right: 'Menyingkirkan pigmen hijau klorofil',
          },
          {
            left: 'Menitiskan larutan iodin',
            right: 'Mengesan kehadiran kanji jika bertukar biru tua',
          },
        ],
        hint: 'Fikirkan mengapa daun perlu dilunturkan warnanya sebelum ujian warna iodin.',
        explanation:
          'Air mendidih melembutkan dan memecahkan sel, etanol melarutkan klorofil supaya perubahan warna iodin menjadi biru tua jelas kelihatan.',
      },
      {
        id: 'f1-2-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang murid memerhatikan sel bawang dan sel akar bawang di bawah mikroskop. Kedua-duanya mempunyai dinding sel, tetapi tiada kloroplas kelihatan. Mengapakah situasi ini berlaku?',
        promptEn:
          'A student observes onion scale cells and onion root cells under a microscope. Both have cell walls, but no chloroplasts are seen. Why?',
        options: [
          'Sel bawang ialah sel haiwan yang diubah suai',
          'Bahagian bawang dan akar berada di bawah tanah tanpa cahaya matahari untuk fotosintesis',
          'Kloroplas telah dilarutkan oleh dinding selulosa',
          'Sel akar hanya menjalankan fotosintesis pada waktu malam',
        ],
        correctIndex: 1,
        hint: 'Adakah bahagian tumbuhan di bawah tanah menerima cahaya matahari?',
        explanation:
          'Kloroplas diperlukan untuk menyerap cahaya bagi fotosintesis. Oleh sebab bebawang dan akar tumbuh di bawah tanah yang gelap, selnya tidak mempunyai kloroplas.',
      },
      {
        id: 'f1-2-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Semasa berlari dalam acara merentas desa, sel otot kaki atlet memerlukan lebih banyak tenaga. Terangkan mengapa sel otot mempunyai kepadatan mitokondria yang lebih tinggi berbanding sel kulit.',
        promptEn:
          'During a cross-country run, an athlete leg muscle cells require more energy. Explain why muscle cells have a higher density of mitochondria compared to skin cells.',
        keywords: ['respirasi sel', 'tenaga', 'pengecutan/otot'],
        modelAnswer:
          'Sel otot menjalankan pengecutan otot secara aktif semasa berlari. Oleh itu, lebih banyak mitokondria diperlukan untuk menjalankan respirasi sel bagi menjana lebih banyak tenaga.',
        hint: 'Hubungkan mitokondria dengan proses respirasi sel dan keperluan tenaga semasa pergerakan otot.',
        explanation:
          'Bilangan organel sel berkait rapat dengan fungsinya: sel yang aktif bergerak memerlukan lebih banyak mitokondria untuk membekalkan tenaga melalui respirasi sel.',
      },
    ],
  },
  {
    id: 'f1-3',
    form: 1,
    number: 3,
    title: 'Koordinasi dan Gerak Balas',
    titleEn: 'Coordination and Response',
    theme: 'Tema 2: Penyenggaraan dan Kesinambungan Hidup',
    summary:
      'Mekanisme homeostasis dalam mengekalkan suhu badan, kandungan air manusia, serta pengawalaturan air dalam tumbuhan.',
    bigIdea:
      'Homeostasis memastikan persekitaran dalaman badan sentiasa stabil walaupun persekitaran luar berubah-ubah, supaya sel dan enzim dapat berfungsi secara optimum.',
    analogyHook:
      'Homeostasis berfungsi seperti penyaman udara automatik di dalam kereta: apabila suhu kabin naik, ia menyejukkan semula; apabila terlalu sejuk, ia mengurangkan penyejukan.',
    visualDiagram: {
      type: 'cycle',
      title: 'Kitaran Mekanisme Kawal Atur Homeostasis',
      titleEn: 'Homeostasis Regulation Cycle',
      subtitle: 'Klik setiap fasa untuk memahami cara badan membetulkan perubahan suhu atau air.',
      nodes: [
        {
          id: 'f1-3-n1',
          label: 'Julat Normal',
          labelEn: 'Normal Range',
          role: 'Keadaan Seimbang',
          detail:
            'Suhu badan manusia normal ialah 37°C dan kandungan air darah berada pada tahap seimbang.',
          example: 'Enzim badan bekerja paling cekap pada 37°C.',
          accent: 'f2',
        },
        {
          id: 'f1-3-n2',
          label: 'Rangsangan & Reseptor',
          labelEn: 'Stimulus & Receptor',
          role: 'Pengesan Perubahan',
          detail:
            'Perubahan persekitaran luar (contoh: cuaca panas terik atau minum terlalu banyak air) dikesan oleh reseptor.',
          example: 'Termoreseptor di kulit mengesan peningkatan suhu persekitaran.',
          accent: 'gold',
        },
        {
          id: 'f1-3-n3',
          label: 'Pusat Kawalan',
          labelEn: 'Control Centre',
          role: 'Otak & Sistem Endokrin',
          detail:
            'Pusat kawalan di otak mentafsir isyarat dan menghantar arahan kepada efektor seperti kelenjar peluh, salur darah, atau ginjal.',
          example: 'Hipotalamus di otak bertindak sebagai termostat badan.',
          accent: 'primary',
        },
        {
          id: 'f1-3-n4',
          label: 'Mekanisme Pembetulan (Panas)',
          labelEn: 'Corrective Action (Hot)',
          role: 'Menurunkan Suhu',
          detail:
            'Salur darah mengembang (pemvasodilatan), kelenjar peluh merembes peluh untuk penyejatan, dan bulu roma condong ke kulit.',
          example: 'Kulit kelihatan kemerahan dan berpeluh selepas bermain bola.',
          accent: 'danger',
        },
        {
          id: 'f1-3-n5',
          label: 'Mekanisme Pembetulan (Sejuk)',
          labelEn: 'Corrective Action (Cold)',
          role: 'Meningkatkan Suhu',
          detail:
            'Salur darah mengecut (pemvasocerutan), bulu roma menegak memerangkap udara, dan otot rangka menggigil menghasilkan haba.',
          example: 'Menggigil apabila mandi air sejuk pada awal pagi.',
          accent: 'f1',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-3-l1',
        title: 'Homeostasis & Kawal Atur Suhu Badan (37°C)',
        titleEn: 'Homeostasis & Body Temperature Regulation',
        analogy:
          'Semasa tengah hari terik, badan membuka tingkap (salur darah mengembang) dan pasang kipas air (berpeluh); waktu hujan sejuk, badan tutup tingkap dan menggosok tangan (menggigil).',
        points: [
          'Homeostasis ialah pengekalan persekitaran dalaman badan (suhu, air, pH, tekanan darah) agar sentiasa seimbang.',
          'Apabila suhu meningkat: salur darah mengembang (pemvasodilatan) untuk lebih banyak haba dibebaskan melalui kulit, kelenjar peluh aktif, dan bulu roma condong.',
          'Apabila suhu menurun: salur darah mengecut (pemvasocerutan) untuk mengurangkan kehilangan haba, bulu roma menegak memerangkap lapisan udara penebat, dan otot menggigil.',
          'Haiwan lain turut mengekalkan homeostasis: anjing menjelirkan lidah, kucing menjilat bulu, dan reptilia berjemur atau berteduh.',
        ],
        keyTerms: [
          {
            bm: 'Homeostasis',
            en: 'Homeostasis',
            meaning: 'Proses mengekalkan keadaan persekitaran dalaman organisma yang stabil dan seimbang.',
          },
          {
            bm: 'Pemvasodilatan',
            en: 'Vasodilation',
            meaning: 'Pengembangan salur darah berhampiran kulit bagi membebaskan lebih banyak haba.',
          },
          {
            bm: 'Pemvasocerutan',
            en: 'Vasoconstriction',
            meaning: 'Pengecutan salur darah untuk mengurangkan pengaliran darah ke kulit dan jimatkan haba.',
          },
        ],
        examTip:
          'Jangan tulis "salur darah naik ke permukaan kulit"! Salur darah TIDAK bergerak naik turun; ia hanya MENGEMBANG atau MENGECUT.',
      },
      {
        id: 'f1-3-l2',
        title: 'Kawal Atur Kandungan Air Manusia & Tumbuhan',
        titleEn: 'Water Regulation in Humans & Plants',
        analogy:
          'Ginjal ialah pengawal empangan: apabila air dalam darah berlebihan, pintu empangan dibuka luas menghasilkan banyak air kencing cair; apabila kekurangan air, air disimpan semula.',
        points: [
          'Apabila minum air terlalu banyak: otak merangsang ginjal menghasilkan lebih banyak air kencing yang cair supaya aras air darah kembali normal.',
          'Apabila kekurangan air atau berpeluh banyak: lebih banyak air diserap semula oleh ginjal lalu menghasilkan sedikit air kencing yang pekat.',
          'Pada tumbuhan, kawal atur air berlaku melalui transpirasi iaitu kehilangan wap air melalui liang stoma pada daun.',
          'Pada waktu siang, sel pengawal segah dan stoma terbuka untuk fotosintesis; pada waktu terlalu panas atau kurang air, sel pengawal menjadi flasid lalu menutup stoma.',
        ],
        keyTerms: [
          {
            bm: 'Transpirasi',
            en: 'Transpiration',
            meaning: 'Proses kehilangan air dalam bentuk wap air dari daun ke atmosfera melalui stoma.',
          },
          {
            bm: 'Stoma',
            en: 'Stoma',
            meaning: 'Liang seni pada epidermis daun yang dikawal oleh sepasang sel pengawal.',
          },
        ],
        examTip:
          'Jika soalan tanya kesan cuaca panas terik pada stoma: stoma akan TERTUTUP untuk mengelakkan tumbuhan kehilangan terlalu banyak air dan layu.',
      },
      {
        id: 'f1-3-l3',
        title: 'Kepentingan Homeostasis kepada Hidupan',
        titleEn: 'Importance of Homeostasis to Living Things',
        analogy:
          'Sama seperti enjin motosikal perlukan suhu kerja sesuai supaya tidak jem, sel badan juga perlukan suhu dan air yang stabil agar tindak balas kimia tidak terhenti.',
        points: [
          'Menyediakan keadaan optimum untuk enzim badan menjalankan tindak balas metabolisme seperti pencernaan dan respirasi sel.',
          'Mengelakkan sel badan daripada rosak akibat suhu melampau (demam panas tinggi atau hipotermia).',
          'Semasa bersenam cergas, kadar denyutan nadi dan pernafasan meningkat bagi membekalkan lebih banyak oksigen serta menyingkirkan karbon dioksida dan haba berlebihan.',
          'Pada tumbuhan, transpirasi turut membantu menyejukkan daun dan menarik air serta garam mineral dari akar ke pucuk.',
        ],
        keyTerms: [
          {
            bm: 'Mekanisme Pembetulan',
            en: 'Corrective Mechanism',
            meaning: 'Tindak balas automatik badan untuk memulihkan keadaan dalaman kembali ke paras normal.',
          },
          {
            bm: 'Kadar Denyutan Nadi',
            en: 'Pulse Rate',
            meaning: 'Bilangan degupan jantung dalam satu minit yang meningkat semasa aktiviti cergas.',
          },
        ],
        examTip:
          'Dalam graf atau jadual KPS, kaitkan peningkatan kadar nadi selepas berlari dengan keperluan oksigen lebih tinggi untuk menghasilkan tenaga.',
      },
    ],
    examTraps: [
      {
        trap: 'Menulis bahawa peluh menyejukkan badan dengan menyerap haba secara terus tanpa penyejatan.',
        fix: 'Nyatakan dengan tepat: peluh MENYEJAT dari permukaan kulit dengan menyerap haba daripada badan, lalu menyejukkan badan.',
      },
      {
        trap: 'Menganggap sel pengawal menutup stoma apabila segah.',
        fix: 'Ingat pasangan terbalik ini: Sel pengawal SEGAH = stoma TERBUKA; sel pengawal FLASID (lembik) = stoma TERTUTUP.',
      },
    ],
    mnemonics: [
      {
        title: 'Respon Suhu Badan Panas (Pe.Bu.Sa)',
        formula: 'Peluh keluar, Bulu condong, Salur kembang',
        meaning: 'Tiga tindakan serentak apabila badan berasa panas.',
      },
      {
        title: 'Keadaan Sel Pengawal Stoma',
        formula: 'Segah = Buka, Flasid = Tutup',
        meaning: 'Sel pengawal penuh air menjadi segah dan melengkung membuka stoma.',
      },
    ],
    questions: [
      {
        id: 'f1-3-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Apakah yang berlaku kepada salur darah di kulit dan bulu roma apabila seseorang berada di bilik berhawa dingin yang sangat sejuk?',
        promptEn: 'What happens to blood vessels in the skin and body hair when a person is in a very cold air-conditioned room?',
        options: [
          'Salur darah mengembang dan bulu roma condong',
          'Salur darah mengecut dan bulu roma menegak',
          'Salur darah mengembang dan kelenjar peluh aktif',
          'Salur darah mengecut dan peluh banyak terhasil',
        ],
        correctIndex: 1,
        hint: 'Badan mahu mengekalkan haba di dalam badan dan memerangkap lapisan udara.',
        explanation:
          'Dalam keadaan sejuk, salur darah mengecut (pemvasocerutan) untuk mengurangkan haba terbebas dan bulu roma menegak bagi memerangkap udara penebat.',
      },
      {
        id: 'f1-3-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Bagaimanakah ginjal mengawal atur kandungan air apabila seorang murid minum terlalu banyak air kosong?',
        promptEn: 'How do the kidneys regulate water content when a student drinks too much plain water?',
        options: [
          'Menghasilkan sedikit air kencing yang pekat',
          'Menghasilkan lebih banyak air kencing yang cair',
          'Menutup semua liang peluh pada kulit',
          'Menghentikan penapisan darah di ginjal',
        ],
        correctIndex: 1,
        hint: 'Air berlebihan di dalam darah perlu disingkirkan keluar.',
        explanation:
          'Apabila kandungan air dalam darah tinggi, ginjal menyingkirkan lebihan air dengan menghasilkan lebih banyak air kencing yang cair.',
      },
      {
        id: 'f1-3-q3',
        tier: 2,
        uasaSection: 'B',
        prompt: 'Padankan organisma dengan cara pengawalaturan suhu atau airnya.',
        promptEn: 'Match each organism with its temperature or water regulation method.',
        matchingPairs: [
          {
            left: 'Anjing pada hari panas',
            right: 'Menjelirkan lidah untuk mempercepatkan penyejatan air liur',
          },
          {
            left: 'Tumbuhan pada hari terlalu panas',
            right: 'Sel pengawal menjadi flasid dan menutup liang stoma',
          },
          {
            left: 'Kucing pada hari panas',
            right: 'Menjilat bulu supaya penyejatan air menyejukkan badan',
          },
        ],
        hint: 'Perhatikan bagaimana haiwan yang tidak berpeluh melalui kulit menyejukkan badan.',
        explanation:
          'Anjing menyejuk melalui penyejatan di lidah, kucing menjilat bulunya, manakala tumbuhan menutup stoma untuk mengelak kehilangan air melampau.',
      },
      {
        id: 'f1-3-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Mengapakah kadar denyutan nadi seorang murid meningkat daripada 72 denyutan seminit kepada 135 denyutan seminit selepas berlari sejauh 400 meter?',
        promptEn:
          'Why does a student pulse rate increase from 72 beats per minute to 135 beats per minute after running 400 metres?',
        options: [
          'Untuk mengepam lebih banyak darah beroksigen ke sel otot bagi respirasi sel',
          'Untuk menyejukkan tulang kaki yang membengkok',
          'Untuk mengurangkan jumlah air dalam air kencing',
          'Untuk membekalkan lebih banyak nitrogen kepada peparu',
        ],
        correctIndex: 0,
        hint: 'Semasa berlari, otot memerlukan lebih banyak tenaga daripada proses respirasi sel.',
        explanation:
          'Jantung mengepam lebih pantas untuk menghantar oksigen dan glukosa ke sel otot dengan cepat serta menyingkirkan karbon dioksida dan haba berlebihan.',
      },
      {
        id: 'f1-3-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Terangkan dua mekanisme pembetulan kulit badan manusia untuk menurunkan suhu apabila bersenam di bawah matahari terik.',
        promptEn:
          'Explain two corrective mechanisms of human skin to lower body temperature when exercising under the hot sun.',
        keywords: ['berpeluh/kelenjar peluh', 'menyejat', 'pemvasodilatan/salur darah mengembang'],
        modelAnswer:
          'Kelenjar peluh menghasilkan peluh yang menyejat dari permukaan kulit dengan menyerap haba badan. Selain itu, salur darah mengembang (pemvasodilatan) supaya lebih banyak haba dibebaskan ke persekitaran.',
        hint: 'Nyatakan tindakan kelenjar peluh (penyejatan) dan perubahan saiz salur darah.',
        explanation:
          'Penyejatan peluh dan pemvasodilatan salur darah adalah dua mekanisme utama kulit melepaskan haba berlebihan.',
      },
    ],
  },
  {
    id: 'f1-4',
    form: 1,
    number: 4,
    title: 'Pembiakan',
    titleEn: 'Reproduction',
    theme: 'Tema 2: Penyenggaraan dan Kesinambungan Hidup',
    summary:
      'Pembiakan seks dan aseks, sistem pembiakan manusia, kitar haid, persenyawaan serta pembiakan tumbuhan berbunga.',
    bigIdea:
      'Pembiakan menghasilkan individu baharu supaya sesuatu spesies tidak pupus dan meneruskan kesinambungan hidup di Bumi.',
    analogyHook:
      'Pembiakan aseks ibarat mencetak salinan fotokopi yang sama sebiji, manakala pembiakan seks ibarat menggabungkan dua resipi berbeza untuk menghasilkan anak yang mempunyai ciri variasi unik.',
    visualDiagram: {
      type: 'cycle',
      title: 'Kitar Haid & Laluan Awal Kehamilan (28 Hari)',
      titleEn: 'Menstrual Cycle & Early Pregnancy Path',
      subtitle: 'Klik setiap fasa untuk memahami perubahan dinding uterus dan ovulasi.',
      nodes: [
        {
          id: 'f1-4-n1',
          label: '1. Fasa Haid (Hari 1-5)',
          labelEn: 'Menstruation Phase',
          role: 'Lapisan Uterus Luruh',
          detail:
            'Lapisan dinding uterus, salur darah, dan ovum yang tidak disenyawakan luruh dan keluar melalui faraj.',
          example: 'Hari pertama darah haid keluar dikira sebagai Hari 1 kitar haid.',
          accent: 'danger',
        },
        {
          id: 'f1-4-n2',
          label: '2. Fasa Pembaikan (Hari 6-11)',
          labelEn: 'Repair Phase',
          role: 'Bina Semula Dinding',
          detail:
            'Dinding uterus mula dibina semula dan menebal dengan salur darah baharu sebagai persediaan menerima embrio.',
          example: 'Ovum baharu juga mula berkembang di dalam ovari.',
          accent: 'f1',
        },
        {
          id: 'f1-4-n3',
          label: '3. Fasa Subur & Ovulasi (Hari 12-17)',
          labelEn: 'Fertile Phase & Ovulation',
          role: 'Pembebasan Ovum (Hari 14)',
          detail:
            'Ovum matang dibebaskan dari ovari ke tiub Falopio pada sekitar hari ke-14. Peluang persenyawaan paling tinggi.',
          example: 'Sperma bertemu ovum di tiub Falopio untuk membentuk zigot.',
          accent: 'gold',
        },
        {
          id: 'f1-4-n4',
          label: '4. Fasa Prahaid (Hari 18-28)',
          labelEn: 'Premenstrual Phase',
          role: 'Persediaan Penempelan',
          detail:
            'Dinding uterus menjadi paling tebal dan kaya salur darah. Jika tiada persenyawaan, lapisan ini akan luruh semula.',
          example: 'Jika persenyawaan berlaku, embrio menempel di dinding uterus.',
          accent: 'primary',
        },
        {
          id: 'f1-4-n5',
          label: '5. Zigot -> Embrio -> Fetus',
          labelEn: 'Zygote -> Embryo -> Foetus',
          role: 'Perkembangan Kehamilan',
          detail:
            'Zigot membahagi menjadi embrio, menempel di dinding uterus, dan menerima nutrien serta oksigen melalui plasenta dan tali pusat.',
          example: 'Tempoh kehamilan manusia sekitar 9 bulan (40 minggu).',
          accent: 'f2',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-4-l1',
        title: 'Pembiakan Seks vs Aseks',
        titleEn: 'Sexual vs Asexual Reproduction',
        analogy:
          'Menanam ubi kentang daripada tunasnya tidak perlukan pasangan (aseks), tetapi durian kampung tumbuh daripada biji benih hasil cantuman debunga dan ovul (seks).',
        points: [
          'Pembiakan seks melibatkan dua induk (gamet jantan + gamet betina), menghasilkan anak yang mempunyai variasi genetik.',
          'Persenyawaan dalam berlaku di dalam badan betina (mamalia, burung, reptilia), manakala persenyawaan luar berlaku di dalam air (katak, kebanyakan ikan).',
          'Pembiakan aseks melibatkan satu induk sahaja tanpa gamet dan menghasilkan anak seiras genetik (klon).',
          'Lima jenis pembiakan aseks: belahan dedua (Amoeba), pertunasan (yis, Hydra), pembentukan spora (paku pakis, kulat), pembiakan vegetatif (bawang, halia, kentang), dan penjanaan semula (tapak sulaiman, cacing pipih).',
        ],
        keyTerms: [
          {
            bm: 'Persenyawaan',
            en: 'Fertilisation',
            meaning: 'Percantuman nukleus gamet jantan dan nukleus gamet betina membentuk zigot.',
          },
          {
            bm: 'Pembiakan Vegetatif',
            en: 'Vegetative Reproduction',
            meaning: 'Pembiakan aseks tumbuhan menggunakan bahagian vegetatif seperti batang, daun, atau akar.',
          },
        ],
        examTip:
          'Jangan keliru tempat persenyawaan manusia: persenyawaan berlaku di TIUB FALOPiO, bukan di dalam uterus! Uterus ialah tempat penempelan embrio.',
      },
      {
        id: 'f1-4-l2',
        title: 'Sistem Pembiakan Manusia, Kitar Haid & Kehamilan',
        titleEn: 'Human Reproductive System, Menstrual Cycle & Pregnancy',
        analogy:
          'Dinding uterus ibarat tilam lembut yang ditukar setiap bulan; jika tiada tetamu (embrio) datang, tilam itu dikeluarkan (haid) dan tilam baharu disiapkan semula.',
        points: [
          'Sistem lelaki: testis hasilkan sperma dan hormon testosteron; duktus sperma menyalurkan sperma; zakar memindahkan sperma.',
          'Sistem perempuan: ovari hasilkan ovum dan hormon estrogen/progesteron; tiub Falopio tempat persenyawaan; uterus tempat perkembangan fetus.',
          'Dalam kitar haid 28 hari, pengovulan (pembebasan ovum) berlaku sekitar hari ke-14 iaitu semasa fasa subur.',
          'Plasenta membekalkan nutrien serta oksigen daripada ibu kepada fetus dan menyingkirkan bahan buangan seperti karbon dioksida serta urea melalui tali pusat.',
        ],
        keyTerms: [
          {
            bm: 'Pengovulan',
            en: 'Ovulation',
            meaning: 'Pembebasan ovum matang dari ovari ke dalam tiub Falopio.',
          },
          {
            bm: 'Plasenta',
            en: 'Placenta',
            meaning: 'Organ pertukaran nutrien, oksigen, dan bahan buangan antara darah ibu dan fetus.',
          },
          {
            bm: 'Zigot',
            en: 'Zygote',
            meaning: 'Sel tunggal yang terhasil sejurus selepas sperma mensenyawakan ovum.',
          },
        ],
        examTip:
          'Darah ibu dan darah fetus TIDAK bercampur terus di dalam plasenta! Pertukaran bahan berlaku melalui resapan merentasi dinding nipis kapilari.',
      },
      {
        id: 'f1-4-l3',
        title: 'Pembiakan Tumbuhan Berbunga & Percambahan Biji Benih',
        titleEn: 'Flowering Plant Reproduction & Seed Germination',
        analogy:
          'Bunga warna-warni dan berbau wangi ibarat papan iklan di lebuh raya untuk memikat lebah singgah sambil memindahkan debunga.',
        points: [
          'Bahagian jantan bunga (stamen) terdiri daripada anter (menghasilkan butir debunga) dan filamen.',
          'Bahagian betina bunga (pistil) terdiri daripada stigma (melekit untuk menerima debunga), stil, dan ovari (mengandungi ovul).',
          'Pendebungaan kacuk melibatkan debunga daripada pokok berlainan spesies sama dan menghasilkan tumbuhan lebih sihat, bervariasi, serta tahan penyakit.',
          'Tiga syarat wajib percambahan biji benih ialah AIR, UDARA (oksigen), dan SUHU YANG SESUAI (tidak perlukan cahaya pada peringkat awal percambahan).',
        ],
        keyTerms: [
          {
            bm: 'Pendebungaan Kacuk',
            en: 'Cross-pollination',
            meaning: 'Pemindahan debunga dari anter satu pokok ke stigma pokok lain yang sama spesies.',
          },
          {
            bm: 'Percambahan Epigeal',
            en: 'Epigeal Germination',
            meaning: 'Percambahan di mana kotiledon terangkat keluar ke atas permukaan tanah (contoh: kacang panjang).',
          },
        ],
        examTip:
          'Soalan KPS selalu pasang perangkap tentang cahaya semasa percambahan biji benih: biji benih dalam almari gelap MASIH bercambah asalkan ada air, oksigen, dan suhu sesuai!',
      },
    ],
    examTraps: [
      {
        trap: 'Menjawab cahaya matahari sebagai syarat wajib percambahan biji benih.',
        fix: 'Biji benih belum ada daun untuk fotosintesis; ia guna makanan simpanan dalam kotiledon. Tiga syarat percambahan hanyalah Air, Oksigen (udara), dan Suhu sesuai.',
      },
      {
        trap: 'Menulis bahawa darah ibu bercampur dengan darah fetus melalui tali pusat.',
        fix: 'Darah ibu dan darah fetus sentiasa terpisah; nutrien dan oksigen berpindah secara resapan di plasenta bagi melindungi fetus daripada tekanan darah tinggi ibu.',
      },
    ],
    mnemonics: [
      {
        title: 'Syarat Percambahan Biji Benih (A.U.S)',
        formula: 'Anak Udang Segar',
        meaning: 'Air, Udara (Oksigen), Suhu yang sesuai.',
      },
      {
        title: 'Urutan Perkembangan Manusia (Z.E.F)',
        formula: 'Zaki Eja Fakta',
        meaning: 'Zigot -> Embrio -> Fetus -> Bayi.',
      },
    ],
    questions: [
      {
        id: 'f1-4-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Di bahagian sistem pembiakan wanita manakah proses persenyawaan antara sperma dan ovum berlaku?',
        promptEn: 'In which part of the female reproductive system does fertilisation between sperm and ovum occur?',
        options: ['Ovari', 'Tiub Falopio', 'Uterus', 'Faraj'],
        correctIndex: 1,
        hint: 'Ia berlaku di saluran yang menghubungkan ovari ke uterus.',
        explanation:
          'Sperma berenang melalui uterus menuju ke tiub Falopio untuk mensenyawakan ovum yang baru dibebaskan dari ovari.',
      },
      {
        id: 'f1-4-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Antara pernyataan berikut, yang manakah benar tentang pendebungaan kacuk berbanding pendebungaan sendiri?',
        promptEn: 'Which statement is true about cross-pollination compared to self-pollination?',
        options: [
          'Hanya melibatkan satu pokok sahaja',
          'Menghasilkan biji benih dan pokok baharu yang lebih tahan penyakit serta berkualiti',
          'Tidak memerlukan sebarang agen pendebungaan seperti angin atau serangga',
          'Berlaku apabila debunga jatuh ke stigma bunga yang sama',
        ],
        correctIndex: 1,
        hint: 'Gabungan bahan genetik daripada dua pokok induk menghasilkan variasi lebih baik.',
        explanation:
          'Pendebungaan kacuk menggabungkan variasi genetik daripada dua pokok berbeza, menghasilkan anak pokok yang lebih sihat dan tinggi daya tahan.',
      },
      {
        id: 'f1-4-q3',
        tier: 2,
        uasaSection: 'B',
        prompt: 'Padankan jenis pembiakan aseks dengan contoh organisma yang betul.',
        promptEn: 'Match each type of asexual reproduction with the correct example organism.',
        matchingPairs: [
          { left: 'Belahan dedua', right: 'Amoeba dan Paramecium' },
          { left: 'Pertunasan', right: 'Yis dan Hydra' },
          { left: 'Pembentukan spora', right: 'Paku pakis dan kulat' },
        ],
        hint: 'Ingat kulat dan paku pakis membebaskan spora halus di udara.',
        explanation:
          'Amoeba membahagi dua secara belahan dedua, yis membentuk tunas kecil, dan paku pakis menghasilkan spora.',
      },
      {
        id: 'f1-4-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Dalam satu eksperimen percambahan biji kacang hijau, Tabung Uji A diletakkan di atas kapas basah dalam almari gelap pada suhu 28°C, manakala Tabung Uji B diletakkan di atas kapas kering di tepi tingkap yang terang. Tabung uji manakah yang bercambah selepas 3 hari?',
        promptEn:
          'In a mung bean germination experiment, Test Tube A is placed on wet cotton in a dark cupboard at 28°C, while Test Tube B is on dry cotton near a bright window. Which test tube germinates after 3 days?',
        options: [
          'Tabung Uji A sahaja kerana mempunyai air, udara, dan suhu sesuai',
          'Tabung Uji B sahaja kerana mendapat cahaya matahari',
          'Kedua-dua Tabung Uji A dan B',
          'Tiada tabung uji yang bercambah',
        ],
        correctIndex: 0,
        hint: 'Semak ketiga-tiga syarat percambahan A.U.S pada kedua-dua tabung uji.',
        explanation:
          'Biji benih tidak perlukan cahaya untuk bercambah, tetapi wajib ada air. Tabung A cukup air, oksigen, dan suhu sesuai; Tabung B gagal kerana kapas kering.',
      },
      {
        id: 'f1-4-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Mengapakah seorang wanita hamil dilarang merokok dan mengambil minuman beralkohol sepanjang tempoh kehamilan? Kaitkan dengan peranan plasenta.',
        promptEn:
          'Why is a pregnant woman advised not to smoke or drink alcohol during pregnancy? Relate your answer to the role of the placenta.',
        keywords: ['plasenta', 'resapan/meresap', 'fetus', 'kecacatan/tumbesaran'],
        modelAnswer:
          'Bahan kimia berbahaya seperti nikotin dan alkohol dapat meresap merentasi plasenta ke dalam darah fetus, seterusnya menjejaskan tumbesaran dan menyebabkan kecacatan atau kelahiran pramatang.',
        hint: 'Terangkan bagaimana bahan toksik dari darah ibu boleh sampai ke fetus melalui plasenta.',
        explanation:
          'Plasenta bukan penapis mutlak terhadap molekul toksik kecil seperti nikotin, karbon monoksida, dan alkohol yang membahayakan perkembangan fetus.',
      },
    ],
  },
  {
    id: 'f1-5',
    form: 1,
    number: 5,
    title: 'Jirim',
    titleEn: 'Matter',
    theme: 'Tema 3: Penerokaan Unsur dalam Alam',
    summary:
      'Ciri fizikal dan kimia jirim, teori kinetik tiga keadaan jirim, kadar resapan zarah, serta perubahan keadaan jirim.',
    bigIdea:
      'Semua benda yang mempunyai jisim dan memenuhi ruang ialah jirim yang terbina daripada zarah seni yang sentiasa bergerak.',
    analogyHook:
      'Bayangkan penyokong di stadium bola sepak: semasa duduk rapat di tempat duduk mereka bergetar setempat (pepejal), semasa berjalan di koridor itu cecair, dan semasa berlari bebas di padang itu gas.',
    labId: 'matter-states',
    visualDiagram: {
      type: 'classify',
      title: 'Tiga Keadaan Jirim & Perubahan Fasa',
      titleEn: 'Three States of Matter & Phase Changes',
      subtitle: 'Klik setiap keadaan atau proses haba untuk memahami susunan zarah.',
      nodes: [
        {
          id: 'f1-5-n1',
          label: 'Pepejal',
          labelEn: 'Solid',
          role: 'Rapat & Teratur',
          detail:
            'Zarah tersusun sangat rapat secara teratur, bergetar pada kedudukan tetap, daya tarikan sangat kuat, dan bentuk serta isi padu tetap.',
          example: 'Ketulan ais, besi, dan batu.',
          accent: 'f1',
        },
        {
          id: 'f1-5-n2',
          label: 'Cecair',
          labelEn: 'Liquid',
          role: 'Rapat tetapi Tidak Teratur',
          detail:
            'Zarah masih rapat tetapi tidak teratur, boleh menggelongsor antara satu sama lain, isi padu tetap, dan mengikut bentuk bekas.',
          example: 'Air minuman, minyak masak, dan merkuri.',
          accent: 'primary',
        },
        {
          id: 'f1-5-n3',
          label: 'Gas',
          labelEn: 'Gas',
          role: 'Sangat Berjauhan & Laju',
          detail:
            'Zarah sangat berjauhan, bergerak secara rawak dengan kelajuan tinggi, boleh dimampatkan, dan mengisi seluruh ruang bekas.',
          example: 'Wap air, oksigen, dan udara dalam tayar.',
          accent: 'gold',
        },
        {
          id: 'f1-5-n4',
          label: 'Penyerapan Haba (+Haba)',
          labelEn: 'Heat Absorbed',
          role: 'Peleburan, Pendidihan, Pemejalwapan',
          detail:
            'Apabila dipanaskan, zarah memperoleh tenaga kinetik, bergerak lebih laju, dan mengatasi daya tarikan antara zarah.',
          example: 'Ais melebur menjadi air pada 0°C; ubat gegat memejalwap terus menjadi gas.',
          accent: 'danger',
        },
        {
          id: 'f1-5-n5',
          label: 'Pembebasan Haba (-Haba)',
          labelEn: 'Heat Released',
          role: 'Pembekuan, Kondensasi',
          detail:
            'Apabila disejukkan, zarah kehilangan tenaga kinetik, bergerak lebih perlahan, dan merapat semula antara satu sama lain.',
          example: 'Titisan air terbentuk di luar gelas sejuk (kondensasi).',
          accent: 'f2',
        },
      ],
    },
    lessons: [
      {
        id: 'f1-5-l1',
        title: 'Sifat Fizik vs Sifat Kimia Jirim',
        titleEn: 'Physical vs Chemical Properties of Matter',
        analogy:
          'Memotong kertas menjadi kecil hanya ubah sifat fizik (masih kertas), tetapi membakar kertas jadi abu mengubah sifat kimia menjadi bahan baharu.',
        points: [
          'Jirim ialah sebarang benda yang mempunyai jisim dan memenuhi ruang (udara juga jirim kerana belon berisi udara lebih berat daripada belon kempis).',
          'Sifat fizik ialah ciri yang boleh diperhatikan tanpa mengubah komposisi kimia bahan: takat lebur, takat didih, ketumpatan, keterlarutan, dan kekonduksian haba/elektrik.',
          'Sifat kimia ialah tindak balas bahan membentuk bahan baharu dengan sifat berbeza: pengaratan besi, kebolehan terbakar (kertas/petrol), dan tindak balas asid.',
          'Bukan jirim tidak mempunyai jisim dan tidak memenuhi ruang seperti haba, cahaya, bunyi, dan vakum.',
        ],
        keyTerms: [
          {
            bm: 'Jirim',
            en: 'Matter',
            meaning: 'Sebarang bahan yang mempunyai jisim dan memenuhi ruang.',
          },
          {
            bm: 'Takat Didih',
            en: 'Boiling Point',
            meaning: 'Suhu tetap di mana cecair bertukar menjadi gas di seluruh bahagian cecair (air tulen 100°C).',
          },
        ],
        examTip:
          'Jika soalan uji eksperimen membuktikan udara ialah jirim: dua belon seimbang pada pembaris, apabila satu dicucuk jarum, belon yang masih berisi udara menjadi lebih berat dan jatuh ke bawah!',
      },
      {
        id: 'f1-5-l2',
        title: 'Teori Kinetik Jirim & Kadar Resapan',
        titleEn: 'Kinetic Theory of Matter & Rate of Diffusion',
        analogy:
          'Bau durian yang dibuka di ruang tamu cepat sampai ke dapur kerana zarah gas durian melantun bebas melalui ruang kosong antara zarah udara.',
        points: [
          'Menurut Teori Kinetik Jirim, jirim terdiri daripada zarah halus dan diskret yang sentiasa bergerak dan berlanggar antara satu sama lain.',
          'Tenaga kinetik zarah paling rendah dalam pepejal, sederhana dalam cecair, dan paling tinggi dalam gas.',
          'Resapan ialah pergerakan rawak zarah dari kawasan berkepekatan tinggi ke kawasan berkepekatan rendah sehingga sekata.',
          'Kadar resapan paling pantas dalam gas (berjauhan), lebih perlahan dalam cecair, dan paling perlahan dalam pepejal (contoh: kuprum(II) sulfat dalam agar-agar).',
        ],
        keyTerms: [
          {
            bm: 'Resapan',
            en: 'Diffusion',
            meaning: 'Pergerakan zarah dari kawasan berkepekatan tinggi ke kawasan berkepekatan rendah.',
          },
          {
            bm: 'Tenaga Kinetik',
            en: 'Kinetic Energy',
            meaning: 'Tenaga yang dimiliki zarah disebabkan pergerakannya.',
          },
        ],
        examTip:
          'Apabila melukis susunan zarah dalam UASA: zarah PEPEJAL mesti rapat menyentuh antara satu sama lain dalam baris teratur; zarah CECAIR rapat tetapi berselerak tanpa barisan lurus; zarah GAS mesti berjauhan (3-5 bulatan sahaja dalam kotak).',
      },
      {
        id: 'f1-5-l3',
        title: 'Perubahan Keadaan Jirim & Suhu Malar',
        titleEn: 'Changes of State & Constant Temperature',
        analogy:
          'Semasa ais sedang mencair pada 0°C, termometer tidak naik kerana semua haba yang masuk digunakan untuk memecahkan ikatan ais, bukannya memanaskan air.',
        points: [
          'Proses menyerap haba: Peleburan (pepejal -> cecair), Pendidihan/Penyejatan (cecair -> gas), dan Pemejalwapan (pepejal -> gas terus, contoh: ais kering & naftalena).',
          'Proses membebaskan haba: Pembekuan (cecair -> pepejal), Kondensasi (gas -> cecair), dan Pemejalwapan berbalik/Pengendapan (gas -> pepejal).',
          'Pendidihan berlaku pada suhu tetap (100°C) di seluruh cecair dengan pantas; Penyejatan berlaku pada sebarang suhu di bawah takat didih di permukaan cecair sahaja secara perlahan.',
          'Semasa perubahan fasa, jisim zarah dan saiz zarah TIDAK berubah; hanya susunan, jarak, dan kelajuan zarah berubah.',
        ],
        keyTerms: [
          {
            bm: 'Pemejalwapan',
            en: 'Sublimation',
            meaning: 'Perubahan keadaan terus daripada pepejal kepada gas atau sebaliknya tanpa melalui fasa cecair.',
          },
          {
            bm: 'Kondensasi',
            en: 'Condensation',
            meaning: 'Perubahan keadaan daripada gas kepada cecair apabila haba dibebaskan.',
          },
        ],
        examTip:
          'Perangkap lazim: saiz zarah TIDAK mengembang apabila dipanaskan! Yang membesar hanyalah jarak antara zarah dan kelajuan pergerakannya.',
      },
    ],
    examTraps: [
      {
        trap: 'Menjawab saiz zarah membesar apabila pepejal dipanaskan sehingga mengembang.',
        fix: 'Saiz dan jisim setiap zarah sentiasa KEKAL SAMA; apabila dipanaskan, zarah bergetar lebih kuat dan jarak antara zarah bertambah.',
      },
      {
        trap: 'Keliru antara penyejatan dan pendidihan.',
        fix: 'Pendidihan hanya pada takat didih (100°C bagi air) di seluruh cecair; penyejatan berlaku pada sebarang suhu di permukaan cecair sahaja (contoh: menjemur baju).',
      },
    ],
    mnemonics: [
      {
        title: 'Proses Menyerap Haba (Pe.Pe.Pe)',
        formula: 'Panas = Peleburan, Pendidihan, Pemejalwapan (Pepejal ke Gas)',
        meaning: 'Ketiga-tiga proses ini berlaku apabila jirim menerima haba.',
      },
    ],
    questions: [
      {
        id: 'f1-5-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Antara berikut, yang manakah BUKAN jirim?',
        promptEn: 'Which of the following is NOT matter?',
        options: ['Udara di dalam belon', 'Wap air panas', 'Cahaya matahari', 'Serbuk garam'],
        correctIndex: 2,
        hint: 'Jirim mesti mempunyai jisim dan memenuhi ruang.',
        explanation:
          'Cahaya ialah sejenis tenaga yang tidak mempunyai jisim dan tidak memenuhi ruang, maka ia bukan jirim.',
      },
      {
        id: 'f1-5-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Proses apakah yang menukarkan ubat gegat (naftalena) pepejal terus menjadi gas berbau tanpa mencair dahulu?',
        promptEn: 'Which process changes solid mothballs (naphthalene) directly into gas without melting first?',
        options: ['Kondensasi', 'Penyejatan', 'Pemejalwapan', 'Pendidihan'],
        correctIndex: 2,
        hint: 'Proses ini melangkau fasa cecair.',
        explanation:
          'Pemejalwapan ialah perubahan keadaan terus daripada pepejal kepada gas apabila haba diserap.',
      },
      {
        id: 'f1-5-q3',
        tier: 2,
        uasaSection: 'B',
        prompt: 'Padankan keadaan jirim dengan ciri susunan dan pergerakan zarahnya.',
        promptEn: 'Match each state of matter with the arrangement and movement of its particles.',
        matchingPairs: [
          { left: 'Pepejal', right: 'Zarah tersusun rapat teratur dan bergetar pada kedudukan tetap' },
          { left: 'Cecair', right: 'Zarah rapat tetapi tidak teratur dan boleh menggelongsor' },
          { left: 'Gas', right: 'Zarah sangat berjauhan dan bergerak rawak dengan laju' },
        ],
        hint: 'Bandingkan tahap keteraturan dan jarak ruang kosong antara zarah.',
        explanation:
          'Susunan teratur pada pepejal memberikannya bentuk tetap, manakala ruang besar pada gas membolehkan gas dimampatkan.',
      },
      {
        id: 'f1-5-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Mengapakah terdapat ruang kecil di antara landasan kereta api atau penyambung jambatan keluli?',
        promptEn:
          'Why are small gaps left between railway tracks or steel bridge joints?',
        options: [
          'Untuk membolehkan landasan mengecut pada hari panas',
          'Untuk memberi ruang pengembangan apabila zarah logam bergetar lebih kuat pada hari panas',
          'Untuk mengurangkan berat landasan besi',
          'Untuk membolehkan air hujan meresap melalui besi',
        ],
        correctIndex: 1,
        hint: 'Pada waktu tengah hari panas, logam menyerap haba dan jarak antara zarah bertambah.',
        explanation:
          'Apabila dipanaskan, zarah logam menerima tenaga haba dan bergetar lebih kuat menyebabkan jarak antara zarah bertambah dan logam mengembang. Ruang itu mengelakkan landasan bengkok.',
      },
      {
        id: 'f1-5-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Pada pagi yang dingin, titik-titik air kelihatan terbentuk di bahagian luar cermin tingkap kereta yang sejuk. Namakan proses perubahan jirim tersebut dan jelaskan bagaimana ia berlaku dari segi haba dan zarah.',
        promptEn:
          'On a cool morning, water droplets form on the outside of a cold car window. Name the change of state process and explain how it happens in terms of heat and particles.',
        keywords: ['kondensasi', 'membebaskan haba', 'wap air', 'merapat/perlahan'],
        modelAnswer:
          'Proses itu ialah kondensasi. Wap air di udara menyentuh permukaan cermin yang sejuk lalu membebaskan haba. Zarah wap air kehilangan tenaga kinetik, bergerak lebih perlahan dan merapat menjadi titisan cecair air.',
        hint: 'Fikirkan pertukaran gas (wap air) kepada cecair apabila bertemu permukaan sejuk.',
        explanation:
          'Jawapan lengkap merangkumi nama proses (kondensasi), arah haba (membebaskan haba), serta perubahan pergerakan dan jarak zarah wap air.',
      },
    ],
  },
];

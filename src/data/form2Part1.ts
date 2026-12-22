import type { Chapter } from '../types/science';

export const form2Part1Chapters: Chapter[] = [
  {
    id: 'f2-1',
    form: 2,
    number: 1,
    title: 'Biodiversiti',
    titleEn: 'Biodiversity',
    theme: 'Tema 1: Penyenggaraan dan Kesinambungan Hidup',
    summary:
      'Memahami kepelbagaian organisma hidup di Bumi, kepentingannya, serta cara mengelaskan haiwan dan tumbuhan menggunakan ciri sepunya dan kunci dikotomi.',
    bigIdea:
      'Setiap organisma unik dan saling melengkapi; pengelasan membantu ahli sains mengenal pasti dan memulihara hidupan dengan sistematik.',
    analogyHook:
      'Bayangkan pasar raya besar seperti Mydin atau Econsave: kalau barang makanan, sabun, dan alat tulis dicampur dalam satu bakul, susah hendak cari. Pengelasan organisma menyusun haiwan dan tumbuhan mengikut rak masing-masing supaya mudah dikenali.',
    visualDiagram: {
      type: 'classify',
      title: 'Peta Pengelasan Organisma Hidup',
      titleEn: 'Classification Map of Living Organisms',
      subtitle: 'Klik setiap kumpulan untuk melihat ciri utama dan contoh Malaysia.',
      nodes: [
        {
          id: 'invertebrata',
          label: 'Invertebrata',
          labelEn: 'Invertebrates',
          role: 'Haiwan tanpa tulang belakang',
          detail:
            'Kumpulan haiwan terbesar. Terbahagi kepada tanpa kaki (cacing tanah, obor-obor, siput) dan berkaki seperti serangga (3 pasang kaki) atau labah-labah (4 pasang kaki).',
          example: 'Nyamuk Aedes, ketam, cacing tanah',
          accent: 'f2',
        },
        {
          id: 'ikan-amfibia',
          label: 'Ikan & Amfibia',
          labelEn: 'Fish & Amphibians',
          role: 'Vertebrata berdarah sejuk (air & darat)',
          detail:
            'Kedua-duanya poikiloterma dan melakukan persenyawaan luar. Ikan bernafas melalui insang dan bersisik berlendir; amfibia bernafas melalui peparu serta kulit lembap.',
          example: 'Ikan keli, katak puru, salamander',
          accent: 'primary',
        },
        {
          id: 'reptilia',
          label: 'Reptilia',
          labelEn: 'Reptiles',
          role: 'Vertebrata bersisik kering',
          detail:
            'Berdarah sejuk (poikiloterma), bernafas menggunakan peparu, melakukan persenyawaan dalam, dan bertelur dengan cangkerang keras atau liat.',
          example: 'Buaya tembaga, ular sawa, penyu belimbing',
          accent: 'gold',
        },
        {
          id: 'burung-mamalia',
          label: 'Burung & Mamalia',
          labelEn: 'Birds & Mammals',
          role: 'Vertebrata berdarah panas (homoioterma)',
          detail:
            'Suhu badan sentiasa malar, bernafas melalui peparu, dan persenyawaan dalam. Burung berbulu pelepah dan bertelur; mamalia berbulu/rambut, melahirkan anak, dan menyusukan anak.',
          example: 'Burung enggang, harimau Malaya, kelawar, ikan paus',
          accent: 'f1',
        },
        {
          id: 'tumbuhan',
          label: 'Pengelasan Tumbuhan',
          labelEn: 'Plant Classification',
          role: 'Tidak berbunga vs Berbunga',
          detail:
            'Tidak berbunga terdiri daripada lumut, paku-pakis, dan konifer. Tumbuhan berbunga pula terbahagi kepada monokotiledon (urat selari, akar serabut) dan dikotiledon (urat jejala, akar tunjang).',
          example: 'Pokok padi (monokot), pokok durian (dikot), paku-pakis',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-1-l1',
        title: 'Kepelbagaian Organisma & Pemuliharaan',
        titleEn: 'Diversity of Organisms & Conservation',
        analogy:
          'Hutan hujan Malaysia ibarat peti harta karun semula jadi: ada ubat demam, makanan, kayu rumah, dan tarikan pelancong dalam satu kawasan yang sama.',
        points: [
          'Biodiversiti ialah kepelbagaian organisma (haiwan, tumbuhan, mikroorganisma) yang wujud akibat perbezaan habitat dan iklim.',
          'Kepentingan biodiversiti: sumber makanan, keseimbangan alam (kitar karbon dan oksigen), tempat rekreasi/ekopelancongan, sumber perubatan herba (contoh: tongkat ali), dan bahan mentah industri.',
          'Spesies endemik ialah spesies yang hanya hidup di kawasan tertentu sahaja, seperti bunga pakma (Rafflesia), harimau Malaya, dan orang utan.',
          'Pemeliharaan in-situ mengekalkan spesies di habitat asal (Taman Negara, hutan simpan); pemuliharaan ex-situ melindungi spesies di luar habitat asal (zoo, taman botani, bank benih).',
        ],
        keyTerms: [
          {
            bm: 'Spesies endemik',
            en: 'Endemic species',
            meaning: 'Organisma yang hanya ditemui secara semula jadi di kawasan geografi tertentu sahaja.',
          },
          {
            bm: 'Pemuliharaan in-situ',
            en: 'In-situ conservation',
            meaning: 'Melindungi spesies terancam di dalam habitat semula jadinya seperti taman negara.',
          },
          {
            bm: 'Pemuliharaan ex-situ',
            en: 'Ex-situ conservation',
            meaning: 'Melindungi spesies terancam di luar habitat asalnya seperti di zoo atau taman botani.',
          },
        ],
        examTip:
          'Bezakan dua istilah: in-situ = "in" (di dalam habitat asal), ex-situ = "exit" (keluar ke zoo atau taman botani).',
      },
      {
        id: 'f2-1-l2',
        title: 'Pengelasan Haiwan: Vertebrata & Invertebrata',
        titleEn: 'Animal Classification: Vertebrates & Invertebrates',
        analogy:
          'Tulang belakang ibarat tiang tengah payung. Haiwan bertulang belakang (vertebrata) ada rangka sokongan dalam badan, manakala invertebrata tiada tiang tersebut.',
        points: [
          'Invertebrata tidak mempunyai tulang belakang: contoh tanpa kaki (cacing tanah, lintah, siput) dan berkaki (semut 3 pasang kaki, labah-labah 4 pasang kaki, lipan banyak kaki).',
          'Vertebrata mempunyai tulang belakang dan terbahagi kepada 5 kelas: Ikan, Amfibia, Reptilia, Burung, dan Mamalia.',
          'Poikiloterma (ikan, amfibia, reptilia) ialah haiwan yang suhu badannya berubah-ubah mengikut suhu persekitaran.',
          'Homoioterma (burung dan mamalia) ialah haiwan berdarah panas yang suhu badannya kekal malar.',
        ],
        keyTerms: [
          {
            bm: 'Poikiloterma',
            en: 'Poikilothermic',
            meaning: 'Haiwan yang suhu badannya berubah mengikut suhu persekitaran (berdarah sejuk).',
          },
          {
            bm: 'Homoioterma',
            en: 'Homoiothermic',
            meaning: 'Haiwan yang mengekalkan suhu badan tetap walaupun suhu sekeliling berubah (berdarah panas).',
          },
        ],
        examTip:
          'Awas haiwan perangkap peperiksaan: kelawar, ikan paus, dan lumba-lumba ialah MAMALIA (menyusukan anak, bernafas melalui peparu), manakala penguin ialah BURUNG.',
      },
      {
        id: 'f2-1-l3',
        title: 'Pengelasan Tumbuhan & Kunci Dikotomi',
        titleEn: 'Plant Classification & Dichotomous Key',
        analogy:
          'Kunci dikotomi macam permainan teka "Ya atau Tidak" dua pilihan setiap langkah sehingga kita jumpa jawapan nama haiwan atau tumbuhan yang tepat.',
        points: [
          'Tumbuhan tidak berbunga membiak melalui spora (lumut, paku-pakis) atau kon (konifer seperti pokok pain).',
          'Monokotiledon mempunyai 1 kotiledon, akar serabut, daun berurat selari, dan batang tidak berkayu (contoh: pokok padi, jagung, tebu, kelapa).',
          'Dikotiledon mempunyai 2 kotiledon, akar tunjang, daun berurat jejala, dan biasanya batang berkayu (contoh: pokok mangga, bunga raya, durian).',
          'Kunci dikotomi menyusun ciri berpasangan yang bertentangan (contoh: 1a Bertulang belakang / 1b Tidak bertulang belakang) untuk mengenal pasti organisma.',
        ],
        keyTerms: [
          {
            bm: 'Monokotiledon',
            en: 'Monocotyledon',
            meaning: 'Tumbuhan berbunga yang mempunyai satu kotiledon pada biji benih, akar serabut, dan daun urat selari.',
          },
          {
            bm: 'Dikotiledon',
            en: 'Dicotyledon',
            meaning: 'Tumbuhan berbunga dengan dua kotiledon, akar tunjang, dan daun berurat jejala.',
          },
          {
            bm: 'Kunci dikotomi',
            en: 'Dichotomous key',
            meaning: 'Alat pengecaman organisma menggunakan siri dua pilihan ciri yang bertentangan pada setiap langkah.',
          },
        ],
        examTip:
          'Apabila membaca kunci dikotomi dalam soalan, ikut nombor rujukan di hujung baris langkah demi langkah dan jangan melompat terus ke jawapan.',
      },
    ],
    examTraps: [
      {
        trap: 'Menganggap ikan paus dan lumba-lumba tergolong dalam kelas Ikan kerana hidup di laut.',
        fix: 'Ikan paus dan lumba-lumba bernafas melalui peparu, melahirkan anak, dan menyusukan anak, jadi kedua-duanya ialah Mamalia.',
      },
      {
        trap: 'Keliru antara monokotiledon dan dikotiledon berdasarkan saiz pokok sahaja.',
        fix: 'Periksa urat daun dan jenis akar: urat selari + akar serabut ialah monokotiledon (walaupun pokok kelapa tinggi!), urat jejala + akar tunjang ialah dikotiledon.',
      },
    ],
    mnemonics: [
      {
        title: '5 Kelas Vertebrata',
        formula: 'I.A.R.B.M (Ikan Ajak Rakan Beli Mangga)',
        meaning: 'Ikan, Amfibia, Reptilia, Burung, Mamalia (3 pertama poikiloterma, 2 terakhir homoioterma).',
      },
      {
        title: 'Ciri Monokotiledon',
        formula: 'MoSeLa = Mono, Serabut, Selari',
        meaning: 'Monokotiledon (1 kotiledon) mempunyai akar Serabut dan daun berurat Selari.',
      },
    ],
    questions: [
      {
        id: 'f2-1-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Antara haiwan berikut, yang manakah tergolong dalam kelas mamalia walaupun hidup di dalam air?',
        promptEn:
          'Which of the following animals belongs to the mammal class even though it lives in water?',
        options: ['Ikan jerung', 'Ikan lumba-lumba', 'Penyu', 'Kuda laut'],
        correctIndex: 1,
        hint: 'Haiwan ini bernafas menggunakan peparu, melahirkan anak, dan menyusukan anaknya.',
        explanation:
          'Ikan lumba-lumba ialah mamalia marin kerana ia berdarah panas, bernafas dengan peparu, melahirkan anak, dan menyusukan anak.',
      },
      {
        id: 'f2-1-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Apakah ciri daun dan akar bagi tumbuhan monokotiledon seperti pokok jagung?',
        promptEn:
          'What are the leaf and root characteristics of a monocotyledon plant such as a maize plant?',
        options: [
          'Daun urat jejala dan akar tunjang',
          'Daun urat selari dan akar serabut',
          'Daun urat selari dan akar tunjang',
          'Daun urat jejala dan akar serabut',
        ],
        correctIndex: 1,
        hint: 'Ingat formula MoSeLa: Mono, Serabut, Selari.',
        explanation:
          'Tumbuhan monokotiledon seperti jagung dan padi mempunyai daun berurat selari, akar serabut, batang tidak berkayu, dan satu kotiledon.',
      },
      {
        id: 'f2-1-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap kelas haiwan vertebrata dengan ciri utamanya yang betul.',
        promptEn: 'Match each vertebrate class with its correct main characteristic.',
        matchingPairs: [
          { left: 'Amfibia (Katak)', right: 'Bernafas melalui peparu dan kulit lembap' },
          { left: 'Reptilia (Ular)', right: 'Bersisik kering dan bertelur bercangkerang' },
          { left: 'Burung (Enggang)', right: 'Homoioterma dan berbulu pelepah' },
        ],
        hint: 'Katak boleh hidup di darat dan di air kerana kulitnya sentiasa lembap.',
        explanation:
          'Amfibia menggunakan peparu di darat dan kulit lembap di air; reptilia mempunyai sisik kering; burung berdarah panas dengan bulu pelepah.',
      },
      {
        id: 'f2-1-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Populasi harimau Malaya di hutan semakin berkurang akibat pemburuan haram. Apakah langkah pemuliharaan in-situ yang paling berkesan dijalankan oleh kerajaan?',
        promptEn:
          'The Malayan tiger population in forests is declining due to poaching. What is the most effective in-situ conservation measure taken by the government?',
        options: [
          'Memindahkan semua harimau ke zoo di bandar',
          'Mewartakan hutan simpan dan taman negara serta menguatkuasakan rondaan anti-pemburuan',
          'Menjadikan harimau sebagai haiwan peliharaan',
          'Membina bangunan di sekitar kawasan hutan',
        ],
        correctIndex: 1,
        hint: 'In-situ bermaksud melindungi haiwan di dalam habitat asalnya sendiri.',
        explanation:
          'Pemuliharaan in-situ mengekalkan dan melindungi haiwan di habitat asal melalui pewartaan hutan simpan, taman negara, dan penguatkuasaan undang-undang.',
      },
      {
        id: 'f2-1-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang murid menjumpai seekor haiwan kecil di taman sains yang mempunyai 3 pasang kaki, badan bersegmen kepada tiga bahagian (kepala, toraks, abdomen), dan sepasang sesungut. Nyatakan kumpulan haiwan itu dan satu contoh lain dalam kumpulan yang sama.',
        promptEn:
          'A student found a small animal in the science garden with 3 pairs of legs, a body segmented into three parts, and one pair of antennae. State its animal group and one other example in the same group.',
        keywords: ['invertebrata/serangga', 'berkaki/3 pasang', 'semut/nyamuk/kumbang/belalang/rama-rama/lipas'],
        modelAnswer:
          'Haiwan tersebut ialah invertebrata daripada kumpulan serangga kerana mempunyai 3 pasang kaki. Contoh lain ialah semut, belalang, atau rama-rama.',
        hint: 'Sebutkan kumpulan (invertebrata / serangga) dan satu contoh haiwan berkaki enam.',
        explanation:
          'Haiwan tanpa tulang belakang dengan 3 pasang kaki (6 kaki) tergolong dalam kumpulan invertebrata berkaki (serangga) seperti semut, lipas, atau belalang.',
      },
    ],
  },
  {
    id: 'f2-2',
    form: 2,
    number: 2,
    title: 'Ekosistem',
    titleEn: 'Ecosystem',
    theme: 'Tema 1: Penyenggaraan dan Kesinambungan Hidup',
    summary:
      'Mengkaji aliran tenaga dalam rantai dan siratan makanan, kitar nutrien semula jadi, serta interaksi antara organisma termasuk kawalan biologi.',
    bigIdea:
      'Semua hidupan dalam ekosistem bergantung antara satu sama lain dan kepada persekitaran fizikal untuk mendapatkan tenaga serta nutrien.',
    analogyHook:
      'Ekosistem sawah padi macam sebuah kampung yang lengkap: pokok padi jadi tukang masak (pengeluar), tikus dan burung makan hasilnya (pengguna), manakala bakteria dan kulat jadi pekerja pembersihan (pengurai) yang memulangkan baja ke tanah.',
    labId: 'food-web-lab',
    visualDiagram: {
      type: 'flow',
      title: 'Aliran Tenaga & Piramid Makanan Ekosistem',
      titleEn: 'Energy Flow & Ecosystem Food Pyramid',
      subtitle: 'Klik setiap aras trofik untuk melihat peranan dan aliran tenaga.',
      nodes: [
        {
          id: 'matahari',
          label: 'Matahari',
          labelEn: 'Sun',
          role: 'Sumber tenaga utama',
          detail:
            'Membekalkan tenaga cahaya kepada tumbuhan hijau untuk menjalankan fotosintesis.',
          example: 'Cahaya matahari di sawah padi',
          accent: 'gold',
        },
        {
          id: 'pengeluar',
          label: 'Pengeluar',
          labelEn: 'Producer',
          role: 'Aras 1: Membina makanan sendiri',
          detail:
            'Tumbuhan hijau menukarkan tenaga cahaya kepada tenaga kimia melalui fotosintesis. Mempunyai bilangan dan tenaga paling besar.',
          example: 'Pokok padi, rumput, fitoplankton',
          accent: 'f1',
        },
        {
          id: 'pengguna-primer',
          label: 'Pengguna Primer',
          labelEn: 'Primary Consumer',
          role: 'Aras 2: Herbivor / Omnivor',
          detail:
            'Memakan pengeluar secara langsung. Hanya sekitar 10% tenaga daripada pengeluar dipindahkan ke aras ini.',
          example: 'Belalang, tikus sawah, ulat bulu',
          accent: 'primary',
        },
        {
          id: 'pengguna-sekunder',
          label: 'Pengguna Sekunder & Tertier',
          labelEn: 'Secondary & Tertiary Consumers',
          role: 'Aras 3 & 4: Karnivor / Pemangsa',
          detail:
            'Memakan pengguna sebelumnya. Semakin ke puncak piramid, bilangan organisma semakin berkurang kerana tenaga hilang sebagai haba dan respirasi.',
          example: 'Katak, ular sawa, burung helang',
          accent: 'f2',
        },
        {
          id: 'pengurai',
          label: 'Pengurai',
          labelEn: 'Decomposer',
          role: 'Pembersih & pengitar nutrien',
          detail:
            'Menguraikan bangkai haiwan dan tumbuhan mati kepada nutrien ringkas untuk diserap semula oleh tumbuhan.',
          example: 'Bakteria pengurai dan kulat (cendawan)',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-2-l1',
        title: 'Pengeluar, Pengguna, Pengurai & Aliran Tenaga',
        titleEn: 'Producers, Consumers, Decomposers & Energy Flow',
        analogy:
          'Aliran tenaga macam duit belanja yang bertukar tangan: setiap kali berpindah dari pengeluar ke pengguna, sebahagian besar dibelanjakan untuk bergerak dan bernafas, jadi baki yang sampai ke pemangsa puncak semakin sedikit.',
        points: [
          'Pengeluar ialah organisma (tumbuhan hijau, alga) yang membuat makanan sendiri melalui fotosintesis menggunakan cahaya matahari.',
          'Pengguna primer memakan pengeluar; pengguna sekunder memakan pengguna primer; pengguna tertier memakan pengguna sekunder.',
          'Pengurai (bakteria dan kulat) menguraikan organisma mati kepada garam mineral untuk menyuburkan tanah semula.',
          'Dalam piramid nombor dan aliran tenaga, hanya kira-kira 10% tenaga dipindahkan ke aras seterusnya kerana 90% hilang melalui respirasi, haba, dan perkumuhan.',
        ],
        keyTerms: [
          {
            bm: 'Siratan makanan',
            en: 'Food web',
            meaning: 'Gabungan beberapa rantai makanan yang saling bersambungan dalam satu ekosistem.',
          },
          {
            bm: 'Pengurai',
            en: 'Decomposer',
            meaning: 'Mikroorganisma seperti bakteria dan kulat yang mereputkan bahan mati menjadi nutrien ringkas.',
          },
        ],
        examTip:
          'Anak panah dalam rantai makanan bermaksud "dimakan oleh" dan menunjukkan arah aliran tenaga (contoh: Padi -> Tikus -> Ular -> Helang).',
      },
      {
        id: 'f2-2-l2',
        title: 'Kitar Nutrien & Saling Bersandaran',
        titleEn: 'Nutrient Cycles & Interdependence',
        analogy:
          'Kitar karbon dan oksigen macam sistem penghantaran balik: tumbuhan bagi oksigen kepada manusia, manusia pula pulangkan karbon dioksida kepada tumbuhan.',
        points: [
          'Kitar air melibatkan penyejatan dan transpirasi tumbuhan membentuk wap air, kondensasi menjadi awan, dan kerpasan (hujan).',
          'Kitar karbon dan oksigen menyeimbangkan gas atmosfera: respirasi, pereputan, dan pembakaran membebaskan karbon dioksida; fotosintesis menyerap karbon dioksida dan membebaskan oksigen.',
          'Organisma (komponen biosis) bergantung kepada faktor abiosis seperti suhu, keamatan cahaya, nilai pH tanah/air, dan kelembapan.',
          'Aktiviti manusia seperti penebangan hutan dan pembakaran bahan api fosil mengganggu kitar karbon lalu menyebabkan pemanasan global.',
        ],
        keyTerms: [
          {
            bm: 'Faktor abiosis',
            en: 'Abiotic factors',
            meaning: 'Komponen bukan hidup dalam ekosistem seperti suhu, cahaya, air, dan pH.',
          },
          {
            bm: 'Populasi & Komuniti',
            en: 'Population & Community',
            meaning: 'Populasi ialah sekumpulan organisma sama spesies; komuniti ialah gabungan pelbagai populasi yang hidup bersama.',
          },
        ],
        examTip:
          'Dalam soalan kitar karbon, sentiasa semak sama ada proses itu MEMBEBASKAN CO2 (respirasi, pembakaran, pereputan) atau MENYERAP CO2 (fotosintesis sahaja).',
      },
      {
        id: 'f2-2-l3',
        title: 'Interaksi Organisma & Kawalan Biologi',
        titleEn: 'Interactions Between Organisms & Biological Control',
        analogy:
          'Interaksi simbiosis ada 3 jenis hubungan jiran: Mutualisme (dua-dua untung), Komensalisme (satu untung, satu tak terjejas), dan Parasitisme (satu untung, satu rugi).',
        points: [
          'Mutualisme (+, +): kedua-dua organisma mendapat manfaat, contohnya kulampair (alga dan kulat), bakteria Rhizobium pada nodul akar kekacang, dan ikan badut dengan buran laut.',
          'Komensalisme (+, 0): satu organisma mendapat faedah tanpa merugikan perumah, contohnya ikan remora dengan jerung dan paku-pakis langsuyar menumpang pada dahan pokok tinggi.',
          'Parasitisme (+, -): parasit mendapat faedah manakala perumah dirugikan, contohnya cacing pita dalam usus manusia, kutu pada kucing, dan pokok dedalu pada pokok mangga.',
          'Kawalan biologi menggunakan pemangsa atau parasit semula jadi untuk mengawal perosak (contoh: burung hantu jelapang memakan tikus di ladang kelapa sawit) tanpa mencemarkan alam sekitar.',
        ],
        keyTerms: [
          {
            bm: 'Simbiosis',
            en: 'Symbiosis',
            meaning: 'Hubungan rapat jangka panjang antara dua spesies berbeza: mutualisme, komensalisme, atau parasitisme.',
          },
          {
            bm: 'Kawalan biologi',
            en: 'Biological control',
            meaning: 'Kaedah mengawal populasi haiwan perosak menggunakan musuh semula jadinya tanpa racun kimia.',
          },
        ],
        examTip:
          'Kelebihan kawalan biologi ialah mesra alam dan tiada kerintangan racun, tetapi kelemahannya ialah mengambil masa lebih lama untuk menunjukkan kesan.',
      },
    ],
    examTraps: [
      {
        trap: 'Terbalik menulis arah anak panah dalam rantai makanan (contoh: Helang -> Ular -> Tikus).',
        fix: 'Anak panah sentiasa bermula daripada makanan menuju ke pemakan (aliran tenaga), iaitu Tumbuhan -> Tikus -> Ular -> Helang.',
      },
      {
        trap: 'Menyangka pokok orkid atau paku-pakis di atas dahan pokok tinggi ialah parasit.',
        fix: 'Orkid dan paku-pakis langsuyar membuat makanan sendiri (epifit) dan hanya menumpang untuk cahaya: itu KOMENSALISME, bukan parasitisme.',
      },
    ],
    mnemonics: [
      {
        title: '3 Jenis Simbiosis',
        formula: 'Mu (2 Untung), Ko (1 Untung 1 Kosong), Pa (1 Untung 1 Padah)',
        meaning: 'Mutualisme (+/+), Komensalisme (+/0), Parasitisme (+/-).',
      },
    ],
    questions: [
      {
        id: 'f2-2-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Dalam satu rantai makanan: Daun sawi -> Ulat bulu -> Burung pipit -> Ular. Organisma manakah yang merupakan pengguna sekunder?',
        promptEn:
          'In a food chain: Mustard leaves -> Caterpillar -> Sparrow -> Snake. Which organism is the secondary consumer?',
        options: ['Daun sawi', 'Ulat bulu', 'Burung pipit', 'Ular'],
        correctIndex: 2,
        hint: 'Daun sawi = pengeluar, ulat bulu = pengguna primer. Siapa selepas itu?',
        explanation:
          'Daun sawi ialah pengeluar, ulat bulu ialah pengguna primer, burung pipit ialah pengguna sekunder, dan ular ialah pengguna tertier.',
      },
      {
        id: 'f2-2-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Pokok dedalu tumbuh di atas dahan pokok mangga dan menyerap air serta nutrien daripada pokok mangga sehingga pokok mangga menjadi lemah. Apakah jenis interaksi ini?',
        promptEn:
          'A mistletoe grows on a mango tree branch and absorbs water and nutrients from it, weakening the mango tree. What type of interaction is this?',
        options: ['Mutualisme', 'Komensalisme', 'Parasitisme', 'Persaingan'],
        correctIndex: 2,
        hint: 'Pokok dedalu mendapat faedah manakala pokok mangga mendapat kerugian.',
        explanation:
          'Parasitisme ialah hubungan di mana parasit (pokok dedalu) mendapat manfaat sementara perumah (pokok mangga) mengalami kerugian.',
      },
      {
        id: 'f2-2-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan contoh interaksi berikut dengan jenis hubungan yang betul.',
        promptEn: 'Match the following interaction examples with the correct relationship type.',
        matchingPairs: [
          { left: 'Bakteria Rhizobium & akar kekacang', right: 'Mutualisme' },
          { left: 'Ikan remora & ikan jerung', right: 'Komensalisme' },
          { left: 'Burung hantu & tikus di ladang sawit', right: 'Mangsa-pemangsa / Kawalan biologi' },
        ],
        hint: 'Rhizobium membekalkan nitrat dan mendapat tempat tinggal; ikan remora makan sisa makanan jerung tanpa mengganggu jerung.',
        explanation:
          'Bakteria Rhizobium dan kekacang saling menguntungkan (mutualisme); ikan remora dan jerung ialah komensalisme; burung hantu memburu tikus ialah mangsa-pemangsa.',
      },
      {
        id: 'f2-2-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Dalam siratan makanan sawah padi (Padi -> Tikus -> Ular -> Helang), semua ular di kawasan itu telah ditangkap secara berlebihan. Apakah kesan serta-merta terhadap populasi tikus dan hasil padi?',
        promptEn:
          'In a paddy field food web (Paddy -> Rat -> Snake -> Eagle), all snakes are over-captured. What is the immediate effect on the rat population and paddy yield?',
        options: [
          'Populasi tikus meningkat dan hasil padi berkurang',
          'Populasi tikus berkurang dan hasil padi meningkat',
          'Populasi tikus dan hasil padi kedua-duanya meningkat',
          'Tiada perubahan pada populasi tikus dan hasil padi',
        ],
        correctIndex: 0,
        hint: 'Apabila pemangsa tikus (ular) hilang, bilangan tikus bertambah dengan cepat.',
        explanation:
          'Ketiadaan ular menyebabkan pemangsaan terhadap tikus berkurang, lalu populasi tikus meningkat mendadak dan memakan lebih banyak pokok padi sehingga hasil padi merosot.',
      },
      {
        id: 'f2-2-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Pemilik ladang kelapa sawit memilih untuk membina pondok burung hantu jelapang bagi mengurangkan serangan tikus berbanding menyembur racun tikus kimia. Nyatakan dua kelebihan kaedah ini.',
        promptEn:
          'An oil palm plantation owner chooses to build barn owl nesting boxes to reduce rat attacks instead of spraying chemical rat poison. State two advantages of this method.',
        keywords: ['tidak mencemarkan/mesra alam/selamat', 'kos rendah/jimat/murah', 'tidak membunuh haiwan lain/tiada kerintangan'],
        modelAnswer:
          'Kaedah kawalan biologi ini mesra alam kerana tidak mencemarkan tanah atau sumber air dengan racun kimia, serta menjimatkan kos jangka panjang tanpa membahayakan organisma bukan sasaran.',
        hint: 'Fikirkan tentang kesan terhadap alam sekitar dan kos jangka panjang berbanding racun kimia.',
        explanation:
          'Kawalan biologi tidak mencemarkan alam sekitar, lebih selamat kepada pekerja dan organisma lain, serta lebih menjimatkan kos dalam jangka panjang.',
      },
    ],
  },
  {
    id: 'f2-3',
    form: 2,
    number: 3,
    title: 'Nutrisi',
    titleEn: 'Nutrition',
    theme: 'Tema 1: Penyenggaraan dan Kesinambungan Hidup',
    summary:
      'Mengenal pasti 7 kelas makanan dan ujian makmalnya, merancang gizi seimbang mengikut nilai kalori, serta mengikuti laluan pencernaan makanan hingga penyerapan nutrien.',
    bigIdea:
      'Makanan besar mesti dipecahkan oleh enzim pencernaan menjadi molekul kecil ringkas supaya dapat diserap melalui vili usus kecil ke dalam darah.',
    analogyHook:
      'Salur pencernaan kita macam kilang pemprosesan makanan: gigi dan perut mengisar dan mengacau nasi lemak menjadi cebisan kecil, kemudian enzim bertindak sebagai gunting halus yang memotong molekul besar supaya muat masuk ke dalam salur darah.',
    visualDiagram: {
      type: 'flow',
      title: 'Laluan Pencernaan Makanan & Enzim Utama',
      titleEn: 'Digestive Tract & Main Enzymes',
      subtitle: 'Klik setiap organ untuk melihat proses pencernaan dan enzim yang bertindak.',
      nodes: [
        {
          id: 'mulut',
          label: 'Mulut',
          labelEn: 'Mouth',
          role: 'Pencernaan fizikal & kanji bermula',
          detail:
            'Gigi mengunyah makanan menjadi cebisan kecil. Enzim amilase air liur mencernakan kanji kepada maltosa.',
          example: 'Nasi rasa manis jika dikunyah lama',
          accent: 'f1',
        },
        {
          id: 'esofagus',
          label: 'Esofagus',
          labelEn: 'Oesophagus',
          role: 'Laluan peristalsis ke perut',
          detail:
            'Otot dinding esofagus mengecut dan mengendur secara beritma (peristalsis) untuk menolak bolus makanan masuk ke perut.',
          example: 'Boleh menelan walaupun berbaring',
          accent: 'primary',
        },
        {
          id: 'perut',
          label: 'Perut',
          labelEn: 'Stomach',
          role: 'Pencernaan protein & asid',
          detail:
            'Asid hidroklorik membunuh bakteria dan menyediakan medium berasid. Enzim protease (pepsin) mencernakan protein kepada polipeptida.',
          example: 'Daging ayam dan telur mula dicernakan di sini',
          accent: 'danger',
        },
        {
          id: 'usus-kecil',
          label: 'Usus Kecil',
          labelEn: 'Small Intestine',
          role: 'Pencernaan lengkap & penyerapan vili',
          detail:
            'Hempedu mengemulsikan lemak. Amilase, protease, dan lipase melengkapkan pencernaan menjadi glukosa, asid amino, asid lemak, dan gliserol yang diserap oleh vili.',
          example: 'Vili berlipat-lipat memaksimumkan penyerapan',
          accent: 'f2',
        },
        {
          id: 'usus-besar',
          label: 'Usus Besar & Rektum',
          labelEn: 'Large Intestine & Rectum',
          role: 'Penyerapan semula air & penyahtinjaan',
          detail:
            'Air dan garam mineral diserap semula ke dalam darah. Sisa pepejal disimpan sementara di rektum sebagai tinja sebelum disingkirkan melalui dubur.',
          example: 'Kurang air dan pelawas menyebabkan sembelit',
          accent: 'gold',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-3-l1',
        title: '7 Kelas Makanan & Ujian Makanan',
        titleEn: '7 Classes of Food & Food Tests',
        analogy:
          'Ujian makanan di makmal macam pengimbas kod bar: setiap bahan uji hanya bertukar warna apabila berjumpa kelas makanan pasangannya.',
        points: [
          'Tujuh kelas makanan ialah Karbohidrat (tenaga segera), Protein (tumbesaran & baiki tisu), Lemak (tenaga simpanan & penebat haba), Vitamin, Mineral, Pelawas (elak sembelit), dan Air (medium tindak balas).',
          'Ujian Iodin (uji kanji): larutan iodin perang bertukar menjadi BIRU TUA jika kanji hadir.',
          'Ujian Benedict (uji glukosa/gula penurun): larutan biru dipanaskan dalam kukus air dan membentuk mendakan MERAH BATA jika glukosa hadir.',
          'Ujian Millon atau Biuret mengesan protein (mendakan merah bata dengan Millon dipanaskan / ungu dengan Biuret), manakala ujian emulsi etanol membentuk emulsi putih keruh untuk lemak.',
        ],
        keyTerms: [
          {
            bm: 'Pelawas',
            en: 'Fibre / Roughage',
            meaning: 'Selulosa tumbuhan yang merangsang peristalsis usus bagi mencegah sembelit.',
          },
          {
            bm: 'Penyakit kekurangan zat',
            en: 'Deficiency disease',
            meaning: 'Penyakit akibat kurang vitamin/mineral tertentu, seperti skurvi (kurang vitamin C), riket (vitamin D), goiter (iodin), dan anemia (besi).',
          },
        ],
        examTip:
          'Jangan tertukar warna positif Iodin vs Benedict: Iodin + kanji = Biru tua (tanpa pemanasan), Benedict + glukosa = Mendakan merah bata (WAJIB dipanaskan dalam kukus air).',
      },
      {
        id: 'f2-3-l2',
        title: 'Gizi Seimbang & Nilai Kalori Makanan',
        titleEn: 'Balanced Diet & Calorific Value',
        analogy:
          'Pinggan Sihat Malaysia "Suku-Suku-Separuh" macam susun atur meja makan: suku pinggan nasi (karbohidrat), suku ikan atau ayam (protein), dan separuh pinggan penuh sayur serta buah.',
        points: [
          'Gizi seimbang mengandungi semua 7 kelas makanan dalam kuantiti dan nisbah yang betul mengikut keperluan badan.',
          'Keperluan tenaga seseorang dipengaruhi oleh 6 faktor: umur, jantina, saiz badan, jenis pekerjaan (buruh perlukan lebih tenaga daripada kerani), iklim, dan keadaan kesihatan.',
          'Lemak membekalkan nilai tenaga paling tinggi per gram (~37 kJ/g), diikuti protein dan karbohidrat (~17 kJ/g).',
          'Pengambilan kalori berlebihan secara berterusan menyebabkan obesiti, diabetes, dan penyakit jantung.',
        ],
        keyTerms: [
          {
            bm: 'Gizi seimbang',
            en: 'Balanced diet',
            meaning: 'Pemakanan yang membekalkan semua kelas makanan dalam kadar yang sesuai dengan keperluan tubuh.',
          },
          {
            bm: 'Nilai kalori',
            en: 'Calorific value',
            meaning: 'Jumlah tenaga yang dibebaskan apabila 1 g makanan dioksidakan sepenuhnya (unit kJ/g atau kcal/g).',
          },
        ],
        examTip:
          'Untuk soalan pengiraan jumlah kalori hidangan, darabkan jisim makanan (g) dengan nilai kalori per gramnya (kJ/g), kemudian jumlahkan semua makanan.',
      },
      {
        id: 'f2-3-l3',
        title: 'Pencernaan, Enzim & Penyerapan di Vili',
        titleEn: 'Digestion, Enzymes & Absorption in Villi',
        analogy:
          'Hempedu dari hati bertindak seperti sabun pencuci pinggan yang memecahkan minyak goreng menjadi titisan kecil supaya enzim lipase senang mencernakannya.',
        points: [
          'Pencernaan fizikal memecahkan makanan secara mekanikal (mengunyah di mulut, peristalsis); pencernaan kimia menggunakan enzim untuk menukar molekul kompleks menjadi molekul ringkas.',
          'Hasil akhir pencernaan: Karbohidrat -> Glukosa, Protein -> Asid amino, Lemak -> Asid lemak dan Gliserol.',
          'Penyesuaian vili di usus kecil untuk penyerapan cekap: dinding setebal satu sel, banyak unjuran mikrovilus (luas permukaan besar), dan jaringan kapilari darah serta lakteal yang banyak.',
          'Glukosa dan asid amino diserap ke dalam kapilari darah; asid lemak dan gliserol diserap ke dalam lakteal (sistem limfa).',
        ],
        keyTerms: [
          {
            bm: 'Vili',
            en: 'Villi',
            meaning: 'Unjuran halus pada dinding dalam usus kecil yang meningkatkan luas permukaan untuk penyerapan nutrien.',
          },
          {
            bm: 'Pengemulsian',
            en: 'Emulsification',
            meaning: 'Pemecahan gumpalan lemak besar menjadi titisan lemak halus oleh hempedu untuk mempercepatkan tindakan lipase.',
          },
        ],
        examTip:
          'Ingat: Hempedu BUKAN enzim dan TIDAK mencernakan lemak secara kimia; ia hanya mengemulsikan lemak secara fizikal!',
      },
    ],
    examTraps: [
      {
        trap: 'Menulis bahawa asid hidroklorik di perut mencernakan protein.',
        fix: 'Asid hidroklorik membunuh bakteria dan menyediakan medium berasid; yang mencernakan protein ialah enzim PROTEASE (pepsin).',
      },
      {
        trap: 'Mengatakan lemak diserap ke dalam kapilari darah di vili seperti glukosa.',
        fix: 'Glukosa dan asid amino masuk ke kapilari darah, manakala asid lemak dan gliserol masuk ke LAKTEAL.',
      },
    ],
    mnemonics: [
      {
        title: '7 Kelas Makanan',
        formula: 'KaProLe ViMi PeA',
        meaning: 'Karbohidrat, Protein, Lemak, Vitamin, Mineral, Pelawas, Air.',
      },
      {
        title: 'Enzim & Hasil Akhir',
        formula: 'A-Kan-Glu | Pro-A-Mi | Li-Lem-AsGli',
        meaning: 'Amilase (Kanji -> Glukosa), Protease (Protein -> Asid amino), Lipase (Lemak -> Asid lemak + Gliserol).',
      },
    ],
    questions: [
      {
        id: 'f2-3-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Seorang murid menitiskan larutan iodin ke atas sekeping roti putih dan mendapati warna larutan bertukar menjadi biru tua. Apakah kesimpulan ujian ini?',
        promptEn:
          'A student drops iodine solution onto a slice of white bread and observes it turns dark blue. What is the conclusion of this test?',
        options: [
          'Roti mengandungi glukosa',
          'Roti mengandungi kanji',
          'Roti mengandungi protein',
          'Roti mengandungi lemak',
        ],
        correctIndex: 1,
        hint: 'Larutan iodin digunakan khusus untuk menguji polisakarida dalam nasi dan roti.',
        explanation:
          'Larutan iodin berubah warna daripada perang kekuningan kepada biru tua apabila bertindak balas dengan kanji.',
      },
      {
        id: 'f2-3-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Apakah hasil akhir pencernaan bagi molekul protein di dalam usus kecil?',
        promptEn: 'What is the final digestion product of protein molecules in the small intestine?',
        options: ['Glukosa', 'Maltosa', 'Asid amino', 'Asid lemak dan gliserol'],
        correctIndex: 2,
        hint: 'Protein ialah rantaian panjang unit binaan yang namanya bermula dengan "asid...".',
        explanation:
          'Enzim protease mencernakan protein menjadi polipeptida dan akhirnya menjadi asid amino yang mudah diserap.',
      },
      {
        id: 'f2-3-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap ujian makanan berikut dengan keputusan positif yang diperhatikan di makmal.',
        promptEn: 'Match each food test with the positive result observed in the laboratory.',
        matchingPairs: [
          { left: 'Ujian Benedict + panaskan', right: 'Mendakan merah bata (Glukosa)' },
          { left: 'Ujian Biuret', right: 'Larutan bertukar ungu (Protein)' },
          { left: 'Ujian Emulsi Etanol', right: 'Emulsi putih keruh (Lemak)' },
        ],
        hint: 'Benedict memerlukan haba untuk menghasilkan mendakan merah bata.',
        explanation:
          'Glukosa menghasilkan mendakan merah bata dengan Benedict, protein bertukar ungu dengan reagen Biuret, dan lemak menghasilkan emulsi putih keruh dengan etanol.',
      },
      {
        id: 'f2-3-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Encik Ahmad bekerja sebagai buruh binaan manakala Encik Lim bekerja sebagai kerani di pejabat berhawa dingin. Mengapakah Encik Ahmad memerlukan lebih banyak karbohidrat setiap hari berbanding Encik Lim?',
        promptEn:
          'Mr. Ahmad works as a construction labourer while Mr. Lim works as a clerk in an air-conditioned office. Why does Mr. Ahmad need more carbohydrates daily compared to Mr. Lim?',
        options: [
          'Buruh binaan melakukan kerja fizikal berat yang memerlukan lebih banyak tenaga',
          'Pejabat berhawa dingin membekalkan tenaga haba kepada kerani',
          'Karbohidrat digunakan untuk membina otot lebih pantas daripada protein',
          'Buruh binaan kurang minum air semasa bekerja',
        ],
        correctIndex: 0,
        hint: 'Aktiviti fizikal berat menggunakan kadar respirasi sel yang lebih tinggi.',
        explanation:
          'Kerja fizikal berat memerlukan lebih banyak tenaga, dan karbohidrat ialah sumber tenaga utama dan paling cepat digunakan oleh sel otot.',
      },
      {
        id: 'f2-3-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Puan Aminah menjalani pembedahan membuang pundi hempedu akibat batu karang. Dokternya menasihatkan beliau mengurangkan makanan bergoreng dan berlemak. Terangkan mengapa.',
        promptEn:
          'Madam Aminah underwent surgery to remove her gallbladder due to gallstones. Her doctor advised her to reduce fried and fatty foods. Explain why.',
        keywords: ['hempedu', 'mengemulsikan/memecahkan lemak', 'titisan kecil/luas permukaan', 'lipase/pencernaan lemak perlahan'],
        modelAnswer:
          'Tanpa simpanan hempedu yang cukup daripada pundi hempedu, lemak sukar diemulsikan menjadi titisan kecil. Akibatnya, luas permukaan bagi tindakan enzim lipase berkurang dan pencernaan lemak menjadi perlahan.',
        hint: 'Kaitkan peranan pundi hempedu menyimpan hempedu dengan fungsi mengemulsikan lemak dan enzim lipase.',
        explanation:
          'Hempedu mengemulsikan gumpalan lemak kepada titisan kecil untuk mempercepat tindakan lipase. Tanpanya, lemak sukar dicerna dan boleh menyebabkan ketidakselesaan perut.',
      },
    ],
  },
  {
    id: 'f2-4',
    form: 2,
    number: 4,
    title: 'Kesihatan Manusia',
    titleEn: 'Human Health',
    theme: 'Tema 1: Penyenggaraan dan Kesinambungan Hidup',
    summary:
      'Membezakan penyakit berjangkit dan tidak berjangkit, memahami tiga barisan pertahanan badan, serta membandingkan jenis keimunan aktif dan pasif.',
    bigIdea:
      'Tubuh manusia dilindungi tiga lapisan pertahanan semula jadi dan boleh dilatih melalui vaksin supaya antibodi bertindak pantas apabila diserang patogen.',
    analogyHook:
      'Badan kita macam kubu pertahanan negara: tembok luar ialah kulit (barisan pertama), askar rondaan yang terus menelan penceroboh ialah sel darah putih (barisan kedua), dan pasukan penembak tepat yang kenal musuh spesifik ialah antibodi (barisan ketiga).',
    visualDiagram: {
      type: 'layers',
      title: 'Tiga Barisan Pertahanan Badan Manusia',
      titleEn: 'Three Lines of Human Body Defence',
      subtitle: 'Klik setiap lapisan daripada luar ke dalam untuk melihat mekanisme pertahanan.',
      nodes: [
        {
          id: 'barisan-1',
          label: 'Barisan Pertahanan Pertama',
          labelEn: 'First Line of Defence',
          role: 'Halangan fizikal & kimia (Tidak spesifik)',
          detail:
            'Kulit yang utuh menghalang patogen masuk; peluh, sebum, mukus di trakea, air mata, dan asid hidroklorik perut memerangkap serta membunuh bakteria.',
          example: 'Kulit, membran mukus, asid perut',
          accent: 'f1',
        },
        {
          id: 'barisan-2',
          label: 'Barisan Pertahanan Kedua',
          labelEn: 'Second Line of Defence',
          role: 'Fagositosis (Tidak spesifik)',
          detail:
            'Jika kulit terluka dan patogen masuk ke dalam darah, sel darah putih (fagosit) akan mengepung, menelan, dan mencernakan patogen melalui proses fagositosis.',
          example: 'Nanah pada luka mengandungi fagosit dan bakteria mati',
          accent: 'gold',
        },
        {
          id: 'barisan-3',
          label: 'Barisan Pertahanan Ketiga',
          labelEn: 'Third Line of Defence',
          role: 'Keimunan spesifik oleh Antibodi',
          detail:
            'Sel limfosit menghasilkan antibodi khas untuk melekat dan meneutralkan antigen patogen tertentu serta membentuk sel memori untuk serangan masa depan.',
          example: 'Antibodi khas melawan virus campak atau COVID-19',
          accent: 'primary',
        },
        {
          id: 'keimunan-aktif',
          label: 'Keimunan Aktif',
          labelEn: 'Active Immunity',
          role: 'Badan menghasilkan antibodi sendiri',
          detail:
            'Terhasil secara semula jadi selepas sembuh penyakit atau secara buatan melalui suntikan vaksin (patogen mati/lemah). Perlindungan tahan lama.',
          example: 'Vaksin BCG, Hepatitis B, MMR',
          accent: 'f2',
        },
        {
          id: 'keimunan-pasif',
          label: 'Keimunan Pasif',
          labelEn: 'Passive Immunity',
          role: 'Menerima antibodi siap dari luar',
          detail:
            'Semula jadi melalui susu ibu/plasenta atau buatan melalui suntikan antiserum (contoh bisa ular/tetanus). Bertindak serta-merta tetapi sementara sahaja.',
          example: 'Susu ibu (kolostrum) dan suntikan antiserum',
          accent: 'danger',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-4-l1',
        title: 'Penyakit Berjangkit & Penyakit Tidak Berjangkit',
        titleEn: 'Infectious & Non-infectious Diseases',
        analogy:
          'Penyakit berjangkit macam api yang boleh melompat dari rumah ke rumah melalui angin atau nyamuk; penyakit tidak berjangkit pula berpunca daripada kerosakan dalaman rumah itu sendiri.',
        points: [
          'Penyakit berjangkit disebabkan oleh patogen (bakteria, virus, kulat, protozoa) dan boleh merebak melalui 4 cara: udara (TB, selesema), air (kolera/taun, kepialu), sentuhan (kurap, panau), dan vektor.',
          'Vektor ialah haiwan pembawa patogen: nyamuk Aedes betina membawa virus denggi dan Zika; nyamuk Anopheles membawa protozoa malaria; lalat rumah membawa bakteria taun.',
          'Penyakit tidak berjangkit tidak berpindah daripada individu ke individu, contohnya hipertensi, diabetes, kanser, asma, dan penyakit kardiovaskular.',
          'Cara memutuskan rantaian vektor nyamuk: hapuskan tempat pembiakan air bertakung, masukkan ubat pembunuh jentik-jentik (Abate), dan pasang jaring nyamuk.',
        ],
        keyTerms: [
          {
            bm: 'Patogen',
            en: 'Pathogen',
            meaning: 'Mikroorganisma berbahaya seperti virus, bakteria, kulat, atau protozoa yang menyebabkan penyakit.',
          },
          {
            bm: 'Vektor',
            en: 'Vector',
            meaning: 'Organisma (biasanya serangga seperti nyamuk atau lalat) yang memindahkan patogen dari satu perumah ke perumah lain.',
          },
        ],
        examTip:
          'Jika soalan meminta cara mencegah penyakit bawaan air (kolera/taun), tulis: minum air yang dididihkan, basuh tangan dengan sabun, dan bina tandas sempurna.',
      },
      {
        id: 'f2-4-l2',
        title: 'Tiga Barisan Pertahanan Badan',
        titleEn: 'Three Lines of Body Defence',
        analogy:
          'Fagositosis macam permainan Pac-Man: sel darah putih mengejar dan menelan bakteria yang menyusup masuk melalui luka kecil.',
        points: [
          'Barisan pertama (fizikal & kimia): kulit menghalang kemasukan patogen; membran mukus dan silia di salur pernafasan memerangkap habuk dan mikroorganisma; asid hidroklorik di perut membunuh bakteria dalam makanan.',
          'Barisan kedua: sel darah putih (fagosit) bergerak ke tapak jangkitan dan menjalankan fagositosis untuk memusnahkan patogen tanpa mengira jenis.',
          'Barisan ketiga: tindak balas imun spesifik di mana badan mengenal pasti antigen (bahan asing) lalu menghasilkan antibodi yang sepadan seperti kunci dan mangga.',
          'Setiap antibodi hanya berkesan terhadap satu jenis antigen tertentu.',
        ],
        keyTerms: [
          {
            bm: 'Fagositosis',
            en: 'Phagocytosis',
            meaning: 'Proses sel darah putih menelan dan mencernakan patogen.',
          },
          {
            bm: 'Antigen & Antibodi',
            en: 'Antigen & Antibody',
            meaning: 'Antigen ialah bahan asing pada patogen yang merangsang badan menghasilkan protein pelindung iaitu antibodi.',
          },
        ],
        examTip:
          'Bezakan dua istilah serupa: ANTIGEN datang dari luar (musuh/patogen), manakala ANTIBODI dihasilkan oleh badan kita sendiri (tentera pelindung).',
      },
      {
        id: 'f2-4-l3',
        title: 'Keimunan Aktif & Keimunan Pasif',
        titleEn: 'Active Immunity & Passive Immunity',
        analogy:
          'Keimunan aktif macam belajar memasak sendiri: lambat sikit siap tetapi boleh masak seumur hidup. Keimunan pasif macam beli makanan bungkus: terus kenyang serta-merta tetapi cepat habis.',
        points: [
          'Keimunan aktif: badan dirangsang untuk menghasilkan antibodi sendiri (tahan lama). Semula jadi apabila sembuh daripada penyakit (contoh cacar air); buatan melalui suntikan vaksin (dos penggalak menaikkan aras antibodi melebihi aras keimunan).',
          'Keimunan pasif: badan menerima antibodi siap dari luar (bertindak serta-merta tetapi sementara). Semula jadi dari ibu kepada bayi melalui plasenta dan susu ibu; buatan melalui suntikan antiserum (rawatan kecemasan bisa ular atau kancing gigi).',
          'Graf keimunan aktif buatan menunjukkan kenaikan perlahan selepas suntikan pertama dan lonjakan tinggi selepas suntikan kedua (dos penggalak).',
          'Graf keimunan pasif buatan melonjak terus di atas aras keimunan selepas suntikan dan menurun secara beransur-ansur.',
        ],
        keyTerms: [
          {
            bm: 'Vaksin',
            en: 'Vaccine',
            meaning: 'Ampaian patogen yang telah dilemahkan atau dimatikan untuk merangsang penghasilan antibodi.',
          },
          {
            bm: 'Antiserum',
            en: 'Antiserum',
            meaning: 'Serum darah yang mengandungi antibodi siap bagi memberi keimunan pasif buatan serta-merta.',
          },
        ],
        examTip:
          'Lihat graf keimunan dalam soalan: jika aras antibodi naik perlahan dan perlu suntikan kedua untuk kekal tinggi, itu VAKSIN (aktif buatan). Jika terus mencanak ke atas dari hari pertama, itu ANTISERUM (pasif buatan).',
      },
    ],
    examTraps: [
      {
        trap: 'Menganggap vaksin terus membekalkan antibodi siap ke dalam badan.',
        fix: 'Vaksin mengandungi patogen lemah/mati (antigen) yang merangsang badan menghasilkan antibodi sendiri.',
      },
      {
        trap: 'Menulis nyamuk Aedes sebagai patogen demam denggi.',
        fix: 'Nyamuk Aedes ialah VEKTOR (pembawa), manakala patogen yang menyebabkan demam denggi ialah virus denggi.',
      },
    ],
    mnemonics: [
      {
        title: 'Bezakan Vaksin vs Antiserum',
        formula: 'Vaksin = Aktif (Antigen lemah, Tahan lama) | Antiserum = Pasif (Antibodi siap, Segera tapi Sementara)',
        meaning: 'Ingat huruf S: Antiserum mengandungi antibodi Siap, bertindak Serta-merta, dan tahan Sementara.',
      },
    ],
    questions: [
      {
        id: 'f2-4-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Antara berikut, penyakit manakah yang merupakan penyakit TIDAK berjangkit?',
        promptEn: 'Which of the following is a NON-infectious disease?',
        options: ['Tuberkulosis (TB)', 'Demam denggi', 'Diabetes (kencing manis)', 'Taun (kolera)'],
        correctIndex: 2,
        hint: 'Pilih penyakit yang berpunca daripada gaya hidup atau faktor keturunan, bukan patogen.',
        explanation:
          'Diabetes ialah penyakit tidak berjangkit yang berkaitan dengan kekurangan atau kerintangan insulin, manakala TB, denggi, dan taun disebabkan oleh patogen.',
      },
      {
        id: 'f2-4-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Apakah proses yang dijalankan oleh sel darah putih pada barisan pertahanan kedua untuk menelan dan memusnahkan bakteria?',
        promptEn:
          'What process is carried out by white blood cells in the second line of defence to engulf and destroy bacteria?',
        options: ['Respirasi', 'Fagositosis', 'Pengemulsian', 'Pemvaksinan'],
        correctIndex: 1,
        hint: 'Sel darah putih yang melakukannya dikenali sebagai fagosit.',
        explanation:
          'Fagositosis ialah proses sel darah putih (fagosit) mengepung, menelan, dan mencernakan patogen.',
      },
      {
        id: 'f2-4-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan jenis keimunan berikut dengan contoh yang tepat.',
        promptEn: 'Match each type of immunity with its accurate example.',
        matchingPairs: [
          { left: 'Keimunan aktif buatan', right: 'Suntikan vaksin polio kepada kanak-kanak' },
          { left: 'Keimunan pasif semula jadi', right: 'Bayi mendapat antibodi melalui susu ibu' },
          { left: 'Keimunan pasif buatan', right: 'Suntikan antiserum kepada mangsa patukan ular' },
        ],
        hint: 'Vaksin merangsang antibodi sendiri; susu ibu dan antiserum memberi antibodi siap.',
        explanation:
          'Vaksin ialah aktif buatan, susu ibu ialah pasif semula jadi, dan suntikan antiserum kecemasan ialah pasif buatan.',
      },
      {
        id: 'f2-4-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Mengapakah seorang bayi perlu menerima suntikan dos kedua (dos penggalak) bagi sesetengah jenis vaksin selepas beberapa bulan?',
        promptEn:
          'Why does a baby need to receive a second dose (booster dose) of certain vaccines after several months?',
        options: [
          'Untuk membuang antibodi lama yang telah rosak',
          'Untuk merangsang penghasilan antibodi melebihi aras keimunan agar perlindungan tahan lama',
          'Kerana vaksin pertama mengandungi antiserum yang cepat habis dalam sehari',
          'Untuk menggantikan barisan pertahanan kulit bayi',
        ],
        correctIndex: 1,
        hint: 'Suntikan pertama mungkin belum cukup menaikkan kepekatan antibodi melebihi garis aras keimunan.',
        explanation:
          'Dos penggalak merangsang sel memori menghasilkan antibodi dengan lebih banyak dan pantas supaya kepekatan antibodi melebihi aras keimunan untuk jangka masa panjang.',
      },
      {
        id: 'f2-4-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Selepas banjir melanda sebuah kampung, beberapa penduduk mengalami cirit-birit teruk akibat penyakit kolera (taun). Nyatakan cara jangkitan penyakit ini dan dua langkah pencegahan segera.',
        promptEn:
          'After a flood hit a village, several residents suffered severe diarrhoea due to cholera. State how this disease spreads and two immediate preventive steps.',
        keywords: ['air tercemar/makanan tercemar', 'didihkan air/masak air', 'basuh tangan/kebersihan'],
        modelAnswer:
          'Kolera merebak melalui air dan makanan yang tercemar dengan bakteria. Penduduk perlu mendidihkan air minuman sebelum diminum serta menjaga kebersihan dengan membasuh tangan menggunakan sabun.',
        hint: 'Kolera ialah penyakit bawaan air. Apakah tindakan selamat untuk air minuman dan kebersihan diri?',
        explanation:
          'Bakteria kolera membiak dalam air tercemar; mendidihkan air membunuh patogen dan amalan basuh tangan memutuskan jangkitan.',
      },
    ],
  },
  {
    id: 'f2-5',
    form: 2,
    number: 5,
    title: 'Air dan Larutan',
    titleEn: 'Water and Solutions',
    theme: 'Tema 2: Penerokaan Unsur dalam Alam',
    summary:
      'Mempelajari sifat fizik air tulen, faktor penyejatan, perbezaan larutan dan ampaian serta keterlarutan, hingga proses pembersihan dan bekalan air bersih ke rumah.',
    bigIdea:
      'Air ialah pelarut semesta yang unik; memahami penyejatan, keterlarutan, dan loji rawatan air membolehkan kita menghasilkan air bersih yang selamat diminum.',
    analogyHook:
      'Membancuh teh tarik di kedai mamak menunjukkan rahsia larutan: gula cepat larut dalam air panas apabila dikacau laju dan menggunakan gula halus berbanding gula batu besar.',
    visualDiagram: {
      type: 'flow',
      title: 'Peringkat Utama Loji Rawatan Air Bersih',
      titleEn: 'Main Stages of a Water Treatment Plant',
      subtitle: 'Klik setiap tangki pemprosesan daripada air sungai hingga sampai ke paip rumah.',
      nodes: [
        {
          id: 'penapisan',
          label: '1. Penapisan & Pengoksidaan',
          labelEn: 'Screening & Oxidation',
          role: 'Buang sampah kasar & bau',
          detail:
            'Jaring logam menapis daun, ranting, dan plastik. Air dipancutkan ke udara (pengoksidaan) untuk melarutkan oksigen bagi menghilangkan bau dan rasa kurang enak.',
          example: 'Air sungai masuk melalui skrin besi',
          accent: 'f1',
        },
        {
          id: 'penggumpalan',
          label: '2. Penggumpalan',
          labelEn: 'Coagulation',
          role: 'Guna alum & kapur mati',
          detail:
            'Alum (aluminium sulfat) ditambah supaya zarah lumpur halus bergumpal menjadi ketulan besar. Kapur mati (kalsium hidroksida) mengurangkan keasidan air.',
          example: 'Alum = menggumpal; Kapur mati = meneutralkan asid',
          accent: 'gold',
        },
        {
          id: 'pengenapan',
          label: '3. Pengenapan',
          labelEn: 'Sedimentation',
          role: 'Enap lumpur ke dasar tangki',
          detail:
            'Air dibiarkan mengalir perlahan supaya gumpalan lumpur yang berat tenggelam ke dasar tangki sebagai enap cemar.',
          example: 'Air bahagian atas menjadi semakin jernih',
          accent: 'primary',
        },
        {
          id: 'penurasan',
          label: '4. Penurasan',
          labelEn: 'Filtration',
          role: 'Lapisan pasir & batu kerikil',
          detail:
            'Air melalui lapisan pasir halus, pasir kasar, dan batu kerikil untuk menyingkirkan zarah pepejal terampai yang masih tertinggal.',
          example: 'Air jernih tetapi masih ada bakteria halus',
          accent: 'f2',
        },
        {
          id: 'pengklorinan',
          label: '5. Pengklorinan & Pemfluoridaan',
          labelEn: 'Chlorination & Fluoridation',
          role: 'Bunuh mikroorganisma & cegah kerosakan gigi',
          detail:
            'Gas klorin ditambah untuk membunuh bakteria dan patogen. Natrium fluorida ditambah pada kadar selamat untuk menguatkan gigi penduduk.',
          example: 'Air selamat dihantar ke tangki simpanan rumah',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-5-l1',
        title: 'Sifat Fizik Air, Elektrolisis & Penyejatan',
        titleEn: 'Physical Properties of Water, Electrolysis & Evaporation',
        analogy:
          'Menjemur baju di ampaian cepat kering pada hari panas, berangin, kering, dan baju direntangkan luas - sama tepat dengan 4 faktor penyejatan air.',
        points: [
          'Sifat air tulen pada tekanan piawai: tiada warna/bau/rasa, takat beku 0°C, takat didih 100°C, ketumpatan 1.0 g/cm³ pada 4°C, dan penebat haba serta elektrik yang baik.',
          'Penambahan garam/bendasing MENINGKATKAN takat didih (>100°C) dan MENURUNKAN takat beku (<0°C).',
          'Elektrolisis air menguraikan molekul H2O kepada gas Hidrogen (di katod, 2 bahagian, uji dengan kayu uji menyala menghasilkan bunyi "pop") dan gas Oksigen (di anod, 1 bahagian, menyalakan kayu uji berbara).',
          'Kadar penyejatan meningkat apabila: kelembapan udara rendah, suhu sekeliling tinggi, luas permukaan terdedah besar, dan pergerakan udara (angin) laju.',
        ],
        keyTerms: [
          {
            bm: 'Penyejatan',
            en: 'Evaporation',
            meaning: 'Proses cecair bertukar menjadi gas pada sebarang suhu di bawah takat didih dan hanya berlaku di permukaan cecair.',
          },
          {
            bm: 'Elektrolisis air',
            en: 'Electrolysis of water',
            meaning: 'Penguraian sebatian air (H2O) kepada unsur hidrogen dan oksigen menggunakan arus elektrik.',
          },
        ],
        examTip:
          'Ingat nisbah gas elektrolisis air H2O: Hidrogen ada angka 2 jadi isi padunya DUA KALI GANDA isi padu Oksigen, dan terkumpul di KATOD.',
      },
      {
        id: 'f2-5-l2',
        title: 'Larutan, Ampaian & Keterlarutan',
        titleEn: 'Solutions, Suspensions & Solubility',
        analogy:
          'Air sirap ialah larutan kerana gula larut sekata dan cahaya tembus terus; air milo atau air lumpur pula ampaian kerana ada serbuk terapung dan mendak di bawah jika dibiarkan.',
        points: [
          'Larutan ialah campuran jernih yang terhasil apabila zat terlarut (contoh: gula) melarut sekata dalam pelarut (contoh: air); cahaya boleh menembusinya dan tidak meninggalkan sisa pada kertas turas.',
          'Larutan cair (sedikit zat terlarut), larutan pekat (banyak zat terlarut), larutan tepu (kuantiti maksimum zat terlarut pada suhu tertentu; baki tidak lagi larut).',
          'Ampaian ialah campuran keruh mengandungi zarah pepejal tidak larut yang mendak ke dasar apabila dibiarkan dan boleh diasingkan melalui penurasan.',
          'Kadar keterlarutan meningkat apabila suhu pelarut tinggi, dikacau lebih laju, dan saiz zat terlarut lebih kecil (halus). Pelarut bukan air (organik) seperti alkohol, aseton, dan turpentin melarutkan cat, minyak, dan dakwat.',
        ],
        keyTerms: [
          {
            bm: 'Larutan tepu',
            en: 'Saturated solution',
            meaning: 'Larutan yang mengandungi jumlah maksimum zat terlarut pada suatu suhu dan tidak dapat melarutkan zat tambahan lagi.',
          },
          {
            bm: 'Ampaian',
            en: 'Suspension',
            meaning: 'Campuran cecair dan zarah pepejal tidak terlarut yang kelihatan keruh dan boleh dituras.',
          },
        ],
        examTip:
          'Dalam ujian amalan KPS, memanaskan air atau mengacau menaikkan KADAR keterlarutan (kelajuan larut), manakala saiz serbuk halus menambah luas permukaan sentuhan.',
      },
      {
        id: 'f2-5-l3',
        title: 'Kaedah Pembersihan Air & Rawatan Air',
        titleEn: 'Water Purification & Water Treatment',
        analogy:
          'Penurasan macam penapis teh tarik (asingkan hampas daun teh tapi kuman masih lepas), manakala penyulingan pula mengewapkan air dan menyejukkannya balik sehingga 100% tulen.',
        points: [
          'Empat kaedah pembersihan air di makmal: Penurasan (singkir pepejal terampai, mikroorganisma kekal), Pendidihan (bunuh mikroorganisma, zarah terampai kekal), Pengklorinan (bunuh kuman), dan Penyulingan (singkir kedua-dua bendasing terlarut/terampai serta mikroorganisma).',
          'Air suling ialah air tulen yang sesuai untuk bateri kereta dan penyediaan ubat, tetapi tiada mineral terlarut.',
          'Dalam loji rawatan air, alum menggumpalkan lumpur manakala kapur mati mengurangkan keasidan air.',
          'Langkah akhir ialah pengklorinan (membunuh kuman) dan pemfluoridaan (mengurangkan pereputan gigi).',
        ],
        keyTerms: [
          {
            bm: 'Penyulingan',
            en: 'Distillation',
            meaning: 'Proses pendidihan diikuti kondensasi wap air untuk menghasilkan air tulen bebas bendasing dan kuman.',
          },
          {
            bm: 'Alum & Kapur mati',
            en: 'Alum & Slaked lime',
            meaning: 'Bahan kimia loji air: alum menggumpal zarah lumpur dan kapur mati meneutralkan keasidan air.',
          },
        ],
        examTip:
          'Soalan kerap tanya: Kaedah manakah menghasilkan air tulen daripada air laut masin? Jawapannya PENYULINGAN (kerana garam terlarut dan mikroorganisma kedua-duanya ditinggalkan).',
      },
    ],
    examTraps: [
      {
        trap: 'Menyangka penurasan menghasilkan air yang selamat diminum terus tanpa dididihkan.',
        fix: 'Penurasan hanya menyingkirkan pepejal terampai kasar seperti pasir; bakteria dan garam terlarut masih boleh menembusi kertas turas.',
      },
      {
        trap: 'Menukar peranan alum dan kapur mati dalam loji rawatan air.',
        fix: 'Alum (aluminium sulfat) = menggumpal lumpur; Kapur mati (kalsium hidroksida) = mengurangkan keasidan air.',
      },
    ],
    mnemonics: [
      {
        title: '4 Faktor Penyejatan',
        formula: 'Ke-Su-Lu-Pe',
        meaning: 'Kelembapan udara, Suhu persekitaran, Luas permukaan terdedah, Pergerakan udara (angin).',
      },
      {
        title: 'Urutan Loji Rawatan Air',
        formula: 'Ta-Ok-Gum-En-Tu-Klo',
        meaning: 'penaPisan, pengOksidaan, pengGumpalan, pengEnapan, penuRasan, pengKlorinan.',
      },
    ],
    questions: [
      {
        id: 'f2-5-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Dalam proses elektrolisis air suling bercampur sedikit asid sulfurik cair, apakah gas yang terkumpul di katod (terminal negatif) dengan isi padu dua kali ganda berbanding anod?',
        promptEn:
          'In the electrolysis of distilled water mixed with dilute sulphuric acid, which gas collects at the cathode with twice the volume of the anode?',
        options: ['Gas oksigen', 'Gas hidrogen', 'Gas nitrogen', 'Gas karbon dioksida'],
        correctIndex: 1,
        hint: 'Formula air ialah H2O: ada dua bahagian H bagi setiap satu bahagian O.',
        explanation:
          'Molekul air (H2O) terurai menghasilkan gas hidrogen di katod dan gas oksigen di anod pada nisbah isi padu 2 : 1.',
      },
      {
        id: 'f2-5-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Antara berikut, pelarut bukan air manakah yang paling sesuai digunakan untuk membersihkan kotoran cat minyak pada berus lukisan?',
        promptEn:
          'Which of the following non-aqueous solvents is most suitable for removing oil paint stains from a paintbrush?',
        options: ['Air suling', 'Turpentin', 'Cuka', 'Larutan garam'],
        correctIndex: 1,
        hint: 'Cat minyak tidak larut dalam air, ia memerlukan pelarut organik khas untuk cat.',
        explanation:
          'Turpentin ialah pelarut organik yang boleh melarutkan cat minyak dan varnis, manakala air tidak dapat melarutkan cat minyak.',
      },
      {
        id: 'f2-5-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan bahan kimia yang ditambah di loji rawatan air dengan fungsi tepatnya.',
        promptEn: 'Match the chemicals added at a water treatment plant with their exact functions.',
        matchingPairs: [
          { left: 'Alum (Aluminium sulfat)', right: 'Menggumpal zarah lumpur halus' },
          { left: 'Kapur mati (Kalsium hidroksida)', right: 'Mengurangkan keasidan air' },
          { left: 'Klorin', right: 'Membunuh bakteria dan mikroorganisma' },
        ],
        hint: 'Kapur bersifat alkali untuk meneutralkan asid, manakala klorin bersifat pembasmi kuman.',
        explanation:
          'Alum menggumpalkan zarah terampai, kapur mati melaraskan pH air yang berasid, dan klorin membunuh mikroorganisma berbahaya.',
      },
      {
        id: 'f2-5-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Air laut masin tidak boleh diminum secara terus. Kaedah pembersihan air manakah yang dapat menghasilkan air tawar tulen daripada air laut?',
        promptEn:
          'Salty seawater cannot be drunk directly. Which water purification method can produce pure fresh water from seawater?',
        options: ['Penurasan', 'Pengklorinan', 'Penyulingan', 'Pengenapan'],
        correctIndex: 2,
        hint: 'Kaedah ini memanaskan air menjadi wap dan menyejukkan wap air tersebut meninggalkan garam.',
        explanation:
          'Penyulingan mendidihkan air laut menjadi wap air tulen lalu mengkondensasikannya semula menjadi air suling yang bebas garam terlarut dan kuman.',
      },
      {
        id: 'f2-5-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang ibu mendapati pakaian yang dijemur di dalam rumah yang tertutup lambat kering berbanding yang dijemur di halaman rumah yang berangin dan panas. Terangkan dua sebab perbezaan kadar penyejatan ini.',
        promptEn:
          'A mother notices that clothes hung inside a closed house dry slower than those hung in a windy and sunny yard. Explain two reasons for this difference in evaporation rate.',
        keywords: ['suhu tinggi/haba matahari', 'pergerakan udara/angin', 'kelembapan udara rendah'],
        modelAnswer:
          'Di halaman rumah, suhu persekitaran yang lebih tinggi membekalkan lebih banyak tenaga kepada molekul air untuk terlepas ke udara, dan pergerakan angin yang laju membawa wap air pergi dengan cepat sambil merendahkan kelembapan udara.',
        hint: 'Gunakan faktor penyejatan: suhu tinggi, pergerakan udara (angin), dan kelembapan udara.',
        explanation:
          'Suhu tinggi, angin yang bertiup, dan kelembapan udara lebih rendah di luar rumah meningkatkan kadar penyejatan air daripada pakaian.',
      },
    ],
  },
  {
    id: 'f2-6',
    form: 2,
    number: 6,
    title: 'Asid dan Alkali',
    titleEn: 'Acid and Alkali',
    theme: 'Tema 2: Penerokaan Unsur dalam Alam',
    summary:
      'Meneroka sifat asid dan alkali, skala pH daripada 0 hingga 14, penunjuk asid-alkali, serta tindak balas peneutralan dalam makmal dan kehidupan harian.',
    bigIdea:
      'Asid dan alkali hanya menunjukkan sifatnya apabila dilarutkan dalam air, dan apabila dicampur dalam nisbah tepat ia saling meneutralkan membentuk garam dan air.',
    analogyHook:
      'Asid dan alkali macam dua pasukan yang bertentangan sifat: jus limau yang masam (asid) dan ubat gigi yang pahit licin (alkali). Bila dicampur pada sukatan tepat, kedua-duanya berdamai menjadi bahan neutral!',
    labId: 'ph-lab',
    visualDiagram: {
      type: 'scale',
      title: 'Skala pH & Bahan Harian (0 hingga 14)',
      titleEn: 'pH Scale & Everyday Substances (0 to 14)',
      subtitle: 'Klik mana-mana julat pH untuk melihat sifat, warna penunjuk, dan contoh harian.',
      nodes: [
        {
          id: 'asid-kuat',
          label: 'pH 0 - 3 (Asid Kuat)',
          labelEn: 'pH 0 - 3 (Strong Acid)',
          role: 'Sangat masam & mengakis',
          detail:
            'Menukarkan kertas litmus biru kepada merah, penunjuk universal menjadi merah atau jingga. Bertindak balas cergas dengan logam menghasilkan gas hidrogen.',
          example: 'Asid hidroklorik, asid bateri kereta, jus lemon (pH ~2)',
          accent: 'danger',
        },
        {
          id: 'asid-lemah',
          label: 'pH 4 - 6 (Asid Lemah)',
          labelEn: 'pH 4 - 6 (Weak Acid)',
          role: 'Masam ringan',
          detail:
            'Menukarkan kertas litmus biru ke merah dan penunjuk universal menjadi kuning. Selamat dalam makanan harian.',
          example: 'Cuka makanan, air kopi, air hujan, susu segar (pH ~6)',
          accent: 'gold',
        },
        {
          id: 'neutral',
          label: 'pH 7 (Neutral)',
          labelEn: 'pH 7 (Neutral)',
          role: 'Bukan asid dan bukan alkali',
          detail:
            'Tidak mengubah warna kertas litmus merah mahupun biru. Penunjuk universal berwarna hijau.',
          example: 'Air tulen (air suling), larutan garam biasa, larutan gula',
          accent: 'f1',
        },
        {
          id: 'alkali-lemah',
          label: 'pH 8 - 10 (Alkali Lemah)',
          labelEn: 'pH 8 - 10 (Weak Alkali)',
          role: 'Pahit & berasa licin',
          detail:
            'Menukarkan kertas litmus merah kepada biru dan penunjuk universal menjadi biru kehijauan atau biru.',
          example: 'Ubat gigi, serbuk penaik (soda bikarbonat), susu magnesia',
          accent: 'primary',
        },
        {
          id: 'alkali-kuat',
          label: 'pH 11 - 14 (Alkali Kuat)',
          labelEn: 'pH 11 - 14 (Strong Alkali)',
          role: 'Sangat mengakis & licin',
          detail:
            'Menukarkan kertas litmus merah ke biru dan penunjuk universal menjadi ungu tua. Fenolftalein bertukar menjadi merah jambu.',
          example: 'Natrium hidroksida, peluntur pakaian, pencuci longkang',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-6-l1',
        title: 'Sifat Asid, Alkali & Peranan Air',
        titleEn: 'Properties of Acids, Alkalis & Role of Water',
        analogy:
          'Serbuk asid sitrik kering ibarat biji kopi yang belum dibancuh: baunya belum keluar. Hanya apabila air ditambah, barulah sifat asid atau alkali menjadi aktif dan dapat mengion.',
        points: [
          'Sifat asid: berasa masam, mengakis jika pekat, pH kurang daripada 7, menukarkan kertas litmus biru menjadi merah, dan bertindak balas dengan logam reaktif (zink, magnesium) membebaskan gas hidrogen.',
          'Sifat alkali: berasa pahit dan licin seperti sabun, mengakis jika pekat, pH lebih daripada 7, dan menukarkan kertas litmus merah menjadi biru.',
          'Bahan asid kering (contoh: hablur asid oksalik) dan alkali kering (contoh: pelet natrium hidroksida kering) TIDAK menukarkan warna kertas litmus kering.',
          'Kehadiran air wajib supaya asid menghasilkan ion hidrogen (H+) dan alkali menghasilkan ion hidroksida (OH-) untuk menunjukkan sifat masing-masing.',
        ],
        keyTerms: [
          {
            bm: 'Asid',
            en: 'Acid',
            meaning: 'Bahan kimia dengan pH < 7 yang menukarkan litmus biru ke merah apabila air hadir.',
          },
          {
            bm: 'Alkali',
            en: 'Alkali',
            meaning: 'Bes yang larut dalam air dengan pH > 7, berasa licin, dan menukarkan litmus merah ke biru.',
          },
        ],
        examTip:
          'Soalan KPS popular: Mengapakah asid etanoik glasial (kontang) tidak menukarkan kertas litmus biru kering? Jawapan: Tiada kehadiran air untuk mengionkan asid!',
      },
      {
        id: 'f2-6-l2',
        title: 'Skala pH & Pelbagai Penunjuk',
        titleEn: 'The pH Scale & Various Indicators',
        analogy:
          'Kertas litmus cuma beri jawapan "Asid atau Alkali" (macam lampu isyarat merah-biru), manakala Penunjuk Universal dan meter pH menunjukkan kekuatan asid/alkali dengan tepat dari 0 sampai 14.',
        points: [
          'Skala pH 0 hingga 14: pH < 7 (asid, semakin kecil nombor semakin kuat asid), pH = 7 (neutral), pH > 7 (alkali, semakin besar nombor semakin kuat alkali).',
          'Penunjuk Universal bertukar warna mengikut spektrum pelangi: Merah/Jingga/Kuning (asid) -> Hijau (neutral) -> Biru/Ungu (alkali).',
          'Fenolftalein: tidak berwarna dalam asid dan neutral, tetapi bertukar menjadi MERAH JAMBU (pink) dalam alkali.',
          'Metil jingga: berwarna merah dalam asid, dan kuning dalam neutral serta alkali.',
        ],
        keyTerms: [
          {
            bm: 'Skala pH',
            en: 'pH scale',
            meaning: 'Skala bernombor 0 hingga 14 untuk mengukur keasidan dan kealkalian sesuatu larutan akueus.',
          },
          {
            bm: 'Penunjuk',
            en: 'Indicator',
            meaning: 'Bahan pewarna yang bertukar warna secara spesifik apabila dimasukkan ke dalam larutan asid atau alkali.',
          },
        ],
        examTip:
          'Uji bahan tanpa merasanya! Sentiasa gunakan kertas litmus, penunjuk universal, atau meter pH kerana asid dan alkali pekat boleh melecurkan lidah.',
      },
      {
        id: 'f2-6-l3',
        title: 'Tindak Balas Peneutralan & Aplikasi Harian',
        titleEn: 'Neutralisation & Daily Applications',
        analogy:
          'Jika perut meragam sebab terlalu banyak asid gastrik, kita telan ubat antasid (alkali lemah) supaya asid perut dineutralkan menjadi tenang seperti pH 7.',
        points: [
          'Peneutralan ialah tindak balas kimia antara asid dan alkali untuk menghasilkan GARAM dan AIR: Asid + Alkali -> Garam + Air (pH menjadi 7 pada takat akhir).',
          'Dalam makmal, kaedah pentitratan menggunakan buret dan penunjuk fenolftalein: titik tepat apabila warna merah jambu larutan alkali bertukar tidak berwarna dipanggil takat akhir.',
          'Contoh persamaan perkataan: Asid hidroklorik + Natrium hidroksida -> Natrium klorida + Air.',
          'Aplikasi harian: ubat gigi (alkali) meneutralkan asid mulut; kapur tohor (alkali) meneutralkan tanah berasid; syampu berasid lembut diikuti perapi; cuka (asid) merawat sengatan tebuan (alkali); losen kalamina/soda bikarbonat (alkali) merawat sengatan lebah (asid).',
        ],
        keyTerms: [
          {
            bm: 'Peneutralan',
            en: 'Neutralisation',
            meaning: 'Tindak balas antara asid dengan alkali yang menghasilkan garam dan air yang bersifat neutral.',
          },
          {
            bm: 'Pentitratan',
            en: 'Titration',
            meaning: 'Teknik makmal menambah asid dari buret ke dalam alkali dalam kelalang kon sehingga mencapai takat neutral.',
          },
        ],
        examTip:
          'Ingat nama garam yang terbentuk: asid hidroklorik hasilkan garam "...klorida", asid sulfurik hasilkan "...sulfat", asid nitrik hasilkan "...nitrat".',
      },
    ],
    examTraps: [
      {
        trap: 'Tertukar rawatan sengatan lebah dan sengatan tebuan.',
        fix: 'Lebah = Asid (rawat dengan alkali seperti serbuk penaik/ubat gigi). Tebuan = Alkali (rawat dengan asid lemah seperti cuka).',
      },
      {
        trap: 'Menyangka logam zink bertindak balas dengan asid membebaskan gas oksigen.',
        fix: 'Logam reaktif + Asid membebaskan gas HIDROGEN (diuji dengan kayu uji menyala berbunyi "pop"), bukan oksigen.',
      },
    ],
    mnemonics: [
      {
        title: 'Warna Kertas Litmus',
        formula: 'A-Bi-Me | Al-Me-Bi',
        meaning: 'Asid menukar kertas litmus Biru kepada Merah; Alkali menukar Merah kepada Biru.',
      },
      {
        title: 'Sengatan Lebah vs Tebuan',
        formula: 'Le-As (Lebah Asid) | Te-Al (Tebuan Alkali)',
        meaning: 'Sengatan lebah berasid dirawat dengan alkali; sengatan tebuan beralkali dirawat dengan asid.',
      },
    ],
    questions: [
      {
        id: 'f2-6-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Larutan pencuci X berasa licin pada jari dan menukarkan kertas litmus merah kepada biru. Apakah julat nilai pH yang paling mungkin bagi larutan X?',
        promptEn:
          'Cleaning solution X feels slippery and turns red litmus paper blue. What is the most likely pH range of solution X?',
        options: ['pH 1 hingga 3', 'pH 4 hingga 6', 'pH 7', 'pH 9 hingga 12'],
        correctIndex: 3,
        hint: 'Litmus Merah kepada Biru dan rasa licin ialah sifat alkali.',
        explanation:
          'Larutan X bersifat alkali kerana menukarkan litmus merah kepada biru dan berasa licin, maka nilai pHnya mesti melebihi 7.',
      },
      {
        id: 'f2-6-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Apakah hasil yang terbentuk apabila asid sulfurik bertindak balas lengkap dengan kalium hidroksida dalam proses peneutralan?',
        promptEn:
          'What products are formed when sulphuric acid reacts completely with potassium hydroxide in neutralisation?',
        options: [
          'Kalium sulfat dan air',
          'Kalium klorida dan gas hidrogen',
          'Kalium nitrat dan oksigen',
          'Air dan karbon dioksida',
        ],
        correctIndex: 0,
        hint: 'Asid + Alkali menghasilkan Garam + Air; asid sulfurik membentuk garam sulfat.',
        explanation:
          'Peneutralan asid sulfurik dengan kalium hidroksida menghasilkan garam kalium sulfat dan air.',
      },
      {
        id: 'f2-6-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan aplikasi peneutralan harian berikut dengan tujuan yang betul.',
        promptEn: 'Match each daily application of neutralisation with its correct purpose.',
        matchingPairs: [
          { left: 'Ubat gigi beralkali', right: 'Meneutralkan asid yang dihasilkan bakteria mulut' },
          { left: 'Susu magnesia (Antasid)', right: 'Meneutralkan asid hidroklorik berlebihan di perut' },
          { left: 'Kapur tohor di ladang', right: 'Meneutralkan tanah pertanian yang terlalu berasid' },
        ],
        hint: 'Semua bahan ini bersifat alkali untuk meneutralkan asid di tempat berbeza.',
        explanation:
          'Ubat gigi meneutralkan asid mulut, susu magnesia merawat gastrik berasid, dan kapur tohor mengurangkan keasidan tanah.',
      },
      {
        id: 'f2-6-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang murid memasukkan kertas litmus biru kering ke dalam tabung uji yang mengandungi serbuk asid tartarik kering. Tiada perubahan warna berlaku. Apakah tindakan yang perlu dilakukan supaya sifat asid dapat ditunjukkan?',
        promptEn:
          'A student places dry blue litmus paper into a test tube containing dry tartaric acid powder. No colour change occurs. What action must be taken so the acidic property can be shown?',
        options: [
          'Memanaskan serbuk asid dengan penunu Bunsen',
          'Menambahkan sedikit air suling ke dalam tabung uji',
          'Menutup mulut tabung uji dengan penyumbat gabus',
          'Menggantikan kertas litmus biru dengan kertas turas',
        ],
        correctIndex: 1,
        hint: 'Asid memerlukan satu pelarut khusus untuk mengion dan menghasilkan ion hidrogen.',
        explanation:
          'Asid hanya menunjukkan sifat keasidannya apabila dilarutkan dalam air. Penambahan air membolehkan molekul asid mengion lalu menukarkan litmus biru kepada merah.',
      },
      {
        id: 'f2-6-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Semasa berkelah, Ali disengat oleh seekor lebah yang bisanya bersifat asid. Cadangkan satu bahan yang mudah didapati di rumah untuk disapu pada tempat sengatan itu dan terangkan prinsip sains di sebaliknya.',
        promptEn:
          'During a picnic, Ali is stung by a bee whose venom is acidic. Suggest one household substance to apply on the sting and explain the scientific principle behind it.',
        keywords: ['ubat gigi/serbuk penaik/soda bikarbonat', 'alkali', 'peneutralan/meneutralkan'],
        modelAnswer:
          'Sapukan pes serbuk penaik (soda bikarbonat) atau ubat gigi kerana bahan tersebut bersifat alkali. Ia akan bertindak balas dengan bisa lebah yang berasid melalui proses peneutralan untuk melegakan kesakitan.',
        hint: 'Namakan bahan harian beralkali dan sebutkan tindak balas peneutralan.',
        explanation:
          'Ubat gigi atau larutan serbuk penaik bersifat alkali lemah yang meneutralkan asid daripada sengatan lebah.',
      },
    ],
  },
  {
    id: 'f2-7',
    form: 2,
    number: 7,
    title: 'Keelektrikan dan Kemagnetan',
    titleEn: 'Electricity and Magnetism',
    theme: 'Tema 3: Tenaga dan Kelestarian Hidup',
    summary:
      'Memahami cas elektrostatik, pengiraan Hukum Ohm (V = IR), perbezaan litar bersiri dengan litar selari, serta prinsip elektromagnet.',
    bigIdea:
      'Aliran elektron menghasilkan arus elektrik dan medan magnet; sambungan litar selari di rumah membolehkan setiap peralatan berfungsi bebas pada voltan penuh.',
    analogyHook:
      'Bayangkan litar elektrik seperti jalan raya: bateri ialah pam yang menolak kereta (cas/arus), lampu ialah tol (rintangan). Jalan bersiri hanya ada satu lorong - kalau satu jambatan runtuh, semua kereta berhenti; jalan selari ada banyak lorong berasingan!',
    labId: 'circuit-lab',
    visualDiagram: {
      type: 'compare',
      title: 'Perbandingan Litar Bersiri vs Litar Selari',
      titleEn: 'Series Circuit vs Parallel Circuit Comparison',
      subtitle: 'Klik setiap konsep litar untuk menguasai formula dan sifat litar UASA.',
      nodes: [
        {
          id: 'litar-bersiri',
          label: 'Litar Bersiri',
          labelEn: 'Series Circuit',
          role: 'Satu laluan arus tunggal',
          detail:
            'Arus sama di semua tempat (I = I1 = I2). Voltan terbahagi antara komponen (V = V1 + V2). Rintangan berkesan bertambah (R = R1 + R2) menjadikan mentol lebih malap apabila ditambah.',
          example: 'Lampu hiasan kelip-kelip lama',
          accent: 'gold',
        },
        {
          id: 'litar-selari',
          label: 'Litar Selari',
          labelEn: 'Parallel Circuit',
          role: 'Dua atau lebih cabang laluan arus',
          detail:
            'Voltan sama merentasi setiap cabang (V = V1 = V2). Arus terbahagi (I = I1 + I2). Rintangan berkesan berkurang dan mentol menyala sama terang walaupun satu mentol rosak.',
          example: 'Pendawaian lampu dan kipas di rumah',
          accent: 'f2',
        },
        {
          id: 'hukum-ohm',
          label: 'Hukum Ohm (V = I × R)',
          labelEn: "Ohm's Law (V = I × R)",
          role: 'Hubungan Voltan, Arus, Rintangan',
          detail:
            'Arus (I, unit A) berkadar terus dengan voltan (V, unit V) apabila suhu tetap. Rintangan (R, unit Ohm) menentang aliran arus.',
          example: 'Voltmeter disambung selari; Ammeter disambung bersiri',
          accent: 'primary',
        },
        {
          id: 'elektrostatik',
          label: 'Elektrostatik',
          labelEn: 'Electrostatics',
          role: 'Cas elektrik pegun akibat geseran',
          detail:
            'Cas berlainan (+ dan -) menarik antara satu sama lain; cas sama (+ dan + atau - dan -) menolak. Lori tangki petrol guna rantai pembumian untuk membuang cas supaya tidak meletup.',
          example: 'Pembaris plastik digosok pada kain menarik cebisan kertas',
          accent: 'f1',
        },
        {
          id: 'elektromagnet',
          label: 'Elektromagnet',
          labelEn: 'Electromagnet',
          role: 'Magnet sementara daripada arus elektrik',
          detail:
            'Dawai berarus menghasilkan medan magnet. Kekuatan bertambah jika arus dinaikkan, bilangan lilitan gegelung ditambah, dan teras besi lembut digunakan.',
          example: 'Loceng elektrik, kren besi buruk, geganti elektrik',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f2-7-l1',
        title: 'Elektrostatik, Arus, Voltan & Hukum Ohm',
        titleEn: 'Electrostatics, Current, Voltage & Ohms Law',
        analogy:
          'Segi tiga Hukum Ohm (V di atas, I dan R di bawah) ibarat tangki air di bumbung: makin tinggi tekanan air (Voltan V) dan makin luas paip (Rintangan R kecil), makin deras air mengalir (Arus I).',
        points: [
          'Cas elektrostatik terhasil apabila objek digosok lalu elektron berpindah: objek yang kehilangan elektron bercas positif (+), yang menerima elektron bercas negatif (-).',
          'Arus elektrik (I) ialah kadar pengaliran cas elektrik (diukur dengan ammeter dalam unit Ampere, A, disambung bersiri).',
          'Voltan (V) ialah tenaga yang diperlukan untuk menggerakkan cas antara dua titik (diukur dengan voltmeter dalam unit Volt, V, disambung selari).',
          'Hukum Ohm menyatakan V = I × R (Voltan = Arus × Rintangan dalam unit Ohm, Ω).',
        ],
        keyTerms: [
          {
            bm: 'Hukum Ohm',
            en: "Ohm's Law",
            meaning: 'Arus yang mengalir melalui konduktor berkadar terus dengan voltan merentasinya pada suhu malar (V = I × R).',
          },
          {
            bm: 'Pembumian',
            en: 'Earthing',
            meaning: 'Menyalurkan cas elektrostatik berlebihan ke bumi melalui konduktor bagi mengelakkan percikan api atau renjatan.',
          },
        ],
        examTip:
          'Jangan terbalik pemasangan meter: Ammeter wajib disambung BERSIRI dalam laluan arus, manakala Voltmeter wajib disambung SELARI merentasi mentol atau bateri.',
      },
      {
        id: 'f2-7-l2',
        title: 'Litar Bersiri vs Litar Selari',
        titleEn: 'Series vs Parallel Circuits',
        analogy:
          'Lampu bilik tidur dan lampu dapur di rumah kita dipasang secara SELARI: kalau mentol dapur terbakar, lampu bilik tidur masih menyala terang dan boleh dikawal dengan suis masing-masing.',
        points: [
          'Litar bersiri mempunyai satu laluan sahaja: jika satu mentol terbakar atau suis dibuka, semua mentol lain terpadam.',
          'Dalam litar bersiri: I = I1 = I2, V = V1 + V2, dan R_jumlah = R1 + R2 (menambah mentol menjadikan semua mentol makin malap).',
          'Litar selari mempunyai laluan bercabang: setiap cabang boleh dikawal suis berasingan dan mentol kekal menyala terang jika satu cabang terputus.',
          'Dalam litar selari: V = V1 = V2, I = I1 + I2, dan 1/R_jumlah = 1/R1 + 1/R2 (rintangan berkesan lebih kecil daripada rintangan individu, maka sel kering lebih cepat habis).',
        ],
        keyTerms: [
          {
            bm: 'Litar bersiri',
            en: 'Series circuit',
            meaning: 'Litar elektrik dengan komponen disambung hujung ke hujung dalam satu laluan tunggal.',
          },
          {
            bm: 'Litar selari',
            en: 'Parallel circuit',
            meaning: 'Litar elektrik dengan komponen disambung merentasi cabang-cabang laluan yang berasingan.',
          },
        ],
        examTip:
          'Untuk litar selari dengan dua perintang sama (contoh 6 Ω dan 6 Ω), rintangan berkesannya ialah separuh (3 Ω). Ingat: rintangan berkesan litar selari SENTIASA lebih kecil daripada perintang paling kecil!',
      },
      {
        id: 'f2-7-l3',
        title: 'Medan Magnet & Elektromagnet',
        titleEn: 'Magnetic Field & Electromagnet',
        analogy:
          'Elektromagnet macam magnet bertenaga suis: tekan suis hidupkan arus, ia boleh mengangkat kereta buruk seberat beribu kilogram; tutup suis, besi jatuh tepat ke tempatnya!',
        points: [
          'Garis medan magnet sentiasa keluar dari kutub Utara (U) ke kutub Selatan (S) dan tidak pernah bersilang; garis yang rapat menunjukkan medan magnet lebih kuat.',
          'Arah medan magnet di sekeliling dawai lurus ditentukan menggunakan Petua Genggaman Tangan Kanan: ibu jari menunjuk arah arus (I) dan jari melengkung menunjuk arah medan magnet.',
          'Tiga faktor yang meningkatkan kekuatan elektromagnet: (1) menambahkan saiz arus elektrik, (2) menambahkan bilangan lilitan gegelung, dan (3) memasukkan teras besi lembut.',
          'Kegunaan elektromagnet: kren pengangkat besi buruk, loceng elektrik, pembesar suara, dan geganti elektrik.',
        ],
        keyTerms: [
          {
            bm: 'Elektromagnet',
            en: 'Electromagnet',
            meaning: 'Konduktor atau gegelung berteras besi lembut yang bertindak sebagai magnet sementara apabila arus mengalir melaluinya.',
          },
          {
            bm: 'Teras besi lembut',
            en: 'Soft iron core',
            meaning: 'Logam yang mudah dimagnetkan dan mudah hilang kemagnetannya apabila arus dimatikan.',
          },
        ],
        examTip:
          'Mengapakah besi lembut dipilih untuk teras elektromagnet dan BUKAN keluli? Kerana besi lembut mudah dimagnetkan dan cepat hilang kemagnetan apabila suis dimatikan.',
      },
    ],
    examTraps: [
      {
        trap: 'Menganggap voltan dalam litar bersiri sama pada setiap mentol.',
        fix: 'Dalam litar bersiri, ARUS sama di semua tempat manakala VOLTAN dikongsi bersama (V = V1 + V2). Dalam litar selari pula yang terbalik: VOLTAN sama dan ARUS terbahagi.',
      },
      {
        trap: 'Melukis anak panah medan magnet dari kutub Selatan ke kutub Utara.',
        fix: 'Di luar magnet, garis medan magnet sentiasa bergerak dari kutub UTARA (N) ke kutub SELATAN (S).',
      },
    ],
    mnemonics: [
      {
        title: 'Segi Tiga Hukum Ohm',
        formula: 'V atas, I dan R di bawah (V = I × R)',
        meaning: 'Tutup huruf yang dicari: V = I × R, I = V / R, R = V / I.',
      },
      {
        title: '3 Cara Kuatkan Elektromagnet',
        formula: 'A.Li.Te (Arus, Lilitan, Teras)',
        meaning: 'Tingkatkan Arus elektrik, tambah bilangan Lilitan gegelung, guna Teras besi lembut.',
      },
    ],
    questions: [
      {
        id: 'f2-7-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Satu perintang 4 Ω disambungkan kepada bateri dan arus sebesar 3 A mengalir melaluinya. Berapakah bacaan voltan merentasi perintang tersebut?',
        promptEn:
          'A 4 Ω resistor is connected to a battery and a current of 3 A flows through it. What is the voltage reading across the resistor?',
        options: ['0.75 V', '1.33 V', '7 V', '12 V'],
        correctIndex: 3,
        hint: 'Gunakan Hukum Ohm: V = I × R.',
        explanation: 'Menggunakan Hukum Ohm V = I × R = 3 A × 4 Ω = 12 V.',
      },
      {
        id: 'f2-7-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Antara berikut, manakah kelebihan utama menyambung lampu di rumah secara litar selari berbanding litar bersiri?',
        promptEn:
          'Which of the following is the main advantage of connecting house lights in a parallel circuit compared to a series circuit?',
        options: [
          'Bateri rumah bertahan lima kali lebih lama',
          'Setiap lampu menerima voltan penuh dan masih menyala jika satu lampu rosak',
          'Rintangan keseluruhan menjadi sangat tinggi',
          'Semua lampu mesti dihidupkan serentak menggunakan satu suis sahaja',
        ],
        correctIndex: 1,
        hint: 'Fikirkan apa berlaku di rumah jika satu mentol di dapur terbakar.',
        explanation:
          'Dalam litar selari, setiap cabang menerima voltan penuh sumber dan mempunyai laluan arus tersendiri, maka lampu lain kekal menyala jika satu mentol terbakar.',
      },
      {
        id: 'f2-7-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan alat pengukuran dan komponen elektrik berikut dengan fungsinya yang betul.',
        promptEn: 'Match each electrical measuring tool and component with its correct function.',
        matchingPairs: [
          { left: 'Ammeter (disambung bersiri)', right: 'Mengukur magnitud arus elektrik (A)' },
          { left: 'Voltmeter (disambung selari)', right: 'Mengukur voltan merentasi komponen (V)' },
          { left: 'Perintang', right: 'Mengawal dan mengehadkan pengaliran arus (Ω)' },
        ],
        hint: 'Ammeter untuk Ampere (arus), Voltmeter untuk Volt (voltan).',
        explanation:
          'Ammeter disambung bersiri untuk menyukat arus, voltmeter disambung selari untuk menyukat voltan, dan perintang mengehadkan arus dalam litar.',
      },
      {
        id: 'f2-7-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah lori tangki yang membawa bahan api petrol memasang seutas rantai logam yang menyentuh jalan raya di bahagian belakangnya. Mengapakah rantai logam ini dipasang?',
        promptEn:
          'A petrol tanker truck has a metal chain touching the road at its rear. Why is this metal chain installed?',
        options: [
          'Untuk menyejukkan tayar lori semasa perjalanan jauh',
          'Untuk mengalirkan cas elektrostatik ke bumi bagi mengelakkan percikan api letupan',
          'Untuk mengurangkan daya geseran antara tayar dengan jalan raya',
          'Untuk membekalkan arus elektrik kepada lampu belakang lori',
        ],
        correctIndex: 1,
        hint: 'Geseran tangki dengan udara menghasilkan cas elektrostatik yang boleh mencetuskan percikan api.',
        explanation:
          'Geseran antara lori bergerak dengan udara menghasilkan cas elektrostatik. Rantai logam membumikan cas tersebut supaya tiada percikan api yang boleh membakar wap petrol.',
      },
      {
        id: 'f2-7-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Sebuah kren elektromagnet di kilang besi buruk didapati hanya mampu mengangkat kepingan besi kecil sahaja. Cadangkan dua pengubahsuaian pada elektromagnet tersebut supaya ia dapat mengangkat beban besi yang lebih berat.',
        promptEn:
          'An electromagnet crane at a scrapyard can only lift small iron pieces. Suggest two modifications to the electromagnet so it can lift heavier iron loads.',
        keywords: ['arus/voltan/bateri', 'lilitan gegelung', 'teras besi lembut'],
        modelAnswer:
          'Tambahkan saiz arus elektrik (tambah bilangan bateri/voltan) dan tambahkan bilangan lilitan gegelung dawai berpenebat di sekeliling teras besi lembut.',
        hint: 'Gunakan formula A.Li.Te (Arus, Lilitan, Teras besi lembut).',
        explanation:
          'Kekuatan medan magnet elektromagnet meningkat apabila arus elektrik ditambah, bilangan lilitan gegelung ditambah, atau teras besi lembut yang lebih sesuai digunakan.',
      },
    ],
  },
];

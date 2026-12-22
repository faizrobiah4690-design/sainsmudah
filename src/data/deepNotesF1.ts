import type { ChapterDeepNotes } from '../types/science';

export const deepNotesF1: Record<string, ChapterDeepNotes> = {
  'f1-1': {
    chapterId: 'f1-1',
    detailedSections: [
      {
        title: 'Makmal Sains, Simbol Amaran & Unit Asas SI',
        titleEn: 'Science Laboratory, Hazard Symbols & Base SI Units',
        explanation:
          'Makmal sains ialah tempat kita menjalankan eksperimen dengan selamat menggunakan radas khas seperti silinder penyukat, bikar dan penunu Bunsen. Setiap botol bahan kimia dilekatkan simbol amaran supaya pelajar tahu bahayanya sebelum menyentuh atau mencampurkannya. Di seluruh dunia, saintis menggunakan Sistem Unit Antarabangsa (SI) supaya ukuran di Malaysia sama nilainya dengan ukuran di negara lain. Lima kuantiti asas SI yang wajib dihafal ialah panjang (meter, m), jisim (kilogram, kg), masa (saat, s), suhu (kelvin, K) dan arus elektrik (ampere, A).',
        keyPoints: [
          'Bikar hanya untuk menganggar isipadu atau memanaskan cecair, manakala silinder penyukat, pipet dan buret digunakan untuk menyukat isipadu cecair dengan jitu.',
          'Simbol amaran utama: menghakis (asid/alkali pekat), mudah terbakar (alkohol/petrol), beracun (merkuri/kloroform), merengsa (klorin/ammonia), mudah meletup (natrium/kalium) dan radioaktif (uranium).',
          'Lima kuantiti asas SI (ingat P.J.M.S.A): Panjang (m), Jisim (kg), Masa (s), Suhu (K) dan Arus elektrik (A).',
          'Imbuhan unit penting: kilo (k = 1000), senti (c = 0.01), mili (m = 0.001) dan mikro (u = 0.000001).',
          'Menukarkan unit mesti betul arahnya: unit besar kepada kecil perlu darab, unit kecil kepada besar perlu bahagi.',
        ],
        realLifeExample:
          'Semasa membeli sos cili di pasar raya di Malaysia, label isi padu ditulis dalam mililiter (mL) manakala berat bersih beras ditulis dalam kilogram (kg). Di stesen minyak pula, papan tanda larangan merokok diletakkan kerana petrol mempunyai simbol amaran mudah terbakar yang boleh menyambar api dengan pantas.',
      },
      {
        title: 'Kejituan, Kepersisan, Kepekaan & Ralat Pengukuran',
        titleEn: 'Accuracy, Precision, Sensitivity & Measurement Errors',
        explanation:
          'Mengukur sesuatu objek memerlukan alat yang sesuai supaya bacaan yang diperoleh benar-benar tepat. Kejituan bermaksud betapa dekatnya bacaan dengan nilai sebenar, manakala kepersisan bermaksud kebolehan alat memberikan bacaan yang konsisten apabila diulang berkali-kali. Kepekaan pula ialah keupayaan alat mengesan perubahan kecil, contohnya mikrometer skru lebih peka daripada pembaris meter. Untuk mengelakkan ralat paralaks, kedudukan mata mesti sentiasa berserenjang (tegak 90 darjah) dengan skala atau bahagian bawah meniskus cecair.',
        keyPoints: [
          'Kejituan (accuracy) = hampir dengan nilai sebenar; Kepersisan (precision) = bacaan berulang yang rapat antara satu sama lain; Kepekaan (sensitivity) = mengesan senggatan paling kecil.',
          'Susunan kepekaan alat panjang daripada paling rendah ke paling tinggi: pembaris meter (0.1 cm) < angkup vernier (0.01 cm) < tolok skru mikrometer (0.001 cm / 0.01 mm).',
          'Ralat sistematik berlaku secara konsisten, contohnya ralat sifar pada alat; cara membetulkannya ialah Bacaan Sebenar = Bacaan Diambil - Ralat Sifar.',
          'Ralat rawak termasuk ralat paralaks akibat kedudukan mata yang tidak berserenjang dengan skala; cara mengurangkannya ialah mengambil bacaan beberapa kali dan mengira purata.',
          'Bagi merkuri dalam silinder penyukat, baca bahagian atas meniskus melengkung ke atas, manakala bagi air, baca bahagian bawah meniskus.',
        ],
        realLifeExample:
          'Apabila menimbang tepung untuk membuat kuih raya dengan penimbang digital dapur, kita menekan butang "Tare" untuk membuang ralat sifar mangkuk terlebih dahulu. Jika kedai emas menimbang cincin, mereka menggunakan neraca digital berkepekaan tinggi (0.01 g) berbanding penimbang sayur di pasar basah.',
      },
      {
        title: 'Ketumpatan & Langkah Kaedah Saintifik',
        titleEn: 'Density & Steps of Scientific Investigation',
        explanation:
          'Ketumpatan ialah jisim per unit isipadu bagi sesuatu bahan dengan formula Ketumpatan = Jisim / Isipadu (unit g/cm3 atau kg/m3). Bahan yang kurang tumpat akan terapung di atas cecair yang lebih tumpat, manakala bahan yang lebih tumpat akan tenggelam. Untuk mencari isipadu objek berbentuk tidak sekata seperti batu, kita menggunakan kaedah sesaran air dengan silinder penyukat atau tin Eureka. Semua penyiasatan sains pula dijalankan mengikut urutan kaedah saintifik bermula daripada mengenal pasti masalah hingga menulis laporan.',
        keyPoints: [
          'Rumus ketumpatan: Ketumpatan = Jisim (g) / Isipadu (cm3); ingat Segi Tiga J.K.I untuk mencari jisim atau isipadu.',
          'Objek terapung jika ketumpatannya lebih rendah daripada cecair (contoh: minyak 0.8 g/cm3 terapung di atas air 1.0 g/cm3); objek tenggelam jika lebih tumpat (besi 7.9 g/cm3).',
          'Kaedah sesaran air: Isipadu batu = Bacaan akhir air - Bacaan awal air dalam silinder penyukat.',
          'Tiga pemboleh ubah wajib dalam eksperimen: Dimanipulasi (yang diubah), Bergerak balas (yang diukur/diperhati) dan Dimalarkan (yang ditetapkan sama).',
          'Hipotesis ialah pernyataan awal yang menghubungkan pemboleh ubah dimanipulasi dengan pemboleh ubah bergerak balas sebelum eksperimen bermula.',
        ],
        realLifeExample:
          'Minuman teh tarik tiga lapis di kedai mamak terbentuk kerana perbezaan ketumpatan: susu pekat manis paling tumpat berada di dasar gelas, teh berada di tengah dan buih susu paling kurang tumpat terapung di atas sekali. Kapal kargo besi pula boleh terapung di Selat Melaka kerana ruang udara di dalam badannya menjadikan ketumpatan purata kapal lebih rendah daripada air laut.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Alat Pengukur Panjang dalam Makmal',
      headers: ['Alat Pengukur', 'Senggatan Terkecil (Kepekaan)', 'Kegunaan Utama', 'Cara Mengatasi Ralat'],
      rows: [
        ['Pembaris meter', '0.1 cm (1 mm)', 'Mengukur panjang buku, meja atau garis lurus biasa', 'Mata berserenjang dengan skala untuk elak ralat paralaks'],
        ['Angkup vernier', '0.01 cm (0.1 mm)', 'Mengukur diameter luar/dalam tabung uji dan kedalaman silinder', 'Tolak ralat sifar daripada bacaan yang diambil'],
        ['Tolok skru mikrometer', '0.001 cm (0.01 mm)', 'Mengukur ketebalan kertas, dawai kuprum atau bebola kecil', 'Gunakan rachet untuk mengelakkan objek tertekan terlalu kuat'],
      ],
    },
    keyExperiment: {
      title: 'Menentukan Ketumpatan Pepejal Tidak Sekata Melalui Sesaran Air',
      aim: 'Menentukan ketumpatan batu (pepejal tidak sekata) dengan kaedah sesaran air.',
      materials: 'Batu kecil, benang, neraca tiga alur, silinder penyukat 100 mL, air.',
      pm: 'Jenis objek pepejal (batu berbeza saiz atau bahan)',
      pb: 'Isipadu air yang disesarkan dan nilai ketumpatan',
      pd: 'Isipadu awal air dalam silinder penyukat (50 cm3)',
      observation: 'Jisim batu ialah 50 g. Paras air meningkat daripada 50 cm3 kepada 70 cm3 selepas batu ditenggelamkan perlahan-lahan.',
      conclusion: 'Isipadu batu ialah 70 - 50 = 20 cm3. Ketumpatan batu ialah 50 g / 20 cm3 = 2.5 g/cm3. Kerana 2.5 g/cm3 lebih besar daripada ketumpatan air (1.0 g/cm3), batu tenggelam di dalam air.',
    },
    workedExample: {
      title: 'Pengiraan Ketumpatan & Ralat Sifar (Soalan UASA)',
      question:
        'Sebiji guli kaca berjisim 15 g dimasukkan ke dalam silinder penyukat yang mengandungi 30 cm3 air. Paras air meningkat kepada 36 cm3. Hitung ketumpatan guli kaca tersebut dan ramalkan apa yang berlaku jika guli dimasukkan ke dalam merkuri (ketumpatan 13.6 g/cm3).',
      steps: [
        'Langkah 1: Cari isipadu guli kaca menggunakan sesaran air. Isipadu = 36 cm3 - 30 cm3 = 6 cm3.',
        'Langkah 2: Gunakan rumus Ketumpatan = Jisim / Isipadu = 15 g / 6 cm3 = 2.5 g/cm3.',
        'Langkah 3: Bandingkan ketumpatan guli (2.5 g/cm3) dengan merkuri (13.6 g/cm3). Guli lebih kurang tumpat daripada merkuri.',
      ],
      finalAnswer: 'Ketumpatan guli kaca ialah 2.5 g/cm3. Guli kaca akan terapung di permukaan merkuri.',
      examinerNote:
        'Calon kerap kehilangan markah kerana terlupa menulis unit g/cm3 atau terus membahagi 15 dengan 36 tanpa menolak bacaan awal 30 cm3 terlebih dahulu.',
    },
    quickFaq: [
      {
        question: 'Kenapa kita tidak boleh guna bikar untuk menyukat isipadu air dalam eksperimen jitu?',
        answer:
          'Bikar mempunyai permukaan yang lebar dan senggatan skala yang besar (contohnya setiap 25 mL atau 50 mL), jadi ralat bacaannya tinggi. Silinder penyukat, pipet atau buret lebih tirus dan mempunyai senggatan kecil sehingga 0.1 mL atau 1 mL.',
      },
      {
        question: 'Kenapa suhu dalam unit SI menggunakan Kelvin (K), bukan darjah Celsius (°C)?',
        answer:
          'Kelvin bermula pada sifar mutlak (0 K = -273 °C) tanpa nilai negatif, jadi semua pengiraan sains antarabangsa menjadi seragam dan tidak mengelirukan. Di makmal sekolah, termometer masih menunjukkan °C untuk kegunaan harian.',
      },
      {
        question: 'Kenapa bongkah kayu yang besar dan berat masih boleh terapung di atas air?',
        answer:
          'Terapung atau tenggelam bergantung kepada ketumpatan (nisbah jisim kepada isipadu), bukan berat semata-mata. Kayu mempunyai banyak rongga udara kecil di dalamnya, menjadikan ketumpatannya (sekitar 0.6 g/cm3) lebih rendah daripada air (1.0 g/cm3).',
      },
    ],
    classify: {
      instruction: 'Kelaskan setiap radas makmal dan unit di bawah mengikut kategori kegunaan yang betul.',
      buckets: [
        { id: 'sukat-isipadu', label: 'Menyukat Isipadu Cecair' },
        { id: 'ukur-panjang', label: 'Mengukur Panjang Jitu' },
        { id: 'unit-si', label: 'Unit Asas SI' },
      ],
      items: [
        { id: 'c1-1', text: 'Silinder penyukat', bucketId: 'sukat-isipadu', reason: 'Digunakan untuk menyukat isipadu cecair secara terus dengan skala mL/cm3.' },
        { id: 'c1-2', text: 'Pipet 25 mL', bucketId: 'sukat-isipadu', reason: 'Menyukat isipadu cecair yang tetap dengan kejituan sangat tinggi.' },
        { id: 'c1-3', text: 'Angkup vernier', bucketId: 'ukur-panjang', reason: 'Mengukur diameter luar, dalam dan kedalaman sehingga kepekaan 0.01 cm.' },
        { id: 'c1-4', text: 'Tolok skru mikrometer', bucketId: 'ukur-panjang', reason: 'Mengukur ketebalan objek sangat nipis sehingga kepekaan 0.001 cm.' },
        { id: 'c1-5', text: 'Kilogram (kg)', bucketId: 'unit-si', reason: 'Unit asas SI rasmi bagi kuantiti jisim, bukannya gram.' },
        { id: 'c1-6', text: 'Kelvin (K)', bucketId: 'unit-si', reason: 'Unit asas SI rasmi bagi kuantiti suhu, bukannya darjah Celsius.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Rumusan Pengukuran & Ketumpatan',
      sentenceParts: [
        'Untuk mengelakkan ralat paralaks semasa membaca skala silinder penyukat, kedudukan mata hendaklah ',
        ' dengan bahagian bawah meniskus air. Jika ralat sifar alat ialah +0.02 cm, kita perlu ',
        ' nilai tersebut daripada bacaan. Seterusnya, objek yang mempunyai ketumpatan lebih rendah daripada air akan ',
        ' di permukaan air.',
      ],
      blanks: [
        { id: 'b1', answer: 'berserenjang' },
        { id: 'b2', answer: 'menolak' },
        { id: 'b3', answer: 'terapung' },
      ],
      wordBank: ['berserenjang', 'menolak', 'terapung', 'menambah', 'selari'],
      explanation:
        'Mata mesti berserenjang (90 darjah) dengan skala, ralat sifar positif ditolak daripada bacaan untuk mendapat nilai sebenar, dan bahan kurang tumpat akan terapung.',
    },
    myths: [
      {
        id: 'm1-1',
        statement: 'Gram (g) dan sentimeter (cm) ialah unit asas dalam Sistem Unit Antarabangsa (SI).',
        isTrue: false,
        explanation: 'Salah. Unit asas SI bagi jisim ialah kilogram (kg) dan bagi panjang ialah meter (m).',
      },
      {
        id: 'm1-2',
        statement: 'Tolok skru mikrometer lebih peka berbanding angkup vernier dan pembaris meter.',
        isTrue: true,
        explanation: 'Betul. Tolok skru mikrometer mempunyai kepekaan 0.01 mm (0.001 cm), menjadikannya paling peka antara ketiga-tiga alat ini.',
      },
      {
        id: 'm1-3',
        statement: 'Jika sebatang paku besi dipotong menjadi dua bahagian kecil, ketumpatannya berkurang separuh.',
        isTrue: false,
        explanation: 'Salah. Apabila jisim berkurang separuh, isipadu juga berkurang separuh, jadi nisbah jisim/isipadu (ketumpatan) bahan yang sama kekal malar.',
      },
      {
        id: 'm1-4',
        statement: 'Bahan kimia yang mempunyai simbol tengkorak dan tulang bersilang bermaksud bahan itu beracun dan boleh membawa maut jika tertelan atau terhidu.',
        isTrue: true,
        explanation: 'Betul. Simbol tengkorak menandakan bahan beracun/toksik seperti merkuri, sianida dan kloroform.',
      },
    ],
  },

  'f1-2': {
    chapterId: 'f1-2',
    detailedSections: [
      {
        title: 'Struktur dan Fungsi Sel Haiwan vs Sel Tumbuhan',
        titleEn: 'Structure and Function of Animal Cells vs Plant Cells',
        explanation:
          'Sel ialah unit asas yang membina semua benda hidup, sama seperti batu bata yang membina sebuah rumah. Kedua-dua sel haiwan dan sel tumbuhan berkongsi struktur asas yang sama iaitu nukleus, sitoplasma, membran sel dan mitokondria. Namun, sel tumbuhan mempunyai tiga struktur khas tambahan yang tiada pada sel haiwan, iaitu dinding sel, kloroplas dan vakuol besar. Perbezaan ini membolehkan tumbuhan mempunyai bentuk tetap dan membuat makanan sendiri melalui cahaya matahari.',
        keyPoints: [
          'Nukleus mengawal semua aktiviti sel dan mengandungi maklumat genetik (DNA); ibarat pengurus kilang.',
          'Mitokondria menjana tenaga melalui proses respirasi sel; membran sel mengawal keluar masuk bahan secara memilih.',
          'Sitoplasma ialah medium berjeli tempat berlakunya tindak balas kimia dalam sel.',
          '3 struktur khas sel tumbuhan sahaja (ingat D.K.V): Dinding sel (beri bentuk tetap), Kloroplas (mengandungi klorofil untuk fotosintesis) dan Vakuol besar (simpan air dan sap sel).',
          'Sel haiwan tidak mempunyai bentuk yang tetap kerana tiada dinding sel selulosa.',
        ],
        realLifeExample:
          'Apabila sayur kangkung atau sawi dibiarkan layu di dapur tanpa air, vakuol dalam sel daunnya mengecut dan tidak lagi menekan dinding sel. Setelah direndam sebentar dalam besen air, air masuk semula ke dalam vakuol secara osmosis lalu batang sawi menjadi tegap dan segar semula.',
      },
      {
        title: 'Organisma Unisel, Multisel & Organisasi Sel',
        titleEn: 'Unicellular, Multicellular Organisms & Cell Organisation',
        explanation:
          'Organisma hidup dibahagikan kepada organisma unisel (terdiri daripada satu sel sahaja) dan organisma multisel (terdiri daripada banyak sel). Walaupun organisma unisel seperti Amoeba dan Paramecium hanya bersaiz satu sel mikroskopik, ia masih boleh bergerak, makan, bernafas dan membiak secara lengkap. Dalam organisma multisel seperti manusia dan pokok mangga, sel-sel mengalami pengkhususan untuk membina tahap organisasi yang lebih kompleks. Urutan organisasi sel dari paling ringkas ke paling lengkap ialah Sel -> Tisu -> Organ -> Sistem -> Organisma.',
        keyPoints: [
          'Contoh organisma unisel: Amoeba, Paramecium, Euglena, Chlamydomonas dan Yis (fungi satu sel).',
          'Contoh organisma multisel: Spirogyra (alga berfilamen), Mucor (kulapuk roti), Hydra, haiwan dan tumbuhan berbunga.',
          'Contoh sel terkhusus manusia: sel darah merah (angkut oksigen, tiada nukleus), sel saraf (hantar impuls), sel otot (mengecut untuk pergerakan), sel epitelium (melindungi permukaan).',
          'Contoh sel terkhusus tumbuhan: sel pengawal (mengawal pembukaan stoma), sel akar rambut (menyerap air dan garam mineral dengan luas permukaan besar).',
          'Urutan organisasi sel (ingat S.T.O.S.O): Sel -> Tisu -> Organ (contoh: jantung, daun) -> Sistem (contoh: sistem pencernaan) -> Organisma.',
        ],
        realLifeExample:
          'Semasa membuat roti atau pau di rumah, yis (organisma unisel) dicampurkan ke dalam tepung dan gula suam. Yis menjalankan respirasi sel untuk membebaskan gas karbon dioksida yang membuatkan doh roti mengembang dan menjadi gebu.',
      },
      {
        title: 'Respirasi Sel dan Fotosintesis',
        titleEn: 'Cellular Respiration and Photosynthesis',
        explanation:
          'Setiap sel hidup memerlukan tenaga untuk terus berfungsi, dan tenaga ini dijana melalui proses respirasi sel. Dalam respirasi sel, glukosa dioksidakan dengan kehadiran oksigen untuk membebaskan tenaga, karbon dioksida dan air. Sebaliknya, tumbuhan hijau dan alga menjalankan fotosintesis pada waktu siang menggunakan tenaga cahaya matahari untuk menghasilkan glukosa dan membebaskan oksigen. Kedua-dua proses ini saling melengkapi dalam alam semula jadi bagi mengekalkan keseimbangan gas di atmosfera.',
        keyPoints: [
          'Persamaan perkataan respirasi sel: Glukosa + Oksigen -> Karbon dioksida + Air + Tenaga (berlaku dalam mitokondria sepanjang masa).',
          'Persamaan perkataan fotosintesis: Karbon dioksida + Air --(Cahaya + Klorofil)--> Glukosa + Oksigen (berlaku dalam kloroplas waktu bercahaya).',
          'Respirasi sel membebaskan tenaga dan berlaku dalam semua sel hidup (haiwan dan tumbuhan) siang dan malam.',
          'Fotosintesis menyerap tenaga cahaya, menukar karbon dioksida kepada glukosa dan hanya berlaku pada sel yang mempunyai klorofil.',
          'Ujian kanji pada daun: etanol panas melunturkan klorofil, air panas melembutkan daun, dan larutan iodin bertukar daripada perang kepada biru tua jika kanji hadir.',
        ],
        realLifeExample:
          'Hospital dan taman perumahan di Malaysia digalakkan menanam banyak pokok teduhan kerana pada waktu siang pokok menyerap karbon dioksida daripada kenderaan dan membebaskan oksigen melalui fotosintesis, menjadikan udara kawasan sekitar lebih segar.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Sel Haiwan dan Sel Tumbuhan serta Proses Tenaga',
      headers: ['Ciri / Aspek', 'Sel Haiwan', 'Sel Tumbuhan'],
      rows: [
        ['Bentuk sel', 'Tidak tetap (berubah-ubah)', 'Tetap dan sekata'],
        ['Dinding sel', 'Tiada', 'Ada (terbina daripada selulosa)'],
        ['Kloroplas & Klorofil', 'Tiada', 'Ada (untuk fotosintesis)'],
        ['Vakuol', 'Tiada atau sangat kecil dan sementara', 'Satu vakuol besar di tengah sel'],
        ['Simpanan makanan', 'Glikogen', 'Kanji'],
      ],
    },
    keyExperiment: {
      title: 'Menguji Kehadiran Kanji dalam Daun Hijau (Bukti Fotosintesis)',
      aim: 'Mengkaji sama ada cahaya matahari diperlukan untuk fotosintesis melalui kehadiran kanji pada daun.',
      materials: 'Pokok berpasu yang diletakkan di tempat gelap 2 hari, kertas hitam, klip kertas, bikar, tabung didih, penunu Bunsen, etanol, larutan iodin, jubin putih.',
      pm: 'Kehadiran cahaya matahari (bahagian daun terdedah vs bertutup kertas hitam)',
      pb: 'Perubahan warna larutan iodin pada daun (kehadiran kanji)',
      pd: 'Jenis pokok dan tempoh pendedahan kepada cahaya matahari (4 jam)',
      observation: 'Bahagian daun yang terdedah kepada cahaya matahari bertukar biru tua apabila dititiskan larutan iodin, manakala bahagian yang ditutup kertas hitam kekal perang.',
      conclusion: 'Cahaya matahari diperlukan oleh tumbuhan hijau untuk menjalankan fotosintesis dan menghasilkan kanji.',
    },
    workedExample: {
      title: 'Mengenal Pasti Organisma Unisel & Tahap Organisasi Sel (Soalan UASA)',
      question:
        'Seorang murid memerhatikan dua slaid di bawah mikroskop. Slaid P menunjukkan sel berbentuk tidak tetap yang bergerak menggunakan pseudopodium, manakala Slaid Q menunjukkan sel berbentuk segi empat dengan dinding sel, vakuol besar dan kloroplas. Nyatakan nama organisma P, sumber slaid Q, dan susun tahap organisasi daripada sel daun hingga menjadi sebatang pokok.',
      steps: [
        'Langkah 1: Kenal pasti ciri Slaid P. Organisma satu sel tanpa bentuk tetap yang bergerak dengan pseudopodium ialah Amoeba (organisma unisel).',
        'Langkah 2: Kenal pasti ciri Slaid Q. Kehadiran dinding sel, vakuol besar dan kloroplas membuktikan Q ialah sel tumbuhan (contohnya sel daun atau sel bawang hijau).',
        'Langkah 3: Susun organisasi sel tumbuhan bermula dari sel -> tisu (epidermis) -> organ (daun) -> sistem (sistem pucuk) -> organisma (pokok).',
      ],
      finalAnswer:
        'P ialah Amoeba (organisma unisel) dan Q ialah sel tumbuhan. Urutan organisasi ialah Sel -> Tisu -> Organ -> Sistem -> Organisma.',
      examinerNote:
        'Jangan keliru antara Spirogyra dengan Amoeba: Spirogyra ialah organisma multisel berbentuk filamen hijau, bukannya unisel.',
    },
    quickFaq: [
      {
        question: 'Kenapa sel bawang tiada kloroplas walaupun bawang ialah sejenis tumbuhan?',
        answer:
          'Bawang tumbuh di bawah tanah yang gelap dan tidak menerima cahaya matahari. Oleh itu, sel epidermis bawang tidak perlu menghasilkan klorofil atau kloroplas untuk berfotosintesis.',
      },
      {
        question: 'Kenapa kita tidak boleh memanaskan etanol secara terus di atas api penunu Bunsen semasa ujian kanji?',
        answer:
          'Etanol sangat mudah terbakar dan boleh menyambar api dengan kuat. Ia mesti dipanaskan secara tidak langsung di dalam kukus air panas selepas penunu Bunsen dipadamkan.',
      },
      {
        question: 'Kenapa organisma seperti Euglena dan Chlamydomonas ada kloroplas seperti tumbuhan tetapi boleh berenang seperti haiwan?',
        answer:
          'Kedua-duanya ialah organisma unisel akuatik yang mempunyai flagelum untuk bergerak ke arah cahaya supaya dapat menjalankan fotosintesis dengan cekap.',
      },
    ],
    classify: {
      instruction: 'Kelaskan item berikut kepada Organisma Unisel atau Struktur Khas Sel Tumbuhan.',
      buckets: [
        { id: 'unisel', label: 'Organisma Unisel' },
        { id: 'multisel', label: 'Organisma Multisel' },
        { id: 'struktur-tumbuhan', label: 'Struktur Khas Sel Tumbuhan' },
      ],
      items: [
        { id: 'c2-1', text: 'Amoeba', bucketId: 'unisel', reason: 'Organisma satu sel yang hidup di air tawar dan bergerak menggunakan pseudopodium.' },
        { id: 'c2-2', text: 'Paramecium', bucketId: 'unisel', reason: 'Organisma satu sel berbentuk selipar yang bergerak menggunakan silia.' },
        { id: 'c2-3', text: 'Spirogyra', bucketId: 'multisel', reason: 'Alga hijau yang terdiri daripada banyak sel yang bersambung menjadi filamen.' },
        { id: 'c2-4', text: 'Hydra', bucketId: 'multisel', reason: 'Haiwan air tawar ringkas yang terbina daripada pelbagai jenis sel.' },
        { id: 'c2-5', text: 'Dinding sel selulosa', bucketId: 'struktur-tumbuhan', reason: 'Melindungi dan memberi bentuk tetap kepada sel tumbuhan sahaja.' },
        { id: 'c2-6', text: 'Kloroplas', bucketId: 'struktur-tumbuhan', reason: 'Mengandungi klorofil untuk menyerap cahaya matahari bagi fotosintesis.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Konsep Sel & Fotosintesis',
      sentenceParts: [
        'Dalam sel hidup, ',
        ' bertindak sebagai pusat kawalan segala aktiviti sel. Bagi tumbuhan hijau, gas karbon dioksida dan air ditukarkan kepada glukosa dan oksigen di dalam ',
        ' dengan kehadiran cahaya matahari. Sebaliknya, proses yang memecahkan glukosa untuk menjana tenaga dalam semua sel hidup ialah ',
        '.',
      ],
      blanks: [
        { id: 'b1', answer: 'nukleus' },
        { id: 'b2', answer: 'kloroplas' },
        { id: 'b3', answer: 'respirasi sel' },
      ],
      wordBank: ['nukleus', 'kloroplas', 'respirasi sel', 'vakuol', 'transpirasi'],
      explanation:
        'Nukleus mengawal aktiviti sel, kloroplas menjadi tapak fotosintesis pada tumbuhan, dan respirasi sel berlaku dalam mitokondria untuk membebaskan tenaga.',
    },
    myths: [
      {
        id: 'm2-1',
        statement: 'Semua sel tumbuhan mengandungi kloroplas.',
        isTrue: false,
        explanation: 'Salah. Sel tumbuhan di bahagian bawah tanah seperti sel akar rambut dan sel bawang tidak mengandungi kloroplas.',
      },
      {
        id: 'm2-2',
        statement: 'Tumbuhan hanya menjalankan respirasi sel pada waktu malam sahaja.',
        isTrue: false,
        explanation: 'Salah. Tumbuhan menjalankan respirasi sel 24 jam sehari (siang dan malam) untuk terus hidup; cuma fotosintesis berlaku ketika ada cahaya.',
      },
      {
        id: 'm2-3',
        statement: 'Sel darah merah manusia tidak mempunyai nukleus supaya lebih banyak ruang dapat diisi dengan hemoglobin untuk mengangkut oksigen.',
        isTrue: true,
        explanation: 'Betul. Bentuk dwicekung dan ketiadaan nukleus membolehkan sel darah merah mengangkut oksigen dengan lebih cekap.',
      },
      {
        id: 'm2-4',
        statement: 'Urutan organisasi sel yang betul ialah Sel -> Organ -> Tisu -> Sistem -> Organisma.',
        isTrue: false,
        explanation: 'Salah. Tisu terbentuk dahulu daripada gabungan sel yang sama, baru membentuk organ. Urutan betul ialah Sel -> Tisu -> Organ -> Sistem -> Organisma.',
      },
    ],
  },

  'f1-3': {
    chapterId: 'f1-3',
    detailedSections: [
      {
        title: 'Konsep Homeostasis & Kawal Atur Suhu Badan (37°C)',
        titleEn: 'Homeostasis Concept & Body Temperature Regulation (37°C)',
        explanation:
          'Homeostasis ialah keupayaan badan organisma mengekalkan persekitaran dalaman yang seimbang dan malar walaupun keadaan persekitaran luar berubah-ubah. Suhu badan manusia yang normal ialah 37°C kerana pada suhu inilah enzim dalam sel dapat berfungsi dengan paling optimum. Apabila cuaca panas atau bersenam, otak (hipotalamus) mengesan kenaikan suhu lalu mengarahkan kulit melakukan mekanisme penyejukan seperti berpeluh dan pengembangan salur darah. Sebaliknya, apabila berada di tempat sejuk, badan menggigil dan mengecutkan salur darah supaya haba dapat dijana dan dikekalkan.',
        keyPoints: [
          'Mekanisme kawal atur bertindak sebagai suap balik negatif: bila parameter naik terlalu tinggi, badan menurunkannya kembali ke julat normal.',
          'Semasa PANAS (ingat Pe.Bu.Sa): Peluh dirembes oleh kelenjar peluh (penyejatan serap haba), Bulu roma condong mendatar, dan Salur darah mengembang (vasodilasi) supaya lebih banyak haba terbebas.',
          'Semasa SEJUK: Salur darah mengecut (vasokonstriksi), bulu roma menegak untuk memerangkap lapisan udara penebat, otot rangka menggigil untuk menjana haba, dan tiada peluh dirembes.',
          'Kadar metabolisme meningkat ketika sejuk untuk menghasilkan haba dan menurun ketika panas.',
          'Sistem yang bekerjasama dalam kawal atur suhu ialah sistem saraf, sistem endokrin (hormon) dan sistem integumen (kulit).',
        ],
        realLifeExample:
          'Selepas bermain futsal di gelanggang luar pada waktu petang, muka anda menjadi kemerahan dan baju basah dengan peluh. Kemerahan kulit berlaku kerana salur darah mengembang mendekati permukaan kulit untuk membebaskan haba berlebihan ke udara.',
      },
      {
        title: 'Kawal Atur Kandungan Air dalam Manusia dan Tumbuhan',
        titleEn: 'Water Regulation in Humans and Plants',
        explanation:
          'Selain suhu, kandungan air di dalam badan juga mesti sentiasa seimbang supaya darah tidak menjadi terlalu pekat atau terlalu cair. Otak akan mengesan aras air dalam darah dan memberi isyarat kepada ginjal (buah pinggang) untuk melaraskan jumlah air yang diserap semula. Apabila kita kurang minum air atau banyak berpeluh, ginjal menyerap semula lebih banyak air lalu menghasilkan sedikit air kencing yang berwarna kuning pekat. Bagi tumbuhan pula, kehilangan air dikawal oleh sel pengawal yang membuka atau menutup liang stoma pada daun semasa transpirasi.',
        keyPoints: [
          'Apabila air dalam badan BERKURANG (kehausan): Otak merangsang rembesan hormon untuk mengarahkan ginjal menyerap semula lebih banyak air, menghasilkan air kencing yang sedikit dan pekat.',
          'Apabila air dalam badan BERLEBIHAN (minum banyak air): Ginjal kurang menyerap semula air, menghasilkan air kencing yang banyak dan cair.',
          'Transpirasi ialah proses kehilangan air dalam bentuk wap air daripada daun tumbuhan melalui liang stoma ke udara.',
          'Pada waktu siang bercahaya dan air mencukupi, sel pengawal menjadi segah (melengkung) lalu stoma terbuka untuk pertukaran gas.',
          'Pada waktu tengah hari yang sangat panas atau kekurangan air, sel pengawal menjadi flasid (lembik) lalu stoma tertutup untuk mengurangkan kehilangan air.',
        ],
        realLifeExample:
          'Pada bulan puasa Ramadan di Malaysia, jumlah air yang diminum pada waktu siang berkurang. Akibatnya, warna air kencing menjadi lebih kuning pekat dan kekerapan ke tandas berkurang kerana ginjal berusaha mengekalkan air di dalam badan.',
      },
      {
        title: 'Kepentingan Homeostasis kepada Benda Hidup',
        titleEn: 'Importance of Homeostasis to Living Things',
        explanation:
          'Tanpa homeostasis, sel badan akan rosak atau mati apabila cuaca menjadi terlalu panas, terlalu sejuk atau apabila badan kehilangan air. Enzim yang mengawal semua tindak balas kimia dalam badan amat sensitif terhadap suhu dan kepekatan air. Sekiranya suhu badan melebihi 40°C tanpa rawatan, seseorang boleh mengalami strok haba kerana enzim mula ternyahasli dan gagal berfungsi. Oleh itu, mekanisme homeostasis memastikan semua organ dalaman berada dalam keadaan terbaik untuk mengekalkan kelangsungan hidup.',
        keyPoints: [
          'Memastikan enzim dalam sel bekerja pada kadar optimum (suhu 37°C dan pH darah sekitar 7.4).',
          'Mengekalkan suhu badan malar walaupun persekitaran luar mengalami cuaca panas terik atau hujan sejuk.',
          'Mengelakkan badan daripada mengalami dehidrasi (kekurangan air melampau) atau terlebih hidrasi.',
          'Haiwan berdarah sejuk seperti ular dan cicak mengawal atur suhu dengan berjemur di atas batu pada waktu pagi atau bersembunyi di bawah kayu ketika tengah hari.',
          'Tumbuhan yang gagal mengawal transpirasi akan layu kerana kadar kehilangan air melebihi kadar penyerapan air oleh akar.',
        ],
        realLifeExample:
          'Seekor anjing yang baru berlari akan menjelirkan lidah dan tercungap-cungap kerana anjing mempunyai sangat sedikit kelenjar peluh pada kulitnya. Penyejatan air liur dari lidah membantu menurunkan suhu badannya dengan pantas.',
      },
    ],
    comparisonTable: {
      title: 'Tindak Balas Badan Manusia Terhadap Perubahan Suhu Persekitaran',
      headers: ['Struktur / Gerak Balas', 'Cuaca Panas / Bersenam', 'Cuaca Sejuk / Bilik Berhawa Dingin'],
      rows: [
        ['Salur darah di kulit', 'Mengembang (vasodilasi) untuk bebas lebih haba', 'Mengecut (vasokonstriksi) untuk kurangkan kehilangan haba'],
        ['Kelenjar peluh', 'Merembes banyak peluh', 'Tidak aktif / kurang peluh dirembes'],
        ['Otot bulu roma', 'Mengendur, bulu roma condong mendatar', 'Mengecut, bulu roma menegak memerangkap udara panas'],
        ['Otot rangka', 'Tidak menggigil', 'Menggigil untuk menjana tenaga haba'],
      ],
    },
    keyExperiment: {
      title: 'Kesan Aktiviti Cergas ke atas Kadar Denyutan Nadi dan Suhu Badan',
      aim: 'Mengkaji kesan senaman cergas ke atas kadar denyutan nadi dan keadaan badan untuk mengekalkan homeostasis.',
      materials: 'Jam randik, termometer klinikal, buku catatan.',
      pm: 'Keadaan aktiviti murid (berehat vs berlari setempat selama 5 minit)',
      pb: 'Kadar denyutan nadi per minit dan pengeluaran peluh',
      pd: 'Murid yang sama dan tempoh masa kiraan nadi (1 minit)',
      observation: 'Selepas berlari selama 5 minit, kadar denyutan nadi meningkat daripada 72 denyutan/minit kepada 120 denyutan/minit, kulit kelihatan kemerahan dan peluh mula keluar.',
      conclusion: 'Senaman meningkatkan kadar respirasi dan suhu badan; badan bertindak balas melalui peningkatan denyutan jantung serta perpeluhan untuk membebaskan haba berlebihan.',
    },
    workedExample: {
      title: 'Mekanisme Kawal Atur Kandungan Air oleh Ginjal (Soalan UASA)',
      question:
        'Amir bermain bola sepak di bawah cuaca terik selama 90 minit dan terlupa membawa botol air. Terangkan bagaimana mekanisme homeostasis badan Amir mengawal kandungan air dalam darahnya dan kesannya terhadap air kencing yang dihasilkan.',
      steps: [
        'Langkah 1: Nyatakan perubahan awal. Amir banyak berpeluh menyebabkan kandungan air dalam darah menurun dan dikesan oleh otak.',
        'Langkah 2: Nyatakan tindakan pembetulan oleh ginjal. Otak merangsang ginjal untuk menyerap semula lebih banyak air ke dalam darah.',
        'Langkah 3: Nyatakan kesan akhir kepada air kencing. Isipadu air kencing yang dihasilkan menjadi sedikit dan berwarna lebih pekat.',
      ],
      finalAnswer:
        'Otak mengesan kekurangan air dalam darah lalu mengarahkan ginjal menyerap semula lebih banyak air. Akibatnya, air kencing yang terhasil menjadi sedikit dan pekat sehingga paras air darah kembali normal.',
      examinerNote:
        'Pastikan anda menyebut organ pengesan (otak) dan organ pelaksana (ginjal) serta ciri air kencing (sedikit dan pekat) untuk mendapat markah penuh 3/3.',
    },
    quickFaq: [
      {
        question: 'Kenapa bulu roma kita menegak atau meremang apabila masuk ke bilik berhawa dingin yang sejuk?',
        answer:
          'Otot kecil di pangkal bulu roma mengecut menyebabkan bulu roma menegak. Pada haiwan berbulu tebal, ini memerangkap lapisan udara yang bertindak sebagai penebat haba supaya haba badan tidak mudah hilang.',
      },
      {
        question: 'Kenapa kulit kelihatan pucat apabila seseorang berada di kawasan bersalji atau sangat sejuk?',
        answer:
          'Salur darah berhampiran permukaan kulit mengecut (vasokonstriksi) supaya darah panas mengalir lebih jauh dari permukaan kulit, sekali gus mengurangkan kehilangan haba ke persekitaran.',
      },
      {
        question: 'Kenapa pokok kaktus tidak cepat mati kekeringan di padang pasir yang panas?',
        answer:
          'Kaktus mempunyai daun berbentuk duri untuk mengurangkan luas permukaan bagi transpirasi, batang hijau tebal untuk menyimpan air, dan stoma yang hanya dibuka pada waktu malam yang lebih sejuk.',
      },
    ],
    classify: {
      instruction: 'Kelaskan setiap tindak balas berikut kepada Kawal Atur Suhu Panas, Kawal Atur Suhu Sejuk atau Kawal Atur Air.',
      buckets: [
        { id: 'panas', label: 'Tindak Balas Suhu Panas' },
        { id: 'sejuk', label: 'Tindak Balas Suhu Sejuk' },
        { id: 'air', label: 'Kawal Atur Air / Stoma' },
      ],
      items: [
        { id: 'c3-1', text: 'Salur darah kulit mengembang', bucketId: 'panas', reason: 'Membawa lebih banyak darah ke permukaan kulit untuk membebaskan haba.' },
        { id: 'c3-2', text: 'Kelenjar peluh merembes peluh', bucketId: 'panas', reason: 'Penyejatan peluh menyerap haba dari kulit untuk menyejukkan badan.' },
        { id: 'c3-3', text: 'Otot rangka menggigil', bucketId: 'sejuk', reason: 'Pengecutan otot berulang menghasilkan tenaga haba tambahan.' },
        { id: 'c3-4', text: 'Bulu roma menegak', bucketId: 'sejuk', reason: 'Memerangkap lapisan udara sebagai penebat haba.' },
        { id: 'c3-5', text: 'Ginjal menyerap semula lebih banyak air', bucketId: 'air', reason: 'Mengurangkan kehilangan air melalui air kencing semasa badan kehausan.' },
        { id: 'c3-6', text: 'Sel pengawal menjadi flasid dan menutup stoma', bucketId: 'air', reason: 'Mengelakkan tumbuhan kehilangan terlalu banyak air melalui transpirasi.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Aliran Mekanisme Homeostasis',
      sentenceParts: [
        'Apabila suhu badan meningkat melebihi 37°C, ',
        ' akan mengesan perubahan tersebut dan mengarahkan salur darah di kulit untuk ',
        '. Pada masa yang sama, peluh dirembeskan supaya haba terbebas melalui proses ',
        ' bagi menurunkan semula suhu badan ke julat normal.',
      ],
      blanks: [
        { id: 'b1', answer: 'otak' },
        { id: 'b2', answer: 'mengembang' },
        { id: 'b3', answer: 'penyejatan' },
      ],
      wordBank: ['otak', 'mengembang', 'penyejatan', 'mengecut', 'ginjal'],
      explanation:
        'Otak bertindak sebagai pusat kawalan suhu, salur darah mengembang untuk membebaskan haba, dan peluh menyejat dari permukaan kulit untuk menyejukkan badan.',
    },
    myths: [
      {
        id: 'm3-1',
        statement: 'Berpeluh menyejukkan badan kerana cecair peluh itu sendiri bersuhu sangat sejuk di dalam kelenjar peluh.',
        isTrue: false,
        explanation: 'Salah. Peluh bersuhu sama dengan badan; kesan sejuk terhasil apabila peluh menyerap haba daripada kulit untuk menyejat menjadi wap air.',
      },
      {
        id: 'm3-2',
        statement: 'Pada waktu tengah hari yang sangat panas dan kering, sel pengawal akan menutup liang stoma untuk mengurangkan kehilangan air.',
        isTrue: true,
        explanation: 'Betul. Sel pengawal menjadi flasid dan menutup stoma supaya tumbuhan tidak layu akibat kehilangan air berlebihan.',
      },
      {
        id: 'm3-3',
        statement: 'Jika seseorang minum 2 liter air dalam masa singkat, air kencingnya menjadi lebih pekat dan sedikit.',
        isTrue: false,
        explanation: 'Salah. Lebihan air akan disingkirkan oleh ginjal, menghasilkan air kencing yang banyak dan cair.',
      },
      {
        id: 'm3-4',
        statement: 'Homeostasis membolehkan manusia mengekalkan suhu dalaman badan sekitar 37°C walaupun berada di negara bersalji.',
        isTrue: true,
        explanation: 'Betul. Mekanisme seperti menggigil, penyempitan salur darah dan peningkatan metabolisme mengekalkan suhu dalaman pada 37°C.',
      },
    ],
  },

  'f1-4': {
    chapterId: 'f1-4',
    detailedSections: [
      {
        title: 'Pembiakan Seks vs Pembiakan Aseks',
        titleEn: 'Sexual vs Asexual Reproduction',
        explanation:
          'Pembiakan ialah proses menghasilkan individu baharu untuk mengekalkan kemandirian sesuatu spesies supaya tidak pupus. Pembiakan seks melibatkan percantuman dua gamet berbeza iaitu sperma (gamet jantan) dan ovum (gamet betina) untuk membentuk zigot yang mempunyai variasi genetik. Sebaliknya, pembiakan aseks hanya melibatkan satu induk tanpa penghasilan gamet dan menghasilkan anak yang seiras secara genetik (klon) dengan induknya. Terdapat lima jenis utama pembiakan aseks iaitu belahan dedua, pertunasan, pembentukan spora, pembiakan vegetatif dan penjanaan semula.',
        keyPoints: [
          'Persenyawaan dalam berlaku di dalam badan induk betina (manusia, burung, mamalia), manakala persenyawaan luar berlaku di dalam air di luar badan (ikan, katak).',
          'Belahan dedua: satu sel induk membahagi menjadi dua sel anak yang sama saiz (contoh: Amoeba, Paramecium, bakteria).',
          'Pertunasan: tunas tumbuh pada badan induk lalu tanggal menjadi individu baharu (contoh: Yis dan Hydra).',
          'Pembentukan spora: spora dihasilkan dalam sporangium (contoh: paku-pakis, kulapuk roti/Mucor, lumut); Penjanaan semula: bahagian badan terputus tumbuh semula (contoh: tapak sulaiman, cacing pipih/Planaria).',
          'Pembiakan vegetatif: bahagian tumbuhan seperti akar (ubi keledek), batang (halia, ubi kentang, bawang) atau daun (setawar) tumbuh menjadi pokok baharu.',
        ],
        realLifeExample:
          'Petani di Cameron Highlands dan Johor sering membiakkan pokok pisang menggunakan anak pokok (sulur) dan menanam tebu menggunakan keratan batang. Ini ialah contoh pembiakan vegetatif (aseks) kerana petani mahu buah pisang dan tebu yang manisnya sama tepat seperti pokok induk.',
      },
      {
        title: 'Sistem Pembiakan Manusia, Kitar Haid & Kehamilan',
        titleEn: 'Human Reproductive System, Menstrual Cycle & Pregnancy',
        explanation:
          'Sistem pembiakan lelaki menghasilkan sperma di testis dan memindahkannya melalui duktus sperma serta uretra, manakala sistem pembiakan perempuan menghasilkan ovum di ovari. Persenyawaan berlaku di dalam tiub Fallopio apabila nukleus sperma bercantum dengan nukleus ovum membentuk zigot. Bagi perempuan yang belum hamil, kitar haid berlaku setiap kira-kira 28 hari dengan pengovulan lazimnya pada hari ke-14. Setelah zigot terhasil, ia membahagi menjadi embrio dan menempel pada dinding uterus yang tebal sebelum berkembang menjadi fetus yang dilindungi bendalir amnion.',
        keyPoints: [
          '4 fasa kitar haid 28 hari: Fasa haid (hari 1-5: dinding uterus luruh bersama darah), Fasa pemulihan (hari 6-11: dinding uterus dibina semula), Fasa subur/pengovulan (hari 12-17: ovum dibebaskan pada hari ke-14), Fasa prahaid (hari 18-28: dinding terus menebal untuk penempelan).',
          'Urutan perkembangan manusia selepas persenyawaan (ingat Z.E.F): Zigot -> Embrio -> Fetus -> Bayi.',
          'Plasenta membekalkan oksigen, glukosa, asid amino dan antibodi daripada ibu kepada fetus serta menyingkirkan karbon dioksida dan urea.',
          'Tali pusat menyambungkan fetus dengan plasenta, manakala pundi amnion berisi bendalir amnion untuk menyerap gegaran dan melindungi fetus.',
          'Ibu mengandung perlu mengambil makanan kaya zat besi (elak anemia), asid folik (perkembangan saraf), kalsium (tulang) dan mengelakkan rokok, alkohol serta dadah.',
        ],
        realLifeExample:
          'Di klinik kesihatan ibu dan anak di Malaysia, jururawat sering menasihatkan ibu hamil mengambil suplemen asid folik dan zat besi serta menjaga pemakanan seimbang kerana semua nutrien tersebut merentasi plasenta terus kepada bayi dalam kandungan.',
      },
      {
        title: 'Pembiakan Tumbuhan Berbunga & Percambahan Biji Benih',
        titleEn: 'Flowering Plant Reproduction & Seed Germination',
        explanation:
          'Bunga merupakan organ pembiakan seks bagi tumbuhan berbunga. Bahagian jantan bunga dipanggil stamen yang terdiri daripada anter (menghasilkan butir debunga) dan filamen, manakala bahagian betina dipanggil pistil yang terdiri daripada stigma, stil, ovari dan ovul. Pendebungaan ialah pemindahan butir debunga dari anter ke stigma oleh angin, serangga atau haiwan. Selepas persenyawaan dalam ovul, ovul berkembang menjadi biji benih manakala ovari berkembang menjadi buah yang boleh bercambah apabila syarat air, udara dan suhu sesuai dipenuhi.',
        keyPoints: [
          'Pendebungaan sendiri berlaku pada bunga sama atau pokok sama; pendebungaan kacuk berlaku antara dua pokok berbeza daripada spesies sama (menghasilkan variasi lebih baik dan biji benih lebih sihat).',
          'Bunga didebungakan oleh serangga mempunyai ranggi besar, berwarna cerah, berbau wangi dan bernektar; bunga didebungakan oleh angin mempunyai ranggi kecil/pudar, filamen panjang dan debunga ringan yang banyak.',
          'Struktur biji benih: Testa (kulit luar pelindung), Kotiledon (menyimpan makanan), Plumul (tumbuh menjadi pucuk), Radikel (tumbuh menjadi akar) dan Mikropil (liang kecil kemasukan air dan udara).',
          'Tiga syarat wajib percambahan biji benih (ingat A.U.S): Air (melembutkan testa & aktifkan enzim), Udara/Oksigen (untuk respirasi sel) dan Suhu yang sesuai (tindak balas enzim optimum).',
          'Cahaya matahari dan tanah TIDAK diperlukan untuk percambahan awal biji benih kerana embrio mendapat makanan daripada kotiledon sehingga daun pertama terbentuk.',
        ],
        realLifeExample:
          'Semasa eksperimen menanam taugeh (kacang hijau) di dalam bekas kapas lembap di dapur yang teduh, biji kacang hijau tetap bercambah dalam masa dua hari walaupun tiada cahaya matahari dan tiada tanah, kerana ia sudah cukup air, udara dan suhu bilik.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Ciri Bunga Didebungakan oleh Serangga vs Angin',
      headers: ['Ciri Bunga', 'Agen Pendebungaan: Serangga / Haiwan', 'Agen Pendebungaan: Angin'],
      rows: [
        ['Saiz & warna ranggi', 'Besar, terang dan berwarna-warni untuk tarik perhatian', 'Kecil, pudar (putih/hijau) atau tiada ranggi'],
        ['Bau dan nektar', 'Berbau wangi dan menghasilkan nektar manis', 'Tidak berbau dan tiada nektar'],
        ['Butir debunga', 'Sedikit, besar, berat dan melekit atau berduri', 'Sangat banyak, kecil, ringan dan licin'],
        ['Stamen & Stigma', 'Filamen pendek, stigma pendek dan melekit', 'Filamen panjang terjuntai, stigma besar dan berbulu'],
      ],
    },
    keyExperiment: {
      title: 'Mengkaji Syarat yang Diperlukan untuk Percambahan Biji Benih',
      aim: 'Menentukan bahawa air, udara (oksigen) dan suhu yang sesuai diperlukan untuk percambahan biji benih.',
      materials: '4 tabung uji (A, B, C, D), biji benih kacang hijau, kapas lembap, kapas kering, air didih sejuk, minyak masak, peti sejuk.',
      pm: 'Kehadiran air, udara dan suhu yang berbeza pada setiap tabung uji',
      pb: 'Keadaan percambahan biji benih selepas 5 hari',
      pd: 'Jenis dan bilangan biji benih kacang hijau (5 biji setiap tabung uji)',
      observation: 'Hanya biji benih dalam Tabung Uji A (kapas lembap + udara + suhu bilik) bercambah. Tabung B (kapas kering tanpa air), C (air didih + lapisan minyak tanpa udara) dan D (dalam peti sejuk pada suhu rendah) tidak bercambah.',
      conclusion: 'Biji benih memerlukan air, udara (oksigen) dan suhu yang sesuai untuk bercambah.',
    },
    workedExample: {
      title: 'Analisis Kitar Haid & Persenyawaan (Soalan UASA)',
      question:
        'Berdasarkan kitar haid normal 28 hari, haid seorang wanita bermula pada 1 Mac dan berakhir pada 5 Mac. Ramalkan tarikh pengovulan berlaku dan terangkan keadaan dinding uterus jika ovum yang dibebaskan berjaya disenyawakan oleh sperma.',
      steps: [
        'Langkah 1: Kira tarikh pengovulan. Pengovulan biasanya berlaku pada hari ke-14 kitar haid, iaitu pada 14 Mac.',
        'Langkah 2: Tentukan apa yang berlaku jika persenyawaan berjaya. Zigot terbentuk di tiub Fallopio lalu membahagi menjadi embrio.',
        'Langkah 3: Terangkan nasib dinding uterus. Dinding uterus kekal menebal dan kaya dengan salur darah supaya embrio boleh menempel dan berkembang, lalu haid tidak berlaku.',
      ],
      finalAnswer:
        'Pengovulan dijangka berlaku pada 14 Mac. Jika persenyawaan berlaku, dinding uterus tidak luruh sebaliknya terus menebal dan kaya dengan salur darah untuk membolehkan penempelan embrio.',
      examinerNote:
        'Ramai pelajar tersilap mengira hari ke-14 selepas hari ke-5 (jadi hari ke-19). Pengovulan dikira dari HARI PERTAMA haid bermula (1 Mac -> 14 Mac).',
    },
    quickFaq: [
      {
        question: 'Kenapa lapisan minyak dituangkan di atas air didih dalam eksperimen percambahan biji benih?',
        answer:
          'Air didih telah kehilangan oksigen terlarut semasa dipanaskan. Lapisan minyak bertindak sebagai penutup kedap udara untuk menghalang gas oksigen daripada udara luar melarut masuk semula ke dalam air.',
      },
      {
        question: 'Kenapa darah ibu dan darah fetus tidak bercampur secara terus di dalam plasenta?',
        answer:
          'Tekanan darah ibu yang tinggi boleh merosakkan salur darah fetus yang halus, dan kumpulan darah ibu serta fetus mungkin berbeza. Bahan seperti nutrien dan oksigen berpindah secara resapan merentasi membran nipis plasenta sahaja.',
      },
      {
        question: 'Kenapa petani lebih suka pendebungaan kacuk berbanding pendebungaan sendiri?',
        answer:
          'Pendebungaan kacuk menggabungkan bahan genetik daripada dua pokok berbeza, menghasilkan buah yang lebih besar, tanaman yang lebih tahan penyakit dan lebih mudah menyesuaikan diri dengan perubahan cuaca.',
      },
    ],
    classify: {
      instruction: 'Kelaskan kaedah pembiakan atau struktur berikut mengikut kategori yang tepat.',
      buckets: [
        { id: 'aseks', label: 'Kaedah Pembiakan Aseks' },
        { id: 'bunga', label: 'Bahagian Bunga (Jantan / Betina)' },
        { id: 'biji', label: 'Bahagian Biji Benih' },
      ],
      items: [
        { id: 'c4-1', text: 'Belahan dedua pada Amoeba', bucketId: 'aseks', reason: 'Satu induk membahagi terus kepada dua sel anak tanpa gamet.' },
        { id: 'c4-2', text: 'Pertunasan pada Hydra dan Yis', bucketId: 'aseks', reason: 'Individu baharu tumbuh sebagai tunas pada badan satu induk.' },
        { id: 'c4-3', text: 'Anter dan filamen (Stamen)', bucketId: 'bunga', reason: 'Organ pembiakan jantan bunga yang menghasilkan butir debunga.' },
        { id: 'c4-4', text: 'Stigma dan ovari (Pistil)', bucketId: 'bunga', reason: 'Organ pembiakan betina bunga tempat butir debunga mendarat dan ovul berada.' },
        { id: 'c4-5', text: 'Plumul dan radikel', bucketId: 'biji', reason: 'Bahagian embrio biji benih yang masing-masing tumbuh menjadi pucuk dan akar.' },
        { id: 'c4-6', text: 'Kotiledon', bucketId: 'biji', reason: 'Struktur biji benih yang menyimpan bekalan makanan untuk percambahan awal.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Laluan Persenyawaan & Percambahan',
      sentenceParts: [
        'Dalam pembiakan manusia, persenyawaan antara sperma dan ovum berlaku di dalam ',
        ' untuk membentuk zigot yang kemudiannya menempel pada dinding uterus. Dalam tumbuhan pula, selepas pendebungaan dan persenyawaan, ovul berkembang menjadi ',
        '. Apabila mendapat air, udara dan suhu yang sesuai, ',
        ' akan tumbuh ke bawah membentuk akar.',
      ],
      blanks: [
        { id: 'b1', answer: 'tiub Fallopio' },
        { id: 'b2', answer: 'biji benih' },
        { id: 'b3', answer: 'radikel' },
      ],
      wordBank: ['tiub Fallopio', 'biji benih', 'radikel', 'plumul', 'ovari'],
      explanation:
        'Persenyawaan berlaku di tiub Fallopio, ovul membentuk biji benih (ovari membentuk buah), dan radikel tumbuh menjadi akar semasa percambahan.',
    },
    myths: [
      {
        id: 'm4-1',
        statement: 'Biji benih memerlukan cahaya matahari untuk memulakan percambahan di dalam tanah.',
        isTrue: false,
        explanation: 'Salah. Percambahan awal hanya memerlukan air, udara dan suhu sesuai kerana makanan dibekalkan oleh kotiledon tanpa fotosintesis.',
      },
      {
        id: 'm4-2',
        statement: 'Pembiakan aseks menghasilkan anak yang mempunyai variasi genetik yang tinggi berbanding pembiakan seks.',
        isTrue: false,
        explanation: 'Salah. Pembiakan aseks menghasilkan anak yang seiras secara genetik (tiada variasi) dengan satu induknya.',
      },
      {
        id: 'm4-3',
        statement: 'Selepas persenyawaan pada bunga, ovari berkembang menjadi buah manakala ovul menjadi biji benih.',
        isTrue: true,
        explanation: 'Betul. Ovari membengkak melindungi biji benih dan membentuk isi buah.',
      },
      {
        id: 'm4-4',
        statement: 'Bendalir amnion melindungi fetus daripada gegaran atau hentakan fizikal sepanjang kehamilan.',
        isTrue: true,
        explanation: 'Betul. Bendalir amnion bertindak sebagai kusyen penyerap hentakan dan membolehkan fetus bergerak bebas.',
      },
    ],
  },

  'f1-5': {
    chapterId: 'f1-5',
    detailedSections: [
      {
        title: 'Sifat Fizik vs Sifat Kimia & Teori Kinetik Jirim',
        titleEn: 'Physical vs Chemical Properties & Kinetic Theory of Matter',
        explanation:
          'Jirim ialah segala sesuatu yang mempunyai jisim dan memenuhi ruang, termasuk udara yang tidak kelihatan. Jirim mempunyai sifat fizik (seperti takat lebur, takat didih, warna dan ketumpatan yang boleh diukur tanpa menukar identiti bahan) dan sifat kimia (kebolehan bahan bertindak balas menghasilkan bahan baharu seperti pengaratan atau kebolehbakaran). Menurut Teori Kinetik Jirim, semua jirim terdiri daripada zarah-zarah halus yang diskret dan sentiasa bergerak secara rawak. Susunan, jarak dan pergerakan zarah inilah yang menentukan sama ada jirim berada dalam keadaan pepejal, cecair atau gas.',
        keyPoints: [
          'Sifat fizik tidak membentuk bahan baharu (contoh: ais mencair menjadi air, gula larut dalam teh); sifat kimia membentuk bahan baharu dengan sifat berbeza (contoh: paku besi berkarat, kertas terbakar menjadi abu).',
          'Pepejal: zarah tersusun sangat rapat dan teratur, daya tarikan sangat kuat, hanya bergetar pada kedudukan tetap; bentuk dan isipadu tetap.',
          'Cecair: zarah tersusun rapat tetapi tidak teratur, daya tarikan sederhana, bergerak bebas dan menggelongsor; isipadu tetap tetapi ikut bentuk bekas.',
          'Gas: zarah berjauhan, daya tarikan sangat lemah, bergerak rawak dengan sangat laju dan berlanggar; mudah dimampatkan, bentuk dan isipadu ikut bekas.',
          'Udara ialah jirim kerana belon yang ditiup menjadi lebih berat dan memenuhi ruang di dalamnya, manakala cahaya dan bunyi bukan jirim.',
        ],
        realLifeExample:
          'Apabila anda memancitkan penyembur minyak wangi di satu sudut bilik tidur, bau wangi itu cepat tersebar ke seluruh bilik kerana zarah gas bergerak pantas dan memenuhi ruang kosong antara zarah udara.',
      },
      {
        title: 'Kadar Resapan dalam Tiga Keadaan Jirim',
        titleEn: 'Rate of Diffusion in the Three States of Matter',
        explanation:
          'Resapan ialah pergerakan zarah-zarah dari kawasan berkepekatan tinggi ke kawasan berkepekatan rendah melalui ruang antara zarah lain secara rawak. Kewujudan ruang antara zarah dan gerakan berterusan membuktikan kebenaran Teori Kinetik Jirim. Kadar resapan paling laju berlaku di dalam gas kerana ruang antara zarah gas sangat besar dan zarahnya bergerak sangat pantas. Sebaliknya, kadar resapan dalam pepejal adalah paling perlahan kerana zarahnya tersusun sangat rapat dengan ruang yang hampir tiada.',
        keyPoints: [
          'Susunan kadar resapan daripada paling perlahan ke paling laju: Pepejal < Cecair < Gas.',
          'Dalam eksperimen kuprum(II) sulfat dalam agar-agar (pepejal), warna biru mengambil masa beberapa hari untuk tersebar; dalam air (cecair), ia mengambil masa beberapa jam.',
          'Gas bromin berwarna perang merah memenuhi balang gas dalam masa beberapa minit sahaja apabila penutup dibuka.',
          'Kadar resapan meningkat apabila suhu dinaikkan kerana zarah mendapat lebih banyak tenaga kinetik dan bergerak lebih pantas.',
          'Jisim zarah lebih ringan juga meresap lebih cepat daripada zarah yang lebih berat.',
        ],
        realLifeExample:
          'Apabila uncang teh dicelupkan ke dalam secawan air panas, warna teh perang tersebar jauh lebih cepat berbanding di dalam air sejuk kerana tenaga kinetik molekul air panas lebih tinggi.',
      },
      {
        title: 'Perubahan Keadaan Jirim & Suhu Malar',
        titleEn: 'Changes of State of Matter & Constant Temperature',
        explanation:
          'Jirim boleh berubah daripada satu keadaan kepada keadaan lain apabila haba diserap atau dibebaskan. Proses yang menyerap haba (ingat Pe.Pe.Pe: Peleburan, Pendidihan/Penyejatan, Pemejalwapan) menyebabkan zarah memperoleh tenaga kinetik lalu bergerak lebih pantas dan berjauhan. Proses yang membebaskan haba (Pembekuan, Kondensasi, Pengendapan) menyebabkan zarah kehilangan tenaga lalu bergerak perlahan dan semakin rapat. Semasa perubahan fasa seperti ais sedang melebur (0°C) atau air sedang mendidih (100°C), suhu kekal malar walaupun dipanaskan kerana haba digunakan untuk mengatasi daya tarikan antara zarah, bukan untuk menaikkan suhu.',
        keyPoints: [
          'Serap haba: Peleburan (pepejal -> cecair), Pendidihan & Penyejatan (cecair -> gas), Pemejalwapan (pepejal -> gas, contoh: ubat gegat, ais kering, iodin).',
          'Bebas haba: Pembekuan (cecair -> pepejal), Kondensasi (gas -> cecair), Pengendapan (gas -> pepejal).',
          'Pendidihan berlaku pada takat didih (100°C bagi air tulen) di seluruh cecair, manakala penyejatan berlaku pada sebarang suhu di bawah takat didih hanya di permukaan cecair.',
          'Semasa peleburan dan pendidihan, suhu kekal malar kerana haba diserap untuk memutuskan atau mengatasi daya tarikan antara zarah.',
          'Jisim jirim kekal sama sebelum dan selepas perubahan keadaan kerana bilangan zarah tidak berubah, hanya susunan dan jaraknya yang berubah.',
        ],
        realLifeExample:
          'Di pasar malam, peniaga meletakkan ubat gegat (naftalena) atau blok ais kering untuk mengekalkan kesegaran; ais kering terus bertukar menjadi wap putih sejuk tanpa menjadi cecair terlebih dahulu melalui proses pemejalwapan.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Zarah Pepejal, Cecair dan Gas',
      headers: ['Ciri Zarah', 'Pepejal', 'Cecair', 'Gas'],
      rows: [
        ['Susunan zarah', 'Rapat dan teratur', 'Rapat tetapi tidak teratur', 'Sangat berjauhan dan rawak'],
        ['Pergerakan zarah', 'Bergetar di kedudukan tetap', 'Bergerak bebas dan menggelongsor', 'Bergerak rawak dengan sangat laju'],
        ['Daya tarikan antara zarah', 'Sangat kuat', 'Sederhana kuat', 'Sangat lemah'],
        ['Kebolehmampatan', 'Tidak boleh dimampatkan', 'Sukar dimampatkan', 'Mudah dimampatkan'],
        ['Kadar resapan', 'Sangat perlahan', 'Sederhana', 'Sangat laju'],
      ],
    },
    keyExperiment: {
      title: 'Menentukan Suhu Malar Semasa Peleburan Ais dan Pendidihan Air',
      aim: 'Mengkaji perubahan suhu semasa ais melebur sehingga air mendidih.',
      materials: 'Kiub ais, bikar 250 mL, termometer makmal, penunu Bunsen, tungku kaki tiga, kasa dawai, rod kaca pengacau, jam randik.',
      pm: 'Masa pemanasan (minit)',
      pb: 'Suhu ais dan air (°C)',
      pd: 'Jisim awal ais dan keamatan nyalaan penunu Bunsen',
      observation: 'Suhu kekal malar pada 0°C sehingga semua ais cair, kemudian meningkat sekata sehingga 100°C lalu kekal malar pada 100°C semasa air mendidih.',
      conclusion: 'Suhu kekal malar semasa perubahan keadaan (peleburan pada 0°C dan pendidihan pada 100°C) kerana tenaga haba digunakan untuk mengatasi daya tarikan antara zarah.',
    },
    workedExample: {
      title: 'Mentafsir Graf Pemanasan Bahan (Soalan UASA)',
      question:
        'Sebuah bikar berisi ais pada -5°C dipanaskan berterusan sehingga menjadi stim. Graf menunjukkan suhu meningkat dari -5°C ke 0°C, kemudian mendatar pada 0°C selama 4 minit, lalu naik ke 100°C dan mendatar semula. Terangkan mengapa suhu mendatar pada 0°C dan nyatakan keadaan jirim pada suhu 50°C.',
      steps: [
        'Langkah 1: Kenal pasti proses pada 0°C. Pada suhu 0°C, ais sedang mengalami proses peleburan daripada pepejal kepada cecair.',
        'Langkah 2: Jelaskan sebab suhu mendatar. Tenaga haba yang diserap digunakan sepenuhnya untuk mengatasi daya tarikan antara zarah ais, jadi tenaga kinetik purata zarah tidak meningkat.',
        'Langkah 3: Tentukan keadaan jirim pada 50°C. Suhu 50°C berada di antara takat lebur (0°C) dan takat didih (100°C), maka ia berada dalam keadaan cecair.',
      ],
      finalAnswer:
        'Suhu mendatar pada 0°C kerana tenaga haba yang diserap digunakan untuk mengatasi daya tarikan antara zarah ais bagi menukar pepejal kepada cecair. Pada suhu 50°C, jirim berada dalam keadaan cecair.',
      examinerNote:
        'Gunakan frasa tepat "mengatasi daya tarikan antara zarah" dan elakkan menulis "haba hilang ke udara" apabila menjawab soalan lengkung pemanasan.',
    },
    quickFaq: [
      {
        question: 'Kenapa titisan air terbentuk di luar gelas air sirap ais walaupun gelas tidak bocor?',
        answer:
          'Wap air panas di udara luar menyentuh permukaan gelas yang sejuk lalu membebaskan haba dan bertukar menjadi cecair melalui proses kondensasi.',
      },
      {
        question: 'Kenapa ubat gegat di dalam almari baju semakin mengecil tanpa meninggalkan kesan air?',
        answer:
          'Ubat gegat (naftalena) mengalami proses pemejalwapan, iaitu berubah terus daripada keadaan pepejal kepada gas apabila menyerap haba dari persekitaran.',
      },
      {
        question: 'Kenapa jisim air selepas ais cair tidak berkurang walaupun ais kelihatan menyusut isipadunya?',
        answer:
          'Bilangan zarah air kekal sama sebelum dan selepas ais melebur. Ais hanya berubah susunan zarahnya daripada kekisi terbuka kepada zarah cecair yang lebih padat.',
      },
    ],
    classify: {
      instruction: 'Kelaskan setiap contoh berikut kepada Sifat Fizik, Proses Menyerap Haba atau Proses Membebaskan Haba.',
      buckets: [
        { id: 'serap', label: 'Proses Serap Haba' },
        { id: 'bebas', label: 'Proses Bebas Haba' },
        { id: 'kimia', label: 'Perubahan / Sifat Kimia' },
      ],
      items: [
        { id: 'c5-1', text: 'Pemejalwapan ais kering', bucketId: 'serap', reason: 'Pepejal menyerap haba untuk terus berubah menjadi gas.' },
        { id: 'c5-2', text: 'Peleburan lilin dan ais', bucketId: 'serap', reason: 'Zarah pepejal menyerap haba untuk mengatasi daya tarikan menjadi cecair.' },
        { id: 'c5-3', text: 'Kondensasi wap air pada cermin bilik mandi', bucketId: 'bebas', reason: 'Zarah gas membebaskan haba dan menjadi perlahan untuk membentuk cecair.' },
        { id: 'c5-4', text: 'Pembekuan air menjadi kiub ais', bucketId: 'bebas', reason: 'Cecair membebaskan haba ke dalam peti sejuk beku sehingga zarah tersusun rapat.' },
        { id: 'c5-5', text: 'Pengaratan pagar besi', bucketId: 'kimia', reason: 'Besi bertindak balas dengan oksigen dan air membentuk karat (bahan baharu).' },
        { id: 'c5-6', text: 'Pembakaran kayu api menjadi abu', bucketId: 'kimia', reason: 'Menghasilkan bahan baharu yang tidak dapat berbalik kepada kayu asal.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Konsep Resapan & Perubahan Jirim',
      sentenceParts: [
        'Menurut Teori Kinetik Jirim, kadar resapan paling laju berlaku dalam keadaan ',
        ' kerana zarah-zarahnya berjauhan dan bergerak sangat pantas. Apabila air di dalam cerek mula mendidih pada 100°C, suhu kekal malar kerana haba digunakan untuk ',
        ' daya tarikan antara zarah. Sebaliknya, pembentukan embun pada daun di waktu pagi ialah hasil daripada proses ',
        ' yang membebaskan haba.',
      ],
      blanks: [
        { id: 'b1', answer: 'gas' },
        { id: 'b2', answer: 'mengatasi' },
        { id: 'b3', answer: 'kondensasi' },
      ],
      wordBank: ['gas', 'mengatasi', 'kondensasi', 'pepejal', 'pemejalwapan'],
      explanation:
        'Resapan paling laju dalam gas; semasa mendidih haba mengatasi daya tarikan zarah; embun terhasil apabila wap air di udara terkondensasi menjadi titisan cecair.',
    },
    myths: [
      {
        id: 'm5-1',
        statement: 'Udara tidak dikira sebagai jirim kerana kita tidak dapat melihatnya dengan mata kasar.',
        isTrue: false,
        explanation: 'Salah. Udara mempunyai jisim dan memenuhi ruang (contohnya udara dalam tayar dan belon), jadi udara ialah jirim.',
      },
      {
        id: 'm5-2',
        statement: 'Penyejatan hanya boleh berlaku apabila air mencapai suhu 100°C.',
        isTrue: false,
        explanation: 'Salah. Pakaian basah kering di ampaian pada suhu bilik sekitar 30°C membuktikan penyejatan berlaku pada sebarang suhu di bawah takat didih.',
      },
      {
        id: 'm5-3',
        statement: 'Apabila sekeping coklat cair di dalam kereta panas, sifat fizik berubah tetapi jisim coklat masih sama.',
        isTrue: true,
        explanation: 'Betul. Perubahan fasa daripada pepejal ke cecair ialah perubahan fizik yang mengekalkan bilangan zarah dan jisim keseluruhan.',
      },
      {
        id: 'm5-4',
        statement: 'Semasa air membeku menjadi ais pada 0°C, zarah air menyerap tenaga haba daripada persekitaran.',
        isTrue: false,
        explanation: 'Salah. Pembekuan membebaskan tenaga haba ke persekitaran supaya zarah menjadi perlahan dan membentuk susunan pepejal yang rapat.',
      },
    ],
  },

  'f1-6': {
    chapterId: 'f1-6',
    detailedSections: [
      {
        title: 'Struktur Atom & Pengelasan Logam vs Bukan Logam',
        titleEn: 'Atomic Structure & Metals vs Non-metals',
        explanation:
          'Semua jirim terbina daripada zarah paling asas yang dipanggil atom. Di tengah atom terdapat nukleus yang mengandungi proton bercas positif dan neutron yang neutral, manakala elektron bercas negatif bergerak mengelilingi nukleus pada petala. Dalam atom neutral, bilangan proton sentiasa sama dengan bilangan elektron supaya cas keseluruhan menjadi sifar. Unsur dalam Jadual Berkala disusun mengikut nombor proton dan dikelaskan kepada logam (seperti besi, kuprum dan aluminium) serta bukan logam (seperti karbon, sulfur dan oksigen) berdasarkan sifat fizik masing-masing.',
        keyPoints: [
          'Zarah subatom (ingat P.N.E): Proton (+1, di dalam nukleus), Neutron (0/neutral, di dalam nukleus), Elektron (-1, mengorbit di luar nukleus).',
          'Molekul pula ialah gabungan dua atau lebih atom secara kimia, sama ada daripada jenis sama (O2) atau berbeza (H2O).',
          'Sifat logam: permukaan berkilau, mulur (boleh ditarik menjadi dawai), boleh ditempa (boleh diketuk menjadi kepingan nipis), konduktor haba dan elektrik yang baik, serta takat lebur tinggi (kecuali merkuri yang berbentuk cecair).',
          'Sifat bukan logam: permukaan pudar, rapuh dan mudah pecah jika diketuk, penebat elektrik dan haba (kecuali karbon/grafit yang mengkonduksikan elektrik), serta takat lebur dan ketumpatan rendah.',
          'Dalam Jadual Berkala, logam terletak di sebelah kiri dan tengah, manakala bukan logam terletak di sebelah kanan.',
        ],
        realLifeExample:
          'Pendawaian elektrik di rumah di Malaysia menggunakan teras wayar kuprum (logam mulur dan konduktor elektrik sangat baik) yang dibalut dengan plastik PVC (bukan logam penebat elektrik supaya pengguna tidak terkena renjatan).',
      },
      {
        title: 'Perbezaan Unsur, Sebatian dan Campuran',
        titleEn: 'Differences Between Elements, Compounds and Mixtures',
        explanation:
          'Jirim boleh dikelaskan kepada unsur, sebatian dan campuran bergantung kepada cara zarahnya bergabung. Unsur ialah bahan paling ringkas yang terdiri daripada satu jenis atom sahaja dan tidak boleh diuraikan secara kimia. Sebatian terbentuk apabila dua atau lebih unsur bergabung secara kimia dengan nisbah tetap melalui tindak balas kimia yang melibatkan haba atau cahaya, menghasilkan bahan baharu dengan sifat yang sama sekali berbeza daripada unsur asalnya. Sebaliknya, campuran terdiri daripada dua atau lebih bahan yang bercampur secara fizik tanpa ikatan kimia dan masih mengekalkan sifat asal setiap komponen.',
        keyPoints: [
          'Unsur: hanya satu jenis atom (contoh: emas Au, oksigen O2, karbon C).',
          'Sebatian: gabungan kimia dengan nisbah tetap, membentuk bahan baharu dan hanya boleh diasingkan secara kimia seperti elektrolisis (contoh: air H2O, garam biasa NaCl, karbon dioksida CO2).',
          'Campuran: gabungan fizik tanpa nisbah tetap, tiada bahan baharu terbentuk, mudah diasingkan secara fizik (contoh: udara, air laut, teh tarik, serbuk besi dan serbuk sulfur).',
          'Semasa pembentukan sebatian (contoh: besi + sulfur dipanaskan menjadi besi sulfida), haba dibebaskan atau diserap dan besi sulfida yang terhasil tidak lagi tertarik kepada magnet.',
          'Dalam campuran serbuk besi dan serbuk sulfur yang tidak dipanaskan, serbuk besi masih boleh ditarik keluar menggunakan magnet bar.',
        ],
        realLifeExample:
          'Logam natrium sangat reaktif dan meletup dalam air manakala gas klorin sangat beracun. Namun apabila kedua-duanya bergabung secara kimia membentuk sebatian natrium klorida (garam masakan), sifatnya berubah sepenuhnya menjadi bahan selamat yang digunakan dalam masakan harian.',
      },
      {
        title: '7 Kaedah Pengasingan Campuran Secara Fizik',
        titleEn: '7 Physical Methods to Separate Mixtures',
        explanation:
          'Oleh sebab komponen dalam sesuatu campuran tidak terikat secara kimia, kita boleh mengasingkannya semula menggunakan kaedah fizik berdasarkan perbezaan sifat fizik masing-masing. Contohnya, perbezaan saiz zarah membolehkan kita menggunakan penurasan, manakala perbezaan takat didih membolehkan pengasingan melalui penyulingan. Bagi bahan yang mempunyai sifat magnetik seperti besi, nikel dan kobalt, magnet bar boleh menarik bahan tersebut keluar serta-merta. Pengetahuan tentang ketujuh-tujuh kaedah ini amat penting untuk menjawab soalan penyiasatan dan aplikasi makmal.',
        keyPoints: [
          'Penurasan (Filtration): mengasingkan pepejal tidak larut daripada cecair (contoh: pasir daripada air melalui kertas turas).',
          'Penyulingan (Distillation): mengasingkan dua cecair terlarut campur berbeza takat didih atau mendapat air tulen daripada air garam melalui pendidihan dan kondensasi.',
          'Pemisahan menggunakan magnet: mengasingkan bahan magnetik (besi, keluli, nikel, kobalt) daripada bahan bukan magnetik (sulfur, pasir).',
          'Pengenapan (Sedimentation) & Pengapungan (Floatation): mengasingkan pepejal berat yang mendak ke dasar atau bahan kurang tumpat yang terapung di permukaan (seperti minyak di atas air).',
          'Penyejatan/Penghabluran mendapat pepejal terlarut (garam dari air laut), manakala Kromatografi mengasingkan campuran pewarna kecil seperti dakwat pen atau pewarna makanan.',
        ],
        realLifeExample:
          'Di loji rawatan air di Malaysia, batu kerikil dan pasir ditapis menggunakan prinsip penurasan sebelum air dirawat. Untuk memantau kes tulen dakwat dokumen atau pewarna makanan di makmal forensik pula, ahli kimia menggunakan kromatografi kertas.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Unsur, Sebatian dan Campuran',
      headers: ['Ciri Perbandingan', 'Unsur', 'Sebatian', 'Campuran'],
      rows: [
        ['Cara pembentukan', 'Wujud semula jadi (satu jenis atom)', 'Tindak balas kimia (ada perubahan haba)', 'Pencampuran secara fizik (tiada tindak balas)'],
        ['Pembentukan bahan baharu', 'Tiada (bahan tulen tunggal)', 'Ya (sifat berbeza daripada unsur asal)', 'Tidak (sifat asal setiap bahan kekal)'],
        ['Nisbah komponen', 'Satu jenis zarah sahaja', 'Tetap (contoh H2O sentiasa 2:1)', 'Tidak tetap (boleh ubah sesuka hati)'],
        ['Kaedah pengasingan', 'Tidak boleh diuraikan lagi secara kimia', 'Kaedah kimia sahaja (contoh: elektrolisis)', 'Kaedah fizik (penurasan, penyulingan, magnet)'],
      ],
    },
    keyExperiment: {
      title: 'Mengasingkan Campuran Garam, Pasir dan Serbuk Besi',
      aim: 'Mengasingkan campuran serbuk besi, pasir dan garam biasa menggunakan kaedah fizik yang sesuai.',
      materials: 'Campuran serbuk besi + pasir + garam, magnet bar dibalut kertas, bikar, rod kaca, air, corong turas, kertas turas, kelalang kon, mangkuk penyejat, penunu Bunsen.',
      pm: 'Kaedah pengasingan fizik yang digunakan pada setiap peringkat',
      pb: 'Komponen tulen yang berjaya diasingkan',
      pd: 'Jisim awal campuran bahan',
      observation: 'Serbuk besi melekat pada magnet; pasir tertinggal sebagai baki di atas kertas turas; kristal garam putih terbentuk dalam mangkuk penyejat selepas air tersejat.',
      conclusion: 'Campuran dapat diasingkan secara fizik mengikut urutan: tarikan magnet (serbuk besi) -> pelarutan dan penurasan (pasir) -> penyejatan (garam).',
    },
    workedExample: {
      title: 'Membezakan Campuran vs Sebatian & Memilih Kaedah Pengasingan (Soalan UASA)',
      question:
        'Seorang murid mencampurkan serbuk besi dan serbuk sulfur di dalam piring petri (Sampel X), kemudian memanaskan separuh daripada campuran itu dengan kuat di dalam mangkuk pijar sehingga berbara merah membentuk pepejal hitam (Sampel Y). Terangkan kesan mendekatkan magnet bar kepada Sampel X dan Sampel Y.',
      steps: [
        'Langkah 1: Kenal pasti jenis jirim Sampel X. Sampel X ialah campuran kerana tiada pemanasan atau tindak balas kimia berlaku; sifat asal besi kekal.',
        'Langkah 2: Kenal pasti jenis jirim Sampel Y. Pemanasan menyebabkan tindak balas kimia membentuk sebatian baharu iaitu besi(II) sulfida dengan sifat yang berbeza.',
        'Langkah 3: Nyatakan pemerhatian magnet. Magnet menarik serbuk besi daripada Sampel X, tetapi tidak dapat menarik Sampel Y.',
      ],
      finalAnswer:
        'Pada Sampel X (campuran), serbuk besi tertarik kepada magnet kerana sifat magnetik besi masih kekal. Pada Sampel Y (sebatian besi sulfida), pepejal hitam tidak tertarik kepada magnet kerana bahan baharu telah terbentuk secara kimia.',
      examinerNote:
        'Jangan tulis "besi lebur" pada Sampel Y. Pastikan sebut "sebatian baharu besi sulfida terbentuk melalui tindak balas kimia".',
    },
    quickFaq: [
      {
        question: 'Kenapa garam yang larut dalam air tidak boleh diasingkan menggunakan kertas turas?',
        answer:
          'Zarah garam yang terlarut terlalu halus dan melepasi liang-liang seni kertas turas bersama molekul air. Ia mesti diasingkan melalui penyejatan (untuk mendapat garam) atau penyulingan (untuk mendapat air tulen).',
      },
      {
        question: 'Kenapa grafit (mata pensel) boleh mengalirkan elektrik sedangkan ia diperbuat daripada karbon iaitu bukan logam?',
        answer:
          'Grafit mempunyai struktur lapisan karbon dengan elektron yang bebas bergerak di antara lapisan tersebut. Ini menjadikannya satu-satunya pengecualian utama bukan logam yang mengkonduksikan elektrik.',
      },
      {
        question: 'Kenapa air (H2O) dikelaskan sebagai sebatian dan bukan campuran gas hidrogen dengan gas oksigen?',
        answer:
          'Gas hidrogen mudah terbakar dan gas oksigen membantu pembakaran, tetapi apabila bergabung secara kimia pada nisbah tetap 2:1 membentuk air, sifatnya berubah menjadi cecair yang memadamkan api.',
      },
    ],
    classify: {
      instruction: 'Kelaskan bahan dan kaedah berikut kepada Unsur, Sebatian atau Kaedah Pengasingan Fizik.',
      buckets: [
        { id: 'unsur', label: 'Unsur / Logam / Bukan Logam' },
        { id: 'sebatian', label: 'Sebatian Kimia' },
        { id: 'asing', label: 'Kaedah Pengasingan Fizik' },
      ],
      items: [
        { id: 'c6-1', text: 'Kuprum (Cu)', bucketId: 'unsur', reason: 'Unsur logam tulen yang terdiri daripada atom kuprum sahaja.' },
        { id: 'c6-2', text: 'Gas Oksigen (O2)', bucketId: 'unsur', reason: 'Unsur bukan logam yang terbentuk daripada satu jenis atom iaitu oksigen.' },
        { id: 'c6-3', text: 'Air suling (H2O)', bucketId: 'sebatian', reason: 'Sebatian hasil gabungan kimia hidrogen dan oksigen dalam nisbah tetap.' },
        { id: 'c6-4', text: 'Natrium klorida (Garam biasa)', bucketId: 'sebatian', reason: 'Sebatian kimia yang terhasil daripada tindak balas natrium dan klorin.' },
        { id: 'c6-5', text: 'Kromatografi kertas', bucketId: 'asing', reason: 'Kaedah fizik untuk mengasingkan campuran kecil seperti pewarna dakwat.' },
        { id: 'c6-6', text: 'Penyulingan berperingkat', bucketId: 'asing', reason: 'Kaedah fizik untuk mengasingkan cecair terlarut campur berbeza takat didih.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Konsep Atom & Pengelasan Jirim',
      sentenceParts: [
        'Di dalam nukleus sesuatu atom terdapat proton bercas positif dan ',
        ' yang neutral, manakala elektron bercas negatif bergerak mengelilinginya. Apabila dua unsur bertindak balas secara kimia membentuk bahan baharu dengan sifat berbeza, bahan tersebut dipanggil ',
        '. Sebaliknya, campuran seperti pasir dan air boleh diasingkan dengan mudah menggunakan kaedah ',
        '.',
      ],
      blanks: [
        { id: 'b1', answer: 'neutron' },
        { id: 'b2', answer: 'sebatian' },
        { id: 'b3', answer: 'penurasan' },
      ],
      wordBank: ['neutron', 'sebatian', 'penurasan', 'elektrolisis', 'elektron'],
      explanation:
        'Nukleus mengandungi proton dan neutron; gabungan kimia membentuk sebatian; pasir yang tidak larut dalam air diasingkan melalui penurasan.',
    },
    myths: [
      {
        id: 'm6-1',
        statement: 'Semua logam berada dalam keadaan pepejal pada suhu bilik.',
        isTrue: false,
        explanation: 'Salah. Merkuri ialah logam yang wujud dalam keadaan cecair pada suhu bilik dan digunakan dalam termometer makmal.',
      },
      {
        id: 'm6-2',
        statement: 'Dalam atom yang neutral, bilangan proton di dalam nukleus sentiasa sama dengan bilangan elektron.',
        isTrue: true,
        explanation: 'Betul. Cas positif daripada proton diimbangi sepenuhnya oleh cas negatif daripada elektron.',
      },
      {
        id: 'm6-3',
        statement: 'Air laut ialah sebatian kerana rasanya masin dan tidak kelihatan seperti pepejal garam.',
        isTrue: false,
        explanation: 'Salah. Air laut ialah campuran air dan garam terlarut tanpa nisbah tetap serta boleh diasingkan melalui penyejatan atau penyulingan.',
      },
      {
        id: 'm6-4',
        statement: 'Besi(II) sulfida yang terhasil daripada pemanasan besi dan sulfur hanya boleh diasingkan semula melalui kaedah kimia.',
        isTrue: true,
        explanation: 'Betul. Kerana besi(II) sulfida ialah sebatian kimia baharu, ia tidak boleh diasingkan menggunakan magnet atau kaedah fizik lain.',
      },
    ],
  },

  'f1-7': {
    chapterId: 'f1-7',
    detailedSections: [
      {
        title: 'Komposisi Udara & Kitar Oksigen serta Kitar Karbon',
        titleEn: 'Composition of Air & Oxygen/Carbon Cycles',
        explanation:
          'Udara di atmosfera bukanlah satu unsur tunggal, sebaliknya merupakan campuran beberapa gas dalam peratusan yang hampir tetap. Komponen terbesar udara ialah nitrogen (78%), diikuti oleh oksigen (21%), gas nadir dan bahan lain seperti wap air dan habuk (0.97%), serta karbon dioksida (0.03%). Untuk memastikan bekalan oksigen dan karbon dioksida di Bumi sentiasa seimbang, alam semula jadi bergantung kepada Kitar Oksigen dan Kitar Karbon. Proses respirasi haiwan, pembakaran bahan api dan pereputan menggunakan oksigen serta membebaskan karbon dioksida, manakala fotosintesis tumbuhan hijau menyerap karbon dioksida dan mengembalikan oksigen ke atmosfera.',
        keyPoints: [
          'Komposisi udara bersih (ingat N.O.G.K): Nitrogen 78%, Oksigen 21%, Gas nadir & wap air 0.97%, Karbon dioksida 0.03%.',
          'Ujian pengesahan gas: Oksigen menyalakan semula kayu uji berbara; Karbon dioksida mengeruhkan air kapur dan memadamkan kayu uji menyala; Hidrogen menghasilkan bunyi "pop" dengan kayu uji menyala.',
          'Kegunaan gas: Oksigen (perubatan, kimpalan, roket), Nitrogen (penyejuk makanan, isi bungkusan kerepek elak tengik, baja), Karbon dioksida (minuman berkarbonat, alat pemadam api), Gas nadir seperti Helium (belon cuaca) dan Argon (mentol lampu).',
          'Tiga proses yang membebaskan karbon dioksida dan menggunakan oksigen: Respirasi, Pembakaran dan Pereputan oleh pengurai.',
          'Satu proses utama yang menggunakan karbon dioksida dan membebaskan oksigen: Fotosintesis oleh tumbuhan hijau dan fitoplankton.',
        ],
        realLifeExample:
          'Bungkusan keropok lekor atau kentang goreng di kedai runcit digembungkan dengan gas nitrogen (78% komposisi udara) supaya keropok tidak lemau, tidak mudah hancur dan lemaknya tidak teroksida menjadi tengik.',
      },
      {
        title: 'Pembakaran, Segi Tiga Api & Alat Pemadam Api',
        titleEn: 'Combustion, Fire Triangle & Fire Extinguishers',
        explanation:
          'Pembakaran ialah tindak balas kimia antara sesuatu bahan api dengan oksigen untuk menghasilkan tenaga haba dan tenaga cahaya. Pembakaran hanya boleh berlaku dan berterusan apabila ketiga-tiga syarat Segi Tiga Api hadir serentak, iaitu bahan api, oksigen dan haba yang mencapai takat suhu nyalaan. Jika salah satu daripada tiga syarat ini disingkirkan, api akan padam serta-merta. Prinsip inilah yang digunakan dalam reka bentuk pelbagai jenis alat pemadam api supaya sesuai dengan punca kebakaran sama ada pepejal, cecair mudah terbakar, gas atau peralatan elektrik.',
        keyPoints: [
          'Tiga syarat Segi Tiga Api: Bahan api + Oksigen + Haba.',
          'Menyingkirkan oksigen dilakukan dengan menyelimuti api menggunakan selimut api, buih atau gas karbon dioksida yang lebih tumpat daripada udara.',
          'Menyingkirkan haba dilakukan dengan menyembur air ke atas kebakaran bahan pepejal seperti kayu, kain dan kertas.',
          'JANGAN sesekali menyembur air ke atas kebakaran minyak petrol/minyak masak (minyak kurang tumpat akan terapung di atas air dan merebakkan api) atau peralatan elektrik hidup (risiko renjatan elektrik).',
          'Pemadam api karbon dioksida atau serbuk kering paling sesuai untuk kebakaran elektrik dan cecair mudah terbakar.',
        ],
        realLifeExample:
          'Sekiranya minyak masak di dalam kuali tiba-tiba menyambar api di dapur rumah, cara paling selamat ialah mematikan dapur gas dan menutup kuali dengan penutup periuk logam atau selimut api lembap untuk memutuskan bekalan oksigen, bukannya menyimbah air.',
      },
      {
        title: 'Pencemaran Udara & Langkah Kawalan',
        titleEn: 'Air Pollution & Control Measures',
        explanation:
          'Pencemaran udara berlaku apabila gas toksik, asap atau zarah terampai hadir dalam atmosfera pada kepekatan yang memudaratkan manusia, haiwan dan alam sekitar. Pencemar udara berpunca daripada aktiviti manusia seperti ekzos kenderaan bermotor, pembakaran terbuka, kilang industri dan penggunaan bahan kimia pendingin. Setiap bahan pencemar membawa kesan kerosakan yang spesifik, contohnya sulfur dioksida dan nitrogen dioksida menyebabkan hujan asid manakala klorofluorokarbon (CFC) menipiskan lapisan ozon. Oleh itu, penggunaan pengangkutan awam, penapis asap kilang dan undang-undang larangan pembakaran terbuka amat penting untuk menjaga kualiti udara.',
        keyPoints: [
          'Gas sulfur dioksida (SO2) dan nitrogen dioksida (NO2) dari kilang dan kenderaan larut dalam air hujan membentuk hujan asid yang menghakis bangunan dan mengasidkan tanah/sungai.',
          'Karbon monoksida (CO) daripada pembakaran tidak lengkap enjin kereta ialah gas beracun yang mengurangkan keupayaan darah mengangkut oksigen.',
          'Klorofluorokarbon (CFC) daripada tin aerosol lama dan peti sejuk menipiskan lapisan ozon, menyebabkan lebih banyak sinaran ultraungu (UV) sampai ke Bumi dan mencetuskan kanser kulit.',
          'Karbon dioksida (CO2) yang berlebihan memerangkap haba di atmosfera, menyebabkan kesan rumah hijau dan pemanasan global.',
          'Zarah halus seperti jelaga, habuk dan asap daripada pembakaran terbuka menyebabkan jerebu serta penyakit respiratori seperti asma dan bronkitis.',
        ],
        realLifeExample:
          'Setiap kali musim kemarau apabila berlaku pembakaran terbuka dan jerebu di Malaysia, bacaan Indeks Pencemaran Udara (IPU) dipantau oleh Jabatan Alam Sekitar; sekolah akan menangguhkan aktiviti sukan luar jika IPU melepasi paras tidak sihat.',
      },
    ],
    comparisonTable: {
      title: 'Padanan Jenis Kebakaran dengan Alat Pemadam Api yang Sesuai',
      headers: ['Punca Kebakaran', 'Contoh Bahan Terbakar', 'Alat Pemadam Api Sesuai', 'Prinsip Pemadaman'],
      rows: [
        ['Pepejal mudah terbakar (Kelas A)', 'Kayu, kertas, kain, plastik', 'Air, buih, serbuk kering', 'Air menurunkan suhu di bawah takat nyalaan (singkir haba)'],
        ['Cecair mudah terbakar (Kelas B)', 'Petrol, diesel, cat, minyak masak', 'Buih, karbon dioksida, serbuk kering', 'Menyelimuti permukaan cecair untuk memutuskan oksigen'],
        ['Gas mudah terbakar (Kelas C)', 'Gas memasak LPG, butana, propana', 'Karbon dioksida, serbuk kering', 'Menyesarkan oksigen dan menghentikan tindak balas api'],
        ['Peralatan elektrik hidup', 'Komputer, suis utama, pendawaian', 'Karbon dioksida, serbuk kering', 'Tidak mengkonduksikan elektrik (elak renjatan maut)'],
      ],
    },
    keyExperiment: {
      title: 'Menentukan Peratusan Oksigen dalam Udara Menggunakan Lilin Bernyala',
      aim: 'Menentukan anggaran peratusan gas oksigen yang terdapat di dalam udara.',
      materials: 'Lilin pendek, takung kaca berisi air berwarna, balang gas bersenggat 5 bahagian sama, mancis, plastisin.',
      pm: 'Kehadiran lilin menyala di dalam balang gas bertutup',
      pb: 'Kenaikan paras air di dalam balang gas selepas api lilin padam',
      pd: 'Isipadu awal udara di dalam balang gas dan saiz lilin',
      observation: 'Api lilin menyala sebentar lalu padam. Paras air berwarna di dalam balang gas naik sehingga memenuhi kira-kira 1/5 (20%) daripada isipadu asal udara.',
      conclusion: 'Sekitar 20% hingga 21% daripada udara terdiri daripada gas oksigen yang telah habis digunakan untuk pembakaran lilin.',
    },
    workedExample: {
      title: 'Mengenal Pasti Pencemar Udara & Prinsip Pemadam Api (Soalan UASA)',
      question:
        'Sebuah kilang membakar bahan api fosil tanpa penapis asap sehingga membebaskan gas berasid X, manakala sebuah kereta di kawasan tertutup membebaskan gas beracun tidak berbau Y. Kenal pasti gas X dan Y serta terangkan satu kesan buruk setiap gas tersebut.',
      steps: [
        'Langkah 1: Kenal pasti gas berasid X daripada pembakaran bahan api fosil kilang. Gas X ialah sulfur dioksida (atau nitrogen dioksida).',
        'Langkah 2: Nyatakan kesan gas X. Gas X larut dalam air hujan membentuk hujan asid yang merosakkan tanaman, mengakis bangunan batu kapur dan membunuh hidupan akuatik.',
        'Langkah 3: Kenal pasti gas Y daripada pembakaran tidak lengkap enjin kereta dan kesannya. Gas Y ialah karbon monoksida yang bergabung dengan hemoglobin lalu menghalang pengangkutan oksigen dalam darah, menyebabkan pening atau maut.',
      ],
      finalAnswer:
        'Gas X ialah sulfur dioksida yang menyebabkan hujan asid. Gas Y ialah karbon monoksida yang menghalang sel darah merah mengangkut oksigen dan boleh membawa maut jika terhidu di ruang tertutup.',
      examinerNote:
        'Jangan kelirukan karbon monoksida (beracun kepada darah) dengan karbon dioksida (pemanasan global). Sentiasa baca kata kunci "pembakaran tidak lengkap" atau "tidak berbau beracun".',
    },
    quickFaq: [
      {
        question: 'Kenapa api lilin padam apabila ditiup dengan kuat walaupun hembusan nafas masih mengandungi oksigen?',
        answer:
          'Tiupan udara yang laju menyejukkan sumbu lilin dengan cepat sehingga suhunya jatuh di bawah takat nyalaan dan menolak wap lilin panas menjauhi api. Apabila syarat haba hilang, pembakaran berhenti.',
      },
      {
        question: 'Kenapa kita dilarang membiarkan enjin kereta hidup ketika tidur di dalam kereta yang bertutup tingkap?',
        answer:
          'Kebocoran ekzos boleh memasukkan gas karbon monoksida ke dalam kabin kereta. Gas ini tidak berwarna dan tidak berbau, tetapi mengikat hemoglobin jauh lebih kuat daripada oksigen sehingga menyebabkan mangsa sesak nafas dan lemas tanpa disedari.',
      },
      {
        question: 'Kenapa penebangan hutan secara besar-besaran boleh menjejaskan Kitar Karbon?',
        answer:
          'Pokok ialah penyerap utama karbon dioksida melalui fotosintesis. Apabila hutan ditebang dan dibakar, lebih banyak karbon dioksida terbebas manakala jumlah tumbuhan untuk menyerapnya berkurang, mempercepatkan pemanasan global.',
      },
    ],
    classify: {
      instruction: 'Kelaskan setiap pencemar udara dan situasi berikut mengikut kategori kesan atau tindakan yang betul.',
      buckets: [
        { id: 'pencemar', label: 'Punca Hujan Asid / Penipisan Ozon' },
        { id: 'kitar', label: 'Bebas CO2 ke Udara' },
        { id: 'padam', label: 'Langkah Singkir Oksigen / Haba' },
      ],
      items: [
        { id: 'c7-1', text: 'Gas sulfur dioksida (SO2)', bucketId: 'pencemar', reason: 'Bertindak balas dengan wap air di atmosfera membentuk hujan asid.' },
        { id: 'c7-2', text: 'Klorofluorokarbon (CFC)', bucketId: 'pencemar', reason: 'Menguraikan molekul ozon di stratosfera dan menipiskan lapisan ozon.' },
        { id: 'c7-3', text: 'Respirasi haiwan dan manusia', bucketId: 'kitar', reason: 'Menggunakan oksigen dan membebaskan gas karbon dioksida.' },
        { id: 'c7-4', text: 'Pereputan bangkai oleh bakteria', bucketId: 'kitar', reason: 'Pengurai bernafas semasa mereputkan bahan organik dan membebaskan karbon dioksida.' },
        { id: 'c7-5', text: 'Menutup kuali terbakar dengan penutup logam', bucketId: 'padam', reason: 'Menghalang bekalan oksigen daripada sampai ke bahan api.' },
        { id: 'c7-6', text: 'Menyembur air pada kayu terbakar', bucketId: 'padam', reason: 'Menyerap haba untuk menurunkan suhu di bawah takat nyalaan.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Komposisi Udara & Segi Tiga Api',
      sentenceParts: [
        'Gas yang mempunyai peratusan tertinggi di dalam udara ialah ',
        ' iaitu sebanyak 78%. Untuk memulakan sesuatu pembakaran, tiga syarat Segi Tiga Api yang mesti hadir ialah bahan api, haba dan ',
        '. Jika berlaku kebakaran pada suis komputer yang masih berarus elektrik, alat pemadam api berisi ',
        ' sesuai digunakan kerana ia tidak mengkonduksikan elektrik.',
      ],
      blanks: [
        { id: 'b1', answer: 'nitrogen' },
        { id: 'b2', answer: 'oksigen' },
        { id: 'b3', answer: 'karbon dioksida' },
      ],
      wordBank: ['nitrogen', 'oksigen', 'karbon dioksida', 'air', 'hidrogen'],
      explanation:
        'Nitrogen merangkumi 78% udara, oksigen ialah syarat pembakaran, dan pemadam api karbon dioksida selamat untuk peralatan elektrik berbanding air.',
    },
    myths: [
      {
        id: 'm7-1',
        statement: 'Oksigen ialah gas yang paling banyak terkandung di dalam udara yang kita sedut setiap hari.',
        isTrue: false,
        explanation: 'Salah. Gas paling banyak ialah nitrogen (78%), manakala oksigen hanya merangkumi 21% daripada udara.',
      },
      {
        id: 'm7-2',
        statement: 'Semasa kebakaran minyak masak di dapur, menyimbah air merupakan cara terbaik untuk memadamkan api dengan segera.',
        isTrue: false,
        explanation: 'Salah dan amat berbahaya. Minyak kurang tumpat akan terapung di atas air dan terpercik bersama wap panas, menyebabkan api marak lebih besar.',
      },
      {
        id: 'm7-3',
        statement: 'Karbon dioksida mengeruhkan air kapur apabila diuji di makmal.',
        isTrue: true,
        explanation: 'Betul. Tindak balas antara karbon dioksida dan air kapur (kalsium hidroksida) membentuk mendakan putih kalsium karbonat.',
      },
      {
        id: 'm7-4',
        statement: 'Lapisan ozon yang menipis akibat CFC menyebabkan lebih banyak sinaran ultraungu berbahaya menembusi atmosfera Bumi.',
        isTrue: true,
        explanation: 'Betul. Sinaran UV berlebihan meningkatkan risiko kanser kulit, katarak mata dan kerosakan tanaman.',
      },
    ],
  },

  'f1-8': {
    chapterId: 'f1-8',
    detailedSections: [
      {
        title: 'Ciri Imej Cermin & Hukum Pantulan Cahaya',
        titleEn: 'Mirror Image Characteristics & Law of Reflection',
        explanation:
          'Kita dapat melihat objek bukan bercahaya apabila cahaya memantul daripada permukaan objek tersebut ke mata kita. Menurut Hukum Pantulan, sinar tuju, sinar pantulan dan garis normal berada pada satah yang sama, manakala sudut tuju sentiasa sama nilai dengan sudut pantulan (i = r). Cermin satah menghasilkan imej yang maya, tegak, sama saiz dengan objek, songsang sisi dan mempunyai jarak imej yang sama dengan jarak objek. Sebaliknya, permukaan melengkung seperti cermin cekung dan cermin cembung menghasilkan saiz imej dan medan penglihatan yang berbeza untuk kegunaan tertentu.',
        keyPoints: [
          'Ciri imej cermin satah: Maya (tidak boleh terbentuk di skrin), Tegak, Sama saiz, Songsang sisi (kiri jadi kanan), dan Jarak objek = Jarak imej.',
          'Cermin cekung (melengkung ke dalam): membentuk imej yang dibesarkan apabila objek dekat (digunakan dalam cermin pergigian doktor gigi dan cermin solek) serta menumpukan cahaya (lampu suluh/kereta).',
          'Cermin cembung (melengkung ke luar): sentiasa membentuk imej yang maya, tegak dan lebih kecil, memberikan medan penglihatan yang sangat luas (digunakan di selekoh tajam jalan raya, cermin sisi kereta dan cermin keselamatan kedai).',
          'Hukum Pantulan: Sudut tuju (i) = Sudut pantulan (r), diukur daripada garis normal (garis 90 darjah kepada permukaan cermin), BUKAN daripada permukaan cermin.',
          'Alat optik berteraskan pantulan: periskop menggunakan dua cermin satah bersudut 45 darjah untuk melihat di sebalik halangan.',
        ],
        realLifeExample:
          'Di selekoh tajam jalan kampung atau simpang keluar kondominium di Malaysia, pihak majlis perbandaran memasang cermin cembung besar supaya pemandu dapat melihat kenderaan yang datang dari arah bertentangan pada sudut pandangan yang luas.',
      },
      {
        title: 'Pembiasan Cahaya & Penyebaran Spektrum Prisma',
        titleEn: 'Refraction of Light & Prism Dispersion',
        explanation:
          'Pembiasan cahaya berlaku apabila sinar cahaya bergerak merentas sempadan dua medium yang berbeza ketumpatan optik, seperti dari udara ke air atau ke kaca, menyebabkan kelajuan cahaya berubah dan arahnya membengkok. Apabila cahaya bergerak dari medium kurang tumpat (udara) ke medium lebih tumpat (kaca/air), cahaya melambat dan membengkok mendekati garis normal (ingat Ku.Le.De). Apabila bergerak dari medium lebih tumpat ke kurang tumpat, cahaya memecut dan membengkok menjauhi garis normal (ingat Le.Ku.Ja). Jika cahaya putih melalui prisma kaca, ia terbias dan terpecah kepada tujuh warna pelangi dalam proses penyebaran cahaya.',
        keyPoints: [
          'Pembiasan berlaku kerana perubahan HALAJU cahaya apabila merentasi dua medium berbeza ketumpatan optik.',
          'Mnemonik arah pembiasan: Ku.Le.De (Kurang tumpat -> Lebih tumpat -> Dekati normal) dan Le.Ku.Ja (Lebih tumpat -> Kurang tumpat -> Jauhi normal).',
          'Kesan pembiasan harian: kolam renang kelihatan lebih cetek daripada kedalaman sebenar, dan penyedut minuman dalam gelas air kelihatan bengkok.',
          'Penyebaran cahaya putih melalui prisma kaca menghasilkan spektrum 7 warna dari atas ke bawah (ingat M.J.K.H.B.I.U): Merah, Jingga, Kuning, Hijau, Biru, Indigo, Ungu.',
          'Cahaya merah bergerak paling laju dalam kaca dan paling sedikit terbias, manakala cahaya ungu paling perlahan dan paling banyak terbias.',
        ],
        realLifeExample:
          'Pelangi yang muncul di langit selepas hujan lebat di Malaysia terbentuk apabila cahaya matahari memasuki jutaan titisan air hujan di udara yang bertindak seperti prisma kecil, lalu membiaskan, menyebarkan dan memantulkan cahaya kepada tujuh warna.',
      },
      {
        title: 'Penyerakan Cahaya serta Penambahan dan Penolakan Warna',
        titleEn: 'Scattering of Light & Addition/Subtraction of Colours',
        explanation:
          'Penyerakan cahaya berlaku apabila sinar cahaya matahari melanggar zarah-zarah gas, habuk dan wap air di atmosfera lalu diserakkan ke semua arah. Cahaya biru yang berpanjang gelombang pendek diserakkan paling banyak pada waktu tengah hari menjadikan langit kelihatan biru, manakala pada waktu senja cahaya menempuh lapisan atmosfera lebih tebal sehingga cahaya biru habis diserakkan dan hanya cahaya merah serta jingga yang berpanjang gelombang panjang sampai ke mata kita. Dalam tajuk warna pula, kita perlu membezakan antara penambahan cahaya berwarna (mencampurkan alur cahaya di skrin) dengan penolakan cahaya berwarna (tindakan penapis warna atau pigmen yang menyerap warna lain).',
        keyPoints: [
          'Penyerakan cahaya: waktu tengah hari langit biru (cahaya biru berpanjang gelombang pendek banyak diserakkan); waktu senja matahari kemerahan (cahaya merah berpanjang gelombang panjang terus menembusi atmosfera).',
          'Penambahan warna cahaya: 3 warna primer ialah Merah, Hijau dan Biru (RGB). Campuran ketiga-tiganya menghasilkan cahaya Putih.',
          'Warna sekunder cahaya: Merah + Hijau = Kuning; Merah + Biru = Magenta; Hijau + Biru = Sian.',
          'Penapis warna primer (contoh: penapis Merah) hanya membenarkan cahaya merah menembusinya dan menyerap (menolak) semua warna lain.',
          'Penapis warna sekunder (contoh: penapis Kuning) membenarkan warna kuning serta warna primer pembentuknya (Merah dan Hijau) menembusinya.',
        ],
        realLifeExample:
          'Semasa pertunjukan pentas sekolah atau konsert, juruteknik lampu menyorotkan lampu sorot merah, hijau dan biru ke satu kawasan lantai pentas untuk menghasilkan pencahayaan putih terang atau gabungan warna kuning, sian dan magenta melalui penambahan cahaya.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Cermin Satah, Cermin Cekung dan Cermin Cembung',
      headers: ['Jenis Cermin', 'Bentuk Permukaan Memantul', 'Ciri Imej Terbentuk', 'Contoh Kegunaan Harian'],
      rows: [
        ['Cermin satah', 'Rata dan licin', 'Maya, tegak, sama saiz, songsang sisi', 'Cermin bilik mandi, periskop, cermin kedai gunting'],
        ['Cermin cekung', 'Melengkung ke dalam (seperti bahagian dalam sudu)', 'Imej dibesarkan dan tegak apabila objek dekat dengan cermin', 'Cermin doktor gigi memeriksa gigi, cermin solek, pemantul lampu suluh'],
        ['Cermin cembung', 'Melengkung ke luar (seperti bahagian belakang sudu)', 'Sentiasa maya, tegak dan lebih kecil (medan penglihatan luas)', 'Cermin selekoh jalan raya, cermin sisi kenderaan, cermin kedai serbaneka'],
      ],
    },
    keyExperiment: {
      title: 'Mengkaji Hubungan Antara Sudut Tuju dan Sudut Pantulan pada Cermin Satah',
      aim: 'Membuktikan Hukum Pantulan bahawa sudut tuju adalah sama dengan sudut pantulan.',
      materials: 'Kotak sinar, cermin satah dengan pemegang, kertas putih, jangka sudut (protraktor), pembaris, pensel.',
      pm: 'Sudut tuju, i (20°, 30°, 40°, 50°)',
      pb: 'Sudut pantulan, r (°)',
      pd: 'Permukaan cermin satah yang sama dan kedudukan garis normal',
      observation: 'Apabila sudut tuju ditetapkan pada 20°, 30°, 40° dan 50°, sudut pantulan yang diukur masing-masing ialah 20°, 30°, 40° dan 50°.',
      conclusion: 'Sudut tuju sentiasa sama dengan sudut pantulan (i = r), membuktikan Hukum Pantulan cahaya.',
    },
    workedExample: {
      title: 'Menyelesaikan Masalah Hukum Pantulan & Penapis Warna (Soalan UASA)',
      question:
        'Satu sinar cahaya tuju mengena permukaan cermin satah pada sudut 35° dari permukaan cermin (bukan dari garis normal). Hitung sudut pantulan r. Kemudian, nyatakan warna yang kelihatan pada skrin putih jika cahaya putih dipancarkan melalui penapis kuning diikuti penapis sian.',
      steps: [
        'Langkah 1: Cari sudut tuju (i) dari garis normal. Garis normal bersudut 90° dengan cermin, maka i = 90° - 35° = 55°.',
        'Langkah 2: Mengikut Hukum Pantulan, sudut pantulan r = sudut tuju i = 55°.',
        'Langkah 3: Tentukan cahaya yang menembusi dua penapis. Penapis kuning meluluskan cahaya Merah, Hijau dan Kuning. Apabila cahaya itu melalui penapis sian (yang hanya meluluskan Hijau, Biru dan Sian), hanya warna hijau yang wujud pada kedua-duanya.',
      ],
      finalAnswer:
        'Sudut pantulan ialah 55°. Warna cahaya yang kelihatan pada skrin putih ialah warna hijau.',
      examinerNote:
        'Ini perangkap klasik peperiksaan: pelajar sering menulis r = 35° tanpa menolak 90° - 35° terlebih dahulu. Sentiasa semak sama ada sudut diberi dari cermin atau dari garis normal!',
    },
    quickFaq: [
      {
        question: 'Kenapa perkataan "AMBULANCE" di hadapan kenderaan kecemasan ditulis secara terbalik?',
        answer:
          'Cermin sisi dan cermin pandang belakang kereta di hadapan menghasilkan imej yang songsang sisi. Tulisan terbalik itu akan dipantulkan kembali oleh cermin menjadi perkataan "AMBULANCE" yang betul dan mudah dibaca oleh pemandu hadapan.',
      },
      {
        question: 'Kenapa kita tidak boleh melihat imej pantulan diri kita di atas sehelai kertas putih walaupun ia memantulkan cahaya?',
        answer:
          'Permukaan kertas kelihatan licin tetapi sebenarnya kasar pada tahap mikroskopik, menyebabkan pantulan baur (cahaya memantul ke semua arah rawak). Cermin satah mempunyai permukaan sangat rata yang menghasilkan pantulan sekata.',
      },
      {
        question: 'Kenapa seorang penyelam atau pemancing kelihatan tertipu apabila melihat ikan di dalam air sungai yang jernih?',
        answer:
          'Cahaya dari ikan bergerak dari air (lebih tumpat) ke udara (kurang tumpat) dan membengkok menjauhi garis normal. Otak kita mentafsir cahaya bergerak lurus, lalu melihat imej ikan lebih dekat ke permukaan (kedalaman ketara lebih cetek daripada kedalaman sebenar).',
      },
    ],
    classify: {
      instruction: 'Kelaskan setiap situasi dan konsep optik berikut kepada Pantulan, Pembiasan atau Penyebaran/Penyerakan.',
      buckets: [
        { id: 'pantul', label: 'Pantulan & Cermin' },
        { id: 'bias', label: 'Pembiasan Cahaya' },
        { id: 'sebar', label: 'Penyebaran & Penyerakan' },
      ],
      items: [
        { id: 'c8-1', text: 'Penggunaan cermin cembung di selekoh tajam', bucketId: 'pantul', reason: 'Menggunakan pantulan pada permukaan melengkung ke luar untuk medan penglihatan luas.' },
        { id: 'c8-2', text: 'Imej tulisan menjadi songsang sisi pada cermin satah', bucketId: 'pantul', reason: 'Ciri imej hasil pantulan pada cermin rata.' },
        { id: 'c8-3', text: 'Dasar kolam renang kelihatan lebih cetek', bucketId: 'bias', reason: 'Cahaya membengkok menjauhi normal apabila keluar dari air ke udara.' },
        { id: 'c8-4', text: 'Sudu di dalam gelas air kelihatan patah', bucketId: 'bias', reason: 'Perubahan halaju cahaya antara udara dan air membengkokkan sinar cahaya.' },
        { id: 'c8-5', text: 'Pembentukan 7 warna pelangi melalui prisma', bucketId: 'sebar', reason: 'Penyebaran cahaya putih kerana setiap warna terbias pada sudut berbeza.' },
        { id: 'c8-6', text: 'Langit berwarna biru pada waktu tengah hari', bucketId: 'sebar', reason: 'Penyerakan cahaya biru oleh zarah udara di atmosfera.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Konsep Pantulan, Pembiasan & Warna',
      sentenceParts: [
        'Apabila sinar cahaya merambat dari udara ke dalam blok kaca, cahaya membengkok ',
        ' garis normal kerana halajunya berkurang. Melalui prisma kaca, cahaya putih terpecah kepada spektrum warna dengan cahaya ',
        ' terbias paling banyak sekali. Dalam penambahan cahaya berwarna pula, campuran cahaya merah dan cahaya hijau menghasilkan cahaya berwarna ',
        '.',
      ],
      blanks: [
        { id: 'b1', answer: 'mendekati' },
        { id: 'b2', answer: 'ungu' },
        { id: 'b3', answer: 'kuning' },
      ],
      wordBank: ['mendekati', 'ungu', 'kuning', 'menjauhi', 'merah'],
      explanation:
        'Udara ke kaca (kurang tumpat ke lebih tumpat) mendekati normal; warna ungu paling banyak terbias; cahaya merah + hijau = kuning.',
    },
    myths: [
      {
        id: 'm8-1',
        statement: 'Cermin cembung selalu menghasilkan imej yang lebih besar daripada saiz objek sebenar.',
        isTrue: false,
        explanation: 'Salah. Cermin cembung sentiasa menghasilkan imej yang lebih kecil untuk memberi medan penglihatan yang luas. Cermin cekung yang membesarkan imej apabila objek dekat.',
      },
      {
        id: 'm8-2',
        statement: 'Cahaya ungu dalam prisma kaca terbias paling banyak berbanding cahaya merah.',
        isTrue: true,
        explanation: 'Betul. Cahaya ungu bergerak paling perlahan di dalam kaca, menyebabkan ia mengalami pembiasan paling besar.',
      },
      {
        id: 'm8-3',
        statement: 'Jika sinar tuju mengena cermin satah tepat bersudut 90° dengan permukaan cermin (sepanjang garis normal), sudut pantulannya ialah 90°.',
        isTrue: false,
        explanation: 'Salah. Sudut diukur daripada garis normal, jadi sudut tuju i = 0° dan sudut pantulan r = 0° (cahaya memantul balik mengikut laluan sama).',
      },
      {
        id: 'm8-4',
        statement: 'Penambahan ketiga-tiga warna cahaya primer iaitu merah, hijau dan biru akan menghasilkan cahaya putih.',
        isTrue: true,
        explanation: 'Betul. Merah + Hijau + Biru dalam pencahayaan menghasilkan cahaya putih.',
      },
    ],
  },

  'f1-9': {
    chapterId: 'f1-9',
    detailedSections: [
      {
        title: 'Sistem Bumi, Struktur Lapisan Bumi & Lapisan Atmosfera',
        titleEn: 'Earth Systems, Internal Layers & Atmosphere Layers',
        explanation:
          'Bumi berfungsi sebagai satu sistem besar yang melibatkan interaksi antara empat komponen utama iaitu atmosfera (zon udara), hidrosfera (zon air), biosfera (zon hidupan) dan geosfera (zon batu dan tanah). Struktur dalaman Bumi terbahagi kepada tiga lapisan utama dari luar ke dalam iaitu kerak (lapisan pepejal paling nipis), mantel (mengandungi batuan separa cair dengan arus perolakan), teras luar (cecair logam besi dan nikel) serta teras dalam (pepejal logam bersuhu dan bertekanan amat tinggi). Lapisan atmosfera di sekeliling Bumi pula tersusun kepada lima lapisan dari bawah ke atas yang mempunyai suhu serta peranan berbeza kepada manusia dan penerbangan.',
        keyPoints: [
          '4 sfera Bumi: Atmosfera (gas udara), Hidrosfera (laut, sungai, glasier, air bawah tanah), Biosfera (manusia, haiwan, tumbuhan, bakteria) dan Geosfera (batuan, kerak, teras Bumi).',
          '5 lapisan atmosfera dari bawah ke atas (ingat T.S.M.T.E): Troposfera (awan, hujan, cuaca berlaku), Stratosfera (kapal terbang, lapisan ozon), Mesosfera (meteor terbakar), Termosfera/Ionosfera (aurora, pantulan gelombang radio) dan Eksosfera (satelit, gas sangat nipis menuju angkasa).',
          'Zon lautan: Zon permukaan (cahaya matahari menembusi untuk fotosintesis tumbuhan air), Zon tengah malam (cahaya malap/sedikit tumbuhan), Zon gelap (tiada cahaya, suhu sejuk, tekanan sangat tinggi).',
          'Lapisan dalaman Bumi: Kerak (pepejal) -> Mantel (pepejal + magma separa cair) -> Teras luar (cecair besi/nikel) -> Teras dalam (pepejal besi/nikel akibat tekanan melampau).',
          'Bumi menjadi satu-satunya planet sesuai didiami kerana mempunyai atmosfera beroksigen, air dalam tiga fasa, suhu sederhana dan medan magnet pelindung daripada angin suria.',
        ],
        realLifeExample:
          'Apabila anda menaiki penerbangan dari KLIA ke Kuching, juruterbang sering menaikkan pesawat sehingga ke bahagian bawah lapisan Stratosfera (di atas awan ribut Troposfera) supaya penerbangan lebih stabil tanpa gegaran cuaca buruk.',
      },
      {
        title: 'Jenis Batuan & Proses Eksogen vs Proses Endogen',
        titleEn: 'Rock Types & Exogenic vs Endogenic Processes',
        explanation:
          'Kerak Bumi terbina daripada tiga jenis batuan utama iaitu batuan igneus, batuan sedimen dan batuan metamorfik yang saling bertukar dalam kitar batu. Batuan igneus terbentuk daripada penyejukan magma atau lava, batuan sedimen terbentuk daripada pemadatan serpihan batuan dan sisa hidupan di dasar sungai atau laut (dan sering menyimpan fosil), manakala batuan metamorfik terhasil apabila batuan sedia ada mengalami haba dan tekanan melampau di dalam kerak Bumi. Permukaan Bumi pula sentiasa berubah akibat dua kuasa bertentangan: proses eksogen di permukaan luar yang meratakan muka bumi, dan proses endogen dari dalam Bumi yang membina bentuk muka bumi baharu.',
        keyPoints: [
          '3 jenis batuan (ingat I.S.M): Igneus (sejukan magma/lava, contoh: granit, basalt, pumis), Sedimen (berlapis-lapis dan ada fosil, contoh: batu kapur, batu pasir, syal) dan Metamorfik (lebih keras dan berhablur hasil haba & tekanan, contoh: marmar daripada batu kapur, kuarzit daripada batu pasir).',
          'Proses Eksogen (berlaku di LUAR / permukaan Bumi, dipacu matahari & graviti): Luluhawa (pemecahan batu setempat), Hakisan (pengikisan oleh air/angin/ombak), Susutan jisim (tanah runtuh), Angkutan dan Pengenapan.',
          'Proses Endogen (berlaku di DALAM Bumi, dipacu haba teras Bumi): Proses olakan mantel (menggerakkan plat tektonik), Aktiviti magma (gunung berapi) dan Proses pergerakan kerak bumi (gempa bumi, lipatan gunung).',
          'Luluhawa memecahkan batuan tanpa menggerakkannya, manakala hakisan melibatkan pergerakan serpihan batuan oleh agen seperti air sungai, ombak dan angin.',
          'Proses eksogen dan endogen sentiasa menyeimbangkan bentuk rupa bumi dari zaman ke zaman.',
        ],
        realLifeExample:
          'Batu kapur di gua-gua Batu Caves dan Ipoh ialah batuan sedimen yang terbentuk jutaan tahun dahulu di dasar laut, manakala lantai dan tiang marmar di masjid serta bangunan di Malaysia pula ialah batuan metamorfik yang terhasil apabila batu kapur menerima haba dan tekanan tinggi.',
      },
      {
        title: 'Geobencana, Usia Bumi & Sumber Bumi',
        titleEn: 'Geohazards, Age of Earth & Earth Resources',
        explanation:
          'Proses endogen dan eksogen yang melampau boleh mencetuskan geobencana yang mengancam nyawa seperti gempa bumi, tsunami, letusan gunung berapi, tanah runtuh, lubang benam dan banjir kilat. Ahli geologi menganggarkan usia Bumi sekitar 4.5 bilion tahun dengan mengkaji skala masa geologi serta fosil yang terperangkap dalam lapisan batuan sedimen. Bumi juga membekalkan sumber penting kepada manusia seperti air permukaan (sungai, tasik), air bawah tanah (akuifer), mineral ekonomi (bijih timah, emas, arang batu, petroleum) serta tenaga hidroterma. Pengurusan sumber secara lestari amat penting supaya tidak habis dan tidak mencemarkan alam sekitar.',
        keyPoints: [
          'Geobencana utama: Gempa bumi & tsunami (akibat pergerakan plat tektonik di dasar laut), Tanah runtuh (susutan jisim di cerun curam selepas hujan lebat), Lubang benam (batu kapur bawah tanah larut oleh air berasid).',
          'Teknologi amaran geobencana: seismograf (mengesan gegaran gempa bumi), pelampung tsunami DART di lautan dalam dan penderia pergerakan cerun untuk mengesan risiko tanah runtuh.',
          'Fosil ialah kesan atau sisa tumbuhan dan haiwan purba yang terawet di dalam batuan sedimen, membantu menentukan usia relatif lapisan batu dan sejarah evolusi hidupan.',
          'Sumber Bumi: Air permukaan (terdedah pencemaran), Air bawah tanah/akuifer (lebih bersih tetapi terancam oleh resapan sisa toksik & pengekstrakan berlebihan), Mineral logam (emas, bijih timah/kasiterit) & bukan logam (pasir silika, batu kapur).',
          'Bahan api fosil (petroleum, gas asli, arang batu) mengambil masa jutaan tahun untuk terbentuk; proses hidroterma pula memanaskan air bawah tanah berhampiran magma untuk menjana elektrik geoterma dan membentuk kolam air panas.',
        ],
        realLifeExample:
          'Kolam Air Panas Tambun di Perak dan Kolam Air Panas Pedas di Negeri Sembilan terhasil daripada proses hidroterma apabila air bawah tanah meresap ke dalam kerak Bumi, dipanaskan oleh haba batuan dalaman lalu naik semula ke permukaan.',
      },
    ],
    comparisonTable: {
      title: 'Perbandingan Tiga Jenis Batuan Utama dalam Kerak Bumi',
      headers: ['Jenis Batuan', 'Cara Pembentukan', 'Ciri Fizik Utama', 'Contoh Batuan'],
      rows: [
        ['Batuan Igneus', 'Penyejukan dan pembekuan magma (bawah tanah) atau lava (permukaan)', 'Keras, berhablur (magma sejuk perlahan) atau berliang, tiada lapisan, tiada fosil', 'Granit, Basalt, Pumis, Obsidian'],
        ['Batuan Sedimen', 'Pemadatan dan penyimenan serpihan batu, pasir dan sisa organisma secara berlapis', 'Berlapis-lapis, agak rapuh dan sering mengandungi fosil', 'Batu kapur, Batu pasir, Syal, Konglomerat'],
        ['Batuan Metamorfik', 'Batuan igneus atau sedimen dikenakan haba tinggi dan tekanan kuat di dalam kerak Bumi', 'Sangat keras, padat, berhablur tersusun (berjalur), tiada fosil kekal utuh', 'Marmar, Kuarzit, Slat, Gneis'],
      ],
    },
    keyExperiment: {
      title: 'Mengkaji Kesan Lapisan Tanah dan Tumbuhan terhadap Hakisan serta Risiko Tanah Runtuh',
      aim: 'Mengkaji bagaimana litupan tumbuhan di lereng bukit mengurangkan hakisan tanah oleh air hujan.',
      materials: 'Dua dulang cerun bersudut sama, tanah kebun, anak rumput berakar (dulang A) vs tanah gondol tanpa rumput (dulang B), penyiram air, dua bikar pengumpul air.',
      pm: 'Kehadiran litupan rumput pada permukaan cerun tanah',
      pb: 'Jumlah tanah terhakis dan kekeruhan air yang terkumpul di dalam bikar',
      pd: 'Sudut kecondongan cerun dan isipadu air yang disiram',
      observation: 'Air larian dari dulang B (tanah gondol) sangat keruh dan membawa banyak mendapan tanah ke dalam bikar, manakala air dari dulang A (berumput) jauh lebih jernih dengan sedikit tanah sahaja.',
      conclusion: 'Akar tumbuhan mencengkam tanah dan mengurangkan halaju aliran air, sekali gus mengurangkan kadar hakisan (proses eksogen) dan risiko tanah runtuh.',
    },
    workedExample: {
      title: 'Mengenal Pasti Lapisan Atmosfera, Batuan & Proses Bumi (Soalan UASA)',
      question:
        'Sebuah pesawat komersial terbang pada ketinggian 12 km hingga 15 km di lapisan atmosfera X untuk mengelakkan awan ribut, manakala kebanyakan tahi bintang (meteor) terbakar di lapisan atmosfera Y. Kenal pasti lapisan X dan Y serta jelaskan satu sebab mengapa fosil hanya ditemui dalam batuan sedimen dan bukan dalam batuan igneus.',
      steps: [
        'Langkah 1: Kenal pasti lapisan X (terletak di atas Troposfera di mana kapal terbang terbang stabil). X ialah Stratosfera.',
        'Langkah 2: Kenal pasti lapisan Y (tempat meteor terbakar akibat geseran udara). Y ialah Mesosfera.',
        'Langkah 3: Terangkan mengapa fosil tiada dalam batuan igneus. Batuan igneus terbentuk daripada magma atau lava yang sangat panas; suhu melampau itu akan meleburkan dan memusnahkan sebarang sisa hidupan sebelum sempat menjadi fosil.',
      ],
      finalAnswer:
        'X ialah Stratosfera dan Y ialah Mesosfera. Fosil hanya terpelihara dalam batuan sedimen kerana pemadatan berlaku pada suhu rendah, manakala suhu magma yang amat panas dalam pembentukan batuan igneus akan memusnahkan organisma.',
      examinerNote:
        'Hafal mnemonik T.S.M.T.E dari bawah (permukaan Bumi) ke atas (angkasa): Troposfera -> Stratosfera -> Mesosfera -> Termosfera -> Eksosfera.',
    },
    quickFaq: [
      {
        question: 'Kenapa teras dalam Bumi berbentuk pepejal walaupun suhunya lebih panas daripada teras luar yang berbentuk cecair?',
        answer:
          'Teras dalam menanggung berat dan tekanan mampatan yang amat dahsyat daripada semua lapisan Bumi di atasnya. Tekanan ekstrem itu memaksa atom besi dan nikel kekal rapat dalam keadaan pepejal walaupun bersuhu melebihi 5000°C.',
      },
      {
        question: 'Kenapa kita tidak digalakkan menggali dan menyedut air bawah tanah secara berlebihan di kawasan bandar?',
        answer:
          'Pengekstrakan air bawah tanah terlalu cepat mengosongkan rongga batuan di bawah tanah, menyebabkan mendapan tanah, keruntuhan bangunan dan terbentuknya lubang benam, selain boleh menyebabkan air masin laut menyusup masuk ke kawasan pantai.',
      },
      {
        question: 'Apakah perbezaan antara luluhawa dengan hakisan kerana kedua-duanya memecahkan batu?',
        answer:
          'Luluhawa ialah pemecahan atau penguraian batuan di tempat asalnya sahaja (contohnya oleh hujan, perubahan suhu siang-malam atau akar pokok). Hakisan pula melibatkan pengikisan dan pemindahan serpihan batu tersebut ke tempat lain oleh agen bergerak seperti sungai, ombak dan angin.',
      },
    ],
    classify: {
      instruction: 'Kelaskan setiap fenomena dan ciri berikut kepada Proses Eksogen, Proses Endogen atau Lapisan Atmosfera.',
      buckets: [
        { id: 'eksogen', label: 'Proses Eksogen (Permukaan)' },
        { id: 'endogen', label: 'Proses Endogen (Dalam Bumi)' },
        { id: 'atmosfera', label: 'Lapisan Atmosfera' },
      ],
      items: [
        { id: 'c9-1', text: 'Luluhawa dan hakisan tebing sungai', bucketId: 'eksogen', reason: 'Berlaku di permukaan Bumi akibat tindakan air, angin dan cuaca.' },
        { id: 'c9-2', text: 'Tanah runtuh (susutan jisim)', bucketId: 'eksogen', reason: 'Pergerakan tanah menuruni cerun akibat tarikan graviti di permukaan Bumi.' },
        { id: 'c9-3', text: 'Arus olakan mantel & pergerakan plat tektonik', bucketId: 'endogen', reason: 'Berpunca daripada tenaga haba di dalam Bumi yang menggerakkan kerak Bumi.' },
        { id: 'c9-4', text: 'Aktiviti magma dan letusan gunung berapi', bucketId: 'endogen', reason: 'Proses dari bahagian dalam Bumi yang membina rupa bumi baharu.' },
        { id: 'c9-5', text: 'Troposfera (tempat pembentukan awan & hujan)', bucketId: 'atmosfera', reason: 'Lapisan atmosfera paling bawah yang mengandungi wap air dan cuaca.' },
        { id: 'c9-6', text: 'Stratosfera (mengandungi lapisan ozon)', bucketId: 'atmosfera', reason: 'Lapisan atmosfera kedua yang menyerap sinaran ultraungu berbahaya.' },
      ],
    },
    cloze: {
      title: 'Lengkapkan Lapisan Bumi, Batuan & Proses Geologi',
      sentenceParts: [
        'Dari bawah ke atas, meteor akan terbakar ketika memasuki lapisan ',
        ' sebelum sempat jatuh ke permukaan Bumi. Dalam kitar batu pula, batuan yang sering mengandungi fosil hidupan purba ialah batuan ',
        '. Sementara itu, letusan gunung berapi dan gempa bumi digerakkan oleh tenaga haba dalam Bumi yang dikenali sebagai proses ',
        '.',
      ],
      blanks: [
        { id: 'b1', answer: 'mesosfera' },
        { id: 'b2', answer: 'sedimen' },
        { id: 'b3', answer: 'endogen' },
      ],
      wordBank: ['mesosfera', 'sedimen', 'endogen', 'eksogen', 'igneus'],
      explanation:
        'Meteor terbakar di mesosfera; batuan sedimen mengawet fosil kerana terbentuk pada suhu rendah; gunung berapi dan gempa bumi ialah proses endogen.',
    },
    myths: [
      {
        id: 'm9-1',
        statement: 'Fosil haiwan purba paling kerap dijumpai di dalam batuan igneus seperti granit.',
        isTrue: false,
        explanation: 'Salah. Magma panas yang membentuk batuan igneus akan memusnahkan sisa organisma. Fosil hanya terawet dalam batuan sedimen.',
      },
      {
        id: 'm9-2',
        statement: 'Lapisan ozon yang menyerap sinaran ultraungu terletak di dalam lapisan stratosfera.',
        isTrue: true,
        explanation: 'Betul. Stratosfera (lapisan kedua dari permukaan Bumi) mengandungi kepekatan gas ozon yang tinggi.',
      },
      {
        id: 'm9-3',
        statement: 'Gempa bumi dan letusan gunung berapi ialah contoh proses eksogen yang berlaku di permukaan Bumi.',
        isTrue: false,
        explanation: 'Salah. Kedua-duanya berpunca daripada tenaga haba dan pergerakan magma/plat di dalam Bumi, iaitu proses endogen.',
      },
      {
        id: 'm9-4',
        statement: 'Marmar ialah contoh batuan metamorfik yang terhasil apabila batu kapur menerima haba dan tekanan tinggi.',
        isTrue: true,
        explanation: 'Betul. Haba dan tekanan kuat di dalam kerak Bumi menukar batu kapur (sedimen) menjadi marmar (metamorfik) yang lebih keras.',
      },
    ],
  },
};


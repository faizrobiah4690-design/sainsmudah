import type { ChapterDeepNotes } from '../types/science';

export const deepNotesF3: Record<string, ChapterDeepNotes> = {
  'f3-1': {
    chapterId: 'f3-1',
    detailedSections: [
      {
        title: 'Sistem Saraf Manusia dan Koordinasi Impuls',
        titleEn: 'Human Nervous System and Impulse Coordination',
        explanation:
          'Sistem saraf manusia bertindak sebagai pusat kawalan yang mengesan rangsangan dari persekitaran dan menyelaras gerak balas badan melalui impuls elektrik. Sistem ini terbahagi kepada dua bahagian utama iaitu Sistem Saraf Pusat (SSP) dan Sistem Saraf Periferi (SSPe). SSP terdiri daripada otak dan saraf tunjang yang memproses maklumat serta menghasilkan arahan. SSPe pula terdiri daripada saraf kranium dari otak dan saraf spina dari saraf tunjang yang menghubungkan reseptor dan efektor ke SSP.',
        keyPoints: [
          'Sistem Saraf Pusat (SSP) terdiri daripada otak (mengawal tindakan terkawal dan luar kawal kompleks) serta saraf tunjang (mengawal tindakan refleks).',
          'Sistem Saraf Periferi (SSPe) merangkumi 12 pasang saraf kranium dan 31 pasang saraf spina yang membawa impuls saraf ke seluruh badan.',
          'Reseptor pada organ deria mengesan rangsangan dan menukarkannya kepada impuls saraf untuk dihantar melalui neuron deria.',
          'Efektor iaitu otot atau kelenjar menerima impuls daripada neuron motor untuk melaksanakan gerak balas yang sesuai.',
          'Laluan umum koordinasi ialah Rangsangan -> Reseptor -> Otak/Saraf Tunjang -> Efektor -> Gerak Balas.'
        ],
        realLifeExample:
          'Apabila telefon bimbit anda berbunyi di dalam kelas atau di rumah, reseptor bunyi di telinga menghantar impuls melalui saraf kranium ke otak, lalu otak mengarahkan otot tangan untuk mengambil telefon tersebut.'
      },
      {
        title: 'Tindakan Terkawal, Tindakan Luar Kawal dan Arka Refleks',
        titleEn: 'Voluntary Actions, Involuntary Actions and Reflex Arc',
        explanation:
          'Tindakan terkawal ialah tindakan yang kita sedari dan lakukan mengikut kehendak sendiri, seperti menulis nota atau menendang bola, yang dikawal oleh serebrum otak. Sebaliknya, tindakan luar kawal berlaku secara automatik tanpa kawalan sedar, seperti denyutan jantung dan peristalsis yang dikawal oleh medula oblongata. Tindakan refleks pula ialah tindakan luar kawal yang sangat pantas bagi melindungi badan daripada kecederaan, dan dikawal oleh saraf tunjang tanpa menunggu keputusan otak. Laluan impuls bagi tindakan refleks dikenali sebagai arka refleks.',
        keyPoints: [
          'Tindakan terkawal melibatkan otak (serebrum) dan boleh dilatih atau diubah suai mengikut kehendak diri.',
          'Tindakan luar kawal seperti bernafas, pencernaan dan rembesan enzim dikawal oleh medula oblongata untuk mengekalkan kemandirian.',
          'Tindakan refleks seperti menarik tangan daripada objek panas hanya melalui saraf tunjang supaya gerak balas berlaku dalam pecahan saat.',
          'Urutan arka refleks: Reseptor -> Neuron deria -> Neuron perantaraan (saraf tunjang) -> Neuron motor -> Efektor.',
          'Selepas tangan ditarik secara refleks, barulah impuls sampai ke otak untuk membolehkan kita berasa sakit.'
        ],
        realLifeExample:
          'Jika jari anda secara tidak sengaja menyentuh kuali panas ketika membantu di dapur, tangan terus tersentak ke belakang sebelum anda sempat menyedari rasa sakit akibat tindakan refleks saraf tunjang.'
      },
      {
        title: 'Organ Deria (Mata dan Telinga) serta Gerak Balas Tumbuhan',
        titleEn: 'Sensory Organs (Eye and Ear) and Plant Responses',
        explanation:
          'Mata mengesan rangsangan cahaya apabila kornea dan kanta mata memfokuskan sinar cahaya ke atas retina yang mempunyai sel rod (peka cahaya malap) dan sel kon (peka warna). Telinga mengesan getaran bunyi melalui gegendang telinga dan tiga tulang osikel sebelum koklea menukarkannya kepada impuls saraf, manakala salur separuh bulat mengekalkan keseimbangan badan. Tumbuhan juga bergerak balas terhadap rangsangan melalui tropisme (gerak balas pertumbuhan berarah yang perlahan) dan gerak balas nasti (gerak balas pantas yang tidak bergantung pada arah rangsangan).',
        keyPoints: [
          'Rabun jauh berlaku apabila imej terbentuk di hadapan retina kerana bebola mata terlalu panjang atau kanta terlalu tebal; dibetulkan dengan kanta cekung.',
          'Rabun dekat berlaku apabila imej terbentuk di belakang retina kerana bebola mata terlalu pendek atau kanta terlalu nipis; dibetulkan dengan kanta cembung.',
          'Astigmatisme berpunca daripada permukaan kornea atau kanta yang tidak sekata dan dibetulkan dengan kanta silinder.',
          'Tropisme merangkumi fototropisme (cahaya), geotropisme (graviti), hidrotropisme (air) dan tigmotropisme (sentuhan).',
          'Gerak balas nasti berlaku serta-merta tanpa mengira arah rangsangan, contohnya daun pokok semalu menguncup apabila disentuh.'
        ],
        realLifeExample:
          'Di Malaysia, pokok peria atau timun di kebun menggunakan sulur paut untuk melilit kayu sokongan melalui tigmotropisme positif, manakala anak benih padi membengkok ke arah cahaya matahari melalui fototropisme positif.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Kecacatan Penglihatan Manusia dan Cara Pembetulan',
      headers: ['Kecacatan Mata', 'Punca Utama', 'Kedudukan Imej', 'Kanta Pembetulan'],
      rows: [
        [
          'Rabun jauh (Miopia)',
          'Bebola mata terlalu panjang atau kanta mata terlalu tebal',
          'Imej objek jauh terbentuk di hadapan retina',
          'Kanta cekung (mencapahkan cahaya)'
        ],
        [
          'Rabun dekat (Hipermetropia)',
          'Bebola mata terlalu pendek atau kanta mata terlalu nipis',
          'Imej objek dekat terbentuk di belakang retina',
          'Kanta cembung (menumpukan cahaya)'
        ],
        [
          'Astigmatisme',
          'Permukaan kornea atau kanta mata melengkung tidak sekata',
          'Sebahagian imej kabur pada satah tertentu',
          'Kanta silinder'
        ],
        [
          'Buta warna',
          'Kerosakan atau kekurangan sel kon pada retina (faktor genetik)',
          'Gagal membezakan warna tertentu seperti merah dan hijau',
          'Tiada pembetulan kanta (guna kanta penapis khas untuk membantu)'
        ]
      ]
    },
    keyExperiment: {
      title: 'Mengkaji Gerak Balas Anak Benih terhadap Cahaya (Fototropisme)',
      aim: 'Mengkaji gerak balas pertumbuhan pucuk anak benih kacang hijau terhadap arah cahaya matahari.',
      materials:
        'Dua set anak benih kacang hijau di dalam kapas lembap, dua buah kotak legap (Kotak A bertutup penuh, Kotak B berlubang kecil di satu sisi), bikar dan air.',
      pm: 'Kehadiran dan arah cahaya (lubang di sisi kotak)',
      pb: 'Arah pertumbuhan pucuk anak benih',
      pd: 'Jenis anak benih, jenis kapas lembap, isi padu air dan tempoh masa eksperimen (3 hari)',
      observation:
        'Dalam Kotak A (gelap), pucuk anak benih tumbuh menegak ke atas dan berwarna kuning pucat. Dalam Kotak B, pucuk anak benih membengkok dan tumbuh ke arah lubang cahaya di sisi kotak.',
      conclusion:
        'Pucuk tumbuhan menunjukkan fototropisme positif dengan tumbuh ke arah sumber cahaya untuk memaksimumkan penyerapan cahaya bagi fotosintesis.'
    },
    workedExample: {
      title: 'Analisis Arka Refleks dan Kecacatan Mata',
      question:
        'Seorang murid secara tidak sengaja terpijak duri tajam dan terus mengangkat kakinya dengan pantas sebelum berasa sakit. (a) Namakan jenis tindakan tersebut dan nyatakan bahagian sistem saraf pusat yang mengawalnya. (b) Terangkan laluan impuls saraf bagi tindakan ini. (c) Rakan murid itu pula sukar membaca papan putih dari baris belakang kelas; cadangkan jenis kanta cermin mata yang sesuai.',
      steps: [
        'Langkah 1 (Bahagian a): Kenal pasti tindakan pantas tanpa kawalan sedar bagi melindungi badan ialah tindakan refleks, yang dikawal oleh saraf tunjang.',
        'Langkah 2 (Bahagian b): Susun laluan arka refleks mengikut urutan tepat: Reseptor sakit pada kulit kaki mengesan rangsangan -> impuls dihantar melalui neuron deria -> ke neuron perantaraan di dalam saraf tunjang -> dihantar melalui neuron motor -> ke otot kaki (efektor) supaya mengecut dan mengangkat kaki.',
        'Langkah 3 (Bahagian c): Sukar melihat objek jauh (papan putih dari belakang kelas) menunjukkan rabun jauh, maka kanta cekung diperlukan untuk mencapahkan sinar cahaya supaya imej jatuh tepat di atas retina.'
      ],
      finalAnswer:
        '(a) Tindakan refleks, dikawal oleh saraf tunjang. (b) Reseptor -> neuron deria -> neuron perantaraan (saraf tunjang) -> neuron motor -> efektor (otot kaki). (c) Kanta cekung.',
      examinerNote:
        'Elakkan menulis "otak" sebagai pusat kawalan tindakan refleks. Untuk arka refleks lengkap, calon UASA mesti menyebut ketiga-tiga jenis neuron atau sekurang-kurangnya saraf tunjang sebagai pusat pemprosesan.'
    },
    quickFaq: [
      {
        question: 'Kenapa kita berasa silau apabila keluar dari bilik gelap ke bawah terik matahari?',
        answer:
          'Di dalam bilik gelap, iris mengecutkan otot jejarinya supaya pupil membesar untuk membenarkan lebih banyak cahaya masuk. Apabila tiba-tiba terdedah kepada cahaya terang, pupil mengambil masa sesaat dua untuk mengecil semula, menyebabkan terlalu banyak cahaya menghentam sel retina.'
      },
      {
        question: 'Kenapa telinga terasa tersumbat semasa kapal terbang mendarat atau menaiki lif laju?',
        answer:
          'Perubahan altitud mengubah tekanan udara di luar gegendang telinga dengan cepat berbanding tekanan di telinga tengah. Menelan air liur atau menguap membuka tiub Eustachio bagi menyamakan tekanan udara di kedua-dua belah gegendang telinga.'
      },
      {
        question: 'Kenapa daun semalu menguncup serta-merta apabila disentuh walaupun disentuh dari mana-mana arah?',
        answer:
          'Ini ialah gerak balas nasti (seismonasti) yang disebabkan oleh perubahan tekanan segah secara mendadak dalam sel pulvinus di pangkal tangkai daun. Gerak balas ini tidak bergantung pada arah sentuhan dan bertujuan melindungi daun daripada haiwan perosak atau kerosakan mekanikal.'
      }
    ],
    classify: {
      instruction:
        'Kelaskan setiap contoh tindakan badan berikut kepada kategori kawalan saraf yang tepat.',
      buckets: [
        { id: 'terkawal', label: 'Tindakan Terkawal (Serebrum)' },
        { id: 'luar-kawal', label: 'Tindakan Luar Kawal (Medula Oblongata)' },
        { id: 'refleks', label: 'Tindakan Refleks (Saraf Tunjang)' }
      ],
      items: [
        {
          id: 'f3-1-c1',
          text: 'Menulis jawapan peperiksaan sains di dalam dewan',
          bucketId: 'terkawal',
          reason: 'Menulis ialah tindakan sedar yang dirancang dan dikawal oleh serebrum otak.'
        },
        {
          id: 'f3-1-c2',
          text: 'Menarik tangan serta-merta apabila terkena seterika panas',
          bucketId: 'refleks',
          reason: 'Gerak balas perlindungan automatik yang diproses pantas di saraf tunjang.'
        },
        {
          id: 'f3-1-c3',
          text: 'Denyutan jantung mengepam darah secara berterusan semasa tidur',
          bucketId: 'luar-kawal',
          reason: 'Aktiviti organ dalaman berterusan tanpa sedar yang dikawal oleh medula oblongata.'
        },
        {
          id: 'f3-1-c4',
          text: 'Mengangkat kaki secara automatik apabila terpijak paku tekan',
          bucketId: 'refleks',
          reason: 'Tindakan arka refleks melalui saraf tunjang untuk mengelakkan kecederaan lanjut.'
        },
        {
          id: 'f3-1-c5',
          text: 'Pengecutan dan pengenduran otot perut semasa peristalsis makanan',
          bucketId: 'luar-kawal',
          reason: 'Pergerakan salur pencernaan berlaku di luar kawalan sedar dan dikawal oleh medula oblongata.'
        },
        {
          id: 'f3-1-c6',
          text: 'Memilih laluan basikal ketika membelok di simpang jalan',
          bucketId: 'terkawal',
          reason: 'Melibatkan pertimbangan sedar dan arahan otot rangka daripada serebrum.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Laluan Arka Refleks',
      sentenceParts: [
        'Apabila kulit menyentuh objek tajam, reseptor sakit menghasilkan impuls saraf yang dibawa oleh ',
        ' ke saraf tunjang. Di dalam saraf tunjang, impuls dipindahkan melalui ',
        ' sebelum diteruskan oleh neuron motor ke ',
        ' untuk menarik tangan dengan pantas.'
      ],
      blanks: [
        { id: 'b1', answer: 'neuron deria' },
        { id: 'b2', answer: 'neuron perantaraan' },
        { id: 'b3', answer: 'efektor' }
      ],
      wordBank: [
        'neuron deria',
        'neuron perantaraan',
        'efektor',
        'serebrum',
        'sel kon'
      ],
      explanation:
        'Urutan arka refleks bermula dari reseptor ke neuron deria, masuk ke neuron perantaraan di saraf tunjang, keluar melalui neuron motor dan berakhir di efektor (otot). Serebrum dan sel kon tidak mengawal arka refleks.'
    },
    myths: [
      {
        id: 'f3-1-m1',
        statement: 'Otak mesti memproses maklumat terlebih dahulu sebelum tangan ditarik dalam tindakan refleks.',
        isTrue: false,
        explanation:
          'Palsu. Tindakan refleks diproses oleh saraf tunjang sahaja supaya tindak balas berlaku dengan sangat pantas; otak hanya menerima maklumat sakit selepas tangan ditarik.'
      },
      {
        id: 'f3-1-m2',
        statement: 'Sel rod pada retina membolehkan kita melihat dalam keadaan cahaya malap tetapi tidak mengesan warna.',
        isTrue: true,
        explanation:
          'Benar. Sel rod sangat peka terhadap keamatan cahaya rendah (penglihatan hitam-putih pada waktu malam), manakala sel kon bertanggungjawab mengesan warna dalam cahaya terang.'
      },
      {
        id: 'f3-1-m3',
        statement: 'Koklea di dalam telinga berfungsi mengekalkan keseimbangan badan semasa kita berputar.',
        isTrue: false,
        explanation:
          'Palsu. Koklea mengesan getaran bunyi dan menukarkannya kepada impuls saraf. Keseimbangan badan pula dikawal oleh salur separuh bulat.'
      },
      {
        id: 'f3-1-m4',
        statement: 'Akar tumbuhan menunjukkan geotropisme positif dan hidrotropisme positif.',
        isTrue: true,
        explanation:
          'Benar. Akar tumbuh ke bawah mengikut tarikan graviti (geotropisme positif) dan ke arah sumber air (hidrotropisme positif) untuk mencengkam tanah dan menyerap air.'
      }
    ]
  },

  'f3-2': {
    chapterId: 'f3-2',
    detailedSections: [
      {
        title: 'Struktur Sistem Respirasi dan Mekanisme Pernafasan',
        titleEn: 'Respiratory System Structure and Breathing Mechanism',
        explanation:
          'Sistem respirasi manusia membolehkan udara keluar dan masuk dari peparu melalui laluan: lubang hidung -> rongga hidung -> farinks -> larinks -> trakea -> bronkus -> bronkiol -> alveolus. Trakea disokong oleh gelang rawan berbentuk C supaya sentiasa terbuka dan tidak runtuh ketika pernafasan. Pergerakan keluar masuk udara berlaku disebabkan perubahan isi padu dan tekanan udara di dalam rongga toraks hasil tindakan otot interkostal serta otot diafragma. Udara sentiasa bergerak dari kawasan bertekanan udara tinggi ke kawasan bertekanan udara rendah.',
        keyPoints: [
          'Menarik nafas (inspirasi): Otot interkostal luar mengecut, sangkar rusuk bergerak ke atas dan ke luar, manakala diafragma mengecut dan menjadi leper.',
          'Semasa menarik nafas, isi padu rongga toraks bertambah, tekanan udara dalam peparu menurun menjadi lebih rendah daripada tekanan atmosfera, lalu udara masuk.',
          'Menghembus nafas (ekspirasi): Otot interkostal luar mengendur, sangkar rusuk bergerak ke bawah dan ke dalam, manakala diafragma mengendur dan melengkung ke atas.',
          'Semasa menghembus nafas, isi padu rongga toraks berkurang, tekanan udara dalam peparu meningkat melebihi tekanan atmosfera, lalu udara ditolak keluar.',
          'Dinding trakea dan bronkus dilapisi mukus serta silia untuk memerangkap debu dan mikroorganisma daripada memasuki peparu.'
        ],
        realLifeExample:
          'Apabila anda menggunakan picagari dan menarik ombohnya ke belakang, isi padu di dalam picagari bertambah dan tekanannya menurun sehingga udara atau air tersedut masuk, sama seperti mekanisme diafragma turun semasa menarik nafas.'
      },
      {
        title: 'Pertukaran Gas di Alveolus dan Pengangkutan Oksigen',
        titleEn: 'Gas Exchange in Alveoli and Oxygen Transport',
        explanation:
          'Di penghujung setiap bronkiol terdapat berjuta-juta kantung udara kecil yang disebut alveolus sebagai tapak pertukaran gas melalui proses resapan ringkas. Kepekatan oksigen yang tinggi di dalam alveolus meresap masuk ke dalam kapilari darah yang berkepekatan oksigen rendah, manakala karbon dioksida meresap dari darah ke alveolus. Di dalam sel darah merah, oksigen bergabung dengan hemoglobin untuk membentuk oksihemoglobin yang berwarna merah cerah. Apabila sampai ke sel badan yang memerlukan oksigen bagi respirasi sel, oksihemoglobin terurai semula untuk membebaskan oksigen.',
        keyPoints: [
          'Ciri penyesuaian alveolus: berdinding sangat nipis (setebal satu sel) untuk memendekkan jarak resapan gas.',
          'Permukaan dalam alveolus sentiasa lembap supaya gas oksigen dan karbon dioksida mudah melarut sebelum meresap.',
          'Jumlah alveolus yang sangat banyak memberikan jumlah luas permukaan yang amat besar bagi mempercepat pertukaran gas.',
          'Alveolus dikelilingi jaringan kapilari darah yang padat untuk mengekalkan kecerunan kepekatan gas yang curam.',
          'Persamaan perkataan: Oksigen + Hemoglobin <-> Oksihemoglobin.'
        ],
        realLifeExample:
          'Pendaki Gunung Kinabalu yang berada di altitud tinggi berasa cepat tercungap-cungap kerana kepekatan oksigen atmosfera lebih rendah, menjadikan kadar resapan oksigen di alveolus lebih perlahan sehingga tubuh menyesuaikan diri.'
      },
      {
        title: 'Bahan Berbahaya Asap Rokok serta Pertukaran Gas Tumbuhan',
        titleEn: 'Harmful Tobacco Substances and Plant Gas Exchange',
        explanation:
          'Udara tercemar dan asap rokok mengandungi bahan toksik seperti tar, nikotina, karbon monoksida, dan gas berasid yang merosakkan struktur sistem respirasi. Penyakit seperti asma, bronkitis, emfisema (kerosakan dinding alveolus), dan kanser peparu menjejaskan kecekapan pengambilan oksigen. Dalam tumbuhan pula, pertukaran gas oksigen dan karbon dioksida berlaku terutamanya melalui liang stoma pada epidermis daun dan lentisel pada batang berkayu. Pembukaan serta penutupan stoma dikawal oleh sepasang sel pengawal yang berubah bentuk mengikut tekanan segah air.',
        keyPoints: [
          'Karbon monoksida (CO) berpadu dengan hemoglobin membentuk karboksihemoglobin yang stabil, menghalang pengangkutan oksigen.',
          'Tar tembakau menghitamkan peparu, melekatkan silia, menyempitkan laluan udara dan mengandungi bahan karsinogen penyebab kanser.',
          'Nikotina menyebabkan ketagihan, merosakkan tisu peparu dan menyempitkan salur darah (meningkatkan tekanan darah).',
          'Pada waktu siang, sel pengawal menjalankan fotosintesis, menyerap air secara osmosis dan menjadi segah lalu melengkung untuk membuka liang stoma.',
          'Pada waktu malam atau hari terlalu panas, air meresap keluar daripada sel pengawal menjadikannya flasid lalu menutup stoma bagi mengelakkan kehilangan air berlebihan.'
        ],
        realLifeExample:
          'Semasa musim jerebu di Malaysia apabila Indeks Pencemaran Udara (IPU) melepasi paras tidak sihat, murid yang menghidap asma dinasihatkan memakai pelitup muka dan mengurangkan aktiviti padang kerana zarah halus jerebu merengsakan bronkiol.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Mekanisme Menarik Nafas dan Menghembus Nafas',
      headers: ['Aspek Pernafasan', 'Menarik Nafas (Inspirasi)', 'Menghembus Nafas (Ekspirasi)'],
      rows: [
        ['Otot interkostal luar', 'Mengecut', 'Mengendur'],
        ['Pergerakan sangkar rusuk', 'Ke atas dan ke luar', 'Ke bawah dan ke dalam'],
        ['Otot diafragma', 'Mengecut dan menjadi leper (rata)', 'Mengendur dan melengkung ke atas'],
        ['Isi padu rongga toraks', 'Bertambah', 'Berkurang'],
        ['Tekanan udara dalam peparu', 'Menurun (lebih rendah daripada atmosfera), udara masuk', 'Meningkat (lebih tinggi daripada atmosfera), udara keluar']
      ]
    },
    keyExperiment: {
      title: 'Mengkaji Perbezaan Kandungan Gas dalam Udara Sedutan dan Udara Hembusan',
      aim: 'Membandingkan peratus kandungan karbon dioksida dalam udara sedutan dan udara hembusan menggunakan air kapur.',
      materials:
        'Dua buah kelalang kon (A dan B) berisi air kapur jernih, tiub kaca berpenyumbat getah berbentuk T, klip, dan tiub getah mulut.',
      pm: 'Jenis udara yang melalui air kapur (udara sedutan vs udara hembusan)',
      pb: 'Keadaan air kapur (kekeruhan air kapur)',
      pd: 'Isi padu dan kepekatan awal air kapur serta bilangan sedutan dan hembusan',
      observation:
        'Air kapur di dalam kelalang A (udara sedutan) kekal jernih atau sedikit keruh, manakala air kapur di dalam kelalang B (udara hembusan) bertukar menjadi sangat keruh.',
      conclusion:
        'Udara hembusan mengandungi peratusan karbon dioksida yang lebih tinggi (kira-kira 4%) berbanding udara sedutan (kira-kira 0.03%) kerana karbon dioksida dihasilkan semasa respirasi sel.'
    },
    workedExample: {
      title: 'Penyesuaian Alveolus dan Kesan Asap Rokok',
      question:
        'Rajah makmal menunjukkan seorang perokok tegar mengalami sesak nafas dan bacaan oksigen darahnya rendah. (a) Nyatakan dua ciri penyesuaian alveolus yang membolehkan pertukaran gas berlaku dengan cekap pada orang sihat. (b) Terangkan bagaimana karbon monoksida dan tar dalam asap rokok menyebabkan simptom tersebut.',
      steps: [
        'Langkah 1 (Bahagian a): Senaraikan ciri fizikal alveolus mengikut skema pemarkahan KSSM: dinding setebal satu sel, permukaan lembap, luas permukaan besar atau dikelilingi jaringan kapilari darah padat.',
        'Langkah 2 (Bahagian b - Karbon monoksida): Terangkan bahawa karbon monoksida bersaing dan berpadu dengan hemoglobin membentuk karboksihemoglobin, menyebabkan kurang oksihemoglobin terbentuk untuk mengangkut oksigen.',
        'Langkah 3 (Bahagian b - Tar): Nyatakan bahawa tar mendap dan merosakkan dinding alveolus serta mengurangkan luas permukaan untuk resapan oksigen, lalu menyebabkan pesakit sesak nafas.'
      ],
      finalAnswer:
        '(a) Berdinding setebal satu sel dan permukaannya sentiasa lembap (atau mempunyai luas permukaan besar dan jaringan kapilari padat). (b) Karbon monoksida membentuk karboksihemoglobin yang mengurangkan keupayaan darah membawa oksigen, manakala tar merosakkan permukaan alveolus dan menyempitkan laluan udara.',
      examinerNote:
        'Jangan kelirukan karbon monoksida dengan karbon dioksida. Calon mesti menyebut istilah tepat "oksihemoglobin" atau "karboksihemoglobin" untuk markah penuh huraian aras tinggi.'
    },
    quickFaq: [
      {
        question: 'Kenapa kadar pernafasan dan denyutan nadi meningkat semasa kita berlari pecut?',
        answer:
          'Otot kaki memerlukan lebih banyak tenaga semasa berlari, jadi kadar respirasi sel meningkat dan menghasilkan lebih banyak karbon dioksida. Otak mengesan kepekatan karbon dioksida yang meningkat lalu mempercepat pernafasan bagi membekalkan lebih banyak oksigen serta menyingkirkan karbon dioksida dengan cepat.'
      },
      {
        question: 'Kenapa dinding trakea mempunyai gelang rawan tetapi esofagus di belakangnya tidak ada?',
        answer:
          'Trakea sentiasa menyalurkan udara berterusan, jadi gelang rawan berbentuk C memastikan salur udara sentiasa terbuka dan tidak kempis. Bentuk C (terbuka di belakang) turut memberi ruang kepada esofagus mengembang apabila kita menelan bolus makanan.'
      },
      {
        question: 'Kenapa stoma tumbuhan menutup pada waktu tengah hari yang sangat panas dan kering?',
        answer:
          'Apabila kehilangan air melalui transpirasi terlalu cepat, sel pengawal kehilangan air secara osmosis dan menjadi flasid. Ini menutup liang stoma supaya tumbuhan tidak layu akibat kehilangan air berlebihan.'
      }
    ],
    classify: {
      instruction:
        'Asingkan setiap proses atau keadaan berikut sama ada berlaku semasa menarik nafas ataupun menghembus nafas.',
      buckets: [
        { id: 'tarik-nafas', label: 'Semasa Menarik Nafas (Inspirasi)' },
        { id: 'hembus-nafas', label: 'Semasa Menghembus Nafas (Ekspirasi)' }
      ],
      items: [
        {
          id: 'f3-2-c1',
          text: 'Otot diafragma mengecut dan menjadi leper ke bawah',
          bucketId: 'tarik-nafas',
          reason: 'Diafragma yang leper menambah isi padu menegak rongga toraks ketika udara masuk.'
        },
        {
          id: 'f3-2-c2',
          text: 'Sangkar rusuk bergerak ke bawah dan ke dalam',
          bucketId: 'hembus-nafas',
          reason: 'Otot interkostal luar mengendur, menyebabkan sangkar rusuk turun dan mengecilkan rongga dada.'
        },
        {
          id: 'f3-2-c3',
          text: 'Tekanan udara di dalam peparu menjadi lebih tinggi daripada tekanan atmosfera',
          bucketId: 'hembus-nafas',
          reason: 'Isi padu yang mengecil meningkatkan tekanan udara peparu lalu menolak udara keluar.'
        },
        {
          id: 'f3-2-c4',
          text: 'Otot interkostal luar mengecut menarik rusuk ke atas dan ke luar',
          bucketId: 'tarik-nafas',
          reason: 'Pergerakan rusuk ke atas dan luar membesarkan rongga toraks semasa menyedut udara.'
        },
        {
          id: 'f3-2-c5',
          text: 'Isi padu rongga toraks bertambah dengan ketara',
          bucketId: 'tarik-nafas',
          reason: 'Pertambahan isi padu menurunkan tekanan dalam peparu supaya udara luar masuk.'
        },
        {
          id: 'f3-2-c6',
          text: 'Otot diafragma mengendur dan kembali melengkung ke atas',
          bucketId: 'hembus-nafas',
          reason: 'Diafragma yang melengkung ke atas mengurangkan isi padu rongga toraks untuk menolak udara keluar.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Proses Pertukaran Gas di Alveolus',
      sentenceParts: [
        'Di dalam peparu, gas oksigen meresap merentasi dinding ',
        ' yang setebal satu sel ke dalam kapilari darah secara ',
        '. Di dalam sel darah merah, oksigen bergabung dengan hemoglobin untuk membentuk ',
        ' berwarna merah cerah.'
      ],
      blanks: [
        { id: 'b1', answer: 'alveolus' },
        { id: 'b2', answer: 'resapan' },
        { id: 'b3', answer: 'oksihemoglobin' }
      ],
      wordBank: [
        'alveolus',
        'resapan',
        'oksihemoglobin',
        'karboksihemoglobin',
        'trakea'
      ],
      explanation:
        'Pertukaran gas berlaku di alveolus melalui proses resapan ringkas dari kepekatan tinggi ke rendah, dan oksigen diangkut dalam bentuk oksihemoglobin.'
    },
    myths: [
      {
        id: 'f3-2-m1',
        statement: 'Udara yang kita hembus keluar langsung tidak mengandungi gas oksigen.',
        isTrue: false,
        explanation:
          'Palsu. Udara hembusan masih mengandungi kira-kira 16% oksigen (berbanding 21% dalam udara sedutan) kerana tidak semua oksigen yang disedut meresap ke dalam darah.'
      },
      {
        id: 'f3-2-m2',
        statement: 'Tumbuhan hanya menjalankan respirasi pada waktu malam apabila tiada cahaya matahari.',
        isTrue: false,
        explanation:
          'Palsu. Tumbuhan menjalankan respirasi sepanjang masa (siang dan malam) untuk menjana tenaga, cuma pada waktu siang kadar fotosintesis jauh melebihi kadar respirasi.'
      },
      {
        id: 'f3-2-m3',
        statement: 'Asap rokok mengandungi karbon monoksida yang menghalang sel darah merah membawa oksigen.',
        isTrue: true,
        explanation:
          'Benar. Karbon monoksida mempunyai pertalian jauh lebih tinggi terhadap hemoglobin berbanding oksigen, membentuk karboksihemoglobin yang mengurangkan bekalan oksigen ke sel badan.'
      },
      {
        id: 'f3-2-m4',
        statement: 'Sel pengawal pada daun membengkok untuk membuka stoma apabila keadaannya segah dengan air.',
        isTrue: true,
        explanation:
          'Benar. Dinding dalam sel pengawal lebih tebal daripada dinding luar, maka apabila air masuk dan sel menjadi segah, ia melengkung keluar lalu membuka liang stoma.'
      }
    ]
  },

  'f3-3': {
    chapterId: 'f3-3',
    detailedSections: [
      {
        title: 'Jantung Manusia, Injap dan Sistem Peredaran Ganda Dua',
        titleEn: 'Human Heart, Valves and Double Circulatory System',
        explanation:
          'Jantung manusia ialah organ berotot yang mempunyai empat ruang: atrium kanan, ventrikel kanan, atrium kiri, dan ventrikel kiri yang dipisahkan oleh septum berotot supaya darah beroksigen dan darah terdeoksigen tidak bercampur. Darah mengalir sehala dengan bantuan injap trikuspid (antara atrium kanan dan ventrikel kanan), injap bikuspid (antara atrium kiri dan ventrikel kiri), serta injap sabit (di pangkal arteri pulmonari dan aorta). Manusia mempunyai sistem peredaran ganda dua kerana darah melalui jantung sebanyak dua kali dalam satu kitaran lengkap melalui peredaran pulmonari dan peredaran sistemik.',
        keyPoints: [
          'Bahagian kanan jantung mengepam darah terdeoksigen ke peparu melalui arteri pulmonari (peredaran pulmonari).',
          'Bahagian kiri jantung menerima darah beroksigen dari peparu melalui vena pulmonari lalu mengepamnya ke seluruh badan melalui aorta (peredaran sistemik).',
          'Dinding ventrikel kiri jauh lebih tebal dan berotot berbanding ventrikel kanan kerana perlu mengepam darah pada tekanan tinggi ke seluruh badan.',
          'Injap jantung menutup dengan bunyi "lub-dub" untuk memastikan darah hanya mengalir satu arah dan mencegah aliran balik.',
          'Arteri pulmonari ialah satu-satunya arteri yang membawa darah terdeoksigen, manakala vena pulmonari ialah satu-satunya vena yang membawa darah beroksigen.'
        ],
        realLifeExample:
          'Ketika doktor meletakkan stetoskop pada dada anda di klinik kesihatan, bunyi "lub" terhasil apabila injap trikuspid dan bikuspid menutup, manakala bunyi "dub" terhasil apabila injap sabit menutup.'
      },
      {
        title: 'Salur Darah dan Kumpulan Darah ABO',
        titleEn: 'Blood Vessels and ABO Blood Groups',
        explanation:
          'Sistem pengangkutan darah bergantung pada tiga jenis salur darah utama iaitu arteri, vena, dan kapilari yang masing-masing mempunyai struktur khusus mengikut fungsinya. Darah pula terdiri daripada plasma, sel darah merah (mengangkut oksigen), sel darah putih (melawan jangkitan), dan platelet (pembekuan darah). Sebelum pemindahan darah dijalankan, keserasian kumpulan darah A, B, AB, dan O mesti disemak untuk mengelakkan pengaglutinan (penggumpalan sel darah merah) yang boleh menyumbat salur darah dan membawa maut.',
        keyPoints: [
          'Antigen A dan/atau Antigen B terdapat pada permukaan sel darah merah, manakala antibodi anti-A dan/atau anti-B berada di dalam plasma darah.',
          'Darah Kumpulan O tidak mempunyai antigen A atau B pada sel darah merahnya, menjadikannya penderma universal (boleh menderma kepada A, B, AB dan O dalam kecemasan).',
          'Darah Kumpulan AB tidak mempunyai antibodi anti-A atau anti-B dalam plasmanya, menjadikannya penerima universal (boleh menerima darah A, B, AB dan O).',
          'Pengaglutinan berlaku jika antibodi penerima menyerang antigen yang sepadan pada sel darah merah penderma (contohnya anti-A bertemu Antigen A).',
          'Selain sistem ABO, faktor Rhesus (Rh positif dan Rh negatif) turut dipadankan di bank darah hospital.'
        ],
        realLifeExample:
          'Di Pusat Darah Negara Malaysia, sampel darah penderma sentiasa diuji silang dengan serum penerima terlebih dahulu bagi memastikan tiada pengaglutinan sebelum beg darah dibenarkan untuk pemindahan di bilik bedah.'
      },
      {
        title: 'Pengangkutan dalam Tumbuhan: Xilem, Floem dan Transpirasi',
        titleEn: 'Transport in Plants: Xylem, Phloem and Transpiration',
        explanation:
          'Tumbuhan vaskular tidak mempunyai jantung, sebaliknya menggunakan dua tisu pengangkutan utama iaitu xilem dan floem. Xilem mengangkut air dan garam mineral terlarut secara sehala dari akar ke daun melalui daya tarikan transpirasi, manakala floem mengangkut makanan terlarut (sukrosa) yang dihasilkan melalui fotosintesis dari daun ke bahagian tumbuhan lain melalui proses translokasi. Transpirasi ialah kehilangan air dalam bentuk wap air melalui penyejatan dari daun melalui stoma yang membantu menyejukkan tumbuhan dan menarik air ke puncak pokok.',
        keyPoints: [
          'Dinding salur xilem diperkukuh dengan lignin yang keras untuk memberi sokongan mekanikal kepada tumbuhan berkayu.',
          'Kadar transpirasi meningkat apabila suhu tinggi, keamatan cahaya tinggi, dan pergerakan udara (angin) kencang, tetapi menurun apabila kelembapan udara tinggi.',
          'Eksperimen pengegelenan kulit batang membuang tisu floem, menyebabkan pengumpulan makanan di atas bahagian yang digelang dan pembengkakan tisu.',
          'Gutasi ialah penyingkiran air dalam bentuk titisan cecair melalui hidatod di tepi daun pada waktu malam atau awal pagi apabila kelembapan sangat tinggi.',
          'Transpirasi berlebihan boleh menyebabkan tumbuhan layu jika kadar kehilangan air melebihi kadar penyerapan air oleh akar.'
        ],
        realLifeExample:
          'Pada waktu pagi yang sejuk di kawasan tanah tinggi seperti Cameron Highlands, kita sering melihat titisan air jernih di hujung tepi daun strawberi atau rumput bukan sekadar embun, tetapi hasil proses gutasi melalui hidatod.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Struktur dan Fungsi Arteri, Vena dan Kapilari',
      headers: ['Ciri-ciri', 'Arteri', 'Vena', 'Kapilari'],
      rows: [
        [
          'Ketebalan dinding',
          'Tebal, berotot dan elastik untuk menahan tekanan tinggi',
          'Nipis, kurang berotot dan kurang elastik',
          'Sangat nipis (setebal satu sel sahaja)'
        ],
        [
          'Saiz lumen',
          'Kecil dan sempit',
          'Besar dan luas',
          'Sangat sempit (muat satu sel darah merah pada satu masa)'
        ],
        [
          'Kehadiran injap',
          'Tiada (kecuali injap sabit di pangkal aorta dan arteri pulmonari)',
          'Ada injap di sepanjang salur untuk mengelak aliran balik',
          'Tiada injap'
        ],
        [
          'Arah dan tekanan darah',
          'Membawa darah keluar dari jantung pada tekanan tinggi dan laju',
          'Membawa darah kembali ke jantung pada tekanan rendah dan perlahan',
          'Menghubungkan arteriol ke venul bagi pertukaran bahan pada tekanan rendah'
        ]
      ]
    },
    keyExperiment: {
      title: 'Mengkaji Kesan Pergerakan Udara terhadap Kadar Transpirasi Tumbuhan',
      aim: 'Mengkaji kesan kelajuan angin (pergerakan udara) terhadap kadar transpirasi menggunakan potometer gelembung.',
      materials:
        'Ranting tumbuhan berdaun yang dipotong di dalam air, potometer gelembung, bikar berisi air, jubin putih, jam randik, pembaris, vaselin dan kipas angin elektrik.',
      pm: 'Pergerakan udara (tanpa kipas vs di bawah kipas angin)',
      pb: 'Jarak pergerakan gelembung udara dalam masa 5 minit (kadar transpirasi)',
      pd: 'Jenis ranting berdaun, suhu bilik, keamatan cahaya dan tempoh masa (5 minit)',
      observation:
        'Gelembung udara dalam tiub kapilari bergerak lebih jauh dalam masa 5 minit apabila ranting diletakkan di bawah kipas angin berbanding keadaan udara tenang.',
      conclusion:
        'Semakin laju pergerakan udara, semakin tinggi kadar transpirasi kerana angin meniup wap air di sekeliling stoma dan mengekalkan kecerunan kepekatan yang curam.'
    },
    workedExample: {
      title: 'Pemadanan Pemindahan Darah ABO dan Risiko Pengaglutinan',
      question:
        'Seorang pesakit yang mempunyai kumpulan darah A mengalami kehilangan darah akibat kemalangan. (a) Nyatakan antigen pada sel darah merah dan antibodi dalam plasma darah pesakit ini. (b) Bolehkah pesakit ini menerima darah daripada penderma kumpulan darah B dan kumpulan darah O? Terangkan jawapan anda.',
      steps: [
        'Langkah 1 (Bahagian a): Pesakit kumpulan darah A mempunyai Antigen A pada permukaan sel darah merah dan antibodi anti-B di dalam plasma darahnya.',
        'Langkah 2 (Bahagian b - Penderma B): Penderma darah B membawa Antigen B pada sel darah merahnya. Antibodi anti-B dalam plasma pesakit akan bertindak balas dengan Antigen B lalu menyebabkan pengaglutinan sel darah merah.',
        'Langkah 3 (Bahagian b - Penderma O): Penderma darah O tidak mempunyai sebarang antigen (tiada Antigen A atau B) pada sel darah merahnya, maka antibodi anti-B pesakit tidak dapat menggumpalkan darah tersebut.'
      ],
      finalAnswer:
        '(a) Antigen A pada sel darah merah dan antibodi anti-B dalam plasma. (b) Tidak boleh menerima darah B kerana antibodi anti-B pesakit akan menyerang Antigen B menyebabkan pengaglutinan; boleh menerima darah O dalam kecemasan kerana sel darah merah O tiada antigen.',
      examinerNote:
        'Ingat prinsip emas bank darah: antibodi PENERIMA tidak boleh bertembung dengan antigen sel darah merah PENDERMA. Jangan terkeliru antara antibodi dengan antigen!'
    },
    quickFaq: [
      {
        question: 'Kenapa dinding ventrikel kiri jantung jauh lebih tebal berbanding ventrikel kanan?',
        answer:
          'Ventrikel kanan hanya perlu mengepam darah ke peparu yang terletak bersebelahan jantung pada jarak dekat. Sebaliknya, ventrikel kiri perlu menjana tekanan yang sangat tinggi untuk mengepam darah beroksigen ke seluruh tubuh dari kepala hingga hujung kaki.'
      },
      {
        question: 'Kenapa individu kumpulan darah O dipanggil penderma universal tetapi hanya boleh menerima darah O sahaja?',
        answer:
          'Sel darah merah Kumpulan O tiada Antigen A atau B, jadi darah O selamat didermakan tanpa digumpalkan oleh antibodi penerima lain. Namun, plasma darah O mengandungi kedua-dua antibodi anti-A dan anti-B, menyebabkan ia akan menggumpalkan darah jenis A, B, atau AB jika diterima.'
      },
      {
        question: 'Kenapa dahan atau batang pokok akan membengkak di atas gegelang apabila kulit batangnya dikupas?',
        answer:
          'Mengupas gelang kulit batang membuang tisu floem di bahagian luar. Hasil fotosintesis (sukrosa) yang diangkut dari daun ke bawah tersekat dan terkumpul di bahagian atas gegelang, menyebabkan pertumbuhan dan pembengkakan tisu di situ.'
      }
    ],
    classify: {
      instruction:
        'Padankan setiap ciri atau fungsi salur darah berikut kepada arteri, vena atau kapilari.',
      buckets: [
        { id: 'arteri', label: 'Arteri' },
        { id: 'vena', label: 'Vena' },
        { id: 'kapilari', label: 'Kapilari' }
      ],
      items: [
        {
          id: 'f3-3-c1',
          text: 'Dinding berotot tebal dan sangat elastik untuk menahan tekanan tinggi',
          bucketId: 'arteri',
          reason: 'Arteri menerima darah terus daripada pam ventrikel jantung pada tekanan tinggi.'
        },
        {
          id: 'f3-3-c2',
          text: 'Mempunyai injap di sepanjang salur untuk mengelakkan darah mengalir balik',
          bucketId: 'vena',
          reason: 'Tekanan darah dalam vena adalah rendah, maka injap menghalang darah berpatah balik.'
        },
        {
          id: 'f3-3-c3',
          text: 'Dinding setebal satu sel bagi memudahkan resapan oksigen dan nutrien',
          bucketId: 'kapilari',
          reason: 'Kapilari ialah tapak pertukaran bahan antara darah dengan sel tisu badan.'
        },
        {
          id: 'f3-3-c4',
          text: 'Mempunyai lumen paling besar supaya rintangan aliran darah rendah',
          bucketId: 'vena',
          reason: 'Lumen yang luas memudahkan pengaliran darah balik ke jantung pada tekanan rendah.'
        },
        {
          id: 'f3-3-c5',
          text: 'Membawa darah keluar dari jantung menuju ke organ atau peparu',
          bucketId: 'arteri',
          reason: 'Semua arteri mengangkut darah meninggalkan jantung (termasuk aorta dan arteri pulmonari).'
        },
        {
          id: 'f3-3-c6',
          text: 'Lumen sangat sempit sehingga hanya muat satu sel darah merah melaluinya sebaris',
          bucketId: 'kapilari',
          reason: 'Aliran perlahan satu persatu memaksimumkan masa pertukaran gas di sel tisu.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Laluan Pengangkutan dalam Tumbuhan dan Jantung',
      sentenceParts: [
        'Dalam tumbuhan, tisu ',
        ' mengangkut air dan garam mineral dari akar ke daun, manakala ',
        ' mengangkut makanan terlarut ke seluruh bahagian pokok. Dalam jantung manusia pula, ',
        ' mengepam darah beroksigen melalui aorta ke seluruh badan.'
      ],
      blanks: [
        { id: 'b1', answer: 'xilem' },
        { id: 'b2', answer: 'floem' },
        { id: 'b3', answer: 'ventrikel kiri' }
      ],
      wordBank: [
        'xilem',
        'floem',
        'ventrikel kiri',
        'ventrikel kanan',
        'stoma'
      ],
      explanation:
        'Xilem mengangkut air dan mineral, floem mengangkut makanan terlarut (translokasi), dan ventrikel kiri berotot tebal mengepam darah beroksigen melalui aorta ke seluruh sistemik badan.'
    },
    myths: [
      {
        id: 'f3-3-m1',
        statement: 'Semua arteri membawa darah beroksigen manakala semua vena membawa darah terdeoksigen.',
        isTrue: false,
        explanation:
          'Palsu. Arteri pulmonari membawa darah terdeoksigen dari jantung ke peparu, manakala vena pulmonari membawa darah beroksigen dari peparu ke jantung.'
      },
      {
        id: 'f3-3-m2',
        statement: 'Pengambilan garam berlebihan dan tekanan perasaan boleh menyumbang kepada tekanan darah tinggi.',
        isTrue: true,
        explanation:
          'Benar. Faktor pemakanan tinggi garam/lemak, stres dan kurang bersenam boleh menjejaskan keanjalan salur darah dan meningkatkan tekanan darah.'
      },
      {
        id: 'f3-3-m3',
        statement: 'Kadar transpirasi tumbuhan akan meningkat apabila kelembapan udara persekitaran menjadi sangat tinggi.',
        isTrue: false,
        explanation:
          'Palsu. Udara yang terlalu lembap sudah tepu dengan wap air, menyebabkan kadar penyejatan air dari daun melalui stoma menjadi perlahan.'
      },
      {
        id: 'f3-3-m4',
        statement: 'Individu kumpulan darah AB tidak mempunyai antibodi anti-A mahupun anti-B di dalam plasmanya.',
        isTrue: true,
        explanation:
          'Benar. Ketiadaan kedua-dua antibodi dalam plasma membolehkan individu AB menerima darah daripada kumpulan A, B, AB dan O dalam kecemasan.'
      }
    ]
  },

  'f3-4': {
    chapterId: 'f3-4',
    detailedSections: [
      {
        title: 'Mineral dalam Kerak Bumi dan Siri Kereaktifan Logam',
        titleEn: 'Minerals in the Earth Crust and Reactivity Series of Metals',
        explanation:
          'Mineral ialah unsur atau sebatian pepejal semula jadi yang wujud dalam kerak Bumi dengan struktur hablur dan komposisi kimia tertentu. Logam yang sangat tidak reaktif seperti emas dan perak dijumpai sebagai unsur bebas, manakala kebanyakan logam lain seperti besi, aluminium, dan timah wujud sebagai sebatian oksida, sulfida atau karbonat dalam bentuk bijih. Untuk membandingkan tahap keaktifan logam, ahli kimia memanaskan pelbagai logam bersama gas oksigen untuk menghasilkan oksida logam. Susunan logam daripada paling cergas bertindak balas kepada paling kurang cergas membentuk Siri Kereaktifan Logam.',
        keyPoints: [
          'Contoh mineral sebatian penting: Hematit (ferum(III) oksida), Bauksit (aluminium oksida), Kasiterit (stanum(IV) oksida), Galena (plumbum(II) sulfida) dan Kalsit (kalsium karbonat).',
          'Urutan Siri Kereaktifan Logam (menurun): Kalium (K), Natrium (Na), Kalsium (Ca), Magnesium (Mg), Aluminium (Al), Zink (Zn), Ferum/Besi (Fe), Stanum/Timah (Sn), Plumbum (Pb), Kuprum (Cu), Merkuri (Hg), Perak (Ag), Emas (Au).',
          'Semakin reaktif sesuatu logam, semakin terang nyalaan atau baraan yang terhasil apabila dipanaskan dalam gas oksigen.',
          'Logam + Oksigen -> Oksida logam (contoh: Magnesium + Oksigen -> Magnesium oksida).',
          'Sebatian karbonat seperti batu kapur (kalsium karbonat) terurai apabila dipanaskan untuk membebaskan gas karbon dioksida yang mengeruhkan air kapur.'
        ],
        realLifeExample:
          'Malaysia mempunyai sejarah perlombongan bijih timah (kasiterit, SnO2) yang terkenal di Lembah Kinta, Perak serta perlombongan emas di Raub, Pahang dan bauksit di Kuantan.'
      },
      {
        title: 'Kedudukan Karbon dan Hidrogen dalam Siri Kereaktifan',
        titleEn: 'Position of Carbon and Hydrogen in the Reactivity Series',
        explanation:
          'Karbon dan hidrogen ialah dua unsur bukan logam yang penting untuk diletakkan ke dalam Siri Kereaktifan Logam sebagai rujukan pengekstrakan logam. Dalam siri ini, karbon terletak di antara aluminium dengan zink (Al > C > Zn), manakala hidrogen terletak di antara zink dengan ferum/besi (Zn > H > Fe). Unsur yang berada di kedudukan lebih tinggi boleh menyingkirkan oksigen (menurunkan) daripada oksida logam yang berada di bawahnya apabila dipanaskan bersama. Sebaliknya, jika karbon atau hidrogen berada di bawah sesuatu logam, tiada tindak balas penurunan berlaku.',
        keyPoints: [
          'Urutan lengkap bersama bukan logam: K, Na, Ca, Mg, Al, [KARBON], Zn, [HIDROGEN], Fe, Sn, Pb, Cu, Hg, Ag, Au.',
          'Karbon bertindak balas dengan zink oksida, ferum oksida, plumbum oksida dan kuprum oksida menghasilkan logam tulen dan gas karbon dioksida.',
          'Karbon TIDAK dapat menurunkan magnesium oksida atau aluminium oksida kerana kedudukan Mg dan Al lebih tinggi daripada karbon.',
          'Hidrogen dapat menurunkan ferum(III) oksida dan kuprum(II) oksida menghasilkan logam tulen dan wap air, tetapi gagal menurunkan zink oksida.',
          'Prinsip tindak balas: Oksida logam kurang reaktif + Karbon -> Logam + Karbon dioksida.'
        ],
        realLifeExample:
          'Jika serbuk arang (karbon) dipanaskan kuat bersama kuprum(II) oksida yang berwarna hitam di makmal, serbuk perang kemerahan logam kuprum terhasil kerana karbon lebih reaktif daripada kuprum.'
      },
      {
        title: 'Pengekstrakan Besi dalam Relau Bagas dan Isu Perlombongan',
        titleEn: 'Extraction of Iron in a Blast Furnace and Mining Issues',
        explanation:
          'Logam yang kurang reaktif daripada karbon seperti besi dan timah diekstrak secara komersial di dalam relau bagas menggunakan karbon (kok). Campuran bijih besi (hematit, Fe2O3), arang kok (karbon), dan batu kapur (kalsium karbonat) dimasukkan dari bahagian atas relau bagas sementara udara panas ditiup dari bawah. Karbon dan gas karbon monoksida yang terhasil menurunkan ferum(III) oksida kepada besi lebur yang tenggelam di dasar relau. Batu kapur pula menyingkirkan bendasing pasir (silikon dioksida) sebagai sanga lebur yang terapung di atas besi lebur.',
        keyPoints: [
          'Bahan mentah relau bagas: Bijih besi (hematit), arang kok (karbon) dan batu kapur (kalsium karbonat).',
          'Peranan kok: Membakar dalam udara panas menghasilkan haba dan gas karbon monoksida sebagai agen penurunan ferum(III) oksida kepada besi lebur.',
          'Peranan batu kapur: Terurai kepada kalsium oksida (kapur tohor), lalu bertindak balas dengan bendasing silika (pasir) menghasilkan kalsium silikat (sanga).',
          'Sanga kurang tumpat daripada besi lebur, maka ia terapung di atas dan melindungi besi lebur daripada teroksida semula, serta digunakan untuk membuat jalan raya dan simen.',
          'Logam di atas karbon seperti aluminium diekstrak melalui proses elektrolisis leburan bijihnya.'
        ],
        realLifeExample:
          'Bekas lombong bijih timah dan bauksit yang tidak diurus baik boleh menyebabkan hakisan tanah, pencemaran sungai oleh logam berat serta kerosakan habitat hutan; kini banyak bekas lombong di Ipoh dan Taiping dipulihkan menjadi taman rekreasi dan tasik eko.'
      }
    ],
    comparisonTable: {
      title: 'Kaedah Pengekstrakan Logam Berdasarkan Kedudukan dalam Siri Kereaktifan',
      headers: ['Kumpulan Logam dalam Siri', 'Contoh Logam', 'Tindak Balas dengan Karbon', 'Kaedah Pengekstrakan Komersial'],
      rows: [
        [
          'Lebih reaktif daripada karbon (atas C)',
          'Kalium, Natrium, Kalsium, Magnesium, Aluminium',
          'Tiada tindak balas penurunan berlaku apabila dipanaskan dengan karbon',
          'Elektrolisis sebatian oksida atau klorida lebur (kos tenaga tinggi)'
        ],
        [
          'Kurang reaktif daripada karbon, atas Cu',
          'Zink, Besi (Ferum), Stanum (Timah), Plumbum',
          'Oksida logam diturunkan oleh karbon apabila dipanaskan kuat',
          'Pemanasan bijih bersama karbon (kok) di dalam relau bagas'
        ],
        [
          'Logam di bawah hidrogen (antara H dan Ag)',
          'Kuprum, Merkuri',
          'Boleh diturunkan oleh karbon dan hidrogen, atau pemanasan terus sulfida dalam udara',
          'Pemanasan bijih sulfida dalam udara atau penurunan dengan karbon'
        ],
        [
          'Paling tidak reaktif (bawah sekali)',
          'Perak (Ag), Emas (Au)',
          'Tidak membentuk oksida yang stabil secara semula jadi',
          'Dijumpai sebagai unsur bebas di kerak Bumi (diasingkan secara fizikal)'
        ]
      ]
    },
    keyExperiment: {
      title: 'Membina Siri Kereaktifan Logam terhadap Oksigen',
      aim: 'Menentukan kecergasan tindak balas logam magnesium, zink, besi dan kuprum terhadap gas oksigen.',
      materials:
        'Serbuk logam magnesium, zink, besi dan kuprum, hablur kalium manganat(VII), wul kaca, tabung didih, kaki retort, penunu Bunsen dan spatula.',
      pm: 'Jenis serbuk logam yang digunakan (magnesium, zink, besi, kuprum)',
      pb: 'Kecerahan nyalaan atau baraan yang diperhatikan semasa tindak balas',
      pd: 'Kuantiti serbuk logam, kuantiti hablur kalium manganat(VII) dan keamatan api pemanasan',
      observation:
        'Magnesium terbakar paling cergas dengan nyalaan putih berkilau; zink menyala terang kekuningan; besi berbara terang dengan percikan api; kuprum hanya berbara malap tanpa nyalaan.',
      conclusion:
        'Kereaktifan logam terhadap oksigen mengikut tertib menurun ialah Magnesium > Zink > Besi > Kuprum.'
    },
    workedExample: {
      title: 'Pengekstrakan Logam dalam Relau Bagas',
      question:
        'Di sebuah kilang peleburan logam, campuran bijih hematit, kok dan batu kapur dipanaskan dalam relau bagas pada suhu melebihi 1500 C. (a) Mengapakah karbon boleh digunakan untuk mengekstrak besi daripada hematit tetapi tidak sesuai untuk mengekstrak aluminium daripada bauksit? (b) Nyatakan fungsi batu kapur dalam relau bagas tersebut.',
      steps: [
        'Langkah 1 (Bahagian a - Besi): Bandingkan kedudukan dalam Siri Kereaktifan Logam: besi terletak di bawah karbon (kurang reaktif daripada karbon), maka karbon dapat menyingkirkan oksigen daripada ferum(III) oksida.',
        'Langkah 2 (Bahagian a - Aluminium): Aluminium terletak di atas karbon (lebih reaktif daripada karbon), jadi karbon gagal menurunkan aluminium oksida.',
        'Langkah 3 (Bahagian b): Nyatakan tindak balas batu kapur (kalsium karbonat) yang terurai kepada kalsium oksida untuk bertindak balas dengan bendasing silika (pasir) membentuk sanga lebur.'
      ],
      finalAnswer:
        '(a) Besi kurang reaktif daripada karbon, jadi karbon dapat menurunkan oksida besi; aluminium lebih reaktif daripada karbon, maka ia mesti diekstrak melalui elektrolisis. (b) Batu kapur bertindak balas dengan bendasing pasir (silika) untuk membentuk sanga yang mudah diasingkan.',
      examinerNote:
        'Gunakan frasa "lebih reaktif daripada karbon" atau "kedudukan lebih tinggi daripada karbon dalam Siri Kereaktifan Logam". Elakkan menulis "lebih kuat" sahaja.'
    },
    quickFaq: [
      {
        question: 'Kenapa hablur kalium manganat(VII) dipanaskan selepas serbuk logam dalam eksperimen siri kereaktifan?',
        answer:
          'Serbuk logam dipanaskan hingga panas membara dahulu supaya apabila kalium manganat(VII) dipanaskan dan membebaskan gas oksigen, tindak balas pengoksidaan berlaku serta-merta dengan jelas. Wul kaca diletakkan untuk menghalang habuk kalium manganat(VII) daripada bercampur terus dengan serbuk logam.'
      },
      {
        question: 'Kenapa emas ditemui sebagai ketulan logam berkilat di dalam tanah tetapi besi ditemui sebagai batu bijih berkarat?',
        answer:
          'Emas berada di kedudukan paling bawah dalam Siri Kereaktifan Logam dan sangat lengai terhadap oksigen atau air. Besi lebih reaktif dan mudah bertindak balas dengan oksigen di atmosfera membentuk sebatian ferum(III) oksida.'
      },
      {
        question: 'Kenapa sanga terapung di atas besi lebur di dasar relau bagas dan tidak tenggelam?',
        answer:
          'Sanga (kalsium silikat) mempunyai ketumpatan yang lebih rendah berbanding besi lebur, menyebabkan ia terapung di lapisan atas. Lapisan sanga ini juga melindungi besi lebur di bawahnya daripada bertindak balas semula dengan udara panas.'
      }
    ],
    classify: {
      instruction:
        'Kelaskan logam berikut mengikut kaedah pengekstrakan atau kewujudan semula jadinya berdasarkan Siri Kereaktifan Logam.',
      buckets: [
        { id: 'atas-karbon', label: 'Atas Karbon (Elektrolisis Sebatian Lebur)' },
        { id: 'relau-karbon', label: 'Bawah Karbon (Penurunan oleh Karbon)' },
        { id: 'unsur-bebas', label: 'Paling Tidak Reaktif (Wujud Unsur Bebas)' }
      ],
      items: [
        {
          id: 'f3-4-c1',
          text: 'Aluminium (Al)',
          bucketId: 'atas-karbon',
          reason: 'Aluminium lebih reaktif daripada karbon, maka diekstrak melalui elektrolisis bauksit lebur.'
        },
        {
          id: 'f3-4-c2',
          text: 'Kalium (K)',
          bucketId: 'atas-karbon',
          reason: 'Kalium berada di kedudukan tertinggi siri dan memerlukan elektrolisis sebatian lebur.'
        },
        {
          id: 'f3-4-c3',
          text: 'Besi / Ferum (Fe)',
          bucketId: 'relau-karbon',
          reason: 'Besi kurang reaktif daripada karbon dan diekstrak bersama kok dalam relau bagas.'
        },
        {
          id: 'f3-4-c4',
          text: 'Zink (Zn)',
          bucketId: 'relau-karbon',
          reason: 'Zink terletak di bawah karbon dan dapat diturunkan apabila dipanaskan dengan karbon.'
        },
        {
          id: 'f3-4-c5',
          text: 'Emas (Au)',
          bucketId: 'unsur-bebas',
          reason: 'Emas paling tidak reaktif dan wujud secara semula jadi sebagai unsur tulen.'
        },
        {
          id: 'f3-4-c6',
          text: 'Perak (Ag)',
          bucketId: 'unsur-bebas',
          reason: 'Perak terletak di bahagian paling bawah siri dan boleh dijumpai sebagai unsur bebas.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Proses Pengekstrakan Besi dalam Relau Bagas',
      sentenceParts: [
        'Dalam relau bagas, bijih besi iaitu ',
        ' dipanaskan bersama arang kok dan batu kapur. Karbon bertindak sebagai agen penurunan kerana kedudukannya lebih ',
        ' daripada besi dalam siri kereaktifan, manakala batu kapur menyingkirkan bendasing pasir sebagai ',
        ' lebur.'
      ],
      blanks: [
        { id: 'b1', answer: 'hematit' },
        { id: 'b2', answer: 'tinggi' },
        { id: 'b3', answer: 'sanga' }
      ],
      wordBank: [
        'hematit',
        'tinggi',
        'sanga',
        'bauksit',
        'rendah'
      ],
      explanation:
        'Bijih besi utama ialah hematit. Karbon berada lebih tinggi daripada besi dalam Siri Kereaktifan Logam, dan kalsium karbonat (batu kapur) bergabung dengan bendasing silika menjadi sanga.'
    },
    myths: [
      {
        id: 'f3-4-m1',
        statement: 'Gas hidrogen dapat menurunkan zink oksida untuk menghasilkan logam zink tulen.',
        isTrue: false,
        explanation:
          'Palsu. Zink terletak lebih tinggi daripada hidrogen dalam Siri Kereaktifan Logam, jadi hidrogen tidak cukup reaktif untuk menyingkirkan oksigen daripada zink oksida.'
      },
      {
        id: 'f3-4-m2',
        statement: 'Karbon merupakan unsur bukan logam yang diletakkan di antara aluminium dengan zink dalam Siri Kereaktifan Logam.',
        isTrue: true,
        explanation:
          'Benar. Kedudukan ini menjelaskan mengapa karbon boleh menurunkan oksida zink, besi, timah dan plumbum, tetapi gagal menurunkan oksida aluminium atau magnesium.'
      },
      {
        id: 'f3-4-m3',
        statement: 'Bauksit ialah mineral semula jadi yang mengandungi sebatian plumbum(II) sulfida.',
        isTrue: false,
        explanation:
          'Palsu. Bauksit mengandungi aluminium oksida. Mineral bagi plumbum(II) sulfida ialah galena.'
      },
      {
        id: 'f3-4-m4',
        statement: 'Sanga yang terhasil dalam relau bagas boleh dikitar semula sebagai bahan binaan jalan raya dan simen.',
        isTrue: true,
        explanation:
          'Benar. Sanga (kalsium silikat) ialah hasil sampingan berguna dalam industri pembinaan dan pembuatan asfalt jalan raya.'
      }
    ]
  },

  'f3-5': {
    chapterId: 'f3-5',
    detailedSections: [
      {
        title: 'Tindak Balas Eksotermik dan Perubahan Suhu Persekitaran',
        titleEn: 'Exothermic Reactions and Surrounding Temperature Changes',
        explanation:
          'Termokimia mengkaji perubahan tenaga haba yang berlaku semasa tindak balas kimia. Tindak balas eksotermik ialah tindak balas kimia yang membebaskan tenaga haba ke persekitaran. Apabila haba dibebaskan ke dalam larutan atau bekas, suhu persekitaran akan meningkat dan dinding bekas akan terasa panas apabila disentuh. Dalam rajah aras tenaga bagi tindak balas eksotermik, jumlah kandungan tenaga bahan tindak balas adalah lebih tinggi daripada jumlah kandungan tenaga hasil tindak balas.',
        keyPoints: [
          'Haba berpindah keluar daripada sistem tindak balas ke persekitaran (suhu termometer meningkat).',
          'Jumlah tenaga hasil tindak balas adalah kurang daripada bahan tindak balas kerana sebahagian tenaga dibebaskan sebagai haba.',
          'Contoh tindak balas kimia eksotermik: pembakaran bahan api, peneutralan asid dan alkali, pengaratan besi serta respirasi sel.',
          'Contoh perubahan fizikal eksotermik: melarutkan pepejal natrium hidroksida atau kalsium klorida kontang dalam air serta pembekuan air.',
          'Perubahan haba ini ditulis dengan nilai negatif dalam kimia lanjutan, menandakan tenaga dilepaskan keluar.'
        ],
        realLifeExample:
          'Semasa membuat bancuhan simen atau kapur bersama air di tapak pembinaan di Malaysia, tindak balas penghidratan simen membebaskan haba eksotermik sehingga permukaan bancuhan terasa suam.'
      },
      {
        title: 'Tindak Balas Endotermik dan Penyerapan Haba',
        titleEn: 'Endothermic Reactions and Heat Absorption',
        explanation:
          'Tindak balas endotermik ialah tindak balas kimia yang menyerap tenaga haba daripada persekitaran. Disebabkan haba ditarik keluar daripada larutan dan dinding bikar, suhu persekitaran akan menurun dengan ketara dan bekas akan terasa sejuk apabila disentuh. Pada rajah aras tenaga, jumlah kandungan tenaga hasil tindak balas adalah lebih tinggi daripada jumlah kandungan tenaga bahan tindak balas kerana tenaga haba tambahan telah diserap masuk ke dalam ikatan bahan baru.',
        keyPoints: [
          'Haba diserap masuk dari persekitaran ke dalam bahan tindak balas (bacaan termometer menurun).',
          'Jumlah tenaga hasil tindak balas melebihi jumlah tenaga bahan tindak balas.',
          'Contoh tindak balas kimia endotermik: fotosintesis pada tumbuhan, penguraian terma kalsium karbonat, serta tindak balas asid etanoik dengan natrium hidrogen karbonat.',
          'Contoh perubahan fizikal endotermik: melarutkan garam ammonium nitrat, ammonium klorida atau kalium nitrat dalam air serta peleburan ais.',
          'Dalam rajah aras tenaga endotermik, anak panah menunjuk ke atas dari aras bahan tindak balas ke aras hasil tindak balas.'
        ],
        realLifeExample:
          'Tumbuhan hijau di hutan hujan tropika Malaysia menyerap tenaga cahaya matahari melalui tindak balas endotermik fotosintesis untuk menukar air dan karbon dioksida kepada glukosa.'
      },
      {
        title: 'Aplikasi Pek Panas dan Pek Sejuk dalam Kehidupan Harian',
        titleEn: 'Applications of Hot Packs and Cold Packs in Daily Life',
        explanation:
          'Pemahaman tentang tindak balas eksotermik dan endotermik membolehkan manusia mencipta peranti haba mudah alih tanpa memerlukan elektrik atau peti sejuk. Pek panas segera memanfaatkan tindak balas eksotermik bagi melegakan kekejangan otot, memanaskan badan pendaki gunung di tempat sejuk, atau memanaskan pek makanan tentera. Pek sejuk segera pula menggunakan tindak balas endotermik bagi menurunkan suhu kawasan kecederaan sukan dengan serta-merta untuk mengurangkan bengkak dan kesakitan.',
        keyPoints: [
          'Pek panas pakai buang biasanya mengandungi serbuk besi, garam, arang aktif dan air (pengoksidaan besi membebaskan haba), atau kalsium klorida kontang + air.',
          'Pek sejuk segera mengandungi beg air nipis dan hablur ammonium nitrat atau kalium nitrat; apabila dipicit, beg air pecah dan melarutkan garam secara endotermik.',
          'Pek panas boleh guna semula kadangkala menggunakan larutan natrium asetat tepu yang membebaskan haba semasa penghabluran pantas apabila kepingan logam diklik.',
          'Dalam sukan sekolah seperti merentas desa atau bola sepak, pek sejuk digunakan untuk rawatan kecemasan terseliuh kerana ia cepat menurunkan suhu setempat.'
        ],
        realLifeExample:
          'Pendaki Gunung Kinabalu yang mengalami kesejukan di Laban Rata sering membawa pek pemanas tangan pakai buang di dalam poket jaket; sebaik bungkusan dibuka, serbuk besi bertindak balas dengan oksigen udara secara eksotermik untuk memberi haba selama beberapa jam.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Tindak Balas Eksotermik dan Tindak Balas Endotermik',
      headers: ['Ciri Perbandingan', 'Tindak Balas Eksotermik', 'Tindak Balas Endotermik'],
      rows: [
        ['Arah pemindahan haba', 'Membebaskan haba ke persekitaran', 'Menyerap haba daripada persekitaran'],
        ['Perubahan suhu persekitaran', 'Suhu meningkat (bacaan termometer naik)', 'Suhu menurun (bacaan termometer turun)'],
        ['Rasa pada dinding bikar', 'Terasa panas atau suam', 'Terasa sejuk'],
        ['Perbandingan tenaga bahan vs hasil', 'Tenaga bahan tindak balas > Tenaga hasil tindak balas', 'Tenaga bahan tindak balas < Tenaga hasil tindak balas'],
        ['Contoh bahan kimia makmal', 'Natrium hidroksida + air; asid hidroklorik + natrium hidroksida', 'Ammonium klorida + air; ammonium nitrat + air']
      ]
    },
    keyExperiment: {
      title: 'Mengenal Pasti Tindak Balas Eksotermik dan Endotermik',
      aim: 'Mengkaji perubahan suhu semasa melarutkan pepejal natrium hidroksida dan ammonium klorida di dalam air suling.',
      materials:
        'Pepejal natrium hidroksida, pepejal ammonium klorida, air suling, dua cawan polistirena, termometer, silinder penyukat dan rod kaca.',
      pm: 'Jenis pepejal kimia yang dilarutkan dalam air (natrium hidroksida vs ammonium klorida)',
      pb: 'Suhu akhir larutan / perubahan suhu larutan',
      pd: 'Isi padu air suling (50 cm3), jisim pepejal (5 g), suhu awal air dan jenis cawan polistirena',
      observation:
        'Pelarutan natrium hidroksida meningkatkan bacaan termometer daripada 28 C kepada 36 C (cawan terasa panas). Pelarutan ammonium klorida menurunkan bacaan termometer daripada 28 C kepada 21 C (cawan terasa sejuk).',
      conclusion:
        'Pelarutan natrium hidroksida ialah proses eksotermik yang membebaskan haba, manakala pelarutan ammonium klorida ialah proses endotermik yang menyerap haba.'
    },
    workedExample: {
      title: 'Tafsiran Jadual Suhu Eksperimen Termokimia',
      question:
        'Jadual eksperimen menunjukkan melarutkan Bahan P dalam air menyebabkan suhu berubah daripada 27 C kepada 38 C, manakala melarutkan Bahan Q menyebabkan suhu berubah daripada 27 C kepada 18 C. (a) Kelaskan tindak balas P dan Q kepada eksotermik atau endotermik. (b) Bahan manakah sesuai digunakan dalam pek sejuk segera untuk pemain bola sepak yang terseliuh? Terangkan jawapan anda.',
      steps: [
        'Langkah 1 (Bahagian a): Kira perubahan suhu: bagi Bahan P, suhu meningkat sebanyak +11 C (haba dibebaskan ke air), maka P ialah eksotermik. Bagi Bahan Q, suhu menurun sebanyak -9 C (haba diserap dari air), maka Q ialah endotermik.',
        'Langkah 2 (Bahagian b): Pilih Bahan Q untuk pek sejuk segera.',
        'Langkah 3 (Penjelasan): Bahan Q mengalami tindak balas endotermik yang menyerap haba daripada persekitaran (kaki pemain yang cedera), sekali gus menurunkan suhu dengan cepat dan mengurangkan bengkak.'
      ],
      finalAnswer:
        '(a) Bahan P: eksotermik; Bahan Q: endotermik. (b) Bahan Q sesuai untuk pek sejuk kerana tindak balas endotermik menyerap haba dari kawasan kecederaan dan menurunkan suhu.',
      examinerNote:
        'Jangan menulis "eksotermik ialah apabila suhu sejuk" hanya kerana keliru dengan perkataan ekso/endo. Ingat EKso = Keluar (haba keluar ke bikar/termometer, suhu naik), ENdo = Masuk (haba masuk dari bikar, bikar sejuk, suhu turun).'
    },
    quickFaq: [
      {
        question: 'Kenapa bacaan termometer naik dalam tindak balas eksotermik sedangkan haba dikatakan "dibebaskan"?',
        answer:
          'Haba dibebaskan oleh bahan tindak balas yang bertindak balas ke dalam air dan cawan di sekelilingnya. Bebuli termometer mengukur suhu air persekitaran tersebut, sebab itulah bacaan suhu termometer naik.'
      },
      {
        question: 'Kenapa cawan polistirena lebih sesuai digunakan berbanding bikar kaca dalam eksperimen termokimia?',
        answer:
          'Polistirena ialah penebat haba yang baik dan menghalang kehilangan haba (untuk eksotermik) atau kemasukan haba (untuk endotermik) ke udara sekeliling. Ini menjadikan bacaan perubahan suhu jauh lebih tepat.'
      },
      {
        question: 'Kenapa menggoreng telur atau membakar kek dikelaskan sebagai proses endotermik walaupun dapur terasa panas?',
        answer:
          'Kita menilai bahan makanan itu sendiri sebagai sistem tindak balas: telur dan tepung menyerap haba daripada api dapur untuk mengalami perubahan kimia menjadi telur masak atau kek. Tanpa bekalan haba berterusan daripada api, tindak balas tidak berlaku.'
      }
    ],
    classify: {
      instruction:
        'Asingkan setiap tindak balas atau proses berikut kepada kategori eksotermik atau endotermik.',
      buckets: [
        { id: 'eksotermik', label: 'Eksotermik (Membebaskan Haba)' },
        { id: 'endotermik', label: 'Endotermik (Menyerap Haba)' }
      ],
      items: [
        {
          id: 'f3-5-c1',
          text: 'Tindak balas peneutralan antara asid hidroklorik dengan natrium hidroksida',
          bucketId: 'eksotermik',
          reason: 'Peneutralan sentiasa membebaskan haba dan meningkatkan suhu campuran.'
        },
        {
          id: 'f3-5-c2',
          text: 'Melarutkan hablur ammonium nitrat di dalam air suling',
          bucketId: 'endotermik',
          reason: 'Pelarutan ammonium nitrat menyerap haba daripada air, sesuai untuk pek sejuk.'
        },
        {
          id: 'f3-5-c3',
          text: 'Proses fotosintesis oleh daun hijau dengan kehadiran cahaya matahari',
          bucketId: 'endotermik',
          reason: 'Tumbuhan menyerap tenaga cahaya/haba untuk mensintesis glukosa daripada karbon dioksida dan air.'
        },
        {
          id: 'f3-5-c4',
          text: 'Pembakaran bahan api fosil seperti petrol di dalam enjin kenderaan',
          bucketId: 'eksotermik',
          reason: 'Pembakaran membebaskan tenaga haba dan cahaya yang besar ke persekitaran.'
        },
        {
          id: 'f3-5-c5',
          text: 'Penguraian terma kalsium karbonat (batu kapur) apabila dipanaskan kuat',
          bucketId: 'endotermik',
          reason: 'Tenaga haba berterusan mesti diserap untuk memecahkan ikatan kimia kalsium karbonat.'
        },
        {
          id: 'f3-5-c6',
          text: 'Tindak balas respirasi sel dalam otot badan manusia',
          bucketId: 'eksotermik',
          reason: 'Pengoksidaan glukosa membebaskan tenaga dan haba bagi mengekalkan suhu badan 37 C.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Konsep Asas Termokimia',
      sentenceParts: [
        'Dalam tindak balas ',
        ', tenaga haba dibebaskan ke persekitaran menyebabkan bacaan termometer meningkat. Dalam rajah aras tenaga bagi tindak balas ini, jumlah kandungan tenaga bahan tindak balas adalah lebih ',
        ' berbanding hasil tindak balas. Bahan seperti natrium hidroksida sering digunakan berlawanan dengan ',
        ' yang menjadikan air sejuk dalam pek sejuk.'
      ],
      blanks: [
        { id: 'b1', answer: 'eksotermik' },
        { id: 'b2', answer: 'tinggi' },
        { id: 'b3', answer: 'ammonium nitrat' }
      ],
      wordBank: [
        'eksotermik',
        'tinggi',
        'ammonium nitrat',
        'endotermik',
        'rendah'
      ],
      explanation:
        'Tindak balas eksotermik membebaskan haba dan bermula dari aras tenaga bahan yang lebih tinggi ke aras tenaga hasil yang lebih rendah. Ammonium nitrat pula ialah garam endotermik untuk pek sejuk.'
    },
    myths: [
      {
        id: 'f3-5-m1',
        statement: 'Dalam tindak balas endotermik, suhu campuran meningkat kerana haba diserap ke dalam termometer.',
        isTrue: false,
        explanation:
          'Palsu. Bahan tindak balas menyerap haba daripada air di sekelilingnya, menyebabkan suhu air turun dan bacaan termometer menurun.'
      },
      {
        id: 'f3-5-m2',
        statement: 'Semua tindak balas pembakaran dan peneutralan ialah tindak balas eksotermik.',
        isTrue: true,
        explanation:
          'Benar. Pembakaran membebaskan haba yang banyak dan tindak balas asid-alkali sentiasa menaikkan suhu larutan hasil.'
      },
      {
        id: 'f3-5-m3',
        statement: 'Jika suatu bikar terasa sejuk apabila disentuh selepas dua bahan dicampurkan, tindak balas tersebut ialah eksotermik.',
        isTrue: false,
        explanation:
          'Palsu. Bikar yang terasa sejuk menunjukkan haba telah diserap daripada persekitaran oleh tindak balas endotermik.'
      },
      {
        id: 'f3-5-m4',
        statement: 'Pada rajah aras tenaga tindak balas endotermik, aras tenaga hasil tindak balas berada lebih tinggi daripada bahan tindak balas.',
        isTrue: true,
        explanation:
          'Benar. Hasil tindak balas menyimpan tenaga tambahan yang telah diserap daripada persekitaran.'
      }
    ]
  },

  'f3-6': {
    chapterId: 'f3-6',
    detailedSections: [
      {
        title: 'Penjana Arus Ulang-Alik (AC), Arus Terus (DC) dan Sumber Tenaga',
        titleEn: 'AC and DC Generators and Energy Sources',
        explanation:
          'Tenaga elektrik dijana di stesen jana kuasa daripada sumber tenaga boleh baharu (seperti tenaga hidro, suria, angin, biojisim dan geoterma) serta sumber tidak boleh baharu (seperti arang batu, gas asli, petroleum dan tenaga nuklear). Kebanyakan penjana elektrik berfungsi berdasarkan prinsip aruhan elektromagnet, iaitu arus teraruh apabila konduktor atau gegelung memotong garis medan magnet. Penjana arus terus (DC) menggunakan komutator gelang belah supaya arus sentiasa mengalir sehala, manakala penjana arus ulang-alik (AC) menggunakan sepasang gelang gelincir yang menghasilkan arus bertukar arah secara berkala. Bentuk gelombang arus AC dan DC boleh diperhatikan pada skrin Osiloskop Sinar Katod (OSK).',
        keyPoints: [
          'Penjana AC menghasilkan gelombang sinus pada skrin OSK kerana arah arus sentiasa berulang-alik secara berkala.',
          'Sel kering dan bateri membekalkan arus terus (DC) yang membentuk garis lurus mendatar pada skrin OSK apabila dasar masa dihidupkan.',
          'Di stesen jana kuasa hidroelektrik seperti Empangan Bakun dan Tasik Kenyir, tenaga keupayaan air memutarkan turbin untuk memacu penjana elektrik.',
          'Tenaga suria menggunakan sel fotovolta untuk menukarkan tenaga cahaya matahari terus kepada tenaga elektrik DC tanpa menggerakkan turbin.',
          'Sumber tenaga boleh baharu membantu mengurangkan pelepasan gas rumah hijau berbanding pembakaran arang batu atau gas asli.'
        ],
        realLifeExample:
          'Empangan Hidroelektrik Bakun di Sarawak dan Empangan Kenyir di Terengganu membekalkan tenaga elektrik boleh baharu berskala besar ke dalam sistem grid Malaysia.'
      },
      {
        title: 'Transformer Injak Naik, Injak Turun dan Grid Nasional',
        titleEn: 'Step-Up and Step-Down Transformers and the National Grid',
        explanation:
          'Transformer ialah alat yang menaikkan atau menurunkan voltan arus ulang-alik (AC) dan hanya berfungsi dengan AC kerana memerlukan perubahan medan magnet berterusan untuk mengaruh arus dalam gegelung sekunder. Transformer injak naik mempunyai lebih banyak lilitan pada gegelung sekunder berbanding gegelung primer (Ns > Np), manakala transformer injak turun mempunyai lebih sedikit lilitan sekunder (Ns < Np). Hubungan antara voltan dan bilangan lilitan mematuhi rumus Vs / Vp = Ns / Np. Dalam Rangkaian Grid Nasional Malaysia, voltan daripada stesen jana kuasa dinaikkan kepada 132 kV, 275 kV atau 500 kV sebelum dihantar melalui kabel jauh bagi mengurangkan kehilangan haba, lalu diturunkan semula secara berperingkat kepada 240 V untuk kegunaan rumah.',
        keyPoints: [
          'Transformer injak naik (Vp < Vs dan Np < Ns) dipasang di stesen jana kuasa untuk menaikkan voltan penghantaran.',
          'Transformer injak turun (Vp > Vs dan Np > Ns) dipasang di pencawang masuk utama dan kawasan perumahan untuk menurunkan voltan ke 240 V.',
          'Penghantaran pada voltan sangat tinggi mengecilkan arus elektrik (I) dalam kabel, sekali gus mengurangkan kehilangan kuasa sebagai haba.',
          'Teras transformer diperbuat daripada besi lembut berlamina supaya mudah dimagnet dan dinyahmagnetkan serta mengurangkan arus pusar.',
          'Formula transformer unggul: Vp / Vs = Np / Ns (atau Vs / Vp = Ns / Np).'
        ],
        realLifeExample:
          'Pengecas komputer riba dan telefon pintar mengandungi transformer injak turun terbina dalam yang menurunkan voltan soket dinding 240 V AC kepada voltan rendah sekitar 5 V hingga 19 V sebelum ditukarkan ke DC.'
      },
      {
        title: 'Pendawaian Rumah, Keselamatan Elektrik dan Kiraan Bil TNB',
        titleEn: 'Domestic Wiring, Electrical Safety and TNB Bill Calculation',
        explanation:
          'Bekalan elektrik ke rumah di Malaysia ialah 240 V arus ulang-alik pada frekuensi 50 Hz melalui sistem fasa tunggal (atau 415 V bagi bangunan industri tiga fasa). Plag 3-pin piawai mempunyai tiga dawai berkod warna: dawai hidup (perang) membawa arus pada voltan tinggi dan bersambung dengan fius, dawai neutral (biru) melengkapkan litar pada voltan sifar, dan dawai bumi (jalur kuning-hijau) mengalirkan arus bocor ke bumi dengan selamat. Fius mempunyai dawai halus dengan takat lebur rendah yang akan lebur dan memutuskan litar apabila arus melebihi kadar maksimumnya (contohnya 1 A, 2 A, 3 A, 5 A, 10 A atau 13 A). Tenaga elektrik yang digunakan di rumah disukat dalam unit kilowatt-jam (kWj) menggunakan rumus Tenaga (kWj) = Kuasa (kW) x Masa (j).',
        keyPoints: [
          'Kod warna plag 3-pin piawai Malaysia: Dawai Hidup = Perang, Dawai Neutral = Biru, Dawai Bumi = Kuning-Hijau.',
          'Fius sentiasa dipasang pada dawai hidup dan mesti dipilih dengan kadar sedikit lebih tinggi daripada arus kerja biasa peralatan (contohnya arus kerja 8.3 A guna fius 10 A atau 13 A).',
          'Pemutus litar ELCB (Pemutus Litar Kebocoran Bumi) dan MCB melindungi penghuni rumah daripada renjatan elektrik dan litar pintas.',
          'Rumus arus daripada kuasa: I = P / V (Kuasa P dalam Watt, Voltan V dalam Volt, Arus I dalam Ampere).',
          'Pengiraan bil TNB: 1 unit elektrik = 1 kWj = 1000 W digunakan selama 1 jam; Kos = Tenaga (kWj) x Kadar tarif per kWj.'
        ],
        realLifeExample:
          'Pada label di bawah cerek elektrik 2000 W / 240 V di dapur anda, arus kerja ialah 2000 / 240 = 8.33 A, sebab itulah plag cerek menggunakan fius 13 A bersama dawai bumi yang disambungkan ke badan logam cerek.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Transformer Injak Naik dan Transformer Injak Turun',
      headers: ['Ciri Transformer', 'Transformer Injak Naik', 'Transformer Injak Turun'],
      rows: [
        [
          'Bilangan lilitan gegelung',
          'Gegelung sekunder lebih banyak daripada primer (Ns > Np)',
          'Gegelung sekunder lebih sedikit daripada primer (Ns < Np)'
        ],
        [
          'Perbandingan voltan',
          'Voltan output lebih tinggi daripada voltan input (Vs > Vp)',
          'Voltan output lebih rendah daripada voltan input (Vs < Vp)'
        ],
        [
          'Fungsi dalam Grid Nasional',
          'Menaikkan voltan di stesen jana kuasa untuk mengurangkan kehilangan haba semasa penghantaran',
          'Menurunkan voltan di pencawang masuk utama dan kawasan perumahan kepada 240 V'
        ],
        [
          'Contoh kegunaan harian',
          'Ketuhar gelombang mikro dan lampu neon voltan tinggi',
          'Pengecas telefon pintar, loceng pintu 12 V dan bekalan kuasa makmal'
        ]
      ]
    },
    keyExperiment: {
      title: 'Mengkaji Hubungan antara Bilangan Lilitan Gegelung dengan Voltan Output Transformer',
      aim: 'Mengkaji kesan nisbah bilangan lilitan gegelung sekunder terhadap voltan output menggunakan model transformer.',
      materials:
        'Bekalan kuasa arus ulang-alik (AC) 4 V, dua teras besi lembut berbentuk U dengan klip pengapit, gegelung primer 100 lilitan, gegelung sekunder 50, 100 dan 200 lilitan, wayar penyambung dan dua voltmeter AC.',
      pm: 'Bilangan lilitan gegelung sekunder (Ns = 50, 100, 200 lilitan)',
      pb: 'Voltan output merentasi gegelung sekunder (Vs)',
      pd: 'Voltan input primer (Vp = 4 V AC), bilangan lilitan gegelung primer (Np = 100) dan jenis teras besi lembut',
      observation:
        'Apabila Np = 100 dan Vp = 4 V, gegelung sekunder 50 lilitan memberi bacaan hampir 2 V (injak turun), 100 lilitan memberi hampir 4 V, dan 200 lilitan memberi hampir 8 V (injak naik).',
      conclusion:
        'Voltan output transformer berkadar terus dengan bilangan lilitan gegelung sekunder; apabila Ns > Np voltan dinaikkan, dan apabila Ns < Np voltan diturunkan.'
    },
    workedExample: {
      title: 'Pengiraan Nisbah Transformer dan Bil Elektrik kWj',
      question:
        'Sebuah pengecas komputer riba mempunyai transformer yang menukarkan bekalan utama 240 V kepada 20 V. Gegelung primer mempunyai 1200 lilitan. (a) Hitung bilangan lilitan pada gegelung sekunder. (b) Jika komputer riba berkuasa 60 W itu digunakan selama 5 jam sehari sepanjang 30 hari, hitung jumlah kos elektrik jika kadar tarif ialah RM0.22 per kWj.',
      steps: [
        'Langkah 1 (Bahagian a): Guna rumus transformer Vs / Vp = Ns / Np -> 20 / 240 = Ns / 1200 -> Ns = (20 / 240) x 1200 = 100 lilitan.',
        'Langkah 2 (Bahagian b - Tenaga kWj): Tukar kuasa kepada kilowatt: 60 W = 60 / 1000 = 0.06 kW. Jumlah masa = 5 jam x 30 hari = 150 jam. Tenaga = 0.06 kW x 150 j = 9 kWj.',
        'Langkah 3 (Bahagian b - Kos): Darabkan jumlah tenaga dengan kadar tarif: Kos = 9 kWj x RM0.22 = RM1.98.'
      ],
      finalAnswer:
        '(a) 100 lilitan pada gegelung sekunder. (b) Jumlah kos elektrik ialah RM1.98 (untuk penggunaan 9 kWj).',
      examinerNote:
        'Kesilapan paling kerap berlaku apabila calon lupa menukar Watt (W) kepada kilowatt (kW) dengan membahagikan dengan 1000 sebelum mengira kWj. Sentiasa tulis unit kW dan jam dengan jelas!'
    },
    quickFaq: [
      {
        question: 'Kenapa transformer tidak boleh berfungsi apabila disambung kepada bateri kereta atau sel kering (DC)?',
        answer:
          'Bateri membekalkan arus terus (DC) yang menghasilkan medan magnet tetap tanpa perubahan arah atau magnitud. Tanpa perubahan fluks magnet, tiada aruhan elektromagnet berlaku untuk menjana voltan pada gegelung sekunder.'
      },
      {
        question: 'Kenapa voltan elektrik dinaikkan sehingga beratus ribu volt dalam kabel Grid Nasional?',
        answer:
          'Kuasa ialah hasil darab voltan dan arus (P = V x I). Dengan menaikkan voltan sangat tinggi, arus elektrik yang mengalir dalam kabel menjadi sangat kecil, lalu mengurangkan tenaga elektrik yang hilang sebagai haba di sepanjang kabel beribu kilometer.'
      },
      {
        question: 'Kenapa dawai bumi penting pada cerek elektrik logam tetapi tidak selalu ada pada pengecas plastik?',
        answer:
          'Cerek elektrik mempunyai badan logam yang boleh mengalirkan elektrik dan membawa maut jika dawai hidup terputus lalu menyentuh badan cerek; dawai bumi menyalurkan arus bocor terus ke bumi. Pengecas telefon pula berpenebat ganda (plastik sepenuhnya), maka tidak perlu dawai bumi.'
      }
    ],
    classify: {
      instruction:
        'Kelaskan ciri, lokasi atau peralatan berikut kepada transformer injak naik ataupun transformer injak turun.',
      buckets: [
        { id: 'injak-naik', label: 'Transformer Injak Naik' },
        { id: 'injak-turun', label: 'Transformer Injak Turun' }
      ],
      items: [
        {
          id: 'f3-6-c1',
          text: 'Bilangan lilitan gegelung sekunder lebih banyak daripada gegelung primer (Ns > Np)',
          bucketId: 'injak-naik',
          reason: 'Lebih banyak lilitan sekunder menghasilkan voltan output yang lebih tinggi daripada input.'
        },
        {
          id: 'f3-6-c2',
          text: 'Digunakan di dalam pengecas telefon pintar (240 V kepada 5 V)',
          bucketId: 'injak-turun',
          reason: 'Menurunkan voltan tinggi soket dinding kepada voltan rendah yang selamat untuk bateri telefon.'
        },
        {
          id: 'f3-6-c3',
          text: 'Dipasang di stesen jana kuasa untuk menaikkan voltan penghantaran ke 275 kV',
          bucketId: 'injak-naik',
          reason: 'Menaikkan voltan supaya arus kecil dan kehilangan haba pada kabel Grid Nasional diminimumkan.'
        },
        {
          id: 'f3-6-c4',
          text: 'Voltan output lebih rendah daripada voltan input (Vs < Vp)',
          bucketId: 'injak-turun',
          reason: 'Ciri utama transformer injak turun ialah menurunkan magnitud voltan AC.'
        },
        {
          id: 'f3-6-c5',
          text: 'Dipasang di pencawang kawasan perumahan untuk membekalkan 240 V ke rumah',
          bucketId: 'injak-turun',
          reason: 'Menurunkan voltan penghantaran tinggi kepada voltan piawai domestik 240 V.'
        },
        {
          id: 'f3-6-c6',
          text: 'Digunakan di dalam ketuhar gelombang mikro untuk membekalkan ribuan volt kepada magnetron',
          bucketId: 'injak-naik',
          reason: 'Magnetron memerlukan voltan amat tinggi berbanding bekalan soket 240 V.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Prinsip Transformer dan Keselamatan Plag 3-Pin',
      sentenceParts: [
        'Transformer hanya beroperasi menggunakan ',
        ' supaya medan magnet sentiasa berubah arah. Dalam Rangkaian Grid Nasional, penghantaran pada voltan sangat tinggi bertujuan mengurangkan kehilangan tenaga sebagai ',
        ' di kabel. Di dalam plag 3-pin rumah pula, fius sentiasa dipasang pada ',
        ' berwarna perang untuk keselamatan.'
      ],
      blanks: [
        { id: 'b1', answer: 'arus ulang-alik' },
        { id: 'b2', answer: 'haba' },
        { id: 'b3', answer: 'dawai hidup' }
      ],
      wordBank: [
        'arus ulang-alik',
        'haba',
        'dawai hidup',
        'arus terus',
        'dawai neutral'
      ],
      explanation:
        'Transformer memerlukan arus ulang-alik (AC), voltan tinggi mengurangkan pelesapan haba, dan fius mesti diletakkan pada dawai hidup (perang) bagi memutuskan bekalan bervoltan tinggi.'
    },
    myths: [
      {
        id: 'f3-6-m1',
        statement: 'Transformer injak naik boleh digunakan untuk menaikkan voltan daripada bateri 1.5 V kepada 12 V.',
        isTrue: false,
        explanation:
          'Palsu. Bateri menghasilkan arus terus (DC) yang tidak mewujudkan medan magnet berubah-ubah, maka transformer tidak berfungsi dengan bateri DC biasa.'
      },
      {
        id: 'f3-6-m2',
        statement: 'Dawai bumi dalam plag 3-pin Malaysia berwarna jalur kuning-hijau dan melindungi pengguna daripada renjatan elektrik.',
        isTrue: true,
        explanation:
          'Benar. Jika berlaku kebocoran arus ke badan logam peralatan, dawai bumi menyalurkan arus tersebut ke bumi dan mencetuskan pemutus litar atau meleburkan fius.'
      },
      {
        id: 'f3-6-m3',
        statement: 'Jika sesuatu peralatan elektrik menggunakan arus 4.5 A, kita patut memasang fius bernilai 3 A supaya lebih selamat.',
        isTrue: false,
        explanation:
          'Palsu. Fius 3 A akan terus terputus sebaik sahaja alat dihidupkan kerana 4.5 A melebihi 3 A. Kita mesti memilih fius sedikit lebih tinggi daripada arus kerja, iaitu 5 A.'
      },
      {
        id: 'f3-6-m4',
        statement: 'Teras besi lembut berlamina digunakan dalam transformer untuk mengurangkan kehilangan tenaga akibat arus pusar.',
        isTrue: true,
        explanation:
          'Benar. Lapisan nipis besi lembut yang bertebat antara satu sama lain menyekat arus pusar sambil memudahkan pemagnetan.'
      }
    ]
  },

  'f3-7': {
    chapterId: 'f3-7',
    detailedSections: [
      {
        title: 'Kerja (W = Fs) dan Kuasa (P = W/t)',
        titleEn: 'Work (W = Fs) and Power (P = W/t)',
        explanation:
          'Dalam sains, kerja didefinisikan sebagai hasil darab daya dan sesaran mengikut arah daya, ditulis melalui rumus W = F x s dengan unit SI ialah Joule (J) atau Newton-meter (Nm). Kerja hanya dikira dilakukan apabila objek bergerak mengikut arah daya yang dikenakan; jika anda menolak dinding konkrit yang tidak bergerak atau berdiri diam memegang kotak berat, kerja saintifiknya ialah sifar. Kuasa pula ialah kadar melakukan kerja, iaitu jumlah kerja yang dilakukan dalam satu saat mengikut rumus P = W / t dengan unit SI ialah Watt (W) atau J/s.',
        keyPoints: [
          'Formula Kerja: W = F x s (1 J = kerja dilakukan apabila daya 1 N menggerakkan objek sejauh 1 m mengikut arah daya).',
          'Mengangkat beban berjisim m setinggi h memerlukan daya minimum sama dengan berat beban (F = mg), maka kerja W = mgh.',
          'Tiada kerja dilakukan (W = 0 J) jika sesaran s = 0 m atau jika arah gerakan berserenjang (90 darjah) dengan arah daya pegangan.',
          'Formula Kuasa: P = W / t (1 W = 1 Joule kerja dilakukan dalam masa 1 saat).',
          'Dua orang yang mengangkat beban sama tinggi melakukan kerja yang sama, tetapi orang yang naik lebih cepat mempunyai kuasa yang lebih besar.'
        ],
        realLifeExample:
          'Kren pembinaan di tapak projek MRT yang mengangkat blok konkrit 500 kg setinggi 20 m dalam masa 25 saat melakukan kerja 100,000 J pada kuasa 4,000 W (4 kW).'
      },
      {
        title: 'Tenaga Keupayaan Graviti, Keupayaan Kenyal dan Tenaga Kinetik',
        titleEn: 'Gravitational Potential, Elastic Potential and Kinetic Energy',
        explanation:
          'Tenaga ialah keupayaan untuk melakukan kerja dan disukat dalam unit Joule (J). Tenaga keupayaan graviti (Ep = mgh) ialah tenaga yang tersimpan dalam objek disebabkan oleh kedudukannya pada ketinggian h dari permukaan rujukan. Tenaga keupayaan kenyal (Ek_kenyal = 1/2 Fx) ialah tenaga yang tersimpan dalam bahan kenyal seperti spring atau getah yang diregang atau dimampatkan sejauh x oleh daya maksimum F. Tenaga kinetik (Ek = 1/2 mv^2) pula ialah tenaga yang dimiliki oleh sebarang objek berjisim m yang bergerak dengan halaju v.',
        keyPoints: [
          'Tenaga keupayaan graviti: Ep = mgh (m dalam kg, g biasanya 10 m/s^2 atau 9.81 m/s^2, h dalam meter).',
          'Tenaga keupayaan kenyal: E = 1/2 Fx (F ialah daya regangan/mampatan dalam N, x ialah pemanjangan/mampatan dalam meter, dan merupakan luas di bawah graf F melawan x).',
          'Tenaga kinetik: Ek = 1/2 mv^2 (jika halaju v digandakan dua kali, tenaga kinetik meningkat empat kali ganda).',
          'Spring yang mempunyai pemalar keanjalan lebih tinggi memerlukan daya lebih besar untuk pemanjangan yang sama dan menyimpan lebih banyak tenaga keupayaan kenyal.'
        ],
        realLifeExample:
          'Air yang tersimpan di dalam takungan tinggi Empangan Temenggor memiliki tenaga keupayaan graviti yang besar sebelum dilepaskan turun melalui terowong untuk berubah menjadi tenaga kinetik memutar turbin.'
      },
      {
        title: 'Prinsip Keabadian Tenaga dalam Sistem Ayunan dan Gerakan',
        titleEn: 'Principle of Conservation of Energy',
        explanation:
          'Prinsip Keabadian Tenaga menyatakan bahawa tenaga tidak boleh dicipta atau dimusnahkan, tetapi boleh berubah bentuk daripada satu bentuk kepada bentuk yang lain. Dalam sistem tertutup tanpa rintangan udara dan geseran, jumlah tenaga keupayaan dan tenaga kinetik sentiasa malar pada setiap kedudukan (Ep + Ek = malar). Sebagai contoh, pada ayunan bandul ringkas, tenaga keupayaan graviti maksimum di titik tertinggi berubah sepenuhnya kepada tenaga kinetik maksimum di titik terendah (keseimbangan) dan kembali menjadi tenaga keupayaan graviti di hujung sebelah lagi.',
        keyPoints: [
          'Pada puncak tertinggi ayunan bandul atau roller coaster: Ep = maksimum, halaju v = 0 m/s, maka Ek = 0 J.',
          'Pada kedudukan paling rendah (titik tengah keseimbangan): Ep = minimum (diambil sebagai 0 J), halaju mencapai maksimum, maka Ek = maksimum.',
          'Di titik pertengahan ketinggian, objek memiliki gabungan separuh Ep dan separuh Ek.',
          'Dalam dunia sebenar, sebahagian tenaga mekanikal bertukar menjadi tenaga haba dan bunyi akibat geseran serta rintangan udara, namun jumlah keseluruhan tenaga alam semesta tetap abadi.'
        ],
        realLifeExample:
          'Permainan kereta luncur (roller coaster) di taman tema tidak mempunyai enjin di sepanjang landasan turun naik; kereta ditarik ke puncak pertama paling tinggi untuk mengumpul Ep maksimum sebelum bertukar berulang-alik kepada Ek semasa meluncur laju.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Tiga Bentuk Tenaga Mekanikal Utama',
      headers: ['Jenis Tenaga', 'Rumus Matematik', 'Faktor Penentu Utama', 'Contoh Situasi'],
      rows: [
        [
          'Tenaga Keupayaan Graviti (Ep)',
          'Ep = mgh',
          'Jisim (m), pecutan graviti (g) dan ketinggian (h)',
          'Buah kelapa yang masih bergantung tinggi di atas pokok'
        ],
        [
          'Tenaga Keupayaan Kenyal',
          'E = 1/2 Fx',
          'Daya regangan/mampatan (F) dan pemanjangan/mampatan (x)',
          'Busur panah yang ditarik tegang sebelum anak panah dilepaskan'
        ],
        [
          'Tenaga Kinetik (Ek)',
          'Ek = 1/2 mv^2',
          'Jisim (m) dan kuasa dua halaju (v^2)',
          'Kereta api ETS yang sedang bergerak laju di atas landasan'
        ]
      ]
    },
    keyExperiment: {
      title: 'Menentukan Kerja yang Dilakukan dan Kuasa Murid Menaiki Tangga',
      aim: 'Mengira kerja yang dilakukan dan kuasa yang dijana oleh seorang murid ketika berlari menaiki tangga.',
      materials:
        'Penimbang berat badan, pita pengukur atau pembaris meter, jam randik dan tangga sekolah yang selamat.',
      pm: 'Murid atau kelajuan masa yang diambil untuk menaiki tangga',
      pb: 'Kuasa yang dijana oleh murid (P = mgh / t)',
      pd: 'Jumlah ketinggian menegak tangga (h) dan pecutan graviti (g = 10 m/s^2)',
      observation:
        'Seorang murid berjisim 50 kg yang menaiki tangga berketinggian menegak 3.0 m dalam masa 5.0 s menghasilkan kerja W = 50 x 10 x 3.0 = 1500 J dan kuasa P = 1500 / 5.0 = 300 W. Apabila menaiki tangga lebih pantas dalam 3.0 s, kerja kekal 1500 J tetapi kuasa meningkat kepada 500 W.',
      conclusion:
        'Kerja yang dilakukan bergantung pada berat badan dan ketinggian menegak tangga, manakala kuasa bertambah apabila masa yang diambil untuk melakukan kerja yang sama menjadi lebih singkat.'
    },
    workedExample: {
      title: 'Pengiraan Kerja, Kuasa dan Keabadian Tenaga',
      question:
        'Sebuah kotak berjisim 4 kg diangkat secara menegak setinggi 5 m oleh sebuah motor elektrik dalam masa 10 saat. (Diberi g = 10 m/s^2). (a) Hitung kerja yang dilakukan oleh motor dan kuasa motor tersebut. (b) Jika tali pengangkat terputus dari ketinggian 5 m itu dan rintangan udara diabaikan, hitung halaju kotak sejurus sebelum menyentuh tanah.',
      steps: [
        'Langkah 1 (Bahagian a - Kerja): Kira daya berat kotak F = mg = 4 kg x 10 m/s^2 = 40 N. Kerja dilakukan W = F x s = 40 N x 5 m = 200 J.',
        'Langkah 2 (Bahagian a - Kuasa): Bahagikan kerja dengan masa: P = W / t = 200 J / 10 s = 20 W.',
        'Langkah 3 (Bahagian b - Keabadian Tenaga): Di ketinggian 5 m, Ep = 200 J. Sejurus sebelum menyentuh tanah, semua Ep bertukar menjadi Ek: 1/2 mv^2 = 200 -> 1/2 (4) v^2 = 200 -> 2 v^2 = 200 -> v^2 = 100 -> v = 10 m/s.'
      ],
      finalAnswer:
        '(a) Kerja = 200 J dan Kuasa = 20 W. (b) Halaju kotak sejurus sebelum menyentuh tanah ialah 10 m/s.',
      examinerNote:
        'Dalam pengiraan kerja menaiki tangga atau mengangkat benda, sesaran (s) ialah ketinggian MENEGAK (h), bukan panjang landasan condong tangga!'
    },
    quickFaq: [
      {
        question: 'Kenapa seorang murid yang memegang beg sekolah 4 kg sambil berdiri diam menunggu bas dikatakan melakukan kerja 0 J?',
        answer:
          'Walaupun otot murid mengenakan daya ke atas beg untuk menahan graviti, sesaran beg tersebut adalah sifar (tidak bergerak naik ke atas). Mengikut rumus W = F x s, apabila s = 0 m maka kerja W = 0 J.'
      },
      {
        question: 'Kenapa ayunan bandul akhirnya berhenti jika prinsip keabadian tenaga menyatakan tenaga tidak boleh dimusnahkan?',
        answer:
          'Tenaga tidak dimusnahkan; sebaliknya tenaga mekanikal bandul secara beransur-ansur bertukar menjadi tenaga haba akibat rintangan udara dan geseran pada titik gantungan sehingga bandul berhenti berayun.'
      },
      {
        question: 'Kenapa menggandakan kelajuan kereta menyebabkan jarak berhenti kecemasan meningkat empat kali ganda?',
        answer:
          'Tenaga kinetik berkadar dengan kuasa dua halaju (Ek = 1/2 mv^2). Apabila halaju v menjadi 2 kali ganda, tenaga kinetik yang perlu diserap oleh brek menjadi 2^2 = 4 kali ganda lebih besar.'
      }
    ],
    classify: {
      instruction:
        'Kenal pasti bentuk tenaga mekanikal utama yang terlibat dalam setiap situasi berikut.',
      buckets: [
        { id: 'keupayaan-graviti', label: 'Tenaga Keupayaan Graviti' },
        { id: 'keupayaan-kenyal', label: 'Tenaga Keupayaan Kenyal' },
        { id: 'tenaga-kinetik', label: 'Tenaga Kinetik' }
      ],
      items: [
        {
          id: 'f3-7-c1',
          text: 'Air takungan di belakang empangan hidroelektrik yang tinggi',
          bucketId: 'keupayaan-graviti',
          reason: 'Air berada pada ketinggian tinggi dari turbin di bawah empangan (Ep = mgh).'
        },
        {
          id: 'f3-7-c2',
          text: 'Getah lastik yang ditarik ke belakang sebelum melepaskan batu',
          bucketId: 'keupayaan-kenyal',
          reason: 'Tenaga tersimpan hasil regangan bahan kenyal (E = 1/2 Fx).'
        },
        {
          id: 'f3-7-c3',
          text: 'Bola sepak yang sedang meluncur laju ke arah gawang gol',
          bucketId: 'tenaga-kinetik',
          reason: 'Sebarang objek berjisim yang bergerak pada halaju tertentu memiliki Ek = 1/2 mv^2.'
        },
        {
          id: 'f3-7-c4',
          text: 'Spring papan anjal yang melengkung ke bawah ketika penerjun memijaknya',
          bucketId: 'keupayaan-kenyal',
          reason: 'Lenturan papan anjal menyimpan tenaga keupayaan kenyal untuk melantunkan penerjun.'
        },
        {
          id: 'f3-7-c5',
          text: 'Penerjun yang berdiri bersedia di platform ketinggian 10 meter',
          bucketId: 'keupayaan-graviti',
          reason: 'Kedudukan tinggi di atas permukaan air menyimpan tenaga keupayaan graviti maksimum.'
        },
        {
          id: 'f3-7-c6',
          text: 'Bilah turbin angin yang sedang berpusing kencang ditiup bayu laut',
          bucketId: 'tenaga-kinetik',
          reason: 'Pergerakan putaran bilah turbin berjisim menunjukkan kehadiran tenaga kinetik.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Prinsip Keabadian Tenaga',
      sentenceParts: [
        'Mengikut Prinsip Keabadian Tenaga, tenaga tidak boleh ',
        ' atau dimusnahkan, tetapi boleh berubah daripada satu bentuk kepada bentuk yang lain. Apabila sebiji buah durian gugur dari dahan tinggi, tenaga ',
        ' berkurang secara beransur-ansur sambil berubah menjadi tenaga ',
        ' apabila kelajuan buah semakin bertambah.'
      ],
      blanks: [
        { id: 'b1', answer: 'dicipta' },
        { id: 'b2', answer: 'keupayaan graviti' },
        { id: 'b3', answer: 'kinetik' }
      ],
      wordBank: [
        'dicipta',
        'keupayaan graviti',
        'kinetik',
        'keupayaan kenyal',
        'haba sahaja'
      ],
      explanation:
        'Tenaga tidak boleh dicipta atau dimusnahkan. Objek yang jatuh menukarkan tenaga keupayaan graviti (ketinggian berkurang) kepada tenaga kinetik (halaju bertambah).'
    },
    myths: [
      {
        id: 'f3-7-m1',
        statement: 'Jika dua pelajar mengangkat kotak 10 kg ke tingkat tiga, pelajar yang berlari lebih cepat melakukan lebih banyak kerja.',
        isTrue: false,
        explanation:
          'Palsu. Kedua-dua pelajar melakukan jumlah kerja yang sama (W = mgh) kerana jisim dan ketinggian sama; pelajar yang lebih pantas hanya menjana KUASA yang lebih tinggi.'
      },
      {
        id: 'f3-7-m2',
        statement: 'Tenaga keupayaan kenyal boleh dikira daripada luas di bawah graf daya (F) melawan pemanjangan spring (x).',
        isTrue: true,
        explanation:
          'Benar. Graf F melawan x berbentuk segi tiga, dan luasnya ialah 1/2 x F x x, iaitu rumus tenaga keupayaan kenyal.'
      },
      {
        id: 'f3-7-m3',
        statement: 'Seorang pelajar yang menolak tembok konkrit sehingga berpeluh melakukan kerja saintifik yang sangat besar.',
        isTrue: false,
        explanation:
          'Palsu. Tembok tidak bergerak (sesaran s = 0 m), maka kerja mekanikal W = F x 0 = 0 J.'
      },
      {
        id: 'f3-7-m4',
        statement: 'Tenaga kinetik sebuah motosikal meningkat empat kali ganda apabila lajunya digandakan dua kali.',
        isTrue: true,
        explanation:
          'Benar. Kerana Ek = 1/2 mv^2, menggandakan v menjadi 2v menjadikan v^2 meningkat kepada (2v)^2 = 4v^2.'
      }
    ]
  },

  'f3-8': {
    chapterId: 'f3-8',
    detailedSections: [
      {
        title: 'Sejarah Penemuan, Pereputan Radioaktif dan Separuh Hayat',
        titleEn: 'Discovery History, Radioactive Decay and Half-Life',
        explanation:
          'Sejarah keradioaktifan bermula pada tahun 1895 apabila Wilhelm Roentgen menemui sinar-X, diikuti oleh Henri Becquerel pada tahun 1896 yang mendapati sebatian uranium memancarkan sinaran menembusi kertas hitam secara spontan tanpa cahaya matahari. Marie dan Pierre Curie kemudiannya menemui unsur radioaktif lebih kuat iaitu polonium dan radium. Pereputan radioaktif ialah proses spontan dan rawak apabila nukleus atom yang tidak stabil memancarkan sinaran radioaktif untuk menjadi nukleus lebih stabil. Masa yang diambil untuk keaktifan atau bilangan nukleus radioaktif berkurang kepada separuh daripada nilai asalnya dipanggil separuh hayat (T1/2), dengan unit SI keradioaktifan ialah Becquerel (Bq).',
        keyPoints: [
          '1 Becquerel (Bq) bermaksud 1 pereputan nukleus per saat (unit terdahulu ialah Curie, Ci).',
          'Pereputan radioaktif bersifat spontan dan tidak dipengaruhi oleh suhu, tekanan, atau tindak balas kimia.',
          'Selepas 1 separuh hayat, baki bahan radioaktif ialah 1/2 (50%); selepas 2 separuh hayat tinggal 1/4 (25%); selepas 3 separuh hayat tinggal 1/8 (12.5%).',
          'Unsur radioaktif lazim termasuk Karbon-14, Kobalt-60, Iodin-131, Uranium-238 dan Torium-232.',
          'Rumus pantas separuh hayat: Baki = Nilai Asal x (1/2)^n, di mana n = jumlah masa / tempoh satu separuh hayat.'
        ],
        realLifeExample:
          'Di makmal arkeologi, ahli sains mengukur baki Karbon-14 (separuh hayat sekitar 5,730 tahun) dalam sampel kayu purba atau tulang fosil bagi menentukan usia artifak tamadun awal seperti di Lembah Bujang atau Gua Niah.'
      },
      {
        title: 'Struktur Atom, Sinaran Mengion dan Tiga Jenis Sinaran Radioaktif',
        titleEn: 'Atomic Structure, Ionising Radiation and Types of Radiation',
        explanation:
          'Atom terdiri daripada nukleus bercas positif (mengandungi proton positif dan neutron neutral) yang dikelilingi oleh elektron bercas negatif. Apabila sinaran radioaktif bertenaga tinggi berlanggar dengan atom neutral, elektron boleh disingkirkan sehingga membentuk ion positif dan ion negatif dalam proses yang disebut pengionan. Tiga jenis sinaran utama ialah zarah alfa (nukleus helium bercas +2), zarah beta (elektron berkelajuan tinggi bercas -1), dan sinar gama (gelombang elektromagnet berfrekuensi tinggi yang neutral). Ketiga-tiga sinaran ini berbeza ketara dari segi kuasa pengionan, kuasa penembusan, dan pemesongan dalam medan elektrik.',
        keyPoints: [
          'Zarah Alfa: Kuasa pengionan PALING TINGGI tetapi kuasa penembusan PALING RENDAH (mudah dihalang oleh sehelai kertas atau lapisan kulit mati); terpesong ke plat negatif.',
          'Zarah Beta: Kuasa pengionan dan penembusan SEDERHANA (boleh menembusi kertas tetapi dihalang oleh kepingan aluminium setebal 3 mm); terpesong kuat ke plat positif kerana jisim kecil.',
          'Sinar Gama: Tiada cas (neutral) dan tiada jisim, kuasa pengionan PALING RENDAH tetapi kuasa penembusan PALING TINGGI (memerlukan plumbum tebal atau konkrit untuk menghalangnya).',
          'Sinar gama tidak terpesong langsung dalam medan elektrik mahupun medan magnet.',
          'Sinaran mengion semula jadi turut wujud di sekeliling kita sebagai sinaran latar belakang daripada sinar kosmik dan batuan kerak Bumi.'
        ],
        realLifeExample:
          'Di kilang pembuatan kepingan aluminium atau kertas di Malaysia, sumber zarah beta diletakkan di satu sisi kepingan dan pengesan Tiub Geiger-Muller di sisi bertentangan untuk mengawal ketebalan kepingan secara automatik.'
      },
      {
        title: 'Kegunaan Sinaran Radioaktif dan Pengendalian Selamat',
        titleEn: 'Uses of Radioisotopes and Safe Handling of Radioactive Substances',
        explanation:
          'Walaupun sinaran mengion berbahaya kepada sel hidup dan boleh menyebabkan mutasi atau kanser jika terdedah berlebihan, penggunaannya yang terkawal amat bermanfaat dalam pelbagai bidang. Dalam perubatan, sinar gama daripada Kobalt-60 membunuh sel kanser (radioterapi) serta mensterilkan peralatan pembedahan tanpa haba, manakala Iodin-131 digunakan untuk mengesan dan merawat kanser kelenjar tiroid. Dalam pertanian, Fosforus-32 menjadi penyurih kadar serapan baja oleh tumbuhan dan sinaran gama memandulkan serangga perosak. Semua bahan radioaktif mesti dikendalikan mengikut protokol ketat bagi mengurangkan dedahan kepada pekerja.',
        keyPoints: [
          'Perubatan: Kobalt-60 (radioterapi kanser & pensterilan alatan perubatan), Iodin-131 (rawatan tiroid), Natrium-24 (mengesan salur darah tersumbat atau paip bawah tanah bocor).',
          'Pertanian: Fosforus-32 mengesan penyerapan baja fosfat dan pembiakan mutasi aruhan untuk menghasilkan baka tanaman lebih tahan penyakit.',
          'Pengawetan makanan: Sinar gama berdos rendah membunuh bakteria dan kulat dalam rempah ratus dan buah-buahan supaya tahan lebih lama tanpa menjadikan makanan itu radioaktif.',
          'Langkah keselamatan: simpan sumber di dalam bekas plumbum tebal bertanda simbol trefoil amaran radiasi, guna penyepit jauh atau lengan robotik di sebalik kaca plumbum.',
          'Pekerja radiasi memakai lencana filem (dosimeter) untuk memantau jumlah dos sinaran yang diterima setiap bulan.'
        ],
        realLifeExample:
          'Agensi Nuklear Malaysia di Bangi, Selangor mengendalikan kemudahan penyinaran gama komersial untuk mensterilkan sarung tangan getah perubatan dan picagari pakai buang keluaran kilang Malaysia sebelum dieksport.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Zarah Alfa, Zarah Beta dan Sinar Gama',
      headers: ['Sifat Sinaran', 'Zarah Alfa', 'Zarah Beta', 'Sinar Gama'],
      rows: [
        [
          'Identiti semula jadi',
          'Nukleus helium (2 proton, 2 neutron)',
          'Elektron berkelajuan tinggi',
          'Gelombang elektromagnet bertenaga tinggi'
        ],
        ['Cas elektrik', 'Positif (+2)', 'Negatif (-1)', 'Neutral (0)'],
        ['Kuasa pengionan', 'Paling tinggi', 'Sederhana', 'Paling rendah'],
        [
          'Kuasa penembusan dan penghalang',
          'Paling lemah (dihalang oleh sehelai kertas)',
          'Sederhana (dihalang oleh kepingan aluminium)',
          'Paling tinggi (dihalang oleh blok plumbum atau konkrit tebal)'
        ],
        [
          'Pemesongan dalam medan elektrik',
          'Terpesong sedikit ke arah plat negatif',
          'Terpesong kuat ke arah plat positif',
          'Tidak terpesong (bergerak lurus)'
        ]
      ]
    },
    keyExperiment: {
      title: 'Simulasi Konsep Separuh Hayat Menggunakan Dadu atau Duit Syiling',
      aim: 'Memodelkan sifat rawak pereputan radioaktif dan menentukan graf lengkung separuh hayat menggunakan dadu.',
      materials:
        '60 biji dadu enam muka bernombor (atau 60 keping duit syiling), bikar plastik besar, dulang leper dan kertas graf.',
      pm: 'Bilangan lambungan (mewakili selang masa yang tetap)',
      pb: 'Bilangan dadu yang masih belum "mereput" (baki dadu selain nombor 6)',
      pd: 'Bilangan dadu awal (60 biji) dan syarat "pereputan" (dadu menunjukkan angka 6)',
      observation:
        'Bilangan dadu yang tinggal berkurang dengan pantas pada lambungan awal dan semakin perlahan pada lambungan berikutnya (contohnya 60 -> 50 -> 41 -> 34 -> 28 -> 23 -> 19 -> 15). Plot graf menghasilkan lengkung menurun eksponen dengan nilai separuh hayat lebih kurang 3.8 hingga 4 lambungan.',
      conclusion:
        'Walaupun pereputan setiap dadu individu bersifat rawak dan tidak dapat diramal, bilangan keseluruhan dadu berkurang kepada separuh dalam tempoh lambungan purata yang tetap (separuh hayat).'
    },
    workedExample: {
      title: 'Pengiraan Separuh Hayat dan Pemilihan Radioisotop',
      question:
        'Suatu sampel radioaktif Natrium-24 mempunyai jisim asal 160 g dan separuh hayatnya ialah 15 jam. (a) Hitung jisim Natrium-24 yang masih belum mereput selepas 60 jam. (b) Mengapakah Natrium-24 (yang memancarkan zarah beta dan gama serta mempunyai separuh hayat 15 jam) sesuai digunakan untuk mengesan kebocoran paip air bawah tanah berbanding Kobalt-60 (separuh hayat 5.3 tahun)?',
      steps: [
        'Langkah 1 (Bahagian a - Bilangan separuh hayat): Kira bilangan separuh hayat n = Jumlah masa / T1/2 = 60 jam / 15 jam = 4 kali separuh hayat.',
        'Langkah 2 (Bahagian a - Baki jisim): Bahagi dua sebanyak 4 kali: 160 g -> 80 g (15 j) -> 40 g (30 j) -> 20 g (45 j) -> 10 g (60 j).',
        'Langkah 3 (Bahagian b): Nilai kesesuaian isotop berdasarkan separuh hayat dan kebolehan menembusi tanah: separuh hayat 15 jam cukup lama untuk kerja pengesanan selesai tetapi cukup singkat supaya cepat hilang daripada bekalan air tanpa mencemarkan pengguna untuk bertahun-tahun.'
      ],
      finalAnswer:
        '(a) Jisim Natrium-24 yang tinggal selepas 60 jam ialah 10 g. (b) Separuh hayat Natrium-24 yang singkat (15 jam) memastikannya cepat mereput dan tidak kekal radioaktif lama dalam paip air, selain sinaran gamanya dapat menembusi tanah untuk dikesan di permukaan.',
      examinerNote:
        'Tunjukkan anak panah pembahagian separuh demi separuh dengan label masa (contoh: 160 g -> 80 g -> 40 g -> 20 g -> 10 g) supaya pemeriksa dapat memberi markah kaedah walaupun terdapat kesilapan kiraan akhir.'
    },
    quickFaq: [
      {
        question: 'Kenapa zarah alfa dihalang oleh sehelai kertas sahaja tetapi paling berbahaya jika tertelan atau disedut masuk ke dalam paru-paru?',
        answer:
          'Di luar badan, kulit mati sudah cukup menyekat zarah alfa. Namun jika sumber alfa berada di dalam badan, zarah alfa berada sangat dekat dengan sel tisu hidup dan mempunyai kuasa pengionan paling tinggi yang merosakkan DNA sel dengan teruk.'
      },
      {
        question: 'Kenapa sinar gama bergerak lurus tanpa terpesong dalam medan elektrik atau medan magnet?',
        answer:
          'Sinar gama ialah gelombang elektromagnet yang neutral (bercas sifar), jadi ia tidak mengalami daya tarikan atau tolakan elektrostatik daripada plat positif mahupun plat negatif.'
      },
      {
        question: 'Kenapa makanan yang disteril dengan sinar gama tidak menjadi radioaktif dan selamat dimakan?',
        answer:
          'Tenaga sinar gama yang digunakan hanya mencukupi untuk membunuh mikroorganisma perosak dan tidak mengubah nukleus atom di dalam makanan menjadi radioaktif, sama seperti beg yang diimbas sinar-X di lapangan terbang tidak menjadi radioaktif.'
      }
    ],
    classify: {
      instruction:
        'Kelaskan setiap ciri atau keupayaan penembusan berikut kepada zarah alfa, zarah beta atau sinar gama.',
      buckets: [
        { id: 'alfa', label: 'Zarah Alfa' },
        { id: 'beta', label: 'Zarah Beta' },
        { id: 'gama', label: 'Sinar Gama' }
      ],
      items: [
        {
          id: 'f3-8-c1',
          text: 'Bercas positif (+2) dan mempunyai kuasa pengionan paling tinggi',
          bucketId: 'alfa',
          reason: 'Terdiri daripada 2 proton dan 2 neutron (nukleus helium) yang berjisim besar dan bercas +2.'
        },
        {
          id: 'f3-8-c2',
          text: 'Berupa elektron berkelajuan tinggi bercas negatif (-1)',
          bucketId: 'beta',
          reason: 'Zarah beta terpancar daripada nukleus apabila neutron berubah menjadi proton dan elektron.'
        },
        {
          id: 'f3-8-c3',
          text: 'Gelombang elektromagnet neutral dengan kuasa penembusan paling tinggi',
          bucketId: 'gama',
          reason: 'Tiada jisim atau cas, memerlukan plumbum atau konkrit tebal untuk disekat.'
        },
        {
          id: 'f3-8-c4',
          text: 'Dihalang sepenuhnya oleh sehelai kertas biasa',
          bucketId: 'alfa',
          reason: 'Zarah alfa bersaiz besar dan cepat kehilangan tenaga selepas mengionkan molekul udara atau kertas.'
        },
        {
          id: 'f3-8-c5',
          text: 'Menembusi kertas tetapi dihalang oleh kepingan aluminium beberapa milimeter',
          bucketId: 'beta',
          reason: 'Kuasa penembusan sederhana ini digunakan untuk mengawal ketebalan kepingan logam di kilang.'
        },
        {
          id: 'f3-8-c6',
          text: 'Digunakan dalam dos terkawal oleh Kobalt-60 untuk membunuh sel kanser jauh dalam badan',
          bucketId: 'gama',
          reason: 'Hanya sinar gama dapat menembusi tisu luar badan hingga ke tumor dalaman.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Fakta Keradioaktifan dan Kegunaan Radioisotop',
      sentenceParts: [
        'Pereputan nukleus yang tidak stabil berlaku secara spontan dan masa untuk keaktifannya berkurang separuh dikenali sebagai ',
        '. Dalam bidang perubatan, sinaran gama daripada ',
        ' digunakan untuk memusnahkan sel kanser, manakala ahli arkeologi mengukur baki ',
        ' bagi menentukan usia fosil purba.'
      ],
      blanks: [
        { id: 'b1', answer: 'separuh hayat' },
        { id: 'b2', answer: 'Kobalt-60' },
        { id: 'b3', answer: 'Karbon-14' }
      ],
      wordBank: [
        'separuh hayat',
        'Kobalt-60',
        'Karbon-14',
        'pengionan',
        'Fosforus-32'
      ],
      explanation:
        'Separuh hayat mengukur kadar pereputan, Kobalt-60 membekalkan sinar gama untuk radioterapi kanser, dan Karbon-14 ialah isotop piawai pentarikhan arkeologi.'
    },
    myths: [
      {
        id: 'f3-8-m1',
        statement: 'Memanaskan bahan radioaktif pada suhu 1000 C akan mempercepatkan kadar pereputannya dan memendekkan separuh hayatnya.',
        isTrue: false,
        explanation:
          'Palsu. Pereputan radioaktif berlaku di dalam nukleus secara spontan dan tidak dipengaruhi oleh suhu, tekanan atau tindak balas kimia.'
      },
      {
        id: 'f3-8-m2',
        statement: 'Zarah beta terpesong lebih banyak ke arah plat positif dalam medan elektrik berbanding pesongan zarah alfa ke plat negatif.',
        isTrue: true,
        explanation:
          'Benar. Zarah beta mempunyai jisim ribuan kali lebih kecil daripada zarah alfa, maka ia lebih mudah terpesong oleh medan elektrik.'
      },
      {
        id: 'f3-8-m3',
        statement: 'Sinar gama mempunyai kuasa pengionan yang paling tinggi berbanding zarah alfa dan beta.',
        isTrue: false,
        explanation:
          'Palsu. Sinar gama mempunyai kuasa pengionan paling rendah tetapi kuasa penembusan paling tinggi; zarah alfa memiliki kuasa pengionan tertinggi.'
      },
      {
        id: 'f3-8-m4',
        statement: 'Becquerel (Bq) ialah unit SI bagi keradioaktifan dan mewakili satu pereputan per saat.',
        isTrue: true,
        explanation:
          'Benar. Unit SI ini dinamakan sempena Henri Becquerel yang menemui keradioaktifan pada tahun 1896.'
      }
    ]
  },

  'f3-9': {
    chapterId: 'f3-9',
    detailedSections: [
      {
        title: 'Struktur Matahari dan Fenomena di Permukaannya',
        titleEn: 'Structure of the Sun and Solar Surface Phenomena',
        explanation:
          'Matahari ialah bebola gas plasma panas yang mempunyai tiga bahagian dalaman (teras, zon radiasi dan zon perolakan) serta tiga lapisan atmosfera: fotosfera (permukaan bercahaya yang kita lihat), kromosfera (lapisan kemerahan di atas fotosfera), dan korona (lapisan paling luar yang hanya kelihatan jelas semasa gerhana matahari penuh). Di lapisan atmosfera Matahari berlaku pelbagai fenomena dinamik akibat perolakan plasma dan perubahan medan magnet yang kuat. Fenomena ini merangkumi granul, tompok matahari, prominen, nyalaan suria, dan lentingan jisim korona (CME).',
        keyPoints: [
          'Granul ialah struktur berbutir pada fotosfera hasil daripada sel perolakan plasma panas yang naik ke permukaan dan menyejuk.',
          'Tompok matahari ialah kawasan gelap pada fotosfera yang bersuhu lebih rendah (sekitar 3800 K berbanding 5800 K sekelilingnya) akibat medan magnet kuat, dan bilangannya berubah dalam kitaran suria 11 tahun.',
          'Prominen ialah gelungan plasma panas raksasa yang terangkat dari fotosfera ke korona mengikut garisan medan magnet dan boleh kekal berhari-hari atau berbulan-bulan.',
          'Nyalaan suria (solar flare) ialah letusan hebat dan pantas di permukaan Matahari berdekatan tompok matahari yang melepaskan sinaran bertenaga tinggi dalam beberapa minit.',
          'Lentingan Jisim Korona (CME) ialah awan besar gas plasma bermagnet yang dilepaskan ke angkasa lepas dan boleh menghentam Bumi dalam beberapa hari.'
        ],
        realLifeExample:
          'Ahli astronomi amatur di Malaysia menggunakan teleskop bertapis suria khas (penapis Mylar atau H-alfa) untuk mengira bilangan tompok matahari dengan selamat; melihat Matahari secara terus tanpa penapis boleh menyebabkan kebutaan kekal.'
      },
      {
        title: 'Angin Suria dan Peranan Magnetosfera Bumi',
        titleEn: 'Solar Wind and Earth Magnetosphere',
        explanation:
          'Angin suria ialah aliran berterusan zarah bercas elektrik (kebanyakan proton dan elektron berkelajuan tinggi) yang terlepas daripada korona Matahari dan bergerak merentas seluruh Sistem Suria pada kelajuan ratusan kilometer sesaat. Apabila angin suria menghampiri Bumi, ia bertembung dengan magnetosfera Bumi iaitu kawasan ruang di sekeliling planet kita yang dikuasai oleh medan magnet teras Bumi. Magnetosfera bertindak sebagai perisai halimunan yang memesongkan majoriti zarah berbahaya angin suria supaya tidak menghentam permukaan atau menghakis lapisan atmosfera Bumi. Bentuk magnetosfera menjadi mampat di bahagian yang menghadap Matahari dan memanjang seperti ekor komet di bahagian belakang.',
        keyPoints: [
          'Magnetosfera Bumi terbentuk hasil interaksi antara medan magnet semula jadi Bumi dengan angin suria.',
          'Tanpa magnetosfera, angin suria akan menghakis atmosfera Bumi dan mendedahkan hidupan kepada sinaran kosmik dan ultraungu yang memudaratkan.',
          'Sebahagian kecil zarah bercas angin suria masih boleh menyusup masuk melalui garis medan magnet terbuka di kawasan kutub utara dan kutub selatan.',
          'Gabungan angin suria yang sangat kuat daripada nyalaan suria dan lentingan jisim korona mencetuskan ribut geomagnet apabila menghentam magnetosfera.'
        ],
        realLifeExample:
          'Planet Marikh kehilangan sebahagian besar atmosferanya berbilion tahun lalu kerana medan magnet globalnya lemah dan gagal mengekalkan magnetosfera pelindung terhadap angin suria, berbeza dengan Bumi.'
      },
      {
        title: 'Kesan Cuaca Angkasa Lepas terhadap Bumi dan Teknologi Moden',
        titleEn: 'Effects of Space Weather on Earth and Modern Technology',
        explanation:
          'Cuaca angkasa lepas merujuk kepada keadaan persekitaran di angkasa antara Matahari dan Bumi yang berubah mengikut aktiviti suria, terutamanya ribut geomagnet akibat nyalaan suria dan CME. Salah satu kesan paling menakjubkan ialah kejadian aurora (Aurora Borealis di kutub utara dan Aurora Australis di kutub selatan) yang terhasil apabila zarah bercas berlanggar dengan molekul oksigen dan nitrogen di atmosfera atas. Namun, cuaca angkasa lepas yang ekstrem juga mengancam infrastruktur moden seperti mengganggu isyarat GPS dan radio, merosakkan litar elektronik satelit, serta mencetuskan arus teraruh dalam grid kuasa elektrik yang boleh menyebabkan kerosakan transformer berskala besar.',
        keyPoints: [
          'Aurora berwarna hijau (oksigen pada altitud rendah) atau merah dan ungu (oksigen altitud tinggi dan nitrogen) terhad di kawasan berhampiran kutub.',
          'Gangguan ionosfera akibat nyalaan suria mengganggu komunikasi radio gelombang pendek bagi penerbangan rentas kutub dan kapal laut.',
          'Satelit komunikasi, cuaca dan navigasi GPS berisiko mengalami kerosakan komponen elektronik atau herotan orbit ketika ribut suria.',
          'Angkasawan di Stesen Angkasa Antarabangsa (ISS) perlu berlindung di bahagian modul berperisai semasa amaran nyalaan suria kuat.',
          'Agensi cuaca angkasa antarabangsa memantau aktiviti Matahari 24 jam menggunakan satelit khas seperti SOHO dan SDO bagi memberi amaran awal.'
        ],
        realLifeExample:
          'Walaupun Malaysia terletak berhampiran khatulistiwa dan tidak melihat aurora, gangguan ribut geomagnet boleh menjejaskan ketepatan isyarat navigasi GPS bagi kapal di Selat Melaka dan pesawat MAS di ruang udara antarabangsa.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Fenomena Utama di Atmosfera Matahari',
      headers: ['Fenomena Suria', 'Rupa dan Ciri Fizikal', 'Punca dan Kaitan Magnetik', 'Kesan Utama ke Arah Bumi'],
      rows: [
        [
          'Tompok matahari',
          'Kawasan tompokan gelap yang bersuhu lebih sejuk pada fotosfera',
          'Kepekatan medan magnet kuat menyekat perolakan haba dari bawah',
          'Bilangannya meningkat setiap kitaran 11 tahun menandakan puncak aktiviti suria'
        ],
        [
          'Prominen',
          'Gelungan plasma bercahaya besar di atas fotosfera hingga korona',
          'Gas plasma terperangkap sepanjang lengkungan garis medan magnet',
          'Jika terputus ia boleh mencetuskan lentingan jisim korona'
        ],
        [
          'Nyalaan suria',
          'Letusan kilat cahaya terang dan radiasi secara mendadak',
          'Pembebasan tenaga medan magnet secara tiba-tiba berhampiran tompok matahari',
          'Radiasi tiba di Bumi dalam 8 minit dan mengganggu isyarat radio serta GPS'
        ],
        [
          'Lentingan Jisim Korona (CME)',
          'Awan plasma bermagnet raksasa yang terpelanting keluar ke angkasa',
          'Gangguan besar struktur medan magnet di korona Matahari',
          'Tiba dalam 1 hingga 3 hari dan mencetuskan ribut geomagnet serta aurora kuat'
        ]
      ]
    },
    keyExperiment: {
      title: 'Memodelkan Magnetosfera Bumi dan Pesongan Angin Suria',
      aim: 'Mengkaji corak garisan medan magnet di sekeliling Bumi bagi menerangkan bagaimana magnetosfera melindungi Bumi daripada angin suria.',
      materials:
        'Sebiji magnet bar (mewakili teras magnet Bumi), sekeping kadbod putih atau kertas A4, serbuk besi halus dan model glob kecil atau lakaran Bumi.',
      pm: 'Kedudukan relatif dari kutub dan khatulistiwa magnet bar',
      pb: 'Taburan dan corak garisan serbuk besi di sekeliling magnet',
      pd: 'Kekuatan magnet bar dan jumlah serbuk besi yang ditabur sekata',
      observation:
        'Serbuk besi membentuk garis melengkung rapat yang masuk dan keluar pada kedua-dua kutub magnet, manakala di bahagian tengah (khatulistiwa) garis medan membentuk lengkungan perisai tertutup yang jauh ke luar.',
      conclusion:
        'Medan magnet Bumi membentuk perisai magnetosfera yang memesongkan zarah angin suria di sekitar khatulistiwa tetapi membenarkan sebahagian zarah masuk melalui kutub untuk membentuk aurora.'
    },
    workedExample: {
      title: 'Analisis Kitaran Tompok Matahari dan Kesan Ribut Geomagnet',
      question:
        'Data pencerapan suria menunjukkan bilangan tompok matahari mencapai kemuncak pada tahun 2014 dan meningkat semula menuju kemuncak pada tahun 2025. (a) Nyatakan tempoh kitaran suria tersebut dan terangkan mengapa kawasan tompok matahari kelihatan gelap. (b) Apabila letusan lentingan jisim korona (CME) melanda Bumi pada tahun puncak itu, nyatakan dua kesan yang boleh berlaku pada Bumi dan teknologi manusia.',
      steps: [
        'Langkah 1 (Bahagian a - Kitaran): Kira selang masa antara dua kemuncak berturut-turut: 2025 - 2014 = 11 tahun (kitaran suria 11 tahun).',
        'Langkah 2 (Bahagian a - Warna gelap): Tompok matahari kelihatan gelap kerana suhunya lebih sejuk daripada kawasan fotosfera sekeliling akibat medan magnet kuat menghalang haba perolakan naik.',
        'Langkah 3 (Bahagian b - Kesan): Pilih dua kesan tepat daripada CME terhadap magnetosfera: mencetuskan aurora di kawasan kutub, mengganggu isyarat komunikasi radio/GPS, merosakkan satelit, atau menyebabkan kerosakan grid kuasa elektrik.'
      ],
      finalAnswer:
        '(a) Kitaran suria ialah 11 tahun; tompok matahari kelihatan gelap kerana suhunya lebih rendah berbanding fotosfera di sekelilingnya. (b) Mencetuskan aurora terang di kawasan kutub serta mengganggu sistem komunikasi radio, GPS dan satelit.',
      examinerNote:
        'Jangan tulis "tompok matahari adalah lubang sejuk yang langsung tidak bersuhu". Ia masih sangat panas (sekitar 3800 K), cuma kelihatan gelap secara relatif berbanding fotosfera sekelilingnya (5800 K).'
    },
    quickFaq: [
      {
        question: 'Kenapa aurora hanya berlaku di kawasan kutub dan hampir tidak pernah kelihatan di Malaysia?',
        answer:
          'Garis medan magnet magnetosfera Bumi melengkung masuk ke permukaan Bumi di kutub utara dan kutub selatan. Zarah bercas angin suria dituntun di sepanjang garis medan ini menuju atmosfera kutub, bukannya khatulistiwa seperti Malaysia.'
      },
      {
        question: 'Kenapa korona Matahari kelihatan paling jelas semasa berlakunya gerhana matahari penuh?',
        answer:
          'Cahaya dari lapisan fotosfera terlalu terang sehingga menutupi cahaya korona yang lebih malap. Semasa gerhana matahari penuh, Bulan menghalang cakera fotosfera sepenuhnya, membolehkan korona berwarna putih keperakan kelihatan mengelilingi Matahari.'
      },
      {
        question: 'Kenapa syarikat penerbangan kadangkala menukar laluan penerbangan yang melintasi Kutub Utara semasa ribut suria kuat?',
        answer:
          'Semasa nyalaan suria dan CME kuat, komunikasi radio frekuensi tinggi di kawasan kutub boleh terputus sama sekali dan tahap sinaran mengion pada altitud penerbangan tinggi meningkat, jadi laluan dialihkan ke latitud lebih rendah demi keselamatan.'
      }
    ],
    classify: {
      instruction:
        'Kelaskan setiap istilah berikut kepada lapisan atmosfera Matahari, fenomena di permukaan Matahari, ataupun ciri/kesan cuaca angkasa di Bumi.',
      buckets: [
        { id: 'lapisan-matahari', label: 'Lapisan Atmosfera Matahari' },
        { id: 'fenomena-matahari', label: 'Fenomena Permukaan Matahari' },
        { id: 'kesan-bumi', label: 'Perisai dan Kesan di Bumi' }
      ],
      items: [
        {
          id: 'f3-9-c1',
          text: 'Fotosfera dan Korona',
          bucketId: 'lapisan-matahari',
          reason: 'Fotosfera ialah lapisan cahaya tampak, manakala korona ialah lapisan atmosfera Matahari paling luar.'
        },
        {
          id: 'f3-9-c2',
          text: 'Prominen dan Nyalaan Suria',
          bucketId: 'fenomena-matahari',
          reason: 'Kedua-duanya ialah aktiviti plasma bermagnet yang berlaku di atmosfera Matahari.'
        },
        {
          id: 'f3-9-c3',
          text: 'Magnetosfera yang memesongkan aliran zarah bercas',
          bucketId: 'kesan-bumi',
          reason: 'Magnetosfera ialah zon medan magnet Bumi yang melindungi atmosfera daripada angin suria.'
        },
        {
          id: 'f3-9-c4',
          text: 'Kromosfera yang kelihatan kemerahan di atas fotosfera',
          bucketId: 'lapisan-matahari',
          reason: 'Kromosfera ialah lapisan tengah atmosfera Matahari antara fotosfera dan korona.'
        },
        {
          id: 'f3-9-c5',
          text: 'Tompok matahari dengan kitaran aktiviti 11 tahun',
          bucketId: 'fenomena-matahari',
          reason: 'Tompok gelap berulang pada permukaan fotosfera Matahari mengikut kitaran magnetik.'
        },
        {
          id: 'f3-9-c6',
          text: 'Pembentukan Aurora Borealis dan gangguan isyarat satelit GPS',
          bucketId: 'kesan-bumi',
          reason: 'Terjadi apabila zarah angin suria atau CME berinteraksi dengan magnetosfera dan atmosfera Bumi.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Interaksi Angin Suria dan Magnetosfera Bumi',
      sentenceParts: [
        'Aliran berterusan zarah bercas yang terpancar keluar daripada lapisan korona Matahari dipanggil ',
        '. Sebahagian besar zarah ini dipesongkan oleh ',
        ' Bumi yang berfungsi sebagai perisai semula jadi. Zarah yang berjaya memasuki atmosfera di kawasan kutub akan berlanggar dengan molekul gas udara lalu menghasilkan cahaya indah yang dikenali sebagai ',
        '.'
      ],
      blanks: [
        { id: 'b1', answer: 'angin suria' },
        { id: 'b2', answer: 'magnetosfera' },
        { id: 'b3', answer: 'aurora' }
      ],
      wordBank: [
        'angin suria',
        'magnetosfera',
        'aurora',
        'fotosfera',
        'granul'
      ],
      explanation:
        'Angin suria ialah aliran zarah bercas dari korona, magnetosfera Bumi melencongkannya sebagai perisai, dan pelanggaran zarah di atmosfera kutub menghasilkan aurora.'
    },
    myths: [
      {
        id: 'f3-9-m1',
        statement: 'Angin suria sama seperti tiupan angin udara di Bumi yang terdiri daripada gas oksigen dan nitrogen.',
        isTrue: false,
        explanation:
          'Palsu. Angin suria bukan angin udara, sebaliknya ialah aliran zarah bercas elektrik (proton dan elektron) berkelajuan tinggi dari korona Matahari.'
      },
      {
        id: 'f3-9-m2',
        statement: 'Magnetosfera Bumi menghalang angin suria daripada menghakis atmosfera Bumi.',
        isTrue: true,
        explanation:
          'Benar. Medan magnet Bumi memesongkan zarah angin suria di sekitar Bumi supaya atmosfera kekal utuh untuk menyokong hidupan.'
      },
      {
        id: 'f3-9-m3',
        statement: 'Lapisan atmosfera Matahari yang paling dalam dan menghasilkan cahaya tampak ialah korona.',
        isTrue: false,
        explanation:
          'Palsu. Lapisan permukaan bercahaya yang dilihat setiap hari ialah fotosfera; korona ialah lapisan atmosfera yang paling luar.'
      },
      {
        id: 'f3-9-m4',
        statement: 'Aktiviti nyalaan suria yang kuat boleh mengganggu komunikasi radio dan sistem navigasi satelit di Bumi.',
        isTrue: true,
        explanation:
          'Benar. Radiasi bertenaga tinggi dan ribut geomagnet mengubah ionosfera serta mengganggu litar elektronik satelit.'
      }
    ]
  },

  'f3-10': {
    chapterId: 'f3-10',
    detailedSections: [
      {
        title: 'Perkembangan Model Sistem Suria: Geosentrik kepada Heliosentrik',
        titleEn: 'Evolution of Solar System Models: Geocentric to Heliocentric',
        explanation:
          'Pemahaman manusia tentang kedudukan Bumi di alam semesta berkembang melalui pemerhatian astronomi dan pengiraan matematik selama ribuan tahun. Claudius Ptolemy (abad ke-2 Masihi) mengemukakan Model Geosentrik yang menempatkan Bumi yang pegun di pusat alam semesta manakala Matahari, Bulan dan planet lain beredar mengelilingi Bumi dalam orbit bulatan. Pada abad ke-16, Nicolaus Copernicus mencadangkan Model Heliosentrik yang meletakkan Matahari di pusat sistem suria dengan planet-planet beredar mengelilinginya dalam orbit bulatan. Johannes Kepler kemudiannya memperbaik model heliosentrik dengan membuktikan secara matematik bahawa orbit planet berbentuk elips dan bukan bulatan sempurna.',
        keyPoints: [
          'Model Geosentrik (Ptolemy): Bumi berada di pusat dan semua jasad samawi termasuk Matahari beredar mengelilingi Bumi dalam orbit bulatan.',
          'Model Heliosentrik Awal (Copernicus): Matahari berada di pusat, manakala Bumi dan planet lain beredar mengelilingi Matahari dalam orbit bulatan (disokong oleh cerapan teleskop Galileo Galilei).',
          'Model Heliosentrik Moden (Kepler): Matahari berada di salah satu titik fokus bagi orbit planet yang berbentuk elips (bujur sedikit).',
          'Penemuan Galileo mengenai fasa planet Zuhrah dan empat bulan yang mengelilingi Musytari menyokong model heliosentrik Copernicus.',
          'Kepler turut merumuskan bahawa planet bergerak lebih pantas apabila berada lebih dekat dengan Matahari.'
        ],
        realLifeExample:
          'Planetarium Negara di Kuala Lumpur mempamerkan model pergerakan planet berlandaskan Hukum Kepler bagi membantu pelajar memahami mengapa jarak antara Bumi dengan Matahari berubah sedikit sepanjang tahun dalam orbit elips.'
      },
      {
        title: 'Teknologi Penerokaan Angkasa: Teleskop, Roket, Satelit dan Kuar Angkasa',
        titleEn: 'Space Exploration Technologies: Telescopes, Rockets, Satellites and Probes',
        explanation:
          'Kemajuan penerokaan angkasa lepas bergantung pada gabungan instrumen pencerapan dan kenderaan angkasa tanpa pemandu atau berawak. Teleskop angkasa seperti Teleskop Angkasa Hubble dan Teleskop Angkasa James Webb mengorbit di luar atmosfera Bumi bagi menghasilkan imej galaksi jauh yang sangat tajam tanpa gangguan awan, pencemaran cahaya atau penyerapan atmosfera. Untuk melepasi tarikan graviti Bumi, roket pelancar berperingkat membawa satelit buatan atau kuar angkasa ke orbit atau jauh ke planet luar. Satelit mengorbit Bumi secara tetap untuk komunikasi, cuaca dan GPS, manakala kuar angkasa (space probe) seperti Voyager 1 dan rover Perseverance bergerak jauh meninggalkan Bumi untuk mengumpul data jasad angkasa lain.',
        keyPoints: [
          'Teleskop astronomi: Teleskop optik dan teleskop radio di Bumi mempunyai kekangan cuaca serta atmosfera; teleskop angkasa seperti Hubble dan James Webb mengatasi kekangan tersebut.',
          'Roket berperingkat: Menanggalkan tangki bahan api yang telah kosong di setiap peringkat bagi mengurangkan jisim dan menjimatkan bahan api untuk mencapai halaju lepas.',
          'Satelit buatan: Mengorbit Bumi atau planet lain untuk penyiaran TV (seperti MEASAT Malaysia), navigasi GPS, ramalan kaji cuaca dan kajian saintifik.',
          'Kuar angkasa: Kapal angkasa tanpa manusia yang terbang melintasi, mengorbit atau mendarat di planet, komet dan asteroid untuk menghantar gambar dan data atmosfera.',
          'Stesen Angkasa Antarabangsa (ISS) berfungsi sebagai makmal penyelidikan berawak dalam keadaan mikrograviti, tempat angkasawan pertama Malaysia Dato Dr. Sheikh Muszaphar Shukor menjalankan eksperimen pada tahun 2007.'
        ],
        realLifeExample:
          'Malaysia mengendalikan satelit komunikasi MEASAT yang memancarkan siaran televisyen dan capaian internet jalur lebar ke kawasan pedalaman Sabah dan Sarawak yang sukar dicapai kabel gentian optik.'
      },
      {
        title: 'Aplikasi Teknologi Penderiaan Jauh (Remote Sensing) di Malaysia',
        titleEn: 'Applications of Remote Sensing Technology in Malaysia',
        explanation:
          'Penderiaan jauh (remote sensing) ialah teknik mengumpul, merekod dan mentafsir maklumat mengenai objek atau kawasan di permukaan Bumi dari jarak jauh menggunakan penderia pada satelit atau pesawat tanpa menyentuhnya secara langsung. Satelit penderiaan jauh merakam pantulan cahaya nampak, inframerah atau gelombang mikro radar daripada hutan, lautan, ladang dan kawasan bandar untuk menghasilkan peta terperinci. Di Malaysia, Agensi Angkasa Malaysia (MYSA) mengurus dan menganalisis data satelit penderiaan jauh (termasuk pengalaman program satelit TiungSAT-1 dan RazakSAT) bagi menyokong pengurusan sumber alam, pertanian dan keselamatan negara.',
        keyPoints: [
          'Pertanian: Memantau kesuburan tanaman kelapa sawit dan padi, menganggar hasil tuaian serta mengesan serangan perosak tanaman lebih awal.',
          'Perhutanan dan alam sekitar: Mengesan pembalakan haram, penyahhutanan, kawasan terbakar (titik panas jerebu) dan perubahan hutan paya bakau.',
          'Pengurusan bencana dan pertahanan: Memetakan kawasan berisiko banjir monsun, tanah runtuh serta memantau sempadan perairan negara dan tumpahan minyak di laut.',
          'Geologi dan perancangan bandar: Mengenal pasti struktur batuan berpotensi mineral, sumber air bawah tanah serta merancang pembangunan infrastruktur jalan raya.'
        ],
        realLifeExample:
          'Ketika musim Monsun Timur Laut di Kelantan, Terengganu dan Pahang, imej satelit penderiaan jauh radar daripada MYSA membantu pasukan penyelamat mengesan keluasan kawasan ditenggelami banjir walaupun langit diliputi awan tebal.'
      }
    ],
    comparisonTable: {
      title: 'Perbandingan Perkembangan Model Sistem Suria',
      headers: ['Aspek Model', 'Model Geosentrik (Ptolemy)', 'Model Heliosentrik Awal (Copernicus)', 'Model Heliosentrik Moden (Kepler)'],
      rows: [
        ['Jasad di pusat', 'Bumi berada pegun di pusat', 'Matahari berada di pusat', 'Matahari di salah satu fokus orbit'],
        ['Pergerakan Bumi', 'Bumi tidak bergerak', 'Bumi berputar pada paksi dan mengelilingi Matahari', 'Bumi dan planet beredar mengelilingi Matahari'],
        ['Bentuk orbit planet', 'Bulatan sempurna (dengan epikitar)', 'Bulatan sempurna', 'Elips (bujur sedikit)'],
        ['Status saintifik', 'Tidak tepat dan digantikan', 'Tepat pada kedudukan Matahari tetapi bentuk orbit kurang tepat', 'Model asas astronomi moden yang tepat']
      ]
    },
    keyExperiment: {
      title: 'Mengkaji Hubungan antara Isi Padu Air dalam Roket Air dengan Jarak Mendatar',
      aim: 'Menentukan kesan isi padu air di dalam botol roket air terhadap jarak mendatar maksimum yang dicapai apabila dilancarkan pada tekanan udara tetap.',
      materials:
        'Botol plastik minuman berkarbonat 1.5 L yang diubah suai dengan muncung dan sirip penstabil, pam basikal berpenunjuk tekanan, pelancar roket air sudut 45 darjah, air, silinder penyukat dan pita pengukur panjang.',
      pm: 'Isi padu air di dalam botol roket air (0 ml, 250 ml, 500 ml, 750 ml, 1000 ml)',
      pb: 'Jarak mendatar maksimum yang dicapai oleh roket air (meter)',
      pd: 'Saiz dan jisim botol roket, sudut pelancaran (45 darjah) dan tekanan udara pam (40 psi)',
      observation:
        'Roket tanpa air terbang sangat dekat. Jarak mendatar meningkat sehingga mencapai jarak paling jauh sekitar isi padu air 500 ml (satu pertiga botol), kemudian jarak berkurang semula apabila terlalu banyak air (750 ml dan 1000 ml) dimasukkan.',
      conclusion:
        'Isi padu air optimum (kira-kira satu pertiga isi padu botol) memberikan keseimbangan terbaik antara jisim air yang dipancutkan ke belakang sebagai daya tujahan dengan ruang udara termampat yang mencukupi.'
    },
    workedExample: {
      title: 'Pemilihan Model Sistem Suria dan Teknologi Angkasa',
      question:
        'Sebuah agensi angkasa merancang misi untuk mengkaji komposisi kimia permukaan planet Marikh serta mengesan pembalakan haram di hutan hujan tropika Bumi. (a) Bandingkan bentuk orbit planet dalam model Copernicus dan model Kepler. (b) Namakan jenis kenderaan atau teknologi paling sesuai bagi kedua-dua misi tersebut serta jelaskan sebabnya.',
      steps: [
        'Langkah 1 (Bahagian a): Bezakan bentuk orbit kedua-dua model: model heliosentrik Copernicus menganggap orbit planet berbentuk bulatan sempurna, manakala Kepler membuktikan orbit planet berbentuk elips dengan Matahari pada salah satu fokusnya.',
        'Langkah 2 (Bahagian b - Misi Marikh): Untuk mengkaji permukaan Marikh secara dekat tanpa membahayakan nyawa manusia dalam perjalanan bertahun-tahun, gunakan kuar angkasa (space probe) seperti rover berinstrumen kimia.',
        'Langkah 3 (Bahagian b - Misi Bumi): Untuk mengesan pembalakan haram merentas hutan luas secara berterusan dari orbit Bumi, gunakan satelit penderiaan jauh (remote sensing) yang merakam imej spektrum permukaan hutan.'
      ],
      finalAnswer:
        '(a) Copernicus mencadangkan orbit bulatan manakala Kepler membuktikan orbit berbentuk elips. (b) Kuar angkasa (rover) sesuai untuk mengkaji permukaan Marikh tanpa risiko kepada manusia, manakala satelit penderiaan jauh sesuai memantau pembalakan haram meliputi kawasan hutan yang luas secara berkala.',
      examinerNote:
        'Jangan keliru antara "satelit" dan "kuar angkasa": satelit kekal mengorbit Bumi (atau planet tertentu), manakala kuar angkasa dihantar merentasi ruang antara planet untuk menghampiri atau mendarat di planet, komet atau asteroid lain.'
    },
    quickFaq: [
      {
        question: 'Kenapa Teleskop Angkasa Hubble dan James Webb diletakkan di angkasa lepas walaupun kos pelancarannya amat mahal?',
        answer:
          'Atmosfera Bumi menyerap sebahagian gelombang cahaya (seperti inframerah dan ultraungu) serta menyebabkan cahaya bintang berkelip dan kabur akibat pergolakan udara dan awan. Di angkasa lepas, teleskop merakam imej yang jauh lebih jelas sepanjang masa.'
      },
      {
        question: 'Kenapa roket pelancar direka dalam beberapa peringkat yang gugur satu demi satu ke laut selepas berlepas?',
        answer:
          'Apabila bahan api sesuatu peringkat habis terbakar, tangki logam kosong itu hanya menjadi beban mati yang berat. Menanggalkan peringkat kosong mengurangkan jisim roket secara drastik supaya peringkat seterusnya memerlukan kurang bahan api untuk memecut ke orbit.'
      },
      {
        question: 'Kenapa kita menghantar kuar angkasa robotik dan bukan angkasawan ke planet Zuhal atau Neptun?',
        answer:
          'Jarak ke planet luar mengambil masa bertahun-tahun untuk sampai serta keadaan suhunya amat melampau tanpa permukaan pepejal untuk mendarat. Kuar angkasa tidak memerlukan bekalan oksigen, air, makanan atau perjalanan pulang ke Bumi.'
      }
    ],
    classify: {
      instruction:
        'Kelaskan setiap teknologi atau misi angkasa lepas berikut mengikut kategori fungsi utamanya.',
      buckets: [
        { id: 'satelit', label: 'Satelit Mengorbit Bumi' },
        { id: 'kuar', label: 'Kuar Angkasa (Space Probe)' },
        { id: 'teleskop', label: 'Teleskop Angkasa' }
      ],
      items: [
        {
          id: 'f3-10-c1',
          text: 'MEASAT-3 untuk penyiaran televisyen dan telekomunikasi Malaysia',
          bucketId: 'satelit',
          reason: 'MEASAT mengorbit Bumi secara geopegun untuk memancarkan isyarat komunikasi.'
        },
        {
          id: 'f3-10-c2',
          text: 'Voyager 1 yang terbang melepasi Musytari dan Zuhal menuju ruang antara bintang',
          bucketId: 'kuar',
          reason: 'Kuar angkasa bergerak jauh meninggalkan orbit Bumi untuk meneroka planet luar.'
        },
        {
          id: 'f3-10-c3',
          text: 'Hubble dan James Webb yang merakam imej galaksi jauh tanpa gangguan atmosfera',
          bucketId: 'teleskop',
          reason: 'Instrumen pencerapan optik dan inframerah yang ditempatkan di luar atmosfera Bumi.'
        },
        {
          id: 'f3-10-c4',
          text: 'RazakSAT dan TiungSAT-1 untuk pencerapan penderiaan jauh permukaan Bumi',
          bucketId: 'satelit',
          reason: 'Satelit buatan Malaysia yang mengorbit Bumi untuk aplikasi penderiaan jauh.'
        },
        {
          id: 'f3-10-c5',
          text: 'Rover Perseverance yang mendarat dan mengkaji batuan di planet Marikh',
          bucketId: 'kuar',
          reason: 'Kuar angkasa pendarat tanpa pemandu yang dihantar meneroka permukaan planet lain.'
        },
        {
          id: 'f3-10-c6',
          text: 'Instrumen cermin bersegmen bersalut emas yang mengesan cahaya inframerah bintang terawal',
          bucketId: 'teleskop',
          reason: 'Merujuk kepada Teleskop Angkasa James Webb untuk pencerapan astronomi mendalam.'
        }
      ]
    },
    cloze: {
      title: 'Lengkapkan Sejarah Sistem Suria dan Penderiaan Jauh',
      sentenceParts: [
        'Claudius Ptolemy membina model geosentrik yang meletakkan ',
        ' di pusat alam semesta, sebelum Copernicus dan Kepler membuktikan model heliosentrik dengan planet beredar mengelilingi Matahari dalam orbit berbentuk ',
        '. Kini, Malaysia menggunakan satelit ',
        ' untuk memantau hutan, pertanian dan kawasan banjir dari angkasa.'
      ],
      blanks: [
        { id: 'b1', answer: 'Bumi' },
        { id: 'b2', answer: 'elips' },
        { id: 'b3', answer: 'penderiaan jauh' }
      ],
      wordBank: [
        'Bumi',
        'elips',
        'penderiaan jauh',
        'Matahari',
        'bulatan'
      ],
      explanation:
        'Model Ptolemy meletakkan Bumi di tengah, Kepler membuktikan orbit berbentuk elips, dan teknologi penderiaan jauh digunakan untuk memantau permukaan Bumi dari orbit.'
    },
    myths: [
      {
        id: 'f3-10-m1',
        statement: 'Nicolaus Copernicus ialah ahli astronomi pertama yang membuktikan orbit planet berbentuk elips.',
        isTrue: false,
        explanation:
          'Palsu. Copernicus mencadangkan model heliosentrik dengan orbit berbentuk bulatan sempurna; Johannes Kepler yang membuktikan orbit planet berbentuk elips.'
      },
      {
        id: 'f3-10-m2',
        statement: 'Penderiaan jauh membolehkan pengesanan pembalakan haram dan titik panas kebakaran hutan tanpa perlu menyentuh kawasan tersebut.',
        isTrue: true,
        explanation:
          'Benar. Sensor optik dan radar pada satelit mengumpul data pantulan gelombang dari jauh untuk dianalisis oleh agensi seperti MYSA.'
      },
      {
        id: 'f3-10-m3',
        statement: 'Kuar angkasa direka untuk membawa angkasawan pulang semula ke Bumi selepas mengorbit planet Musytari.',
        isTrue: false,
        explanation:
          'Palsu. Kuar angkasa ialah kapal angkasa tanpa manusia (robotik) yang menghantar data ke Bumi melalui gelombang radio dan kebanyakannya tidak kembali ke Bumi.'
      },
      {
        id: 'f3-10-m4',
        statement: 'Teleskop yang diletakkan di angkasa lepas menghasilkan imej lebih tajam berbanding teleskop di atas Bumi kerana tiada gangguan atmosfera.',
        isTrue: true,
        explanation:
          'Benar. Ketiadaan awan, pergolakan udara, pencemaran cahaya dan penyerapan atmosfera membolehkan pencerapan jauh lebih jelas.'
      }
    ]
  }
};

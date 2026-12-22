import type { Chapter } from '../types/science';

export const form3Part1Chapters: Chapter[] = [
  {
    id: 'f3-1',
    form: 3,
    number: 1,
    title: 'Rangsangan dan Gerak Balas',
    titleEn: 'Stimuli and Responses',
    theme: 'Tema 1: Biologi dan Kesihatan Lestari',
    summary:
      'Memahami bagaimana sistem saraf manusia mengesan rangsangan melalui organ deria, membezakan tindakan terkawal dan luar kawal, serta gerak balas tropisme dan nastik dalam tumbuhan.',
    bigIdea:
      'Setiap tindakan badan bermula daripada reseptor deria yang menghantar impuls elektrik ke sistem saraf pusat sebelum otot atau kelenjar bertindak balas.',
    analogyHook:
      'Bayangkan telefon pintar: skrin sentuh ialah reseptor, cip pemprosesan ialah otak, kabel dalaman ialah saraf, dan getaran atau bunyi ialah gerak balas.',
    visualDiagram: {
      type: 'flow',
      title: 'Laluan Impuls Saraf Tindakan Terkawal vs Refleks',
      titleEn: 'Nerve Impulse Pathway: Voluntary vs Reflex Action',
      subtitle: 'Klik setiap komponen untuk melihat peranan dalam penghantaran impuls saraf',
      nodes: [
        {
          id: 'f3-1-n1',
          label: 'Rangsangan & Reseptor',
          labelEn: 'Stimulus & Receptor',
          role: 'Pengesan perubahan persekitaran',
          detail:
            'Reseptor pada organ deria (kulit, mata, telinga, hidung, lidah) mengesan rangsangan seperti haba, cahaya, atau bunyi lalu menukarkannya kepada impuls saraf.',
          example: 'Reseptor haba pada hujung jari mengesan permukaan cerek yang panas.',
          accent: 'f3',
        },
        {
          id: 'f3-1-n2',
          label: 'Neuron Deria',
          labelEn: 'Sensory Neurone',
          role: 'Penghantar impuls ke pusat',
          detail:
            'Membawa impuls saraf dari reseptor menuju ke saraf tunjang atau otak melalui laluan aferen.',
          example: 'Isyarat sakit daripada jari dibawa melalui saraf lengan ke saraf tunjang.',
          accent: 'primary',
        },
        {
          id: 'f3-1-n3',
          label: 'Otak / Saraf Tunjang',
          labelEn: 'Brain / Spinal Cord',
          role: 'Pusat integrasi dan keputusan',
          detail:
            'Otak mengawal tindakan terkawal (disedari) seperti menulis, manakala saraf tunjang mengawal tindakan refleks pantas untuk melindungi badan daripada kecederaan.',
          example: 'Saraf tunjang terus mengarahkan tangan ditarik sebelum otak sempat berfikir.',
          accent: 'gold',
        },
        {
          id: 'f3-1-n4',
          label: 'Neuron Motor',
          labelEn: 'Motor Neurone',
          role: 'Penghantar arahan ke efektor',
          detail:
            'Membawa impuls saraf keluar dari sistem saraf pusat menuju ke otot atau kelenjar untuk bertindak balas.',
          example: 'Arahan pengecutan dihantar ke otot biseps di lengan.',
          accent: 'primary',
        },
        {
          id: 'f3-1-n5',
          label: 'Efektor & Gerak Balas',
          labelEn: 'Effector & Response',
          role: 'Pelaksana tindakan akhir',
          detail:
            'Efektor (otot mengecut atau kelenjar merembes hormon/enzim) menghasilkan gerak balas yang boleh diperhatikan.',
          example: 'Otot lengan mengecut dan menarik tangan menjauhi cerek panas dengan serta-merta.',
          accent: 'danger',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-1-l1',
        title: 'Sistem Saraf Manusia dan Tindakan Terkawal vs Luar Kawal',
        titleEn: 'Human Nervous System and Voluntary vs Involuntary Actions',
        analogy:
          'Otak umpama pengurus syarikat yang membuat keputusan terancang (menulis nota), manakala medula oblongata dan saraf tunjang umpama pengawal keselamatan automatik yang bertindak serta-merta tanpa menunggu arahan (degupan jantung dan sentakan lutut).',
        points: [
          'Sistem saraf terbahagi kepada Sistem Saraf Pusat (otak dan saraf tunjang) dan Sistem Saraf Periferi (saraf kranium dan saraf spina).',
          'Tindakan terkawal (voluntary) disedari dan dikawal oleh otak, contohnya membaca buku dan menendang bola.',
          'Tindakan luar kawal (involuntary) berlaku tanpa disedari: medula oblongata mengawal pernafasan dan peristalsis, manakala saraf tunjang mengawal tindakan refleks seperti menarik tangan daripada benda tajam.',
          'Laluan tindakan refleks (arka refleks): Rangsangan -> Reseptor -> Neuron deria -> Neuron perantaraan (saraf tunjang) -> Neuron motor -> Efektor -> Gerak balas.',
        ],
        keyTerms: [
          {
            bm: 'Tindakan Refleks',
            en: 'Reflex Action',
            meaning: 'Gerak balas pantas dan automatik terhadap rangsangan berbahaya yang dikawal oleh saraf tunjang.',
          },
          {
            bm: 'Efektor',
            en: 'Effector',
            meaning: 'Otot atau kelenjar yang menerima impuls dari neuron motor untuk menghasilkan gerak balas.',
          },
          {
            bm: 'Medula Oblongata',
            en: 'Medulla Oblongata',
            meaning: 'Bahagian otak yang mengawal fungsi asas hidup seperti degupan jantung dan kadar pernafasan.',
          },
        ],
        examTip:
          'Dalam soalan struktur, jangan tulis "otak mengawal tindakan refleks". Jawapan tepat ialah "saraf tunjang mengawal tindakan refleks untuk mengelakkan kecederaan serius".',
      },
      {
        id: 'f3-1-l2',
        title: 'Organ Deria Manusia dan Kecacatan Penglihatan',
        titleEn: 'Human Sensory Organs and Vision Defects',
        analogy:
          'Mata seperti kamera: kornea dan kanta mata memfokuskan cahaya ke atas filem kamera iaitu retina. Jika fokus jatuh sebelum atau selepas retina, gambar menjadi kabur dan perlukan "kanta pembetul" iaitu cermin mata.',
        points: [
          'Lima organ deria utama ialah mata (cahaya), telinga (bunyi & keseimbangan), hidung (bau), lidah (rasa manis, masin, masam, pahit, umami), dan kulit (sentuhan, sakit, sejuk, panas, tekanan).',
          'Mekanisme penglihatan: Kornea -> Gelemair -> Anak mata -> Kanta mata -> Gelemaca -> Retina (imej nyata, songsang, lebih kecil) -> Saraf optik -> Otak.',
          'Rabun jauh (miopia): Imej terbentuk di hadapan retina kerana bebola mata terlalu panjang atau kanta terlalu tebal. Dibetulkan dengan kanta cekung.',
          'Rabun dekat (hipermetropia): Imej terbentuk di belakang retina kerana bebola mata terlalu pendek atau kanta terlalu nipis. Dibetulkan dengan kanta cembung.',
        ],
        keyTerms: [
          {
            bm: 'Bintik Kuning (Fovea)',
            en: 'Yellow Spot',
            meaning: 'Bahagian retina yang paling peka terhadap cahaya dan menghasilkan imej paling jelas.',
          },
          {
            bm: 'Rabun Jauh (Miopia)',
            en: 'Short-sightedness',
            meaning: 'Keadaan tidak dapat melihat objek jauh dengan jelas; dibetulkan menggunakan kanta cekung.',
          },
          {
            bm: 'Koklea',
            en: 'Cochlea',
            meaning: 'Bahagian telinga dalam berbentuk siput yang menukarkan getaran bunyi kepada impuls saraf.',
          },
        ],
        examTip:
          'Ingat pasangan pembetulan mata: Jauh-Cekung (huruf J dekat dengan huruf K), Dekat-Cembung. Untuk astigmatisme akibat permukaan kornea tidak sekata, gunakan kanta silinder.',
      },
      {
        id: 'f3-1-l3',
        title: 'Gerak Balas Tumbuhan: Tropisme dan Gerak Balas Nastik',
        titleEn: 'Plant Responses: Tropism and Nastic Movement',
        analogy:
          'Tropisme seperti pemandu yang membelok mengikut papan tanda jalan (arah rangsangan menentukan arah tumbuh), manakala gerak balas nastik seperti pintu automatik pasar raya yang tertutup sama sahaja tidak kira dari arah mana anda masuk.',
        points: [
          'Fototropisme: Pucuk tumbuh ke arah cahaya (positif) untuk fotosintesis; akar tumbuh menjauhi cahaya (negatif).',
          'Geotropisme: Akar tumbuh ke bawah mengikut graviti (positif) untuk cengkaman dan serapan air; pucuk tumbuh ke atas (negatif).',
          'Hidrotropisme dan Tigmotropisme: Akar tumbuh ke arah air (hidrotropisme positif); sulur paut pokok timun melilit kayu sokongan apabila bersentuhan (tigmotropisme positif).',
          'Gerak balas nastik: Gerak balas pantas tidak bergantung pada arah rangsangan, contohnya daun pokok semalu (Mimosa pudica) menguncup apabila disentuh untuk perlindungan.',
        ],
        keyTerms: [
          {
            bm: 'Tropisme',
            en: 'Tropism',
            meaning: 'Gerak balas pertumbuhan tumbuhan yang perlahan dan bergantung kepada arah rangsangan.',
          },
          {
            bm: 'Gerak Balas Nastik',
            en: 'Nastic Response',
            meaning: 'Gerak balas pantas tumbuhan terhadap rangsangan seperti sentuhan tanpa mengira arah rangsangan.',
          },
          {
            bm: 'Tigmotropisme',
            en: 'Thigmotropism',
            meaning: 'Gerak balas pertumbuhan tumbuhan terhadap sentuhan, seperti sulur paut melilit sokongan.',
          },
        ],
        examTip:
          'Nyatakan positif atau negatif dengan jelas dalam jawapan UASA. Contoh: "Akar menunjukkan geotropisme positif dan hidrotropisme positif".',
      },
    ],
    examTraps: [
      {
        trap: 'Keliru antara kanta cekung dan kanta cembung untuk membetulkan rabun jauh dan rabun dekat.',
        fix: 'Guna teknik "Jauh-Cekung": rabun jauh guna kanta cekung (mencapahkan cahaya supaya jatuh tepat ke retina), rabun dekat guna kanta cembung (menumpukan cahaya).',
      },
      {
        trap: 'Menyangka menguncupnya daun semalu ialah tigmotropisme kerana melibatkan sentuhan.',
        fix: 'Menguncupnya daun semalu ialah gerak balas nastik (pantas, berbalik, tidak ikut arah sentuhan). Tigmotropisme ialah pertumbuhan perlahan seperti sulur paut melilit kayu.',
      },
    ],
    mnemonics: [
      {
        title: 'Laluan Tindakan Refleks (5 Langkah)',
        formula: 'R - D - P - M - E',
        meaning:
          'Reseptor -> Neuron Deria -> Neuron Perantaraan (Saraf Tunjang) -> Neuron Motor -> Efektor.',
      },
      {
        title: 'Pembetulan Kanta Mata',
        formula: 'Ja-Kung, De-Bung',
        meaning:
          'Rabun JAuh guna kanta ceKUNG; rabun DEkat guna kanta cemBUNG.',
      },
    ],
    questions: [
      {
        id: 'f3-1-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Antara berikut, tindakan manakah yang dikawal oleh medula oblongata?',
        promptEn: 'Which of the following actions is controlled by the medulla oblongata?',
        options: [
          'Menulis jawapan peperiksaan',
          'Peristalsis di dalam esofagus dan degupan jantung',
          'Menarik tangan apabila tersentuh jarum',
          'Menunggang basikal ke sekolah',
        ],
        correctIndex: 1,
        hint: 'Medula oblongata mengawal tindakan luar kawal asas yang mengekalkan nyawa.',
        explanation:
          'Degupan jantung, pernafasan, dan peristalsis ialah tindakan luar kawal autonomi yang dikawal oleh medula oblongata tanpa perlu kita fikirkan.',
      },
      {
        id: 'f3-1-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Bahagian telinga manakah yang berfungsi mengesan getaran bunyi dan menukarkannya kepada impuls saraf?',
        promptEn:
          'Which part of the ear detects sound vibrations and converts them into nerve impulses?',
        options: ['Gegendang telinga', 'Osikel', 'Salur separuh bulat', 'Koklea'],
        correctIndex: 3,
        hint: 'Bentuknya seperti cengkerang siput dan penuh dengan bendalir serta sel deria.',
        explanation:
          'Koklea mengandungi reseptor pendengaran yang menukarkan getaran mekanikal daripada osikel kepada impuls saraf. Salur separuh bulat mengawal keseimbangan badan.',
      },
      {
        id: 'f3-1-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap jenis gerak balas tumbuhan berikut dengan contoh atau kepentingannya yang betul.',
        promptEn:
          'Match each type of plant response below with its correct example or importance.',
        matchingPairs: [
          {
            left: 'Fototropisme positif (pucuk)',
            right: 'Membolehkan daun mendapat cahaya maksimum untuk fotosintesis',
          },
          {
            left: 'Geotropisme positif (akar)',
            right: 'Membantu akar tumbuh ke dalam tanah untuk mencengkam tumbuhan',
          },
          {
            left: 'Gerak balas nastik (semalu)',
            right: 'Menguncupkan daun dengan pantas apabila disentuh untuk perlindungan',
          },
        ],
        hint: 'Fikirkan "Foto = Cahaya", "Geo = Graviti/Bumi", dan "Nastik = pantas tanpa arah".',
        explanation:
          'Pucuk tumbuh ke arah cahaya (fototropisme positif), akar tumbuh ke bawah mengikut graviti (geotropisme positif), manakala daun semalu bergerak secara nastik.',
      },
      {
        id: 'f3-1-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Amir tidak dapat membaca tulisan pada papan putih dari tempat duduk belakang kelas, tetapi dapat membaca buku teksnya dengan jelas. Apakah kecacatan mata Amir dan bagaimanakah cara membetulkannya?',
        promptEn:
          'Amir cannot read writing on the whiteboard from the back of the class, but can read his textbook clearly. What is his eye defect and how can it be corrected?',
        options: [
          'Rabun dekat; pakai kanta cembung',
          'Rabun jauh; pakai kanta cekung',
          'Astigmatisme; pakai kanta cembung',
          'Buta warna; pakai kanta silinder',
        ],
        correctIndex: 1,
        hint: 'Amir sukar melihat objek jauh (papan putih), maka imej jatuh di hadapan retina.',
        explanation:
          'Kesukaran melihat objek jauh ialah rabun jauh (miopia). Kanta cekung diperlukan untuk mencapahkan sinar cahaya sebelum memasuki mata supaya imej jatuh tepat pada retina.',
      },
      {
        id: 'f3-1-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Ketika memasak, jari Siti secara tidak sengaja tersentuh kuali panas dan dia terus menarik tangannya dengan pantas sebelum berasa sakit. Terangkan mengapa tindakan ini penting dan nyatakan bahagian sistem saraf pusat yang mengawalnya.',
        promptEn:
          'While cooking, Siti accidentally touches a hot pan and immediately pulls her hand away before feeling pain. Explain why this action is important and state the part of the central nervous system controlling it.',
        keywords: [
          'tindakan refleks/refleks',
          'saraf tunjang',
          'mengelakkan kecederaan/melindungi/kecederaan serius',
        ],
        modelAnswer:
          'Tindakan itu ialah tindakan refleks yang dikawal oleh saraf tunjang. Gerak balas pantas tanpa menunggu otak ini penting untuk melindungi badan dan mengelakkan kecederaan atau melecur yang lebih serius.',
        hint: 'Namakan jenis tindakan pantas tersebut, pusat kawalannya (bukan otak!), dan tujuannya.',
        explanation:
          'Soalan KBAT tindakan refleks sentiasa memerlukan 3 isi utama: (1) nama tindakan refleks, (2) dikawal oleh saraf tunjang, dan (3) bertujuan melindungi badan daripada kecederaan serius.',
      },
    ],
  },
  {
    id: 'f3-2',
    form: 3,
    number: 2,
    title: 'Respirasi',
    titleEn: 'Respiration',
    theme: 'Tema 1: Biologi dan Kesihatan Lestari',
    summary:
      'Mempelajari mekanisme tarikan dan hembusan nafas manusia, pertukaran gas di alveolus, kesan asap rokok terhadap peparu, serta penyesuaian struktur respirasi haiwan dan tumbuhan.',
    bigIdea:
      'Tarikan dan hembusan nafas digerakkan oleh perubahan isi padu dan tekanan udara di dalam rongga toraks, manakala pertukaran gas berlaku melalui resapan ringkas di alveolus.',
    analogyHook:
      'Rongga dada bertindak seperti pam basikal atau picagari: apabila ruang di dalamnya dibesarkan, tekanan udara jatuh dan udara dari luar terus meluru masuk ke peparu.',
    labId: 'respiration-sim',
    visualDiagram: {
      type: 'cycle',
      title: 'Mekanisme Pernafasan dan Pertukaran Gas di Alveolus',
      titleEn: 'Breathing Mechanism and Gas Exchange at Alveolus',
      subtitle: 'Klik setiap fasa untuk memahami perubahan otot interkostal, diafragma, dan tekanan udara',
      nodes: [
        {
          id: 'f3-2-n1',
          label: 'Menarik Nafas (Diafragma)',
          labelEn: 'Inhalation (Diaphragm)',
          role: 'Otot diafragma mengecut dan mendatar',
          detail:
            'Semasa menarik nafas, otot diafragma mengecut dan turun menjadi leper, manakala otot interkostal luar mengecut mengangkat sangkar rusuk ke atas dan ke luar.',
          example: 'Dada kelihatan mengembang apabila anda menarik nafas dalam.',
          accent: 'f3',
        },
        {
          id: 'f3-2-n2',
          label: 'Tekanan Toraks Rendah',
          labelEn: 'Low Thoracic Pressure',
          role: 'Isi padu besar, tekanan turun',
          detail:
            'Isi padu rongga toraks bertambah menyebabkan tekanan udara di dalam peparu lebih rendah daripada tekanan atmosfera luar, lalu udara ditolak masuk.',
          example: 'Serupa dengan menarik omboh picagari untuk menyedut air masuk.',
          accent: 'primary',
        },
        {
          id: 'f3-2-n3',
          label: 'Pertukaran Gas Alveolus',
          labelEn: 'Alveolar Gas Exchange',
          role: 'Resapan oksigen dan karbon dioksida',
          detail:
            'Oksigen berkepekatan tinggi dalam alveolus meresap merentasi dinding satu sel ke dalam kapilari darah dan bergabung dengan hemoglobin membentuk oksihemoglobin.',
          example: 'Karbon dioksida dari darah pula meresap masuk ke alveolus untuk dihembus.',
          accent: 'gold',
        },
        {
          id: 'f3-2-n4',
          label: 'Menghembus Nafas',
          labelEn: 'Exhalation',
          role: 'Diafragma mengendur dan melengkung',
          detail:
            'Otot diafragma mengendur melengkung ke atas dan sangkar rusuk turun ke bawah dan ke dalam. Isi padu toraks mengecil, tekanan udara meningkat dan menolak udara keluar.',
          example: 'Udara hembusan mengandungi lebih banyak karbon dioksida (4%) dan wap air.',
          accent: 'danger',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-2-l1',
        title: 'Mekanisme Menarik dan Menghembus Nafas',
        titleEn: 'Mechanism of Inhalation and Exhalation',
        analogy:
          'Bayangkan model serkup kaca dengan dua belon dan kepingan getah di bawahnya: apabila kepingan getah (diafragma) ditarik ke bawah, ruang dalam serkup kaca membesar, tekanan jatuh, dan belon (peparu) terus mengembang!',
        points: [
          'Laluan udara masuk: Lubang hidung -> Rongga hidung -> Farinks -> Larinks -> Trakea -> Bronkus -> Bronkiol -> Alveolus.',
          'Menarik nafas: Otot interkostal luar mengecut (rusuk naik ke atas dan keluar), diafragma mengecut dan mendatar, isi padu toraks bertambah, tekanan udara berkurang, udara masuk.',
          'Menghembus nafas: Otot interkostal luar mengendur (rusuk turun ke bawah dan dalam), diafragma mengendur dan melengkung ke atas, isi padu toraks berkurang, tekanan udara bertambah, udara keluar.',
          'Udara sedutan mempunyai kira-kira 21% oksigen dan 0.03% karbon dioksida, manakala udara hembusan mempunyai 16% oksigen dan 4% karbon dioksida.',
        ],
        keyTerms: [
          {
            bm: 'Diafragma',
            en: 'Diaphragm',
            meaning: 'Otot berbentuk kubah di bawah peparu yang mengecut menjadi mendatar semasa menarik nafas.',
          },
          {
            bm: 'Rongga Toraks',
            en: 'Thoracic Cavity',
            meaning: 'Ruang di bahagian dada yang dilindungi oleh sangkar rusuk dan mengandungi peparu serta jantung.',
          },
          {
            bm: 'Trakea',
            en: 'Trachea',
            meaning: 'Salur udara utama yang disokong oleh gegelang tulang rawan berbentuk C supaya sentiasa terbuka.',
          },
        ],
        examTip:
          'Ingat hukum terbalik mudah: "Isi padu BESAR, Tekanan KECIL" (udara masuk). Jangan sesekali tulis udara disedut kerana peparu mengepam; peparu tiada otot, ia mengikut pergerakan sangkar rusuk dan diafragma.',
      },
      {
        id: 'f3-2-l2',
        title: 'Pertukaran Gas di Alveolus dan Bahan Merbahaya Udara',
        titleEn: 'Gas Exchange in Alveoli and Harmful Substances',
        analogy:
          'Alveolus umpama jutaan kedai pertukaran wang kecil yang berdinding nipis dan lembap; darah datang membawa "wang lama" (karbon dioksida) dan menukarnya dengan "wang baharu" (oksigen) dengan sangat cepat.',
        points: [
          'Empat ciri penyesuaian alveolus: dinding setebal satu sel (resapan cepat), permukaan dalam lembap (gas melarut), luas permukaan sangat besar (berjuta-juta alveolus), dan dikelilingi jaringan kapilari darah yang padat.',
          'Di alveolus, oksigen bergabung dengan hemoglobin dalam sel darah merah membentuk oksihemoglobin yang berwarna merah cerah.',
          'Asap rokok mengandungi tar (menghitamkan peparu dan menyebabkan kanser), nikotin (ketagihan), dan karbon monoksida (mengurangkan keupayaan darah mengangkut oksigen kerana membentuk karboksihemoglobin).',
          'Gas sulfur dioksida dan nitrogen dioksida daripada kilang dan ekzos pula merengsakan salur pernafasan dan memburukkan asma serta bronkitis.',
        ],
        keyTerms: [
          {
            bm: 'Oksihemoglobin',
            en: 'Oxyhaemoglobin',
            meaning: 'Sebatian tidak stabil yang terbentuk apabila oksigen bergabung dengan hemoglobin di peparu.',
          },
          {
            bm: 'Karbon Monoksida',
            en: 'Carbon Monoxide',
            meaning: 'Gas beracun dalam asap rokok dan ekzos yang menghalang pengangkutan oksigen dalam darah.',
          },
          {
            bm: 'Tar Rokok',
            en: 'Cigarette Tar',
            meaning: 'Bahan melekit karsinogenik yang membunuh silia dalam trakea dan menyebabkan kanser peparu.',
          },
        ],
        examTip:
          'Jika soalan bertanya tentang kesan asap rokok terhadap pertukaran gas, bezakan fungsi: Karbon monoksida -> kurangkan pengangkutan oksigen; Tar -> melekat pada alveolus dan mengurangkan kecekapan resapan gas.',
      },
      {
        id: 'f3-2-l3',
        title: 'Sistem Respirasi Haiwan Lain dan Tumbuhan',
        titleEn: 'Respiratory Systems in Other Animals and Plants',
        analogy:
          'Setiap makhluk hidup ada "tingkap" oksigen khas mengikut habitat: serangga guna paip kecil (trakea), ikan guna sisir berbulu halus dalam air (insang), katak guna kulit lembap, dan pokok guna liang mikro di bawah daun (stoma).',
        points: [
          'Serangga (belalang) bernafas melalui spirakel yang bersambung dengan salur trakea dan trakeol halus yang sampai terus ke sel badan.',
          'Ikan menggunakan filamen dan lamela insang yang nipis, berlipat-lipat (luas permukaan besar), dan kaya dengan kapilari darah.',
          'Amfibia (katak) bernafas melalui peparu ketika di darat dan kulit luar yang nipis serta sentiasa lembap ketika di dalam air.',
          'Tumbuhan melakukan pertukaran gas melalui stoma pada daun (dikawal oleh sel pengawal yang terbuka pada waktu siang apabila segar/turgid) dan lentisel pada batang berkayu.',
        ],
        keyTerms: [
          {
            bm: 'Trakeol',
            en: 'Tracheole',
            meaning: 'Cabang halus daripada trakea serangga yang berdinding nipis dan lembap untuk pertukaran gas terus dengan sel.',
          },
          {
            bm: 'Stoma',
            en: 'Stoma',
            meaning: 'Liang kecil pada epidermis daun yang membenarkan resapan gas dan transpirasi.',
          },
          {
            bm: 'Sel Pengawal',
            en: 'Guard Cell',
            meaning: 'Sepasang sel berbentuk kacang yang mengawal pembukaan dan penutupan stoma.',
          },
        ],
        examTip:
          'Persamaan semua permukaan respirasi (alveolus, insang, kulit katak, trakeol): ketiga-tiganya nipis (setebal satu sel), lembap, dan mempunyai nisbah luas permukaan kepada isi padu yang besar.',
      },
    ],
    examTraps: [
      {
        trap: 'Menulis "peparu mengecut" atau "peparu mengepam udara" semasa menghembus nafas.',
        fix: 'Peparu tidak mempunyai otot! Tuliskan "otot diafragma dan otot interkostal luar mengendur, isi padu rongga toraks berkurang, tekanan udara dalam toraks meningkat lalu menolak udara keluar".',
      },
      {
        trap: 'Tertukar gas penyebab kanser peparu dengan gas penghalang oksigen dalam rokok.',
        fix: 'Tar = punca kanser & menghitamkan peparu; Karbon monoksida = mengurangkan bekalan oksigen darah; Nikotin = menyebabkan ketagihan.',
      },
    ],
    mnemonics: [
      {
        title: '4 Ciri Permukaan Respirasi Cekap',
        formula: 'N - L - B - K',
        meaning:
          'Nipis (dinding satu sel), Lembap, Luas permukaan Besar, banyak Kapilari darah.',
      },
      {
        title: 'Tarik Nafas: Keadaan Diafragma & Dada',
        formula: 'Tarik -> Kecut -> Datar -> Besar -> Rendah -> Masuk',
        meaning:
          'Otot mengeCUT, diafragma menDATAR, isi padu memBESAR, tekanan RENDAH, udara MASUK.',
      },
    ],
    questions: [
      {
        id: 'f3-2-q1',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Apakah yang berlaku kepada diafragma dan tekanan udara dalam rongga toraks semasa seseorang menarik nafas?',
        promptEn:
          'What happens to the diaphragm and air pressure in the thoracic cavity when a person inhales?',
        options: [
          'Diafragma melengkung ke atas; tekanan udara meningkat',
          'Diafragma mengecut menjadi mendatar; tekanan udara menurun',
          'Diafragma mengendur; tekanan udara menurun',
          'Diafragma mendatar; tekanan udara meningkat',
        ],
        correctIndex: 1,
        hint: 'Semasa menarik nafas, ruang dada membesar supaya udara luar dapat masuk.',
        explanation:
          'Otot diafragma mengecut dan mendatar ke bawah, menambah isi padu rongga toraks. Tekanan udara di dalam toraks turun lebih rendah daripada tekanan atmosfera, lalu udara masuk.',
      },
      {
        id: 'f3-2-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Gas manakah dalam asap rokok yang mengurangkan pengangkutan oksigen oleh darah?',
        promptEn: 'Which gas in cigarette smoke reduces oxygen transport by the blood?',
        options: ['Sulfur dioksida', 'Nikotin', 'Karbon monoksida', 'Nitrogen dioksida'],
        correctIndex: 2,
        hint: 'Gas ini bersaing dengan oksigen untuk bergabung dengan hemoglobin dalam sel darah merah.',
        explanation:
          'Karbon monoksida bergabung dengan hemoglobin lebih kuat berbanding oksigen untuk membentuk karboksihemoglobin, mengurangkan oksigen yang sampai ke sel badan.',
      },
      {
        id: 'f3-2-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Dalam eksperimen model peparu serkup kaca, apabila kepingan getah di bahagian bawah ditarik ke bawah, kedua-dua belon di dalam serkup kaca mengembang. Mengapakah hal ini berlaku?',
        promptEn:
          'In the bell jar lung model experiment, when the rubber sheet at the bottom is pulled down, both balloons inside inflate. Why does this happen?',
        options: [
          'Belon menghasilkan oksigen apabila ditarik',
          'Isi padu udara di dalam serkup kaca berkurang dan menolak belon',
          'Isi padu di dalam serkup kaca bertambah dan menurunkan tekanan udara di dalamnya',
          'Suhu di dalam serkup kaca meningkat dengan mendadak',
        ],
        correctIndex: 2,
        hint: 'Kepingan getah mewakili diafragma dan serkup kaca mewakili sangkar rusuk/rongga toraks.',
        explanation:
          'Menarik kepingan getah ke bawah meningkatkan isi padu di dalam serkup kaca. Tekanan udara dalam serkup kaca menjadi lebih rendah daripada tekanan atmosfera luar, menyebabkan udara masuk ke dalam belon.',
      },
      {
        id: 'f3-2-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seekor ikan mati tidak lama selepas dikeluarkan dari air walaupun terdapat banyak oksigen di udara. Mengapakah insang ikan tidak dapat berfungsi di darat?',
        promptEn:
          'A fish dies shortly after being removed from water even though there is plenty of oxygen in the air. Why cannot the fish gills function on land?',
        options: [
          'Oksigen di udara terlalu sejuk untuk insang',
          'Filamen insang melekat sesama sendiri di udara lalu mengurangkan luas permukaan pertukaran gas',
          'Operkulum ikan terkunci rapat apabila terdedah kepada udara',
          'Darah ikan membeku apabila terkena oksigen atmosfera',
        ],
        correctIndex: 1,
        hint: 'Di dalam air, daya apungan air memisahkan setiap filamen insang yang halus.',
        explanation:
          'Tanpa sokongan air, filamen insang yang lembut akan melekat rapat antara satu sama lain. Ini mengurangkan jumlah luas permukaan untuk resapan oksigen secara drastik sehingga ikan mati lemas.',
      },
      {
        id: 'f3-2-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Penyakit emfisema merosakkan dinding alveolus sehingga menjadi kantung udara besar yang pecah. Terangkan dua sebab pesakit emfisema cepat berasa letih dan sesak nafas.',
        promptEn:
          'Emphysema damages alveolar walls into large ruptured air sacs. Explain two reasons why emphysema patients quickly feel tired and short of breath.',
        keywords: [
          'luas permukaan/jumlah luas permukaan',
          'oksigen/resapan oksigen',
          'respirasi sel/tenaga',
        ],
        modelAnswer:
          'Kerosakan dinding alveolus mengurangkan jumlah luas permukaan untuk pertukaran gas. Akibatnya, kadar resapan oksigen ke dalam darah berkurang dan kurang oksigen dihantar ke sel untuk menghasilkan tenaga melalui respirasi sel.',
        hint: 'Kaitkan pecahan alveolus -> luas permukaan -> kadar resapan oksigen -> penghasilan tenaga.',
        explanation:
          'Gunakan rantai sebab-akibat: Alveolus rosak -> luas permukaan berkurang -> kurang resapan oksigen ke darah -> respirasi sel berkurang -> kurang tenaga terhasil (cepat letih).',
      },
    ],
  },
  {
    id: 'f3-3',
    form: 3,
    number: 3,
    title: 'Pengangkutan',
    titleEn: 'Transportation',
    theme: 'Tema 1: Biologi dan Kesihatan Lestari',
    summary:
      'Meneroka struktur dan fungsi jantung manusia sebagai pam dua laluan, perbandingan arteri, vena, dan kapilari, kumpulan darah ABO, serta sistem pengangkutan xilem dan floem pada tumbuhan.',
    bigIdea:
      'Organisma kompleks memerlukan sistem pengangkutan bertekanan untuk mengedarkan oksigen, nutrien, dan bahan kumuh, serta mengekalkan kestabilan bendalir melalui transpirasi tumbuhan.',
    analogyHook:
      'Jantung ibarat pam air dua tingkat: sebelah kanan menghantar darah ke "stesen pengecas oksigen" (peparu) di sebelah sahaja, manakala sebelah kiri mengepam ke "seluruh bandar" (badan) dengan tekanan jauh lebih kuat.',
    labId: 'heart-circulation',
    visualDiagram: {
      type: 'cycle',
      title: 'Peredaran Darah Ganda Dua Manusia',
      titleEn: 'Human Double Circulatory System',
      subtitle: 'Klik setiap ruang atau salur darah untuk menjejaki aliran darah beroksigen dan terdeoksigen',
      nodes: [
        {
          id: 'f3-3-n1',
          label: 'Atrium & Ventrikel Kanan',
          labelEn: 'Right Atrium & Ventricle',
          role: 'Menerima & mengepam darah terdeoksigen',
          detail:
            'Darah terdeoksigen dari seluruh badan masuk melalui vena kava ke atrium kanan, turun melalui injap trikuspid ke ventrikel kanan, lalu dipam melalui arteri pulmonari ke peparu.',
          example: 'Dinding ventrikel kanan lebih nipis berbanding ventrikel kiri.',
          accent: 'primary',
        },
        {
          id: 'f3-3-n2',
          label: 'Peparu (Alveolus)',
          labelEn: 'Lungs (Alveoli)',
          role: 'Oksigenasi darah',
          detail:
            'Di peparu, darah membebaskan karbon dioksida dan menyerap oksigen. Darah kini menjadi darah beroksigen dan kembali ke jantung melalui vena pulmonari.',
          example: 'Pengecualian penting: vena pulmonari mengangkut darah beroksigen!',
          accent: 'f3',
        },
        {
          id: 'f3-3-n3',
          label: 'Atrium & Ventrikel Kiri',
          labelEn: 'Left Atrium & Ventricle',
          role: 'Pam utama bertekanan tinggi',
          detail:
            'Darah beroksigen masuk ke atrium kiri, melalui injap bikuspid ke ventrikel kiri. Ventrikel kiri mempunyai dinding otot paling tebal untuk mengepam darah melalui aorta ke seluruh badan.',
          example: 'Tekanan darah sistolik 120 mmHg terhasil daripada pengecutan ventrikel kiri.',
          accent: 'danger',
        },
        {
          id: 'f3-3-n4',
          label: 'Kapilari Badan & Vena',
          labelEn: 'Body Capillaries & Veins',
          role: 'Pertukaran bahan & aliran balik',
          detail:
            'Kapilari berdinding satu sel membenarkan resapan oksigen dan nutrien ke sel badan. Darah terdeoksigen pulang melalui vena yang mempunyai injap untuk menghalang pengaliran balik.',
          example: 'Injap sabit juga terdapat di pangkal arteri pulmonari dan aorta.',
          accent: 'gold',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-3-l1',
        title: 'Struktur Jantung dan Jenis Salur Darah',
        titleEn: 'Heart Structure and Blood Vessels',
        analogy:
          'Arteri umpama lebuh raya berpagar konkrit tebal untuk trafik laju bertekanan tinggi keluar dari bandar; vena pula jalan balik lebar lengkap dengan "palang sehala" (injap) supaya kereta tidak mengundur ke belakang.',
        points: [
          'Jantung mempunyai 4 ruang: atrium kanan, atrium kiri, ventrikel kanan, dan ventrikel kiri yang dipisahkan oleh septum supaya darah beroksigen dan terdeoksigen tidak bercampur.',
          'Ventrikel kiri mempunyai dinding berotot paling tebal kerana perlu mengepam darah ke seluruh badan pada tekanan tinggi melalui aorta.',
          'Arteri: membawa darah keluar dari jantung, dinding tebal dan berotot kenyal, lumen kecil, tiada injap (kecuali injap sabit di pangkal aorta & arteri pulmonari).',
          'Vena: membawa darah masuk ke jantung, dinding nipis, lumen besar, mempunyai injap di sepanjang salur untuk memastikan darah mengalir satu hala.',
        ],
        keyTerms: [
          {
            bm: 'Septum',
            en: 'Septum',
            meaning: 'Dinding otot tengah yang memisahkan bahagian kiri dan kanan jantung.',
          },
          {
            bm: 'Ventrikel Kiri',
            en: 'Left Ventricle',
            meaning: 'Ruang jantung berdinding paling tebal yang mengepam darah beroksigen ke seluruh badan.',
          },
          {
            bm: 'Injap Bikupsid / Trikuspid',
            en: 'Bicuspid / Tricuspid Valve',
            meaning: 'Injap di dalam jantung yang memastikan darah tidak mengalir balik dari ventrikel ke atrium.',
          },
        ],
        examTip:
          'Awas pengecualian! Arteri biasanya membawa darah beroksigen KECUALI arteri pulmonari (ke peparu). Vena biasanya membawa darah terdeoksigen KECUALI vena pulmonari (dari peparu ke jantung).',
      },
      {
        id: 'f3-3-l2',
        title: 'Komponen Darah dan Keserasian Pendermaan Darah (ABO)',
        titleEn: 'Blood Components and ABO Blood Compatibility',
        analogy:
          'Darah O umpama "kunci pendua sejagat" yang tidak membawa sebarang penanda antigen asing, jadi boleh didermakan kepada semua kumpulan darah; darah AB pula penerima universal yang boleh menerima daripada semua.',
        points: [
          'Empat komponen utama darah: Plasma (55%, mengangkut nutrien, hormon, urea), Sel darah merah (mengangkut oksigen via hemoglobin, tiada nukleus), Sel darah putih (melawan jangkitan), dan Platelet (membantu pembekuan darah).',
          'Penderma Universal: Kumpulan darah O (tiada antigen A atau B pada sel darah merah, maka tidak digumpalkan oleh antibodi penerima).',
          'Penerima Universal: Kumpulan darah AB (tiada antibodi anti-A atau anti-B dalam plasma, boleh menerima A, B, AB, dan O).',
          'Jika penderma dan penerima tidak serasi, pengaglutinan (penggumpalan darah) berlaku yang boleh menyumbat salur darah dan membawa maut.',
        ],
        keyTerms: [
          {
            bm: 'Pengaglutinan',
            en: 'Agglutination',
            meaning: 'Penggumpalan sel darah merah akibat tindak balas antara antigen penderma dengan antibodi penerima yang tidak serasi.',
          },
          {
            bm: 'Platelet',
            en: 'Platelet',
            meaning: 'Serpihan sel tanpa nukleus yang membantu proses pembekuan darah apabila luka berlaku.',
          },
          {
            bm: 'Penderma Universal',
            en: 'Universal Donor',
            meaning: 'Kumpulan darah O yang boleh menderma sel darah merah kepada individu kumpulan A, B, AB, dan O.',
          },
        ],
        examTip:
          'Guna jadual ringkas: Kumpulan O menderma kepada semua (O -> A, B, AB, O) tetapi hanya boleh terima O. Kumpulan AB menerima daripada semua tetapi hanya boleh derma kepada AB.',
      },
      {
        id: 'f3-3-l3',
        title: 'Pengangkutan dalam Tumbuhan: Transpirasi, Xilem dan Floem',
        titleEn: 'Transport in Plants: Transpiration, Xylem and Phloem',
        analogy:
          'Xilem umpama straw minuman yang menyedut air dan garam mineral dari akar terus ke daun akibat "tarikan penyejatan" di daun (transpirasi); floem pula lori penghantaran dua hala yang membawa makanan manis dari dapur (daun) ke seluruh pokok.',
        points: [
          'Transpirasi ialah proses kehilangan air dalam bentuk wap air melalui stoma daun secara penyejatan, yang menghasilkan daya tarikan untuk menyedut air dari akar ke daun serta menyejukkan tumbuhan.',
          'Kadar transpirasi meningkat apabila keamatan cahaya tinggi, suhu meningkat, angin bertiup kencang, dan kelembapan udara rendah.',
          'Xilem mengangkut air dan garam mineral terlarut secara satu hala sahaja dari akar ke daun (dinding berlignin untuk sokongan).',
          'Floem mengangkut bahan makanan organik (sukrosa/glukosa) hasil fotosintesis dari daun ke bahagian pertumbuhan atau simpanan (translokasi, dua hala).',
        ],
        keyTerms: [
          {
            bm: 'Transpirasi',
            en: 'Transpiration',
            meaning: 'Proses kehilangan wap air dari tumbuhan ke atmosfera terutamanya melalui stoma daun.',
          },
          {
            bm: 'Xilem',
            en: 'Xylem',
            meaning: 'Tisu vaskular yang mengangkut air dan garam mineral dari akar ke batang dan daun.',
          },
          {
            bm: 'Floem',
            en: 'Phloem',
            meaning: 'Tisu vaskular yang mengangkut makanan (sukrosa) dari daun ke seluruh bahagian tumbuhan.',
          },
        ],
        examTip:
          'Dalam eksperimen gegelang kulit batang (mengupas kulit luar yang ada floem), bahagian atas gegelang membengkak kerana makanan terkumpul dan gagal turun ke akar!',
      },
    ],
    examTraps: [
      {
        trap: 'Menganggap semua arteri membawa darah beroksigen dan semua vena membawa darah terdeoksigen.',
        fix: 'Definisi sebenar: Arteri = Keluar dari jantung (A = Away); Vena = Masuk ke jantung. Jadi arteri pulmonari membawa darah terdeoksigen keluar ke peparu, manakala vena pulmonari membawa darah beroksigen masuk ke jantung.',
      },
      {
        trap: 'Keliru kedudukan xilem dan floem pada keratan rentas batang dikotiledon.',
        fix: 'Ingat "Floem di Luar, Xilem di dalam" (F = Luar/Front kulit batang; X = dalam teras). Sebab itu kupas kulit batang membuang floem dahulu.',
      },
    ],
    mnemonics: [
      {
        title: 'Arah Salur Darah Jantung',
        formula: 'A = Away (Keluar), V = Visit (Masuk)',
        meaning:
          'Arteri sentiasa membawa darah KELUAR dari jantung; Vena sentiasa membawa darah MASUK ke jantung.',
      },
      {
        title: '4 Faktor Mempercepatkan Transpirasi',
        formula: 'C - S - A - K',
        meaning:
          'Cahaya terang, Suhu tinggi, Angin laju, Kelembapan udara rendah.',
      },
    ],
    questions: [
      {
        id: 'f3-3-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Antara salur darah berikut, yang manakah mengangkut darah beroksigen dari peparu ke jantung?',
        promptEn:
          'Which of the following blood vessels transports oxygenated blood from the lungs to the heart?',
        options: ['Aorta', 'Vena kava', 'Arteri pulmonari', 'Vena pulmonari'],
        correctIndex: 3,
        hint: 'Salur ini masuk ke jantung dari peparu ("pulmonari" merujuk kepada peparu).',
        explanation:
          'Vena pulmonari membawa darah beroksigen dari peparu masuk ke atrium kiri jantung.',
      },
      {
        id: 'f3-3-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Apakah fungsi utama platelet dalam darah manusia?',
        promptEn: 'What is the main function of platelets in human blood?',
        options: [
          'Mengangkut oksigen ke tisu otot',
          'Menghasilkan antibodi melawan bakteria',
          'Membantu pembekuan darah pada bahagian luka',
          'Mengangkut urea ke ginjal',
        ],
        correctIndex: 2,
        hint: 'Apabila jari terluka, darah berhenti mengalir selepas beberapa minit kerana tindakan komponen ini.',
        explanation:
          'Platelet membebaskan bahan pembekuan yang menukar fibrinogen kepada jaringan fibrin untuk menutup luka dan menghalang kehilangan darah serta kemasukan patogen.',
      },
      {
        id: 'f3-3-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Seorang murid menjalankan eksperimen mengupas satu gelang kulit batang pokok bunga raya (termasuk floem) tetapi membiarkan bahagian xilem kekal utuh. Selepas dua minggu, bahagian atas gegelang didapati membengkak manakala daun masih segar. Apakah inferens terbaik?',
        promptEn:
          'A student removes a ring of bark from a hibiscus stem (including phloem) while leaving the xylem intact. After two weeks, the upper part of the ring swells while the leaves remain fresh. What is the best inference?',
        options: [
          'Air tersekat di bahagian atas kerana xilem telah dibuang',
          'Makanan yang disintesis di daun terkumpul di atas gegelang kerana floem telah dibuang, manakala air masih diangkut oleh xilem',
          'Akar menghasilkan terlalu banyak glukosa ke bahagian atas batang',
          'Transpirasi berhenti sepenuhnya di daun',
        ],
        correctIndex: 1,
        hint: 'Daun masih segar bermaksud air masih sampai ke daun. Bengkak pula berlaku kerana pengumpulan makanan.',
        explanation:
          'Floem yang berada di kulit luar telah dibuang, jadi hasil fotosintesis (sukrosa) dari daun gagal turun ke akar dan terkumpul di atas gegelang. Xilem di bahagian dalam masih mengangkut air ke daun.',
      },
      {
        id: 'f3-3-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Encik Lim mempunyai darah kumpulan B dan memerlukan pemindahan darah segera akibat kemalangan. Antara kumpulan darah penderma berikut, yang manakah selamat diberikan kepada Encik Lim tanpa menyebabkan pengaglutinan?',
        promptEn:
          'Mr. Lim has blood group B and needs an urgent blood transfusion after an accident. Which of the following donor blood groups can be safely given to him without agglutination?',
        options: [
          'Kumpulan A dan AB sahaja',
          'Kumpulan B dan O sahaja',
          'Kumpulan A dan O sahaja',
          'Semua kumpulan darah',
        ],
        correctIndex: 1,
        hint: 'Individu darah B mempunyai antibodi anti-A dalam plasmanya; penderma tidak boleh ada antigen A.',
        explanation:
          'Darah kumpulan B mempunyai antibodi anti-A, maka darah penderma A dan AB (yang mempunyai antigen A) akan menggumpal. Kumpulan B dan O selamat kerana tidak mempunyai antigen A.',
      },
      {
        id: 'f3-3-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Bandingkan struktur dinding salur darah arteri dan vena, serta jelaskan mengapa perbezaan struktur tersebut penting untuk fungsi masing-masing.',
        promptEn:
          'Compare the wall structure of an artery and a vein, and explain why this structural difference is important for their respective functions.',
        keywords: [
          'tebal/berotot',
          'tekanan tinggi',
          'injap',
          'mengalir balik/satu hala',
        ],
        modelAnswer:
          'Arteri mempunyai dinding yang tebal, berotot dan kenyal tanpa injap untuk menahan tekanan darah tinggi yang dipam oleh jantung. Vena pula mempunyai dinding yang lebih nipis dan dilengkapi injap untuk menghalang darah bertekanan rendah daripada mengalir balik dan memastikan aliran satu hala ke jantung.',
        hint: 'Sebut ketebalan dinding arteri (tekanan tinggi) dan kehadiran injap pada vena (elak aliran balik).',
        explanation:
          'Jawapan perbandingan lengkap mesti menyatakan ciri struktur kedua-dua salur (dinding tebal vs nipis/ada injap) beserta sebab fungsinya.',
      },
    ],
  },
  {
    id: 'f3-4',
    form: 3,
    number: 4,
    title: 'Kereaktifan Logam',
    titleEn: 'Reactivity of Metals',
    theme: 'Tema 2: Sains Kimia',
    summary:
      'Mengenal pasti mineral semula jadi dalam kerak Bumi, membina siri kereaktifan logam dengan oksigen, menentukan kedudukan karbon dan hidrogen, serta mengaplikasikan kaedah pengekstrakan logam dalam relau bagas.',
    bigIdea:
      'Logam yang lebih reaktif membentuk oksida yang lebih stabil dan sukar diturunkan oleh karbon, maka memerlukan elektrolisis untuk pengekstrakan, manakala logam kurang reaktif boleh diekstrak dengan memanaskan bersama karbon.',
    analogyHook:
      'Siri kereaktifan logam ibarat pertandingan tarik tali: logam di atas (seperti Kalium dan Natrium) sangat kuat memegang oksigen sehingga karbon pun tidak mampu merampas oksigen daripadanya; tetapi untuk besi dan zink di tengah-tengah, karbon boleh merampas oksigen dengan mudah!',
    labId: 'reactivity-lab',
    visualDiagram: {
      type: 'scale',
      title: 'Siri Kereaktifan Logam dan Kaedah Pengekstrakan',
      titleEn: 'Metal Reactivity Series and Extraction Methods',
      subtitle: 'Klik setiap zon dari atas (paling reaktif) ke bawah (paling tidak reaktif)',
      nodes: [
        {
          id: 'f3-4-n1',
          label: 'Atas Karbon: K, Na, Ca, Mg, Al',
          labelEn: 'Above Carbon: K, Na, Ca, Mg, Al',
          role: 'Paling reaktif - diekstrak melalui elektrolisis',
          detail:
            'Logam ini lebih reaktif daripada karbon, jadi karbon tidak boleh menurunkan oksida logam ini. Pengekstrakan mesti menggunakan elektrolisis sebatian lebur.',
          example: 'Aluminium diekstrak daripada bauksit (aluminium oksida) melalui elektrolisis.',
          accent: 'danger',
        },
        {
          id: 'f3-4-n2',
          label: 'Karbon (Bukan Logam Rujukan)',
          labelEn: 'Carbon (Non-Metal Benchmark)',
          role: 'Sempadan pengekstrakan relau bagas',
          detail:
            'Karbon (kok) digunakan untuk menyingkirkan oksigen daripada oksida logam yang berada di bawahnya apabila dipanaskan pada suhu tinggi.',
          example: 'Karbon + Zink oksida -> Zink + Karbon dioksida.',
          accent: 'gold',
        },
        {
          id: 'f3-4-n3',
          label: 'Bawah Karbon: Zn, Fe, Sn, Pb',
          labelEn: 'Below Carbon: Zn, Fe, Sn, Pb',
          role: 'Kereaktifan sederhana - diekstrak dengan karbon',
          detail:
            'Oksida logam ini kurang stabil berbanding karbon dioksida, maka boleh diturunkan oleh karbon di dalam relau bagas.',
          example: 'Bijih besi (hematit) dipanaskan bersama arang kok dan batu kapur dalam relau bagas.',
          accent: 'f3',
        },
        {
          id: 'f3-4-n4',
          label: 'Bawah Hidrogen: Cu, Hg, Ag, Au',
          labelEn: 'Below Hydrogen: Cu, Hg, Ag, Au',
          role: 'Kurang reaktif atau wujud sebagai unsur bebas',
          detail:
            'Kuprum dan merkuri boleh diekstrak melalui pemanasan bijih sulfida dalam udara, manakala emas (Au) dan perak (Ag) wujud semula jadi sebagai unsur tulen tanpa bergabung.',
          example: 'Emas tidak berkarat dan ditemui terus dalam bentuk ketulan emas.',
          accent: 'primary',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-4-l1',
        title: 'Kepelbagaian Mineral dan Tindak Balas Logam dengan Oksigen',
        titleEn: 'Variety of Minerals and Reactions of Metals with Oxygen',
        analogy:
          'Mineral dalam kerak Bumi jarang ditemui "bersendirian" seperti emas; kebanyakan logam seperti besi (hematit) dan timah (kasiterit) "berkahwin" dengan oksigen atau sulfur membentuk sebatian batu.',
        points: [
          'Mineral ialah unsur atau sebatian pepejal yang wujud secara semula jadi dalam kerak Bumi dengan struktur hablur tertentu.',
          'Contoh mineral semula jadi: Emas & Perak (unsur bebas); Hematit (ferum(III) oksida), Kasiterit (stanum(IV) oksida), Bauksit (aluminium oksida), Galena (plumbum(II) sulfida).',
          'Kalsium karbonat (batu kapur/marmar/kulit kerang) apabila dipanaskan terurai menjadi kalsium oksida dan gas karbon dioksida (mengeruhkan air kapur).',
          'Apabila logam dipanaskan bersama oksigen (daripada hablur kalium manganat(VII)), magnesium terbakar dengan nyalaan putih terang membutakan, manakala kuprum hanya berbara malap membentuk serbuk hitam.',
        ],
        keyTerms: [
          {
            bm: 'Hematit',
            en: 'Haematite',
            meaning: 'Mineral semula jadi yang mengandungi sebatian utama ferum(III) oksida (bijih besi).',
          },
          {
            bm: 'Kasiterit',
            en: 'Cassiterite',
            meaning: 'Mineral semula jadi bagi bijih timah yang terdiri daripada stanum(IV) oksida.',
          },
          {
            bm: 'Kalium Manganat(VII)',
            en: 'Potassium Manganate(VII)',
            meaning: 'Bahan kimia yang membebaskan gas oksigen apabila dipanaskan dalam eksperimen siri kereaktifan logam.',
          },
        ],
        examTip:
          'Dalam eksperimen tindak balas logam dengan oksigen, wul kaca diletakkan antara kalium manganat(VII) dan serbuk logam untuk menghalang kedua-dua bahan daripada bercampur dan meletup.',
      },
      {
        id: 'f3-4-l2',
        title: 'Kedudukan Karbon dan Hidrogen dalam Siri Kereaktifan Logam',
        titleEn: 'Position of Carbon and Hydrogen in the Reactivity Series',
        analogy:
          'Bayangkan barisan pelajar mengikut ketinggian: Magnesium dan Aluminium berdiri lebih tinggi daripada "Karbon", jadi Karbon tidak boleh menolak mereka keluar; tetapi Zink, Besi, dan Plumbum lebih rendah daripada Karbon, jadi Karbon mudah menolak mereka keluar!',
        points: [
          'Susunan Siri Kereaktifan Logam (menurun): Kalium (K), Natrium (Na), Kalsium (Ca), Magnesium (Mg), Aluminium (Al), [KARBON], Zink (Zn), Ferum/Besi (Fe), Stanum/Timah (Sn), Plumbum (Pb), [HIDROGEN], Kuprum (Cu), Merkuri (Hg), Argentum/Perak (Ag), Aurum/Emas (Au).',
          'Ujian menentukan kedudukan karbon: Jika campuran karbon + oksida logam X menyala/berbara apabila dipanaskan, karbon lebih reaktif daripada logam X (contohnya dengan zink oksida dan ferum oksida). Jika tiada tindak balas (dengan aluminium oksida), logam X lebih reaktif daripada karbon.',
          'Kedudukan hidrogen berada di antara plumbum dan kuprum. Gas hidrogen hanya dapat menurunkan oksida logam yang kurang reaktif daripadanya seperti kuprum(II) oksida.',
          'Semakin tinggi kedudukan logam dalam siri kereaktifan, semakin cergas tindak balasnya dengan oksigen.',
        ],
        keyTerms: [
          {
            bm: 'Siri Kereaktifan Logam',
            en: 'Reactivity Series of Metals',
            meaning: 'Susunan logam mengikut tertib kecergasan tindak balasnya terhadap oksigen.',
          },
          {
            bm: 'Penurunan Oksida Logam',
            en: 'Reduction of Metal Oxide',
            meaning: 'Proses menyingkirkan oksigen daripada oksida logam menggunakan bahan lebih reaktif seperti karbon atau hidrogen.',
          },
        ],
        examTip:
          'Hafal kedudukan 2 bukan logam penting: KARBON terletak di antara Aluminium dan Zink; HIDROGEN terletak di antara Plumbum dan Kuprum.',
      },
      {
        id: 'f3-4-l3',
        title: 'Pengekstrakan Logam dalam Relau Bagas dan Isu Perlombongan',
        titleEn: 'Metal Extraction in Blast Furnace and Mining Issues',
        analogy:
          'Relau bagas seperti dapur gergasi pembersihan bijih besi: arang kok bertugas membuang oksigen daripada besi, manakala batu kapur pula seperti "sabun" yang mengikat kekotoran pasir menjadi sanga supaya besi lebur tulen keluar bersih di bawah.',
        points: [
          'Logam di atas karbon (K, Na, Ca, Mg, Al) diekstrak melalui elektrolisis sebatian oksida lebur.',
          'Logam di bawah karbon seperti besi (hematit) dan timah (kasiterit) diekstrak dengan memanaskan bijih bersama arang kok (karbon) dan batu kapur (kalsium karbonat) di dalam relau bagas.',
          'Fungsi arang kok (karbon): bertindak sebagai agen penurunan untuk menyingkirkan oksigen dan membakar menghasilkan suhu tinggi. Fungsi batu kapur: terurai kepada kalsium oksida untuk bertindak balas dengan pasir (silikon dioksida) membentuk sanga.',
          'Kesan buruk perlombongan tidak terancang: pencemaran air akibat lumpur, hakisan tanah, pemusnahan habitat, dan pencemaran udara/bunyi. Langkah lestari termasuk mengitar semula logam dan menanam semula pokok di kawasan lombong terbiar.',
        ],
        keyTerms: [
          {
            bm: 'Relau Bagas',
            en: 'Blast Furnace',
            meaning: 'Relau suhu tinggi yang digunakan untuk mengekstrak besi dan timah daripada bijihnya menggunakan karbon.',
          },
          {
            bm: 'Sanga',
            en: 'Slag',
            meaning: 'Bahan buangan lebur (kalsium silikat) yang terbentuk daripada tindak balas batu kapur dengan bendasing pasir dan terapung di atas leburan besi.',
          },
        ],
        examTip:
          'Soalan UASA kerap menanya fungsi dua bahan dalam relau bagas: Arang kok -> menurunkan oksida besi / menghasilkan haba; Batu kapur -> menyingkirkan bendasing (pasir) dengan membentuk sanga.',
      },
    ],
    examTraps: [
      {
        trap: 'Menyangka semua oksida logam boleh diekstrak menggunakan karbon dalam relau bagas.',
        fix: 'Hanya logam di BAWAH karbon (Zn, Fe, Sn, Pb) boleh diekstrak menggunakan karbon. Logam di ATAS karbon (Al, Mg, Ca, Na, K) wajib menggunakan elektrolisis.',
      },
      {
        trap: 'Menganggap emas dan perak wujud sebagai oksida logam di dalam tanah.',
        fix: 'Emas dan perak sangat tidak reaktif terhadap oksigen, jadi ia wujud secara semula jadi sebagai unsur bebas (tidak berpadu dengan oksigen).',
      },
    ],
    mnemonics: [
      {
        title: 'Siri Kereaktifan Logam Penuh (K ke Au)',
        formula: 'Kalau Nak Cari Makanan Asli, Ziarah Feri Stesen Pulau Pinang Cukup Hebat Asalkan Aman',
        meaning:
          'K (Kalium), Na (Natrium), Ca (Kalsium), Mg (Magnesium), Al (Aluminium), [Karbon], Zn (Zink), Fe (Ferum), Sn (Stanum), Pb (Plumbum), [Hidrogen], Cu (Kuprum), Hg (Merkuri), Ag (Argentum), Au (Aurum).',
      },
      {
        title: 'Kedudukan Karbon & Hidrogen',
        formula: 'Al - [C] - Zn ... Pb - [H] - Cu',
        meaning:
          'Karbon berada selepas Aluminium sebelum Zink; Hidrogen berada selepas Plumbum sebelum Kuprum.',
      },
    ],
    questions: [
      {
        id: 'f3-4-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Apakah nama saintifik bagi bahan utama dalam bijih timah (kasiterit)?',
        promptEn: 'What is the scientific name of the main compound in tin ore (cassiterite)?',
        options: [
          'Ferum(III) oksida',
          'Stanum(IV) oksida',
          'Aluminium oksida',
          'Plumbum(II) sulfida',
        ],
        correctIndex: 1,
        hint: 'Simbol kimia bagi timah ialah Sn (Stanum).',
        explanation:
          'Kasiterit ialah mineral bijih timah yang terdiri daripada stanum(IV) oksida (SnO2). Hematit pula ialah ferum(III) oksida dan bauksit ialah aluminium oksida.',
      },
      {
        id: 'f3-4-q2',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Logam manakah yang boleh diekstrak daripada oksidanya melalui pemanasan dengan karbon?',
        promptEn: 'Which metal can be extracted from its oxide by heating with carbon?',
        options: ['Kalium', 'Magnesium', 'Aluminium', 'Zink'],
        correctIndex: 3,
        hint: 'Pilih logam yang kedudukannya berada di bawah karbon dalam siri kereaktifan logam.',
        explanation:
          'Karbon lebih reaktif daripada zink, ferum, stanum, dan plumbum. Kalium, magnesium, dan aluminium berada di atas karbon dan memerlukan elektrolisis.',
      },
      {
        id: 'f3-4-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Padankan setiap bahan yang dimasukkan ke dalam relau bagas semasa pengekstrakan besi dengan fungsinya yang betul.',
        promptEn:
          'Match each substance fed into the blast furnace during iron extraction with its correct function.',
        matchingPairs: [
          {
            left: 'Hematit (Bijih besi)',
            right: 'Membekalkan ferum(III) oksida untuk diturunkan menjadi besi lebur',
          },
          {
            left: 'Arang kok (Karbon)',
            right: 'Menurunkan oksida besi dan membebaskan haba tinggi',
          },
          {
            left: 'Batu kapur (Kalsium karbonat)',
            right: 'Bertindak balas dengan pasir bendasing membentuk sanga',
          },
        ],
        hint: 'Hematit ialah sumber besi, arang kok ialah penurun oksigen, dan batu kapur pembersih bendasing.',
        explanation:
          'Ketiga-tiga bahan mentah ini bekerjasama dalam relau bagas bagi menghasilkan besi lebur tulen dan lapisan sanga yang terapung di atasnya.',
      },
      {
        id: 'f3-4-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Dalam satu penyiasatan, serbuk karbon dipanaskan dengan oksida logam P dan tiada baraan diperhatikan. Apabila serbuk karbon dipanaskan dengan oksida logam Q, campuran berbara terang dan meninggalkan pepejal kelabu. Susunkan kereaktifan P, Q, dan Karbon secara menurun.',
        promptEn:
          'In an investigation, carbon powder is heated with metal oxide P and no glow is observed. When heated with metal oxide Q, the mixture glows brightly leaving a grey solid. Arrange the reactivity of P, Q, and Carbon in descending order.',
        options: [
          'Q -> Karbon -> P',
          'P -> Karbon -> Q',
          'Karbon -> P -> Q',
          'P -> Q -> Karbon',
        ],
        correctIndex: 1,
        hint: 'Jika karbon berjaya merampas oksigen daripada Q, bermakna karbon lebih reaktif daripada Q.',
        explanation:
          'Karbon menurunkan oksida Q, bermakna Karbon > Q. Karbon gagal menurunkan oksida P, bermakna P > Karbon. Maka susunan menurun ialah P, Karbon, Q.',
      },
      {
        id: 'f3-4-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Kilang pengekstrakan aluminium tidak boleh menggunakan relau bagas dan arang kok untuk memperoleh aluminium daripada bauksit. Terangkan sebabnya dan nyatakan kaedah pengekstrakan yang sesuai.',
        promptEn:
          'An aluminium extraction plant cannot use a blast furnace and coke to obtain aluminium from bauxite. Explain why and state the suitable extraction method.',
        keywords: [
          'lebih reaktif/atas karbon',
          'tidak boleh menurunkan/gagal menyingkirkan oksigen',
          'elektrolisis',
        ],
        modelAnswer:
          'Aluminium lebih reaktif daripada karbon (kedudukannya di atas karbon dalam siri kereaktifan logam), maka karbon tidak dapat menurunkan aluminium oksida. Aluminium mesti diekstrak menggunakan kaedah elektrolisis leburan bauksit.',
        hint: 'Bandingkan kedudukan aluminium dengan karbon, kemudian namakan kaedah alternatif menggunakan elektrik.',
        explanation:
          'Jawapan mesti menyatakan kedudukan aluminium lebih tinggi daripada karbon dan menamakan elektrolisis sebagai kaedah yang betul.',
      },
    ],
  },
  {
    id: 'f3-5',
    form: 3,
    number: 5,
    title: 'Termokimia',
    titleEn: 'Thermochemistry',
    theme: 'Tema 2: Sains Kimia',
    summary:
      'Membezakan tindak balas eksotermik dan endotermik berdasarkan perubahan suhu persekitaran, gambar rajah aras tenaga, serta aplikasi pek panas dan pek sejuk dalam kehidupan harian.',
    bigIdea:
      'Semua tindak balas kimia melibatkan pemecahan ikatan (menyerap haba) dan pembentukan ikatan (membebaskan haba); baki perbezaannya menentukan sama ada persekitaran menjadi panas atau sejuk.',
    analogyHook:
      'Eksotermik seperti unggun api di tapak perkhemahan yang memancarkan haba ke luar membuatkan badan anda panas; endotermik pula seperti beg ais segera yang menyedut haba dari buku lali terseliuh membuatkan persekitaran berasa sejuk.',
    labId: 'thermo-lab',
    visualDiagram: {
      type: 'compare',
      title: 'Perbandingan Eksotermik vs Endotermik',
      titleEn: 'Exothermic vs Endothermic Comparison',
      subtitle: 'Klik setiap kad untuk melihat aliran haba, bacaan termometer, dan contoh aplikasi',
      nodes: [
        {
          id: 'f3-5-n1',
          label: 'Eksotermik: Haba Keluar',
          labelEn: 'Exothermic: Heat Released',
          role: 'Membebaskan haba ke persekitaran',
          detail:
            'Tenaga kimia bahan tindak balas bertukar kepada haba dan dibebaskan ke persekitaran. Kandungan tenaga hasil tindak balas lebih rendah daripada bahan tindak balas.',
          example: 'Suhu larutan meningkat pada termometer dan bekas berasa panas apabila disentuh.',
          accent: 'danger',
        },
        {
          id: 'f3-5-n2',
          label: 'Contoh & Aplikasi Eksotermik',
          labelEn: 'Exothermic Examples & Uses',
          role: 'Pembakaran, peneutralan, pek panas',
          detail:
            'Meliputi pembakaran bahan api, respirasi, peneutralan asid-alkali, pelarutan natrium hidroksida dalam air, dan pek panas segera (serbuk besi + oksigen / kalsium klorida).',
          example: 'Pek pemanas makanan segera atau pek panas sakit belakang.',
          accent: 'gold',
        },
        {
          id: 'f3-5-n3',
          label: 'Endotermik: Haba Masuk',
          labelEn: 'Endothermic: Heat Absorbed',
          role: 'Menyerap haba dari persekitaran',
          detail:
            'Tenaga haba diserap daripada larutan dan persekitaran ke dalam sistem tindak balas. Kandungan tenaga hasil tindak balas lebih tinggi daripada bahan tindak balas.',
          example: 'Suhu larutan menurun pada termometer dan bekas berasa sejuk apabila disentuh.',
          accent: 'primary',
        },
        {
          id: 'f3-5-n4',
          label: 'Contoh & Aplikasi Endotermik',
          labelEn: 'Endothermic Examples & Uses',
          role: 'Fotosintesis, penguraian terma, pek sejuk',
          detail:
            'Meliputi fotosintesis, penguraian terma kalsium karbonat, melarutkan garam ammonium nitrat atau ammonium klorida dalam air, dan menggoreng telur.',
          example: 'Pek sejuk segera ahli sukan mengandungi ammonium nitrat dan air.',
          accent: 'f3',
        },
      ],
    },
    lessons: [
      {
        id: 'f3-5-l1',
        title: 'Konsep Tindak Balas Eksotermik dan Endotermik',
        titleEn: 'Exothermic and Endothermic Reactions',
        analogy:
          'Ingat perkataan "EXit" untuk EKSOtermik (haba KELUAR ke persekitaran, jadi termometer rasa panas dan bacaan NAIK) dan "ENter" untuk ENDOtermik (haba MASUK ke bahan kimia, jadi air sekeliling kehilangan haba dan bacaan termometer TURUN).',
        points: [
          'Termokimia ialah kajian tentang perubahan tenaga haba semasa tindak balas kimia berlaku.',
          'Tindak balas eksotermik: tindak balas kimia yang membebaskan tenaga haba ke persekitaran, menyebabkan suhu persekitaran (bacaan termometer) meningkat.',
          'Tindak balas endotermik: tindak balas kimia yang menyerap tenaga haba daripada persekitaran, menyebabkan suhu persekitaran (bacaan termometer) menurun.',
          'Dalam eksperimen termokimia makmal, cawan polistirena sering digunakan menggantikan bikar kaca kerana polistirena ialah penebat haba yang baik untuk mengelakkan kehilangan/penyerapan haba ke udara luar.',
        ],
        keyTerms: [
          {
            bm: 'Tindak Balas Eksotermik',
            en: 'Exothermic Reaction',
            meaning: 'Tindak balas yang membebaskan haba ke persekitaran menyebabkan kenaikan suhu.',
          },
          {
            bm: 'Tindak Balas Endotermik',
            en: 'Endothermic Reaction',
            meaning: 'Tindak balas yang menyerap haba dari persekitaran menyebabkan penurunan suhu.',
          },
          {
            bm: 'Cawan Polistirena',
            en: 'Polystyrene Cup',
            meaning: 'Bekas penebat haba yang digunakan dalam makmal bagi mengurangkan pemindahan haba dengan udara persekitaran.',
          },
        ],
        examTip:
          'Sentiasa perhatikan suhu awal dan suhu akhir dalam jadual soalan KPS: jika suhu akhir > suhu awal -> eksotermik; jika suhu akhir < suhu awal -> endotermik.',
      },
      {
        id: 'f3-5-l2',
        title: 'Aras Tenaga dan Contoh dalam Kehidupan Harian',
        titleEn: 'Energy Levels and Everyday Examples',
        analogy:
          'Dalam eksotermik, bahan tindak balas bermula di tingkat atas tangga dan turun ke tingkat bawah sambil membaling keluar baki tenaga sebagai haba. Dalam endotermik, bahan bermula di tingkat bawah dan perlu menyerap haba untuk memanjat ke tingkat atas.',
        points: [
          'Eksotermik: Jumlah kandungan tenaga bahan tindak balas lebih tinggi daripada hasil tindak balas; lebihan tenaga dibebaskan sebagai haba.',
          'Endotermik: Jumlah kandungan tenaga bahan tindak balas lebih rendah daripada hasil tindak balas; tenaga haba diserap daripada persekitaran.',
          'Contoh eksotermik lazim: pembakaran bahan api, pengoksidaan (karat/respirasi), tindak balas peneutralan (asid + alkali), pelarutan natrium hidroksida (NaOH) atau kalsium klorida dalam air.',
          'Contoh endotermik lazim: fotosintesis, penguraian batu kapur oleh haba, tindak balas baking soda dengan asid sitrik, dan pelarutan garam ammonium (ammonium nitrat/ammonium klorida) dalam air.',
        ],
        keyTerms: [
          {
            bm: 'Gambar Rajah Aras Tenaga',
            en: 'Energy Level Diagram',
            meaning: 'Graf yang membandingkan kandungan tenaga antara bahan tindak balas dengan hasil tindak balas.',
          },
          {
            bm: 'Peneutralan',
            en: 'Neutralisation',
            meaning: 'Tindak balas antara asid dan alkali menghasilkan garam dan air yang sentiasa bersifat eksotermik.',
          },
        ],
        examTip:
          'Hafal dua bahan garam popular UASA: Natrium hidroksida (NaOH) + air -> EKSOtermik (panas); Ammonium klorida/nitrat (NH4Cl/NH4NO3) + air -> ENDOtermik (sejuk).',
      },
      {
        id: 'f3-5-l3',
        title: 'Aplikasi Pek Panas dan Pek Sejuk Segera',
        titleEn: 'Applications of Instant Hot and Cold Packs',
        analogy:
          'Pek panas dan pek sejuk segera di padang bola sepak umpama "makmal mini termokimia dalam beg plastik": memicit pek memecahkan kantung air di dalamnya supaya bahan kimia terus bertindak balas tanpa perlu dapur atau peti sejuk.',
        points: [
          'Pek panas segera mengandungi bahan eksotermik seperti kalsium klorida kontang (atau magnesium sulfat) dan satu beg air nipis. Apabila dipicit, beg air pecah dan pelarutan berlaku sambil membebaskan haba untuk melegakan kekejangan otot.',
          'Pek pemanas makanan tanpa api (MRE) pula menggunakan tindak balas kalsium oksida dengan air atau serbuk magnesium dengan air garam.',
          'Pek sejuk segera mengandungi ammonium nitrat (atau kalium nitrat) dan beg air. Apabila dipicit, garam melarut dan menyerap haba daripada anggota badan yang bengkak atau terseliuh.',
          'Penggunaan pek kimia ini membantu rawatan kecemasan pantas di kawasan terpencil dan mengurangkan kesakitan serta bengkak dengan segera.',
        ],
        keyTerms: [
          {
            bm: 'Pek Panas Segera',
            en: 'Instant Hot Pack',
            meaning: 'Alat rawatan atau pemanas mudah alih yang menggunakan tindak balas eksotermik untuk menghasilkan haba.',
          },
          {
            bm: 'Pek Sejuk Segera',
            en: 'Instant Cold Pack',
            meaning: 'Alat pertolongan cemas yang menggunakan tindak balas endotermik untuk menyejukkan kecederaan.',
          },
        ],
        examTip:
          'Untuk soalan reka bentuk KBAT (membuat pek sejuk/panas buatan sendiri), pilih cawan/beg plastik bertutup rapat dan nyatakan garam yang betul: ammonium nitrat (sejuk) atau kalsium klorida/natrium hidroksida (panas).',
      },
    ],
    examTraps: [
      {
        trap: 'Beranggapan tindak balas endotermik menghasilkan "suhu panas" kerana menyerap haba.',
        fix: 'Terbalik! Apabila bahan menyerap haba daripada air dan tangan anda, air dan tangan kehilangan haba, maka termometer turun dan bekas terasa SEJUK.',
      },
      {
        trap: 'Menggunakan bikar kaca biasa tanpa penjelasan ralat kehilangan haba.',
        fix: 'Gunakan cawan polistirena atau balut bikar dengan kapas untuk mengurangkan kehilangan atau penyerapan haba ke persekitaran supaya bacaan suhu lebih tepat.',
      },
    ],
    mnemonics: [
      {
        title: 'Beza Ekso dan Endo',
        formula: 'EKSO = EXit (Haba Keluar -> Panas); ENDO = ENter (Haba Masuk -> Sejuk)',
        meaning:
          'Jika haba keluar ke termometer, suhu naik (Ekso). Jika haba masuk ke bahan kimia, suhu air turun (Endo).',
      },
    ],
    questions: [
      {
        id: 'f3-5-q1',
        tier: 1,
        uasaSection: 'A',
        prompt: 'Proses manakah yang merupakan tindak balas endotermik?',
        promptEn: 'Which process is an endothermic reaction?',
        options: [
          'Pembakaran gas memasak',
          'Peneutralan antara asid hidroklorik dengan natrium hidroksida',
          'Melarutkan pepejal ammonium klorida dalam air',
          'Respirasi sel dalam otot manusia',
        ],
        correctIndex: 2,
        hint: 'Cari tindak balas yang menyerap haba dan menyebabkan larutan menjadi sejuk.',
        explanation:
          'Pelarutan ammonium klorida menyerap haba daripada air menyebabkan suhu larutan menurun. Pembakaran, peneutralan, dan respirasi semuanya membebaskan haba (eksotermik).',
      },
      {
        id: 'f3-5-q2',
        tier: 1,
        uasaSection: 'A',
        prompt:
          'Mengapakah cawan polistirena lebih sesuai digunakan berbanding bikar kaca dalam eksperimen menentukan perubahan haba tindak balas?',
        promptEn:
          'Why is a polystyrene cup more suitable than a glass beaker in an experiment to determine the heat change of a reaction?',
        options: [
          'Polistirena merupakan konduktor haba yang baik',
          'Polistirena bertindak balas lebih cepat dengan asid',
          'Polistirena ialah penebat haba yang mengurangkan pemindahan haba ke persekitaran',
          'Polistirena menjadikan suhu tindak balas dua kali ganda lebih tinggi',
        ],
        correctIndex: 2,
        hint: 'Kita mahu semua haba kekal di dalam larutan supaya bacaan termometer tepat.',
        explanation:
          'Polistirena merupakan penebat haba yang baik, jadi ia menghalang haba daripada terlepas ke udara atau diserap dari luar semasa bacaan diambil.',
      },
      {
        id: 'f3-5-q3',
        tier: 2,
        uasaSection: 'B',
        prompt:
          'Jadual eksperimen menunjukkan apabila 5 g serbuk X ditambah ke dalam 50 cm3 air bersuhu 28 C, suhu tertinggi yang dicatat ialah 39 C. Apabila serbuk Y ditambah ke dalam air bersuhu 28 C, suhu terendah yang dicatat ialah 21 C. Apakah jenis tindak balas bagi X dan Y?',
        promptEn:
          'An experiment table shows when 5 g of powder X is added to 50 cm3 of water at 28 C, the highest temperature recorded is 39 C. When powder Y is added to water at 28 C, the lowest temperature is 21 C. What are the reaction types for X and Y?',
        options: [
          'X ialah endotermik; Y ialah eksotermik',
          'X ialah eksotermik; Y ialah endotermik',
          'Kedua-dua X dan Y ialah eksotermik',
          'Kedua-dua X dan Y ialah endotermik',
        ],
        correctIndex: 1,
        hint: 'Kenaikan suhu daripada 28 C ke 39 C bermaksud haba dibebaskan ke air.',
        explanation:
          'Suhu larutan X meningkat (+11 C), membuktikan haba dibebaskan (eksotermik). Suhu larutan Y menurun (-7 C), membuktikan haba diserap (endotermik).',
      },
      {
        id: 'f3-5-q4',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Seorang pemain badminton terseliuh buku lali semasa pertandingan. Jurulatih mengambil satu pek pertolongan cemas yang mengandungi dua kantung berasingan di dalamnya, lalu memicit pek tersebut sehingga menjadi sangat sejuk. Apakah pasangan bahan yang paling mungkin berada di dalam pek itu?',
        promptEn:
          'A badminton player sprained his ankle during a match. The coach took a first-aid pack containing two separate pouches inside and squeezed it until it turned very cold. Which pair of substances is most likely inside the pack?',
        options: [
          'Natrium hidroksida dan air',
          'Kalsium klorida kontang dan air',
          'Ammonium nitrat dan air',
          'Asid hidroklorik dan larutan natrium hidroksida',
        ],
        correctIndex: 2,
        hint: 'Pek sejuk segera memerlukan pelarutan garam yang menyerap haba secara endotermik.',
        explanation:
          'Ammonium nitrat yang melarut dalam air mengalami tindak balas endotermik yang menyerap haba dengan banyak daripada anggota badan yang terseliuh.',
      },
      {
        id: 'f3-5-q5',
        tier: 3,
        uasaSection: 'C',
        prompt:
          'Bandingkan kandungan tenaga bahan tindak balas dan hasil tindak balas bagi satu tindak balas eksotermik, dan jelaskan mengapa perubahan suhu tersebut berlaku apabila diukur dengan termometer.',
        promptEn:
          'Compare the energy content of reactants and products for an exothermic reaction, and explain why the temperature change occurs when measured with a thermometer.',
        keywords: [
          'bahan tindak balas lebih tinggi/hasil lebih rendah',
          'membebaskan haba/tenaga haba dibebaskan',
          'suhu meningkat/naik',
        ],
        modelAnswer:
          'Bagi tindak balas eksotermik, jumlah kandungan tenaga bahan tindak balas adalah lebih tinggi daripada hasil tindak balas. Lebihan tenaga tersebut dibebaskan sebagai tenaga haba ke persekitaran (larutan), menyebabkan bacaan suhu pada termometer meningkat.',
        hint: 'Nyatakan aras tenaga bahan vs hasil tindak balas, arah haba, dan kesannya pada bacaan termometer.',
        explanation:
          'Skema pemarkahan memerlukan perbandingan aras tenaga (bahan > hasil) dan kaitan pembebasan haba kepada kenaikan suhu termometer.',
      },
    ],
  },
];

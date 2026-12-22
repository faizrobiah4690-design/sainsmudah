import type { FormLevel } from '../types/science';

export interface FormulaVariable {
  key: string;
  symbol: string;
  name: string;
  nameEn: string;
  unit: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
}

export interface ScienceFormula {
  id: string;
  form: FormLevel;
  chapterRef: string;
  title: string;
  titleEn: string;
  equation: string;
  resultSymbol: string;
  resultName: string;
  resultUnit: string;
  variables: FormulaVariable[];
  compute: (values: Record<string, number>) => number;
  workedExample: string;
  examTip: string;
}

export const FORMULA_BANK: ScienceFormula[] = [
  {
    id: 'density',
    form: 1,
    chapterRef: 'T1 Bab 1',
    title: 'Ketumpatan',
    titleEn: 'Density',
    equation: 'ρ = m / V',
    resultSymbol: 'ρ',
    resultName: 'Ketumpatan',
    resultUnit: 'g/cm³',
    variables: [
      {
        key: 'm',
        symbol: 'm',
        name: 'Jisim',
        nameEn: 'Mass',
        unit: 'g',
        defaultValue: 270,
        min: 1,
        max: 2000,
        step: 1,
      },
      {
        key: 'V',
        symbol: 'V',
        name: 'Isi padu',
        nameEn: 'Volume',
        unit: 'cm³',
        defaultValue: 100,
        min: 1,
        max: 1000,
        step: 1,
      },
    ],
    compute: (v) => (v.V > 0 ? v.m / v.V : 0),
    workedExample:
      'Bongkah aluminium berjisim 270 g dengan isi padu 100 cm³ mempunyai ketumpatan ρ = 270 / 100 = 2.7 g/cm³. Ia tenggelam dalam air (1.0 g/cm³).',
    examTip:
      'Sentiasa pastikan unit sepadan: g dengan cm³ menghasilkan g/cm³, manakala kg dengan m³ menghasilkan kg/m³.',
  },
  {
    id: 'speed',
    form: 1,
    chapterRef: 'T1 Asas Pengukuran',
    title: 'Laju',
    titleEn: 'Speed',
    equation: 'v = d / t',
    resultSymbol: 'v',
    resultName: 'Laju',
    resultUnit: 'm/s',
    variables: [
      {
        key: 'd',
        symbol: 'd',
        name: 'Jarak',
        nameEn: 'Distance',
        unit: 'm',
        defaultValue: 100,
        min: 1,
        max: 5000,
        step: 5,
      },
      {
        key: 't',
        symbol: 't',
        name: 'Masa',
        nameEn: 'Time',
        unit: 's',
        defaultValue: 20,
        min: 1,
        max: 600,
        step: 1,
      },
    ],
    compute: (v) => (v.t > 0 ? v.d / v.t : 0),
    workedExample:
      'Pelari menamatkan larian 100 m dalam masa 20 s. Lajunya ialah v = 100 / 20 = 5 m/s.',
    examTip:
      'Jika soalan beri masa dalam minit, tukarkan kepada saat (darab 60) terlebih dahulu jika jawapan mahu m/s.',
  },
  {
    id: 'ohms-law',
    form: 2,
    chapterRef: 'T2 Bab 7',
    title: 'Hukum Ohm (Voltan)',
    titleEn: "Ohm's Law (Voltage)",
    equation: 'V = I × R',
    resultSymbol: 'V',
    resultName: 'Voltan',
    resultUnit: 'V',
    variables: [
      {
        key: 'I',
        symbol: 'I',
        name: 'Arus elektrik',
        nameEn: 'Current',
        unit: 'A',
        defaultValue: 2,
        min: 0.1,
        max: 20,
        step: 0.1,
      },
      {
        key: 'R',
        symbol: 'R',
        name: 'Rintangan',
        nameEn: 'Resistance',
        unit: 'Ω',
        defaultValue: 6,
        min: 0.5,
        max: 100,
        step: 0.5,
      },
    ],
    compute: (v) => v.I * v.R,
    workedExample:
      'Arus 2 A mengalir melalui perintang 6 Ω. Voltan yang merentasi perintang ialah V = 2 × 6 = 12 V.',
    examTip:
      'Gunakan segi tiga V di atas, I dan R di bawah. Untuk mencari arus I, tutup I dan bahagikan V dengan R.',
  },
  {
    id: 'electrical-power',
    form: 3,
    chapterRef: 'T3 Bab 6',
    title: 'Kuasa Elektrik',
    titleEn: 'Electrical Power',
    equation: 'P = V × I',
    resultSymbol: 'P',
    resultName: 'Kuasa Elektrik',
    resultUnit: 'W',
    variables: [
      {
        key: 'V',
        symbol: 'V',
        name: 'Voltan',
        nameEn: 'Voltage',
        unit: 'V',
        defaultValue: 240,
        min: 1,
        max: 250,
        step: 1,
      },
      {
        key: 'I',
        symbol: 'I',
        name: 'Arus elektrik',
        nameEn: 'Current',
        unit: 'A',
        defaultValue: 5,
        min: 0.1,
        max: 20,
        step: 0.1,
      },
    ],
    compute: (v) => v.V * v.I,
    workedExample:
      'Cerek elektrik menggunakan voltan 240 V dan arus 5 A. Kuasanya ialah P = 240 × 5 = 1200 W (1.2 kW).',
    examTip:
      'Untuk memilih nilai fius yang sesuai, cari I = P / V dahulu, kemudian pilih fius yang sedikit lebih tinggi daripada arus kerja.',
  },
  {
    id: 'electrical-energy',
    form: 3,
    chapterRef: 'T3 Bab 6',
    title: 'Tenaga Elektrik',
    titleEn: 'Electrical Energy',
    equation: 'E = P × t',
    resultSymbol: 'E',
    resultName: 'Tenaga Elektrik',
    resultUnit: 'J',
    variables: [
      {
        key: 'P',
        symbol: 'P',
        name: 'Kuasa',
        nameEn: 'Power',
        unit: 'W',
        defaultValue: 1000,
        min: 10,
        max: 5000,
        step: 10,
      },
      {
        key: 't',
        symbol: 't',
        name: 'Masa',
        nameEn: 'Time',
        unit: 's',
        defaultValue: 60,
        min: 1,
        max: 3600,
        step: 5,
      },
    ],
    compute: (v) => v.P * v.t,
    workedExample:
      'Seterika 1000 W dihidupkan selama 60 s. Tenaga digunakan ialah E = 1000 × 60 = 60 000 J (60 kJ).',
    examTip:
      'Unit Joule (J) wajib guna kuasa dalam Watt (W) dan masa dalam saat (s). Jangan guna minit terus.',
  },
  {
    id: 'tnb-cost',
    form: 3,
    chapterRef: 'T3 Bab 6',
    title: 'Kos Tenaga Elektrik (TNB)',
    titleEn: 'Electrical Energy Cost',
    equation: 'Kos = (P_kW × t_jam) × Kadar',
    resultSymbol: 'Kos',
    resultName: 'Jumlah Kos',
    resultUnit: 'RM',
    variables: [
      {
        key: 'P',
        symbol: 'P',
        name: 'Kuasa alat',
        nameEn: 'Appliance Power',
        unit: 'kW',
        defaultValue: 2,
        min: 0.1,
        max: 10,
        step: 0.1,
      },
      {
        key: 't',
        symbol: 't',
        name: 'Tempoh guna',
        nameEn: 'Duration',
        unit: 'jam',
        defaultValue: 5,
        min: 0.5,
        max: 24,
        step: 0.5,
      },
      {
        key: 'rate',
        symbol: 'Kadar',
        name: 'Tarif seunit',
        nameEn: 'Tariff per kWh',
        unit: 'RM/kWj',
        defaultValue: 0.22,
        min: 0.1,
        max: 1.0,
        step: 0.01,
      },
    ],
    compute: (v) => v.P * v.t * v.rate,
    workedExample:
      'Pendingin hawa 2 kW digunakan selama 5 jam pada kadar RM0.22/kWj. Tenaga = 10 kWj, Kos = 10 × 0.22 = RM2.20.',
    examTip:
      'Jika kuasa diberi dalam Watt (contoh 1500 W), bahagi 1000 dahulu untuk menjadi 1.5 kW sebelum darab jam.',
  },
  {
    id: 'work-done',
    form: 3,
    chapterRef: 'T3 Bab 7',
    title: 'Kerja',
    titleEn: 'Work Done',
    equation: 'W = F × s',
    resultSymbol: 'W',
    resultName: 'Kerja',
    resultUnit: 'J',
    variables: [
      {
        key: 'F',
        symbol: 'F',
        name: 'Daya',
        nameEn: 'Force',
        unit: 'N',
        defaultValue: 50,
        min: 1,
        max: 1000,
        step: 1,
      },
      {
        key: 's',
        symbol: 's',
        name: 'Sesaran arah daya',
        nameEn: 'Displacement',
        unit: 'm',
        defaultValue: 4,
        min: 0.5,
        max: 100,
        step: 0.5,
      },
    ],
    compute: (v) => v.F * v.s,
    workedExample:
      'Ali menolak kotak dengan daya 50 N sejauh 4 m. Kerja yang dilakukan ialah W = 50 × 4 = 200 J.',
    examTip:
      'Jika daya dikenakan tetapi objek tidak bergerak (s = 0), tiada kerja dilakukan (W = 0 J). Jika mengangkat beban, F = berat (mg).',
  },
  {
    id: 'mechanical-power',
    form: 3,
    chapterRef: 'T3 Bab 7',
    title: 'Kuasa Mekanikal',
    titleEn: 'Mechanical Power',
    equation: 'P = W / t',
    resultSymbol: 'P',
    resultName: 'Kuasa',
    resultUnit: 'W',
    variables: [
      {
        key: 'W',
        symbol: 'W',
        name: 'Kerja dilakukan',
        nameEn: 'Work Done',
        unit: 'J',
        defaultValue: 600,
        min: 10,
        max: 10000,
        step: 10,
      },
      {
        key: 't',
        symbol: 't',
        name: 'Masa diambil',
        nameEn: 'Time Taken',
        unit: 's',
        defaultValue: 12,
        min: 1,
        max: 300,
        step: 1,
      },
    ],
    compute: (v) => (v.t > 0 ? v.W / v.t : 0),
    workedExample:
      'Motor melakukan 600 J kerja dalam masa 12 s. Kuasanya ialah P = 600 / 12 = 50 W.',
    examTip:
      'Kerja yang sama dalam masa lebih singkat bermakna kuasa lebih besar.',
  },
  {
    id: 'gravitational-pe',
    form: 3,
    chapterRef: 'T3 Bab 7',
    title: 'Tenaga Keupayaan Graviti',
    titleEn: 'Gravitational Potential Energy',
    equation: 'Ep = m × g × h',
    resultSymbol: 'Ep',
    resultName: 'Tenaga Keupayaan Graviti',
    resultUnit: 'J',
    variables: [
      {
        key: 'm',
        symbol: 'm',
        name: 'Jisim',
        nameEn: 'Mass',
        unit: 'kg',
        defaultValue: 2,
        min: 0.5,
        max: 200,
        step: 0.5,
      },
      {
        key: 'g',
        symbol: 'g',
        name: 'Pecutan graviti',
        nameEn: 'Gravitational acceleration',
        unit: 'm/s²',
        defaultValue: 10,
        min: 9.8,
        max: 10,
        step: 0.2,
      },
      {
        key: 'h',
        symbol: 'h',
        name: 'Ketinggian menegak',
        nameEn: 'Vertical height',
        unit: 'm',
        defaultValue: 5,
        min: 0.5,
        max: 100,
        step: 0.5,
      },
    ],
    compute: (v) => v.m * v.g * v.h,
    workedExample:
      'Buah kelapa 2 kg berada pada ketinggian 5 m (g = 10 m/s²). Ep = 2 × 10 × 5 = 100 J.',
    examTip:
      'Pastikan jisim m dalam kg (bukan gram) dan h ialah tinggi menegak dari aras rujukan.',
  },
  {
    id: 'kinetic-energy',
    form: 3,
    chapterRef: 'T3 Bab 7',
    title: 'Tenaga Kinetik',
    titleEn: 'Kinetic Energy',
    equation: 'Ek = 1/2 × m × v²',
    resultSymbol: 'Ek',
    resultName: 'Tenaga Kinetik',
    resultUnit: 'J',
    variables: [
      {
        key: 'm',
        symbol: 'm',
        name: 'Jisim',
        nameEn: 'Mass',
        unit: 'kg',
        defaultValue: 4,
        min: 0.5,
        max: 1000,
        step: 0.5,
      },
      {
        key: 'v',
        symbol: 'v',
        name: 'Halaju / Laju',
        nameEn: 'Velocity / Speed',
        unit: 'm/s',
        defaultValue: 3,
        min: 0,
        max: 50,
        step: 0.5,
      },
    ],
    compute: (v) => 0.5 * v.m * v.v * v.v,
    workedExample:
      'Troli 4 kg bergerak dengan laju 3 m/s. Ek = 0.5 × 4 × 3² = 0.5 × 4 × 9 = 18 J.',
    examTip:
      'Kesilapan paling kerap: pelajar lupa mengkuasaduakan v (v²) dan lupa mendarab 1/2!',
  },
  {
    id: 'moment-of-force',
    form: 2,
    chapterRef: 'T2 Bab 8',
    title: 'Momen Daya (Tuas)',
    titleEn: 'Moment of Force',
    equation: 'M = F × d',
    resultSymbol: 'M',
    resultName: 'Momen Daya',
    resultUnit: 'N m',
    variables: [
      {
        key: 'F',
        symbol: 'F',
        name: 'Daya',
        nameEn: 'Force',
        unit: 'N',
        defaultValue: 25,
        min: 1,
        max: 500,
        step: 1,
      },
      {
        key: 'd',
        symbol: 'd',
        name: 'Jarak serenjang dari fulkrum',
        nameEn: 'Perpendicular distance',
        unit: 'm',
        defaultValue: 0.4,
        min: 0.05,
        max: 5,
        step: 0.05,
      },
    ],
    compute: (v) => v.F * v.d,
    workedExample:
      'Sepana sepanjang 0.4 m ditarik dengan daya 25 N. Momen daya = 25 × 0.4 = 10 N m.',
    examTip:
      'Dalam pengiraan tuas seimbang: Beban × Jarak beban = Daya × Jarak daya. Jarak cm boleh terus guna jika kedua-dua belah dalam cm, tetapi momen daya unit rasmi ialah N m.',
  },
  {
    id: 'pressure',
    form: 2,
    chapterRef: 'T2 Bab 8',
    title: 'Tekanan',
    titleEn: 'Pressure',
    equation: 'P = F / A',
    resultSymbol: 'P',
    resultName: 'Tekanan',
    resultUnit: 'N/m² (Pa)',
    variables: [
      {
        key: 'F',
        symbol: 'F',
        name: 'Daya',
        nameEn: 'Force',
        unit: 'N',
        defaultValue: 120,
        min: 1,
        max: 2000,
        step: 5,
      },
      {
        key: 'A',
        symbol: 'A',
        name: 'Luas permukaan',
        nameEn: 'Surface area',
        unit: 'm²',
        defaultValue: 0.2,
        min: 0.01,
        max: 5,
        step: 0.01,
      },
    ],
    compute: (v) => (v.A > 0 ? v.F / v.A : 0),
    workedExample:
      'Kotak seberat 120 N terletak atas tapak seluas 0.2 m². Tekanan = 120 / 0.2 = 600 N/m² (600 Pa).',
    examTip:
      'Luas permukaan lebih kecil menghasilkan tekanan lebih tinggi (contoh: mata pisau tajam atau paku).',
  },
  {
    id: 'transformer',
    form: 3,
    chapterRef: 'T3 Bab 6',
    title: 'Persamaan Transformer (Voltan Sekunder)',
    titleEn: 'Transformer Equation',
    equation: 'Vs = Vp × (Ns / Np)',
    resultSymbol: 'Vs',
    resultName: 'Voltan Sekunder',
    resultUnit: 'V',
    variables: [
      {
        key: 'Vp',
        symbol: 'Vp',
        name: 'Voltan primer',
        nameEn: 'Primary voltage',
        unit: 'V',
        defaultValue: 240,
        min: 10,
        max: 500,
        step: 10,
      },
      {
        key: 'Np',
        symbol: 'Np',
        name: 'Bilangan lilitan primer',
        nameEn: 'Primary turns',
        unit: 'lilitan',
        defaultValue: 1000,
        min: 50,
        max: 5000,
        step: 50,
      },
      {
        key: 'Ns',
        symbol: 'Ns',
        name: 'Bilangan lilitan sekunder',
        nameEn: 'Secondary turns',
        unit: 'lilitan',
        defaultValue: 100,
        min: 10,
        max: 5000,
        step: 10,
      },
    ],
    compute: (v) => (v.Np > 0 ? (v.Vp * v.Ns) / v.Np : 0),
    workedExample:
      'Pengecas telefon ada Vp = 240 V, Np = 1000 dan Ns = 100. Maka Vs = 240 × (100/1000) = 24 V (transformer injak turun).',
    examTip:
      'Jika Ns > Np, ia adalah transformer injak naik (Vs > Vp). Jika Ns < Np, ia adalah transformer injak turun (Vs < Vp).',
  },
];

export interface KpsScenario {
  id: string;
  form: FormLevel;
  title: string;
  titleEn: string;
  scenario: string;
  aim: string;
  pm: string;
  pb: string;
  pd: string;
  pmOptions: string[];
  pbOptions: string[];
  pdOptions: string[];
  hypothesis: string;
  inference: string;
}

export const KPS_SCENARIOS: KpsScenario[] = [
  {
    id: 'kps-pendulum',
    form: 1,
    title: 'Bandul Ringkas & Masa Ayunan',
    titleEn: 'Simple Pendulum & Oscillation Time',
    scenario:
      'Seorang murid menguji tali bandul berbeza panjang (20 cm, 40 cm, 60 cm) dengan jisim ladung 50 g yang sama dan sudut ayunan 10° untuk mengukur masa bagi 10 ayunan lengkap.',
    aim: 'Mengkaji hubungan antara panjang bandul dengan masa 10 ayunan lengkap.',
    pm: 'Panjang tali bandul',
    pb: 'Masa bagi 10 ayunan lengkap',
    pd: 'Jisim ladung bandul dan sudut ayunan',
    pmOptions: [
      'Panjang tali bandul',
      'Masa bagi 10 ayunan lengkap',
      'Jisim ladung bandul',
    ],
    pbOptions: [
      'Masa bagi 10 ayunan lengkap',
      'Panjang tali bandul',
      'Sudut ayunan bandul',
    ],
    pdOptions: [
      'Jisim ladung bandul dan sudut ayunan',
      'Panjang tali bandul',
      'Tempoh masa 10 ayunan',
    ],
    hypothesis:
      'Semakin panjang tali bandul, semakin lama masa yang diambil untuk 10 ayunan lengkap.',
    inference:
      'Bandul dengan tali yang lebih panjang mengambil masa ayunan lebih lama kerana jarak lengkok ayunan lebih besar.',
  },
  {
    id: 'kps-rusting',
    form: 1,
    title: 'Syarat Pengaratan Paku Besi',
    titleEn: 'Conditions for Iron Nail Rusting',
    scenario:
      'Tiga tabung uji diisi paku besi yang sama saiz: Tabung A (air paip + udara), Tabung B (air didih + lapisan minyak), Tabung C (kalsium klorida kontang + udara kering). Selepas 3 hari, keadaan paku diperhatikan.',
    aim: 'Mengkaji keperluan air dan oksigen untuk pengaratan besi.',
    pm: 'Kehadiran air dan oksigen (keadaan dalam tabung uji)',
    pb: 'Keadaan paku besi (berkarat atau tidak berkarat)',
    pd: 'Jenis dan saiz paku besi serta tempoh eksperimen',
    pmOptions: [
      'Kehadiran air dan oksigen (keadaan dalam tabung uji)',
      'Warna paku besi selepas eksperimen',
      'Saiz paku besi yang digunakan',
    ],
    pbOptions: [
      'Keadaan paku besi (berkarat atau tidak berkarat)',
      'Isi padu lapisan minyak',
      'Tempoh eksperimen selama 3 hari',
    ],
    pdOptions: [
      'Jenis dan saiz paku besi serta tempoh eksperimen',
      'Kehadiran air dalam tabung uji',
      'Kejadian pengaratan pada paku',
    ],
    hypothesis:
      'Paku besi hanya berkarat apabila kedua-dua air dan oksigen hadir bersama.',
    inference:
      'Paku dalam Tabung A berkarat kerana terdedah kepada air dan oksigen, manakala Tabung B ketiadaan oksigen dan Tabung C ketiadaan air.',
  },
  {
    id: 'kps-photosynthesis',
    form: 1,
    title: 'Keamatan Cahaya & Kadar Fotosintesis',
    titleEn: 'Light Intensity & Rate of Photosynthesis',
    scenario:
      'Tumbuhan akuatik Hydrilla diletakkan di dalam bikar berisi larutan natrium hidrogen karbonat 1% pada jarak berbeza dari lampu (10 cm, 20 cm, 30 cm). Bilangan gelembung gas yang terbebas dalam 1 minit dikira.',
    aim: 'Mengkaji kesan keamatan cahaya terhadap kadar fotosintesis.',
    pm: 'Jarak lampu dari tumbuhan Hydrilla (keamatan cahaya)',
    pb: 'Bilangan gelembung gas terbebas dalam 1 minit',
    pd: 'Jenis tumbuhan, kepekatan larutan, dan masa 1 minit',
    pmOptions: [
      'Jarak lampu dari tumbuhan Hydrilla (keamatan cahaya)',
      'Bilangan gelembung gas oksigen',
      'Jenis tumbuhan akuatik',
    ],
    pbOptions: [
      'Bilangan gelembung gas terbebas dalam 1 minit',
      'Jarak antara lampu dan bikar',
      'Isi padu air di dalam bikar',
    ],
    pdOptions: [
      'Jenis tumbuhan, kepekatan larutan, dan masa 1 minit',
      'Keamatan cahaya dari lampu',
      'Bilangan gelembung udara terhasil',
    ],
    hypothesis:
      'Semakin tinggi keamatan cahaya (semakin dekat lampu), semakin tinggi kadar fotosintesis.',
    inference:
      'Lebih banyak gelembung oksigen terbebas apabila lampu lebih dekat kerana tumbuhan menerima lebih banyak tenaga cahaya untuk fotosintesis.',
  },
  {
    id: 'kps-evaporation',
    form: 2,
    title: 'Luas Permukaan & Kadar Penyejatan Air',
    titleEn: 'Surface Area & Rate of Evaporation',
    scenario:
      'Tiga bekas berbeza diameter (piring lebar, bikar sederhana, silinder penyukat sempit) diisi 50 ml air suling dan diletakkan di bawah kipas selama 2 jam. Isi padu air yang tinggal disukat.',
    aim: 'Mengkaji hubungan antara luas permukaan terdedah dengan kadar penyejatan air.',
    pm: 'Luas permukaan bekas yang terdedah',
    pb: 'Isi padu air yang tersejat selepas 2 jam',
    pd: 'Isi padu awal air, suhu bilik, dan kelajuan angin',
    pmOptions: [
      'Luas permukaan bekas yang terdedah',
      'Isi padu air yang tinggal',
      'Suhu persekitaran bilik',
    ],
    pbOptions: [
      'Isi padu air yang tersejat selepas 2 jam',
      'Bentuk dan saiz piring',
      'Isi padu awal air 50 ml',
    ],
    pdOptions: [
      'Isi padu awal air, suhu bilik, dan kelajuan angin',
      'Luas permukaan air yang terdedah',
      'Jumlah air yang hilang',
    ],
    hypothesis:
      'Semakin besar luas permukaan terdedah, semakin cepat kadar penyejatan air.',
    inference:
      'Air dalam piring lebar paling banyak berkurang kerana lebih banyak molekul air di permukaan dapat terlepas ke udara serentak.',
  },
  {
    id: 'kps-ohm',
    form: 2,
    title: 'Voltan & Arus dalam Litar (Hukum Ohm)',
    titleEn: 'Voltage & Current in a Circuit',
    scenario:
      'Litar dibina dengan seutas dawai nikrom sepanjang 20 cm, ammeter, voltmeter, dan bilangan sel kering yang ditambah dari 1 hingga 4 biji. Bacaan voltmeter dan ammeter direkodkan.',
    aim: 'Mengkaji hubungan antara voltan dengan arus elektrik bagi suatu konduktor.',
    pm: 'Bilangan sel kering / Voltan (V)',
    pb: 'Bacaan ammeter / Arus elektrik (I)',
    pd: 'Panjang dan jenis dawai nikrom serta suhu dawai',
    pmOptions: [
      'Bilangan sel kering / Voltan (V)',
      'Bacaan ammeter (A)',
      'Jenis wayar penyambung',
    ],
    pbOptions: [
      'Bacaan ammeter / Arus elektrik (I)',
      'Bilangan sel kering digunakan',
      'Panjang dawai nikrom',
    ],
    pdOptions: [
      'Panjang dan jenis dawai nikrom serta suhu dawai',
      'Bacaan voltmeter dalam litar',
      'Nilai arus yang mengalir',
    ],
    hypothesis:
      'Semakin bertambah voltan merentasi konduktor, semakin bertambah arus elektrik yang mengalir.',
    inference:
      'Penambahan sel kering membekalkan lebih banyak daya gerak elektrik untuk menolak lebih banyak cas mengalir melalui dawai.',
  },
  {
    id: 'kps-friction',
    form: 2,
    title: 'Jenis Permukaan & Daya Geseran',
    titleEn: 'Type of Surface & Frictional Force',
    scenario:
      'Sebuah bongkah kayu berjisim 500 g ditarik menggunakan neraca spring di atas tiga permukaan berbeza: kaca licin, papan kayu, dan kertas pasir. Bacaan neraca spring apabila bongkah mula bergerak dicatat.',
    aim: 'Mengkaji kesan jenis permukaan terhadap magnitud daya geseran.',
    pm: 'Jenis permukaan (kekasaran permukaan)',
    pb: 'Bacaan neraca spring / Daya geseran',
    pd: 'Jisim bongkah kayu dan luas permukaan sentuhan',
    pmOptions: [
      'Jenis permukaan (kekasaran permukaan)',
      'Bacaan pada neraca spring',
      'Jisim bongkah kayu 500 g',
    ],
    pbOptions: [
      'Bacaan neraca spring / Daya geseran',
      'Jenis kertas pasir digunakan',
      'Berat bongkah kayu',
    ],
    pdOptions: [
      'Jisim bongkah kayu dan luas permukaan sentuhan',
      'Kekasaran permukaan lantai',
      'Daya tarikan minimum untuk bergerak',
    ],
    hypothesis:
      'Permukaan yang lebih kasar menghasilkan daya geseran yang lebih besar.',
    inference:
      'Bacaan neraca spring paling tinggi di atas kertas pasir kerana permukaan kasar mempunyai banyak bonjol mikro yang menghalang gelongsoran.',
  },
  {
    id: 'kps-respiration-exercise',
    form: 3,
    title: 'Aktiviti Cergas & Kadar Pernafasan',
    titleEn: 'Vigorous Activity & Breathing Rate',
    scenario:
      'Seorang murid mengukur bilangan tarikan nafas dalam 1 minit semasa berehat, berjalan santai selama 3 minit, dan berlari setempat selama 3 minit.',
    aim: 'Mengkaji kesan keamatan aktiviti fizikal terhadap kadar pernafasan manusia.',
    pm: 'Jenis / keamatan aktiviti fizikal',
    pb: 'Bilangan tarikan nafas dalam 1 minit (kadar pernafasan)',
    pd: 'Individu yang sama, tempoh aktiviti 3 minit, dan masa kiraan 1 minit',
    pmOptions: [
      'Jenis / keamatan aktiviti fizikal',
      'Kadar pernafasan murid',
      'Jantina dan umur murid',
    ],
    pbOptions: [
      'Bilangan tarikan nafas dalam 1 minit (kadar pernafasan)',
      'Tempoh berlari selama 3 minit',
      'Jenis aktiviti yang dijalankan',
    ],
    pdOptions: [
      'Individu yang sama, tempoh aktiviti 3 minit, dan masa kiraan 1 minit',
      'Keamatan aktiviti cergas',
      'Kadar denyutan nadi selepas rehat',
    ],
    hypothesis:
      'Semakin cergas aktiviti fizikal yang dilakukan, semakin tinggi kadar pernafasan.',
    inference:
      'Semasa berlari, sel otot menjalankan respirasi sel lebih pantas dan memerlukan lebih banyak oksigen serta menyingkirkan lebih banyak karbon dioksida.',
  },
  {
    id: 'kps-reactivity',
    form: 3,
    title: 'Kereaktifan Logam dengan Oksigen',
    titleEn: 'Reactivity of Metals with Oxygen',
    scenario:
      'Serbuk magnesium, zink, dan kuprum dipanaskan secara berasingan dalam aliran gas oksigen daripada hablur kalium manganat(VII). Kecerahan nyalaan atau baraan diperhatikan.',
    aim: 'Mengkaji perbezaan kereaktifan pelbagai logam terhadap oksigen.',
    pm: 'Jenis logam (magnesium, zink, kuprum)',
    pb: 'Kecerahan nyalaan / kecergasan tindak balas',
    pd: 'Kuantiti serbuk logam dan kuantiti kalium manganat(VII)',
    pmOptions: [
      'Jenis logam (magnesium, zink, kuprum)',
      'Warna nyalaan ketika terbakar',
      'Sumber gas oksigen',
    ],
    pbOptions: [
      'Kecerahan nyalaan / kecergasan tindak balas',
      'Jenis logam yang dipanaskan',
      'Jisim serbuk kalium manganat(VII)',
    ],
    pdOptions: [
      'Kuantiti serbuk logam dan kuantiti kalium manganat(VII)',
      'Jenis logam yang diuji',
      'Kecerahan nyalaan terhasil',
    ],
    hypothesis:
      'Logam berbeza mempunyai kereaktifan berbeza dengan oksigen; magnesium paling reaktif berbanding zink dan kuprum.',
    inference:
      'Magnesium terbakar dengan nyalaan putih terang manakala kuprum hanya berbara malap kerana kedudukan magnesium lebih tinggi dalam siri kereaktifan logam.',
  },
];

export interface DiagnosticQuestion {
  id: string;
  form: FormLevel;
  chapterId: string;
  prompt: string;
  promptEn: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'diag-f1-1',
    form: 1,
    chapterId: 'f1-1',
    prompt:
      'Sebuah kubus mempunyai jisim 40 g dan isi padu 50 cm³. Jika dimasukkan ke dalam air (ketumpatan 1.0 g/cm³), apakah yang berlaku?',
    promptEn:
      'A cube has a mass of 40 g and volume of 50 cm³. If placed in water (density 1.0 g/cm³), what happens?',
    options: [
      'Tenggelam kerana ketumpatannya 1.25 g/cm³',
      'Terapung kerana ketumpatannya 0.8 g/cm³',
      'Tenggelam kerana jisimnya melebihi 30 g',
      'Larut di dalam air',
    ],
    correctIndex: 1,
    explanation:
      'Ketumpatan = 40 g / 50 cm³ = 0.8 g/cm³. Oleh sebab 0.8 < 1.0 g/cm³, kubus lebih kurang tumpat daripada air dan akan terapung.',
  },
  {
    id: 'diag-f1-2',
    form: 1,
    chapterId: 'f1-2',
    prompt:
      'Struktur manakah yang terdapat dalam sel tumbuhan TETAPI tiada dalam sel haiwan?',
    promptEn:
      'Which structure is found in plant cells BUT absent in animal cells?',
    options: [
      'Nukleus dan sitoplasma',
      'Membran sel dan mitokondria',
      'Dinding sel dan kloroplas',
      'Ribosom dan vakuol kecil',
    ],
    correctIndex: 2,
    explanation:
      'Sel tumbuhan mempunyai dinding sel (selulosa) untuk sokongan dan kloroplas (mengandungi klorofil) untuk fotosintesis.',
  },
  {
    id: 'diag-f1-3',
    form: 1,
    chapterId: 'f1-5',
    prompt:
      'Mengapakah bau minyak wangi dapat dihidu dari sudut bilik yang bertentangan walaupun tiada angin bertiup?',
    promptEn:
      'Why can perfume be smelled from the opposite corner of a room even without wind?',
    options: [
      'Zarah gas minyak wangi meresap secara rawak melalui ruang antara zarah udara',
      'Zarah pepejal minyak wangi membeku di udara',
      'Minyak wangi mengalami pemejalwapan menjadi hablur',
      'Zarah gas hanya bergerak dalam garisan lurus ke atas',
    ],
    correctIndex: 0,
    explanation:
      'Resapan berlaku paling pantas dalam keadaan gas kerana zarah gas berjauhan dan bergerak secara rawak dengan kelajuan tinggi.',
  },
  {
    id: 'diag-f1-4',
    form: 1,
    chapterId: 'f1-8',
    prompt:
      'Apabila alur cahaya putih melalui prisma kaca, warna manakah yang paling banyak dibiaskan?',
    promptEn:
      'When a beam of white light passes through a glass prism, which colour is refracted the most?',
    options: ['Merah', 'Kuning', 'Hijau', 'Ungu'],
    correctIndex: 3,
    explanation:
      'Dalam penyebaran cahaya, cahaya ungu mempunyai kelajuan paling perlahan dalam kaca dan panjang gelombang terpendek, maka ia paling banyak dibiaskan.',
  },
  {
    id: 'diag-f2-1',
    form: 2,
    chapterId: 'f2-3',
    prompt:
      'Apakah enzim yang mencernakan kanji kepada maltosa di dalam mulut?',
    promptEn: 'Which enzyme digests starch into maltose in the mouth?',
    options: ['Pepsin', 'Lipase', 'Amilase air liur', 'Tripsin'],
    correctIndex: 2,
    explanation:
      'Air liur mengandungi enzim amilase yang memulakan pencernaan kimia kanji kepada maltosa dalam keadaan neutral/sedikit beralkali.',
  },
  {
    id: 'diag-f2-2',
    form: 2,
    chapterId: 'f2-6',
    prompt:
      'Bahan X menukarkan kertas litmus biru kepada merah dan bertindak balas dengan zink membebaskan gas hidrogen. Apakah nilai pH yang mungkin bagi bahan X?',
    promptEn:
      'Substance X turns blue litmus paper red and reacts with zinc to release hydrogen gas. What is a possible pH value of X?',
    options: ['pH 2', 'pH 7', 'pH 9', 'pH 13'],
    correctIndex: 0,
    explanation:
      'Asid menukarkan litmus biru ke merah, bertindak balas dengan logam reaktif menghasilkan gas hidrogen, dan mempunyai nilai pH kurang daripada 7.',
  },
  {
    id: 'diag-f2-3',
    form: 2,
    chapterId: 'f2-7',
    prompt:
      'Dalam satu litar bersiri yang mengandungi dua mentol serupa, apakah yang berlaku jika satu mentol terbakar?',
    promptEn:
      'In a series circuit containing two identical bulbs, what happens if one bulb blows?',
    options: [
      'Mentol kedua menyala lebih terang',
      'Mentol kedua turut padam kerana laluan arus terputus',
      'Voltan di mentol kedua meningkat dua kali ganda',
      'Arus terus mengalir melalui dawai bumi',
    ],
    correctIndex: 1,
    explanation:
      'Litar bersiri hanya mempunyai satu laluan arus. Apabila satu komponen terputus, seluruh litar menjadi terbuka dan semua mentol padam.',
  },
  {
    id: 'diag-f2-4',
    form: 2,
    chapterId: 'f2-8',
    prompt:
      'Alat manakah yang merupakan tuas kelas pertama (fulkrum berada di antara beban dan daya)?',
    promptEn:
      'Which tool is a first-class lever (fulcrum between load and effort)?',
    options: [
      'Kereta sorong',
      'Penyepit ais',
      'Gunting',
      'Pemecah kekeras',
    ],
    correctIndex: 2,
    explanation:
      'Pada gunting, skru tengah ialah fulkrum, jari mengenakan daya di pemegang, dan kertas ialah beban di hujung bilah.',
  },
  {
    id: 'diag-f3-1',
    form: 3,
    chapterId: 'f3-2',
    prompt:
      'Apakah fungsi alveolus dalam sistem respirasi manusia?',
    promptEn: 'What is the function of alveoli in the human respiratory system?',
    options: [
      'Menghasilkan sel darah merah baharu',
      'Menjadi tapak pertukaran gas oksigen dan karbon dioksida secara resapan',
      'Mengepam darah ke seluruh badan',
      'Menyaring habuk kasar di rongga hidung',
    ],
    correctIndex: 1,
    explanation:
      'Alveolus mempunyai dinding setebal satu sel, lembap, luas permukaan besar, dan dikelilingi jaringan kapilari darah untuk pertukaran gas yang cekap.',
  },
  {
    id: 'diag-f3-2',
    form: 3,
    chapterId: 'f3-3',
    prompt:
      'Bahagian jantung manakah yang mempunyai dinding otot paling tebal untuk mengepam darah beroksigen ke seluruh badan?',
    promptEn:
      'Which chamber of the heart has the thickest muscular wall to pump oxygenated blood to the whole body?',
    options: [
      'Atrium kanan',
      'Ventrikel kanan',
      'Atrium kiri',
      'Ventrikel kiri',
    ],
    correctIndex: 3,
    explanation:
      'Ventrikel kiri mengepam darah melalui aorta ke seluruh badan pada tekanan tertinggi, maka ia memerlukan dinding berotot paling tebal.',
  },
  {
    id: 'diag-f3-3',
    form: 3,
    chapterId: 'f3-5',
    prompt:
      'Apabila natrium hidroksida dilarutkan dalam air, suhu larutan meningkat daripada 27°C kepada 35°C. Tindak balas ini ialah...',
    promptEn:
      'When sodium hydroxide dissolves in water, the solution temperature rises from 27°C to 35°C. This reaction is...',
    options: [
      'Endotermik kerana haba diserap daripada persekitaran',
      'Eksotermik kerana haba dibebaskan ke persekitaran',
      'Peneutralan kerana tiada perubahan haba berlaku',
      'Penyejatan kerana air menyejuk',
    ],
    correctIndex: 1,
    explanation:
      'Tindak balas eksotermik membebaskan tenaga haba ke persekitaran menyebabkan bacaan termometer meningkat.',
  },
  {
    id: 'diag-f3-4',
    form: 3,
    chapterId: 'f3-6',
    prompt:
      'Sebuah cerek berkuasa 2400 W disambungkan kepada bekalan kuasa 240 V. Berapakah nilai fius yang paling sesuai untuk cerek ini?',
    promptEn:
      'A 2400 W kettle is connected to a 240 V supply. What is the most suitable fuse rating for this kettle?',
    options: ['3 A', '5 A', '10 A', '13 A'],
    correctIndex: 3,
    explanation:
      'Arus kerja I = P / V = 2400 / 240 = 10 A. Nilai fius mesti sedikit lebih tinggi daripada arus kerja supaya tidak putus semasa operasi biasa, iaitu 13 A.',
  },
  {
    id: 'diag-f1-5',
    form: 1,
    chapterId: 'f1-3',
    prompt:
      'Apabila cuaca sangat panas, bagaimanakah badan manusia menurunkan suhu badan melalui homeostasis?',
    promptEn:
      'When the weather is very hot, how does the human body lower its temperature through homeostasis?',
    options: [
      'Salur darah mengecut dan badan menggigil',
      'Bulu roma menegak untuk memerangkap udara panas',
      'Salur darah mengembang dan kelenjar peluh merembeskan peluh',
      'Kadar metabolisme meningkat secara mendadak',
    ],
    correctIndex: 2,
    explanation:
      'Semasa panas, salur darah di bawah kulit mengembang untuk membebaskan lebih banyak haba dan peluh tersejat bagi menyejukkan permukaan kulit.',
  },
  {
    id: 'diag-f1-6',
    form: 1,
    chapterId: 'f1-4',
    prompt:
      'Di manakah proses persenyawaan antara sperma dan ovum biasanya berlaku dalam sistem pembiakan wanita?',
    promptEn:
      'Where does fertilisation between a sperm and an ovum normally take place in the female reproductive system?',
    options: ['Ovari', 'Tiub Falopio', 'Uterus', 'Faraj'],
    correctIndex: 1,
    explanation:
      'Persenyawaan berlaku di dalam tiub Falopio sebelum zigot bergerak menuju ke uterus untuk proses penempelan.',
  },
  {
    id: 'diag-f1-7',
    form: 1,
    chapterId: 'f1-6',
    prompt:
      'Ciri manakah yang BENAR tentang unsur logam dalam Jadual Berkala?',
    promptEn:
      'Which property is TRUE about metals in the Periodic Table?',
    options: [
      'Permukaan pudar dan rapuh apabila diketuk',
      'Penebat haba dan penebat elektrik yang baik',
      'Konduktor elektrik yang baik dan boleh ditempa',
      'Mempunyai takat lebur yang sangat rendah pada suhu bilik',
    ],
    correctIndex: 2,
    explanation:
      'Logam pada amnya berkilat, boleh ditempa, mulur, serta merupakan konduktor haba dan elektrik yang baik.',
  },
  {
    id: 'diag-f1-8',
    form: 1,
    chapterId: 'f1-7',
    prompt:
      'Gas manakah yang menyumbang kira-kira 78% daripada komposisi udara kering di atmosfera Bumi?',
    promptEn:
      'Which gas makes up approximately 78% of the composition of dry air in the Earth atmosphere?',
    options: ['Oksigen', 'Karbon dioksida', 'Argon', 'Nitrogen'],
    correctIndex: 3,
    explanation:
      'Udara terdiri daripada lebih kurang 78% nitrogen, 21% oksigen, 0.9% gas nadir, dan 0.03% karbon dioksida.',
  },
  {
    id: 'diag-f2-5',
    form: 2,
    chapterId: 'f2-1',
    prompt:
      'Ciri utama yang membezakan haiwan vertebrata daripada invertebrata ialah...',
    promptEn:
      'The main feature that distinguishes vertebrates from invertebrates is...',
    options: [
      'Kebolehan hidup di dalam air sahaja',
      'Kehadiran tulang belakang',
      'Badan yang dilitupi cangkerang keras',
      'Bilangan kaki melebihi tiga pasang',
    ],
    correctIndex: 1,
    explanation:
      'Vertebrata mempunyai tulang belakang (seperti ikan, amfibia, reptilia, burung dan mamalia), manakala invertebrata tidak mempunyai tulang belakang.',
  },
  {
    id: 'diag-f2-6',
    form: 2,
    chapterId: 'f2-2',
    prompt:
      'Dalam rantai makanan: Padi -> Tikus -> Ular -> Helang. Apakah peranan tikus dalam ekosistem ini?',
    promptEn:
      'In the food chain: Paddy -> Rat -> Snake -> Eagle. What is the role of the rat in this ecosystem?',
    options: [
      'Pengeluar',
      'Pengguna primer',
      'Pengguna sekunder',
      'Pengurai',
    ],
    correctIndex: 1,
    explanation:
      'Padi ialah pengeluar (tumbuhan). Tikus memakan padi secara langsung, maka tikus ialah pengguna primer.',
  },
  {
    id: 'diag-f2-7',
    form: 2,
    chapterId: 'f2-5',
    prompt:
      'Faktor manakah yang PALING mempercepatkan kadar penyejatan air dari kain basah yang disidai?',
    promptEn:
      'Which factor speeds up the rate of water evaporation from wet clothes hung out to dry?',
    options: [
      'Kelembapan udara tinggi dan tiada angin',
      'Suhu rendah dan kain dilipat rapat',
      'Suhu tinggi, tiupan angin laju dan luas permukaan terdedah besar',
      'Meletakkan kain di dalam bilik gelap yang tertutup',
    ],
    correctIndex: 2,
    explanation:
      'Penyejatan berlaku lebih cepat apabila suhu persekitaran tinggi, angin bertiup kencang, kelembapan udara rendah, dan luas permukaan terdedah besar.',
  },
  {
    id: 'diag-f2-8',
    form: 2,
    chapterId: 'f2-9',
    prompt:
      'Bagaimanakah haba dipindahkan daripada Matahari ke Bumi melalui vakum angkasa lepas?',
    promptEn:
      'How is heat transferred from the Sun to the Earth through the vacuum of space?',
    options: ['Konduksi', 'Perolakan', 'Sinaran', 'Resapan'],
    correctIndex: 2,
    explanation:
      'Sinaran ialah satu-satunya kaedah pemindahan haba yang tidak memerlukan medium dan boleh bergerak melalui vakum.',
  },
  {
    id: 'diag-f3-5',
    form: 3,
    chapterId: 'f3-1',
    prompt:
      'Antara berikut, yang manakah laluan impuls saraf yang betul bagi tindakan refleks menarik tangan dari objek panas?',
    promptEn:
      'Which of the following is the correct nerve impulse pathway for the reflex action of pulling a hand away from a hot object?',
    options: [
      'Reseptor -> Otak -> Efektor',
      'Reseptor -> Saraf tunjang -> Efektor',
      'Efektor -> Saraf tunjang -> Reseptor',
      'Otak -> Reseptor -> Efektor',
    ],
    correctIndex: 1,
    explanation:
      'Tindakan refleks berlaku dengan pantas tanpa menunggu keputusan sedar daripada otak; impuls dihantar melalui reseptor ke saraf tunjang dan terus ke efektor.',
  },
  {
    id: 'diag-f3-6',
    form: 3,
    chapterId: 'f3-4',
    prompt:
      'Logam manakah yang PALING reaktif terhadap gas oksigen apabila dipanaskan dalam makmal?',
    promptEn:
      'Which metal is MOST reactive towards oxygen gas when heated in the laboratory?',
    options: ['Kuprum', 'Ferum (Besi)', 'Zink', 'Magnesium'],
    correctIndex: 3,
    explanation:
      'Dalam siri kereaktifan logam, magnesium terletak lebih tinggi daripada zink, ferum dan kuprum, lalu terbakar dengan nyalaan putih terang.',
  },
  {
    id: 'diag-f3-7',
    form: 3,
    chapterId: 'f3-7',
    prompt:
      'Seorang pelajar menolak sebuah meja dengan daya 30 N sehingga bergerak sejauh 2 m mengikut arah daya. Berapakah kerja yang dilakukan?',
    promptEn:
      'A student pushes a table with a force of 30 N so that it moves 2 m in the direction of the force. How much work is done?',
    options: ['15 J', '32 J', '60 J', '120 J'],
    correctIndex: 2,
    explanation:
      'Kerja W = F × s = 30 N × 2 m = 60 J.',
  },
  {
    id: 'diag-f3-8',
    form: 3,
    chapterId: 'f3-8',
    prompt:
      'Sinaran radioaktif manakah yang mempunyai kuasa penembusan PALING tinggi dan memerlukan plumbum tebal atau konkrit untuk menghalangnya?',
    promptEn:
      'Which radioactive radiation has the HIGHEST penetrating power and requires thick lead or concrete to stop it?',
    options: ['Zarah alfa', 'Zarah beta', 'Sinar gama', 'Sinar ultraungu'],
    correctIndex: 2,
    explanation:
      'Sinar gama ialah gelombang elektromagnet bertenaga tinggi tanpa jisim atau cas, menjadikannya mempunyai kuasa penembusan paling tinggi.',
  },
];

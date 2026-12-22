import { useState } from 'react';
import { Atom, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface PeriodicTableLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type ElementCategory = 'logam' | 'separuh-logam' | 'bukan-logam' | 'gas-adi';

interface ElementInfo {
  symbol: string;
  name: string;
  nameEn: string;
  atomicNumber: number;
  massNumber: number;
  group: number;
  period: number;
  shells: number[];
  category: ElementCategory;
  stateAtRoom: string;
  luster: string;
  conductivity: string;
  malleability: string;
  dailyUse: string;
  isTransitionQuick?: boolean;
}

const ELEMENTS: ElementInfo[] = [
  {
    symbol: 'H',
    name: 'Hidrogen',
    nameEn: 'Hydrogen',
    atomicNumber: 1,
    massNumber: 1,
    group: 1,
    period: 1,
    shells: [1],
    category: 'bukan-logam',
    stateAtRoom: 'Gas',
    luster: 'Tidak berkilau (gas tidak berwarna)',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Tidak boleh ditempa (gas)',
    dailyUse: 'Bahan api roket dan penghasilan ammonia baja.',
  },
  {
    symbol: 'He',
    name: 'Helium',
    nameEn: 'Helium',
    atomicNumber: 2,
    massNumber: 4,
    group: 18,
    period: 1,
    shells: [2],
    category: 'gas-adi',
    stateAtRoom: 'Gas',
    luster: 'Tidak berwarna dan lengai',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Tidak boleh ditempa (gas)',
    dailyUse: 'Mengisi belon cuaca dan belon parti kerana lebih ringan daripada udara.',
  },
  {
    symbol: 'Li',
    name: 'Litium',
    nameEn: 'Lithium',
    atomicNumber: 3,
    massNumber: 7,
    group: 1,
    period: 2,
    shells: [2, 1],
    category: 'logam',
    stateAtRoom: 'Pepejal',
    luster: 'Berkilau (perak keputihan)',
    conductivity: 'Konduktor elektrik dan haba yang baik',
    malleability: 'Mulur dan boleh ditempa (logam lembut)',
    dailyUse: 'Bateri litium-ion pada telefon pintar dan kenderaan elektrik.',
  },
  {
    symbol: 'Be',
    name: 'Berilium',
    nameEn: 'Beryllium',
    atomicNumber: 4,
    massNumber: 9,
    group: 2,
    period: 2,
    shells: [2, 2],
    category: 'logam',
    stateAtRoom: 'Pepejal',
    luster: 'Berkilau (kelabu perak)',
    conductivity: 'Konduktor haba dan elektrik yang baik',
    malleability: 'Keras tetapi agak rapuh pada suhu bilik',
    dailyUse: 'Aloi ringan dalam komponen aeroangkasa dan satelit.',
  },
  {
    symbol: 'B',
    name: 'Boron',
    nameEn: 'Boron',
    atomicNumber: 5,
    massNumber: 11,
    group: 13,
    period: 2,
    shells: [2, 3],
    category: 'separuh-logam',
    stateAtRoom: 'Pepejal',
    luster: 'Separa berkilau (hitam kelabu)',
    conductivity: 'Semikonduktor (mengalirkan arus pada suhu tinggi)',
    malleability: 'Rapuh dan tidak mulur',
    dailyUse: 'Kaca borosilikat (radik makmal Pyrex) yang tahan haba.',
  },
  {
    symbol: 'C',
    name: 'Karbon',
    nameEn: 'Carbon',
    atomicNumber: 6,
    massNumber: 12,
    group: 14,
    period: 2,
    shells: [2, 4],
    category: 'bukan-logam',
    stateAtRoom: 'Pepejal',
    luster: 'Pudar (grafit/arang) atau berkilau (berlian)',
    conductivity: 'Grafit mengkonduksi elektrik; berlian ialah penebat',
    malleability: 'Rapuh (tidak boleh ditempa)',
    dailyUse: 'Mata pensel (grafit), penapis air, dan asas semua molekul organisma.',
  },
  {
    symbol: 'N',
    name: 'Nitrogen',
    nameEn: 'Nitrogen',
    atomicNumber: 7,
    massNumber: 14,
    group: 15,
    period: 2,
    shells: [2, 5],
    category: 'bukan-logam',
    stateAtRoom: 'Gas',
    luster: 'Tidak berkilau (gas tidak berwarna)',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Tidak boleh ditempa (gas)',
    dailyUse: '78% daripada udara; digunakan dalam bungkusan makanan dan baja nitrogen.',
  },
  {
    symbol: 'O',
    name: 'Oksigen',
    nameEn: 'Oxygen',
    atomicNumber: 8,
    massNumber: 16,
    group: 16,
    period: 2,
    shells: [2, 6],
    category: 'bukan-logam',
    stateAtRoom: 'Gas',
    luster: 'Tidak berkilau (gas tidak berwarna)',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Tidak boleh ditempa (gas)',
    dailyUse: 'Respirasi hidupan, tangki perubatan hospital, dan pembakaran.',
  },
  {
    symbol: 'F',
    name: 'Fluorin',
    nameEn: 'Fluorine',
    atomicNumber: 9,
    massNumber: 19,
    group: 17,
    period: 2,
    shells: [2, 7],
    category: 'bukan-logam',
    stateAtRoom: 'Gas',
    luster: 'Tidak berkilau (gas kuning pucat)',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Tidak boleh ditempa (gas)',
    dailyUse: 'Sebatian fluorida dalam ubat gigi untuk mencegah kerosakan gigi.',
  },
  {
    symbol: 'Ne',
    name: 'Neon',
    nameEn: 'Neon',
    atomicNumber: 10,
    massNumber: 20,
    group: 18,
    period: 2,
    shells: [2, 8],
    category: 'gas-adi',
    stateAtRoom: 'Gas',
    luster: 'Lengai dan memancarkan cahaya jingga apabila dielektrikkan',
    conductivity: 'Penebat pada keadaan biasa',
    malleability: 'Tidak boleh ditempa (gas)',
    dailyUse: 'Lampu papan tanda iklan bercahaya neon.',
  },
  {
    symbol: 'Na',
    name: 'Natrium',
    nameEn: 'Sodium',
    atomicNumber: 11,
    massNumber: 23,
    group: 1,
    period: 3,
    shells: [2, 8, 1],
    category: 'logam',
    stateAtRoom: 'Pepejal',
    luster: 'Berkilau apabila baru dipotong',
    conductivity: 'Konduktor elektrik dan haba yang baik',
    malleability: 'Sangat lembut, mulur, dan boleh dipotong dengan pisau',
    dailyUse: 'Lampu jalan natrium dan bergabung dengan klorin membentuk garam biasa (NaCl).',
  },
  {
    symbol: 'Mg',
    name: 'Magnesium',
    nameEn: 'Magnesium',
    atomicNumber: 12,
    massNumber: 24,
    group: 2,
    period: 3,
    shells: [2, 8, 2],
    category: 'logam',
    stateAtRoom: 'Pepejal',
    luster: 'Berkilau (putih perak)',
    conductivity: 'Konduktor elektrik dan haba yang baik',
    malleability: 'Mulur dan boleh ditempa menjadi pita nipis',
    dailyUse: 'Aloi ringan bingkai basikal dan menghasilkan cahaya putih terang dalam suar.',
  },
  {
    symbol: 'Al',
    name: 'Aluminium',
    nameEn: 'Aluminium',
    atomicNumber: 13,
    massNumber: 27,
    group: 13,
    period: 3,
    shells: [2, 8, 3],
    category: 'logam',
    stateAtRoom: 'Pepejal',
    luster: 'Berkilau (perak)',
    conductivity: 'Konduktor elektrik dan haba yang sangat baik',
    malleability: 'Sangat mulur dan boleh ditempa menjadi kerajang nipis',
    dailyUse: 'Tin minuman, kerajang aluminium dapur, dan badan kapal terbang.',
  },
  {
    symbol: 'Si',
    name: 'Silikon',
    nameEn: 'Silicon',
    atomicNumber: 14,
    massNumber: 28,
    group: 14,
    period: 3,
    shells: [2, 8, 4],
    category: 'separuh-logam',
    stateAtRoom: 'Pepejal',
    luster: 'Berkilau kelabu kehitaman seperti logam',
    conductivity: 'Semikonduktor penting dalam elektronik',
    malleability: 'Rapuh (pecah apabila diketuk)',
    dailyUse: 'Mikrocip komputer, telefon pintar, dan panel suria.',
  },
  {
    symbol: 'P',
    name: 'Fosforus',
    nameEn: 'Phosphorus',
    atomicNumber: 15,
    massNumber: 31,
    group: 15,
    period: 3,
    shells: [2, 8, 5],
    category: 'bukan-logam',
    stateAtRoom: 'Pepejal',
    luster: 'Pudar (berlilin putih atau serbuk merah)',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Rapuh dan tidak boleh ditempa',
    dailyUse: 'Kepala kotak mancis, baja fosfat, dan bahan pencuci.',
  },
  {
    symbol: 'S',
    name: 'Sulfur',
    nameEn: 'Sulfur',
    atomicNumber: 16,
    massNumber: 32,
    group: 16,
    period: 3,
    shells: [2, 8, 6],
    category: 'bukan-logam',
    stateAtRoom: 'Pepejal',
    luster: 'Pudar (serbuk atau hablur kuning)',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Sangat rapuh (hancur menjadi serbuk apabila diketuk)',
    dailyUse: 'Pemvulkanan tayar getah dan pembuatan asid sulfurik.',
  },
  {
    symbol: 'Cl',
    name: 'Klorin',
    nameEn: 'Chlorine',
    atomicNumber: 17,
    massNumber: 35,
    group: 17,
    period: 3,
    shells: [2, 8, 7],
    category: 'bukan-logam',
    stateAtRoom: 'Gas',
    luster: 'Tidak berkilau (gas kuning kehijauan)',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Tidak boleh ditempa (gas)',
    dailyUse: 'Membasmi kuman di loji rawatan air minuman dan kolam renang.',
  },
  {
    symbol: 'Ar',
    name: 'Argon',
    nameEn: 'Argon',
    atomicNumber: 18,
    massNumber: 40,
    group: 18,
    period: 3,
    shells: [2, 8, 8],
    category: 'gas-adi',
    stateAtRoom: 'Gas',
    luster: 'Tidak berwarna dan sangat stabil (oktet penuh)',
    conductivity: 'Penebat elektrik dan haba',
    malleability: 'Tidak boleh ditempa (gas)',
    dailyUse: 'Mengisi mentol filamen supaya filamen tungsten tidak terbakar.',
  },
  {
    symbol: 'Fe',
    name: 'Besi',
    nameEn: 'Iron',
    atomicNumber: 26,
    massNumber: 56,
    group: 8,
    period: 4,
    shells: [2, 8, 14, 2],
    category: 'logam',
    stateAtRoom: 'Pepejal',
    luster: 'Berkilau apabila digilap (kelabu logam)',
    conductivity: 'Konduktor haba dan elektrik yang baik',
    malleability: 'Mulur, kuat, boleh ditempa, dan bersifat magnet',
    dailyUse: 'Rangka bangunan, jambatan, paku, dan kuali besi.',
    isTransitionQuick: true,
  },
  {
    symbol: 'Cu',
    name: 'Kuprum',
    nameEn: 'Copper',
    atomicNumber: 29,
    massNumber: 64,
    group: 11,
    period: 4,
    shells: [2, 8, 18, 1],
    category: 'logam',
    stateAtRoom: 'Pepejal',
    luster: 'Berkilau (perang kemerahan)',
    conductivity: 'Konduktor elektrik dan haba yang amat baik',
    malleability: 'Sangat mulur (mudah ditarik menjadi wayar halus)',
    dailyUse: 'Wayar elektrik rumah, paip air, dan duit syiling.',
    isTransitionQuick: true,
  },
  {
    symbol: 'Au',
    name: 'Emas',
    nameEn: 'Gold',
    atomicNumber: 79,
    massNumber: 197,
    group: 11,
    period: 6,
    shells: [2, 8, 18, 32, 18, 1],
    category: 'logam',
    stateAtRoom: 'Pepejal',
    luster: 'Sangat berkilau (kuning keemasan) dan tidak berkarat',
    conductivity: 'Konduktor elektrik dan haba yang sangat baik',
    malleability: 'Logam paling mudah ditempa dan mulur',
    dailyUse: 'Barang kemas dan penyambung papan litar elektronik berprestasi tinggi.',
    isTransitionQuick: true,
  },
];

const KSSM_GROUPS = [1, 2, 13, 14, 15, 16, 17, 18];
const KSSM_PERIODS = [1, 2, 3];

const CATEGORY_META: Record<
  ElementCategory,
  { label: string; labelEn: string; bg: string; border: string; ink: string; dot: string }
> = {
  logam: {
    label: 'Logam',
    labelEn: 'Metal',
    bg: 'var(--theme-f2-soft)',
    border: 'var(--theme-f2)',
    ink: 'var(--theme-f2)',
    dot: '#0ea5e9',
  },
  'separuh-logam': {
    label: 'Separuh Logam',
    labelEn: 'Metalloid',
    bg: 'var(--accent-gold-soft)',
    border: 'var(--accent-gold)',
    ink: 'var(--accent-gold)',
    dot: '#d97706',
  },
  'bukan-logam': {
    label: 'Bukan Logam',
    labelEn: 'Non-metal',
    bg: 'var(--theme-f3-soft)',
    border: 'var(--theme-f3)',
    ink: 'var(--theme-f3)',
    dot: '#ea580c',
  },
  'gas-adi': {
    label: 'Gas Adi',
    labelEn: 'Noble Gas',
    bg: 'var(--accent-primary-soft)',
    border: 'var(--accent-primary)',
    ink: 'var(--accent-primary)',
    dot: '#10b981',
  },
};

type SubstanceKey = 'unsur' | 'sebatian' | 'campuran';

interface SubstanceSample {
  key: SubstanceKey;
  title: string;
  titleEn: string;
  example: string;
  formula: string;
  composition: string;
  bondType: string;
  separationMethod: string;
  separationDetail: string;
  canSeparatePhysically: boolean;
}

const SUBSTANCES: SubstanceSample[] = [
  {
    key: 'unsur',
    title: 'Unsur',
    titleEn: 'Element',
    example: 'Gas Oksigen',
    formula: 'O₂',
    composition: 'Terdiri daripada satu jenis zarah atom sahaja (atom oksigen yang sama).',
    bondType: 'Ikatan kimia antara atom sejenis',
    separationMethod: 'Tidak boleh diasingkan lagi',
    separationDetail:
      'Unsur ialah bahan paling ringkas dan tidak dapat diuraikan secara fizikal atau kimia menjadi bahan lain.',
    canSeparatePhysically: false,
  },
  {
    key: 'sebatian',
    title: 'Sebatian',
    titleEn: 'Compound',
    example: 'Air Tulen',
    formula: 'H₂O',
    composition: '2 atom Hidrogen bergabung secara kimia dengan 1 atom Oksigen dalam nisbah tetap.',
    bondType: 'Gabungan kimia (sifat baharu berbeza daripada unsur asal)',
    separationMethod: 'Kaedah Kimia (Elektrolisis)',
    separationDetail:
      'Tidak boleh dituras atau dididihkan untuk berpisah. Hanya arus elektrik (elektrolisis) dapat memecahkan air kepada gas H₂ dan O₂.',
    canSeparatePhysically: false,
  },
  {
    key: 'campuran',
    title: 'Campuran',
    titleEn: 'Mixture',
    example: 'Air Garam',
    formula: 'NaCl + H₂O',
    composition: 'Zarah garam dan molekul air bercampur secara fizikal tanpa nisbah tetap.',
    bondType: 'Tiada ikatan kimia (setiap bahan mengekalkan sifat asalnya)',
    separationMethod: 'Kaedah Fizikal (Penyejatan / Penyulingan)',
    separationDetail:
      'Apabila dipanaskan, air tersejat sebagai wap dan hablur garam putih tertinggal di dalam piring sejat.',
    canSeparatePhysically: true,
  },
];

export function PeriodicTableLab({ dlpMode = false, onComplete }: PeriodicTableLabProps) {
  const [labMode, setLabMode] = useState<'periodic' | 'particles'>('periodic');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('Na');
  const [exploredCount, setExploredCount] = useState<number>(1);
  const [selectedSubstance, setSelectedSubstance] = useState<SubstanceKey>('unsur');
  const [separationActive, setSeparationActive] = useState<boolean>(false);

  const selectedElement =
    ELEMENTS.find((el) => el.symbol === selectedSymbol) ?? ELEMENTS[10];
  const categoryInfo = CATEGORY_META[selectedElement.category];
  const currentSubstance =
    SUBSTANCES.find((s) => s.key === selectedSubstance) ?? SUBSTANCES[0];

  const handleSelectElement = (symbol: string) => {
    setSelectedSymbol(symbol);
    setExploredCount((prev) => prev + 1);
  };

  const handleReset = () => {
    setLabMode('periodic');
    setSelectedSymbol('Na');
    setSelectedSubstance('unsur');
    setSeparationActive(false);
    setExploredCount(1);
  };

  const mainGridElements = ELEMENTS.filter((el) => !el.isTransitionQuick);
  const quickMetals = ELEMENTS.filter((el) => el.isTransitionQuick);

  return (
    <LabFrame
      title="Jadual Berkala & Pengelasan Unsur"
      titleEn="Periodic Table & Element Classification"
      dlpMode={dlpMode}
      form={1}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
          }}
        >
          <Atom className="h-3.5 w-3.5" aria-hidden="true" />
          {labMode === 'periodic'
            ? `${selectedElement.symbol} (Z=${selectedElement.atomicNumber}) · ${exploredCount} teroka`
            : `${currentSubstance.title}: ${currentSubstance.formula}`}
        </span>
      }
    >
      {/* Mode Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
        <button
          type="button"
          onClick={() => setLabMode('periodic')}
          className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor:
              labMode === 'periodic' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: labMode === 'periodic' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border:
              labMode === 'periodic'
                ? '1.5px solid var(--accent-primary)'
                : '1px solid var(--border-subtle)',
          }}
        >
          <Atom className="h-4 w-4" aria-hidden="true" />
          <span>Terokai Unsur</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setLabMode('particles');
            setSeparationActive(false);
          }}
          className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor:
              labMode === 'particles' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: labMode === 'particles' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border:
              labMode === 'particles'
                ? '1.5px solid var(--accent-primary)'
                : '1px solid var(--border-subtle)',
          }}
        >
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>Unsur vs Sebatian vs Campuran</span>
        </button>
      </div>

      {labMode === 'periodic' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: KSSM Periodic Table Grid */}
          <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
            {/* Color Legend */}
            <div className="flex flex-wrap items-center gap-2">
              {(Object.keys(CATEGORY_META) as ElementCategory[]).map((cat) => {
                const meta = CATEGORY_META[cat];
                return (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: meta.bg,
                      color: meta.ink,
                      border: `1px solid ${meta.border}`,
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: meta.dot }}
                      aria-hidden="true"
                    />
                    {meta.label}
                  </span>
                );
              })}
            </div>

            {/* 8-Column KSSM Grid (Groups 1, 2, 13-18) */}
            <div
              className="rounded-xl p-3 sm:p-4"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-xs font-semibold mb-2.5" style={{ color: 'var(--ink-muted)' }}>
                Jadual Berkala Ringkas KSSM (Kala 1 hingga 3 · 18 Unsur Utama)
              </p>

              {/* Group Headers */}
              <div className="grid grid-cols-8 gap-1 sm:gap-1.5 mb-1.5 text-center">
                {KSSM_GROUPS.map((grp) => (
                  <div
                    key={grp}
                    className="text-[10px] sm:text-xs font-bold tabular-nums"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    K{grp}
                  </div>
                ))}
              </div>

              {/* Rows for Periods 1-3 */}
              <div className="space-y-1.5">
                {KSSM_PERIODS.map((period) => (
                  <div key={period} className="grid grid-cols-8 gap-1 sm:gap-1.5">
                    {KSSM_GROUPS.map((group) => {
                      const el = mainGridElements.find(
                        (item) => item.period === period && item.group === group
                      );
                      if (!el) {
                        return (
                          <div
                            key={`${period}-${group}`}
                            className="h-12 sm:h-14 rounded-lg"
                            aria-hidden="true"
                          />
                        );
                      }
                      const meta = CATEGORY_META[el.category];
                      const active = el.symbol === selectedSymbol;
                      return (
                        <button
                          key={el.symbol}
                          type="button"
                          onClick={() => handleSelectElement(el.symbol)}
                          aria-label={`${el.name}, nombor proton ${el.atomicNumber}`}
                          className="h-12 sm:h-14 rounded-lg p-1 flex flex-col items-center justify-center transition-transform cursor-pointer focus:outline-none"
                          style={{
                            backgroundColor: active ? meta.border : meta.bg,
                            color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                            border: `1.5px solid ${meta.border}`,
                            transform: active ? 'scale(1.04)' : 'scale(1)',
                          }}
                        >
                          <span className="text-[9px] sm:text-[10px] font-bold leading-none opacity-85 tabular-nums">
                            {el.atomicNumber}
                          </span>
                          <span className="text-xs sm:text-sm font-extrabold leading-tight mt-0.5">
                            {el.symbol}
                          </span>
                          <span className="hidden sm:block text-[9px] truncate max-w-full opacity-90">
                            {el.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Quick Transition Metals Row (Fe, Cu, Au) */}
              <div
                className="mt-4 pt-3"
                style={{ borderTop: '1px dashed var(--border-subtle)' }}
              >
                <p className="text-xs font-semibold mb-2" style={{ color: 'var(--ink-muted)' }}>
                  Logam Peralihan Harian (Akses Pantas)
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {quickMetals.map((el) => {
                    const meta = CATEGORY_META[el.category];
                    const active = el.symbol === selectedSymbol;
                    return (
                      <button
                        key={el.symbol}
                        type="button"
                        onClick={() => handleSelectElement(el.symbol)}
                        className="rounded-xl px-3 py-2 flex items-center justify-between transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? meta.border : meta.bg,
                          color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                          border: `1.5px solid ${meta.border}`,
                        }}
                      >
                        <div className="text-left">
                          <span className="block text-xs font-extrabold">
                            {el.symbol} · {el.name}
                          </span>
                          <span className="block text-[10px] opacity-85 tabular-nums">
                            Proton: {el.atomicNumber}
                          </span>
                        </div>
                        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Animated Bohr Diagram & Properties Card */}
          <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
            {/* Animated Bohr Shell SVG */}
            <div
              className="rounded-xl p-4 flex flex-col items-center"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="w-full flex items-center justify-between mb-2">
                <div>
                  <h4 className="text-base sm:text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {selectedElement.name} ({selectedElement.symbol})
                  </h4>
                  {dlpMode && (
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {selectedElement.nameEn}
                    </p>
                  )}
                </div>
                <span
                  className="rounded-full px-2.5 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: categoryInfo.bg,
                    color: categoryInfo.ink,
                    border: `1px solid ${categoryInfo.border}`,
                  }}
                >
                  {categoryInfo.label}
                </span>
              </div>

              <svg
                viewBox="0 0 260 260"
                className="w-full h-auto max-w-[230px]"
                role="img"
                aria-label={`Rajah petala elektron Bohr bagi ${selectedElement.name} dengan susunan elektron ${selectedElement.shells.join('.')}`}
              >
                <defs>
                  <style>{`
                    @keyframes orbitSpin {
                      from { transform: rotate(0deg); }
                      to { transform: rotate(360deg); }
                    }
                    .bohr-orbit-cw {
                      transform-origin: 130px 130px;
                      animation: orbitSpin 14s linear infinite;
                    }
                    .bohr-orbit-ccw {
                      transform-origin: 130px 130px;
                      animation: orbitSpin 20s linear infinite reverse;
                    }
                    @media (prefers-reduced-motion: reduce) {
                      .bohr-orbit-cw, .bohr-orbit-ccw {
                        animation: none;
                      }
                    }
                  `}</style>
                </defs>

                {/* Concentric Electron Shells */}
                {selectedElement.shells.map((electronCount, idx) => {
                  const totalShells = selectedElement.shells.length;
                  const maxRadius = 112;
                  const minRadius = 38;
                  const step = totalShells > 1 ? (maxRadius - minRadius) / (totalShells - 1) : 0;
                  const r = minRadius + idx * step;
                  const orbitClass = idx % 2 === 0 ? 'bohr-orbit-cw' : 'bohr-orbit-ccw';

                  return (
                    <g key={`shell-${idx}`}>
                      <circle
                        cx="130"
                        cy="130"
                        r={r}
                        fill="none"
                        stroke="var(--border-strong)"
                        strokeWidth="1.4"
                        strokeDasharray="4 3"
                      />
                      <g className={orbitClass}>
                        {Array.from({ length: electronCount }).map((_, eIdx) => {
                          const angle = (eIdx / electronCount) * Math.PI * 2 - Math.PI / 2;
                          const ex = 130 + r * Math.cos(angle);
                          const ey = 130 + r * Math.sin(angle);
                          return (
                            <circle
                              key={`e-${idx}-${eIdx}`}
                              cx={ex}
                              cy={ey}
                              r={totalShells > 4 ? 3.5 : 4.5}
                              fill={categoryInfo.dot}
                              stroke="var(--bg-canvas)"
                              strokeWidth="1.2"
                            />
                          );
                        })}
                      </g>
                    </g>
                  );
                })}

                {/* Nucleus */}
                <circle
                  cx="130"
                  cy="130"
                  r="22"
                  fill={categoryInfo.bg}
                  stroke={categoryInfo.border}
                  strokeWidth="2.5"
                />
                <text
                  x="130"
                  y="128"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="800"
                  fill="var(--ink-primary)"
                >
                  {selectedElement.symbol}
                </text>
                <text
                  x="130"
                  y="141"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="var(--ink-secondary)"
                >
                  {selectedElement.atomicNumber}p⁺
                </text>
              </svg>

              <p className="text-xs font-semibold mt-1 tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
                Susunan Elektron: <strong style={{ color: 'var(--ink-primary)' }}>{selectedElement.shells.join('.')}</strong>
              </p>
            </div>

            {/* Physical Properties Card */}
            <div
              className="rounded-xl p-4 space-y-2.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg p-2" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>No. Proton</p>
                  <p className="text-sm font-extrabold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                    {selectedElement.atomicNumber}
                  </p>
                </div>
                <div className="rounded-lg p-2" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>No. Nukleon</p>
                  <p className="text-sm font-extrabold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                    {selectedElement.massNumber}
                  </p>
                </div>
                <div className="rounded-lg p-2" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>Keadaan</p>
                  <p className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {selectedElement.stateAtRoom}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                <p>
                  <strong style={{ color: 'var(--ink-primary)' }}>Kilauan:</strong> {selectedElement.luster}
                </p>
                <p>
                  <strong style={{ color: 'var(--ink-primary)' }}>Kekonduksian:</strong> {selectedElement.conductivity}
                </p>
                <p>
                  <strong style={{ color: 'var(--ink-primary)' }}>Kemuluran:</strong> {selectedElement.malleability}
                </p>
                <div
                  className="mt-2 rounded-lg p-2.5"
                  style={{
                    backgroundColor: 'var(--bg-mint)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <p className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                    Kegunaan Harian
                  </p>
                  <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                    {selectedElement.dailyUse}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mode 2: Unsur vs Sebatian vs Campuran */
        <div className="space-y-5">
          {/* Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {SUBSTANCES.map((item) => {
              const active = item.key === selectedSubstance;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setSelectedSubstance(item.key);
                    setSeparationActive(false);
                  }}
                  className="rounded-xl p-3 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-muted)',
                    border: active
                      ? '1.5px solid var(--accent-primary)'
                      : '1px solid var(--border-subtle)',
                  }}
                >
                  <p className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {item.title} ({item.formula})
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                    {item.example}
                    {dlpMode ? ` · ${item.titleEn}` : ''}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Visual Particle Box SVG */}
            <div
              className="lg:col-span-6 rounded-xl p-4 flex flex-col items-center justify-center"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg
                viewBox="0 0 360 250"
                className="w-full h-auto max-w-[360px]"
                role="img"
                aria-label={`Model zarah bagi ${currentSubstance.title}: ${currentSubstance.example}`}
              >
                <rect
                  x="20"
                  y="20"
                  width="320"
                  height="190"
                  rx="14"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                  strokeWidth="2.5"
                />

                {selectedSubstance === 'unsur' && (
                  <g>
                    {/* Pure O2 diatomic identical blue molecules */}
                    {[
                      { x: 95, y: 78, rot: 25 },
                      { x: 185, y: 65, rot: -15 },
                      { x: 265, y: 88, rot: 45 },
                      { x: 115, y: 150, rot: -35 },
                      { x: 225, y: 155, rot: 12 },
                    ].map((m, idx) => (
                      <g key={idx} transform={`translate(${m.x}, ${m.y}) rotate(${m.rot})`}>
                        <circle cx="-11" cy="0" r="13" fill="#0284c7" stroke="#ffffff" strokeWidth="1.8" />
                        <circle cx="11" cy="0" r="13" fill="#0284c7" stroke="#ffffff" strokeWidth="1.8" />
                        <text x="-11" y="4" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">
                          O
                        </text>
                        <text x="11" y="4" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">
                          O
                        </text>
                      </g>
                    ))}
                    <text x="180" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
                      Molekul O₂ (1 jenis atom sahaja)
                    </text>
                  </g>
                )}

                {selectedSubstance === 'sebatian' && (
                  <g>
                    {!separationActive ? (
                      <>
                        {/* H2O molecules chemically bonded */}
                        {[
                          { x: 95, y: 78, rot: 10 },
                          { x: 185, y: 72, rot: -20 },
                          { x: 265, y: 84, rot: 18 },
                          { x: 130, y: 152, rot: -12 },
                          { x: 235, y: 150, rot: 28 },
                        ].map((m, idx) => (
                          <g key={idx} transform={`translate(${m.x}, ${m.y}) rotate(${m.rot})`}>
                            <circle cx="0" cy="-4" r="14" fill="#dc2626" stroke="#ffffff" strokeWidth="1.8" />
                            <circle cx="-14" cy="9" r="9" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
                            <circle cx="14" cy="9" r="9" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
                            <text x="0" y="0" textAnchor="middle" fontSize="9" fontWeight="800" fill="#ffffff">
                              O
                            </text>
                            <text x="-14" y="12" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0f172a">
                              H
                            </text>
                            <text x="14" y="12" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0f172a">
                              H
                            </text>
                          </g>
                        ))}
                        <text x="180" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
                          Molekul H₂O terikat secara kimia (Nisbah tetap 2:1)
                        </text>
                      </>
                    ) : (
                      <>
                        {/* After Electrolysis: H2 on left, O2 on right */}
                        <line
                          x1="180"
                          y1="26"
                          x2="180"
                          y2="204"
                          stroke="var(--accent-gold)"
                          strokeWidth="2"
                          strokeDasharray="5 4"
                        />
                        {[
                          { x: 78, y: 75 },
                          { x: 118, y: 120 },
                          { x: 82, y: 162 },
                          { x: 132, y: 78 },
                        ].map((m, idx) => (
                          <g key={`h2-${idx}`} transform={`translate(${m.x}, ${m.y})`}>
                            <circle cx="-7" cy="0" r="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.4" />
                            <circle cx="7" cy="0" r="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.4" />
                          </g>
                        ))}
                        {[
                          { x: 245, y: 90 },
                          { x: 268, y: 152 },
                        ].map((m, idx) => (
                          <g key={`o2-${idx}`} transform={`translate(${m.x}, ${m.y})`}>
                            <circle cx="-11" cy="0" r="12" fill="#dc2626" stroke="#ffffff" strokeWidth="1.6" />
                            <circle cx="11" cy="0" r="12" fill="#dc2626" stroke="#ffffff" strokeWidth="1.6" />
                          </g>
                        ))}
                        <text x="100" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--theme-f2)">
                          Gas Hidrogen (H₂)
                        </text>
                        <text x="260" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
                          Gas Oksigen (O₂)
                        </text>
                      </>
                    )}
                  </g>
                )}

                {selectedSubstance === 'campuran' && (
                  <g>
                    {!separationActive ? (
                      <>
                        {/* Salt water: H2O + Na+ / Cl- ions freely mixed */}
                        {[
                          { x: 92, y: 80 },
                          { x: 185, y: 140 },
                          { x: 268, y: 85 },
                        ].map((m, idx) => (
                          <g key={`w-${idx}`} transform={`translate(${m.x}, ${m.y})`}>
                            <circle cx="0" cy="-3" r="12" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
                            <circle cx="-12" cy="8" r="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.3" />
                            <circle cx="12" cy="8" r="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.3" />
                          </g>
                        ))}
                        {/* Salt particles (purple Na+ & green Cl-) */}
                        {[
                          { x: 135, y: 74, c: '#7c3aed', lbl: 'Na⁺' },
                          { x: 222, y: 70, c: '#16a34a', lbl: 'Cl⁻' },
                          { x: 105, y: 155, c: '#16a34a', lbl: 'Cl⁻' },
                          { x: 262, y: 158, c: '#7c3aed', lbl: 'Na⁺' },
                        ].map((ion, idx) => (
                          <g key={`ion-${idx}`} transform={`translate(${ion.x}, ${ion.y})`}>
                            <circle cx="0" cy="0" r="12" fill={ion.c} stroke="#ffffff" strokeWidth="1.6" />
                            <text x="0" y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">
                              {ion.lbl}
                            </text>
                          </g>
                        ))}
                        <text x="180" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
                          Garam + Air bercampur secara fizikal (tiada ikatan baharu)
                        </text>
                      </>
                    ) : (
                      <>
                        {/* After Evaporation: Water vapor rises, salt crystals remain at bottom */}
                        {[
                          { x: 100, y: 58 },
                          { x: 185, y: 48 },
                          { x: 262, y: 62 },
                        ].map((m, idx) => (
                          <g key={`vap-${idx}`} transform={`translate(${m.x}, ${m.y})`}>
                            <circle cx="0" cy="-3" r="10" fill="#dc2626" stroke="#ffffff" strokeWidth="1.4" />
                            <circle cx="-10" cy="6" r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.2" />
                            <circle cx="10" cy="6" r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.2" />
                          </g>
                        ))}
                        <text x="180" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--theme-f2)">
                          Wap Air Tersejat Ke Atas
                        </text>
                        <line x1="36" y1="130" x2="324" y2="130" stroke="var(--border-subtle)" strokeDasharray="4 4" />
                        {[105, 155, 205, 255].map((cx, idx) => (
                          <rect
                            key={`salt-${idx}`}
                            x={cx - 12}
                            y={162}
                            width="24"
                            height="24"
                            rx="4"
                            fill={idx % 2 === 0 ? '#7c3aed' : '#16a34a'}
                            stroke="#ffffff"
                            strokeWidth="1.5"
                          />
                        ))}
                        <text x="180" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
                          Hablur Garam (NaCl) tertinggal melalui penyejatan!
                        </text>
                      </>
                    )}
                  </g>
                )}
              </svg>

              {/* Interactive Separation Test Button */}
              <div className="mt-4 w-full flex justify-center">
                {selectedSubstance === 'unsur' ? (
                  <div
                    className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--ink-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Unsur tulen tidak dapat diasingkan lagi</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSeparationActive((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: separationActive
                        ? 'var(--bg-muted)'
                        : 'var(--accent-primary)',
                      color: separationActive
                        ? 'var(--ink-primary)'
                        : 'var(--ink-on-accent)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {separationActive
                        ? 'Pulihkan Keadaan Asal'
                        : selectedSubstance === 'sebatian'
                          ? 'Jalankan Elektrolisis (Kaedah Kimia)'
                          : 'Jalankan Penyejatan (Kaedah Fizikal)'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Right: Comparison Breakdown */}
            <div className="lg:col-span-6 flex flex-col gap-3">
              <div
                className="rounded-xl p-4 space-y-3"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-xs font-bold mb-1"
                    style={{
                      backgroundColor: currentSubstance.canSeparatePhysically
                        ? 'var(--success-soft)'
                        : 'var(--accent-gold-soft)',
                      color: currentSubstance.canSeparatePhysically
                        ? 'var(--success)'
                        : 'var(--accent-gold)',
                    }}
                  >
                    {currentSubstance.separationMethod}
                  </span>
                  <h4 className="text-base sm:text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {currentSubstance.title}: {currentSubstance.example} ({currentSubstance.formula})
                  </h4>
                </div>

                <div className="space-y-2 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  <p>
                    <strong style={{ color: 'var(--ink-primary)' }}>Komposisi Zarah:</strong>{' '}
                    {currentSubstance.composition}
                  </p>
                  <p>
                    <strong style={{ color: 'var(--ink-primary)' }}>Jenis Gabungan:</strong>{' '}
                    {currentSubstance.bondType}
                  </p>
                  <p>
                    <strong style={{ color: 'var(--ink-primary)' }}>Penjelasan Pengasingan:</strong>{' '}
                    {currentSubstance.separationDetail}
                  </p>
                </div>
              </div>

              {/* Quick KSSM Summary Table */}
              <div
                className="rounded-xl p-4"
                style={{
                  backgroundColor: 'var(--bg-mint)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <p className="text-xs font-bold mb-2" style={{ color: 'var(--accent-primary)' }}>
                  Ringkasan Peperiksaan KSSM
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
                  <li>
                    <strong>Unsur (O₂):</strong> 1 jenis atom, tidak boleh diasingkan.
                  </li>
                  <li>
                    <strong>Sebatian (H₂O):</strong> Gabungan kimia nisbah tetap, diasingkan secara kimia (elektrolisis).
                  </li>
                  <li>
                    <strong>Campuran (Air Garam):</strong> Campuran fizikal tanpa ikatan baharu, diasingkan secara fizikal (penyejatan/penurasan).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </LabFrame>
  );
}

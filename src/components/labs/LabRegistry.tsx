import type { FormLevel, LabId } from '../../types/science';
import { DensityLab } from './DensityLab';
import { CellExplorerLab } from './CellExplorerLab';
import { MatterStatesLab } from './MatterStatesLab';
import { PeriodicTableLab } from './PeriodicTableLab';
import { OpticsPrismLab } from './OpticsPrismLab';
import { FoodWebLab } from './FoodWebLab';
import { PhLab } from './PhLab';
import { CircuitLab } from './CircuitLab';
import { ForceLeverLab } from './ForceLeverLab';
import { HeatTransferLab } from './HeatTransferLab';
import { SoundWaveLab } from './SoundWaveLab';
import { RespirationLab } from './RespirationLab';
import { HeartCirculationLab } from './HeartCirculationLab';
import { ReactivityLab } from './ReactivityLab';
import { ThermoLab } from './ThermoLab';
import { TransformerLab } from './TransformerLab';

export interface LabMetadata {
  id: LabId;
  title: string;
  titleEn: string;
  form: FormLevel;
  description: string;
}

export const LAB_METADATA: Record<LabId, LabMetadata> = {
  'density-lab': {
    id: 'density-lab',
    title: 'Makmal Ketumpatan & Terapung',
    titleEn: 'Density & Buoyancy Lab',
    form: 1,
    description: 'Uji jisim, isi padu dan ramal objek mana terapung atau tenggelam.',
  },
  'cell-explorer': {
    id: 'cell-explorer',
    title: 'Penjelajah Sel Haiwan & Tumbuhan',
    titleEn: 'Animal & Plant Cell Explorer',
    form: 1,
    description: 'Bandingkan organel sel haiwan dengan sel tumbuhan secara interaktif.',
  },
  'matter-states': {
    id: 'matter-states',
    title: 'Simulasi Zarah Jirim & Suhu',
    titleEn: 'Matter Particle & Temperature Simulator',
    form: 1,
    description: 'Lihat pergerakan zarah pepejal, cecair, dan gas apabila suhu berubah.',
  },
  'periodic-table-lab': {
    id: 'periodic-table-lab',
    title: 'Jadual Berkala & Pengelasan Unsur',
    titleEn: 'Periodic Table & Element Classification',
    form: 1,
    description: 'Terokai 18 unsur utama, petala elektron Bohr serta perbezaan unsur, sebatian dan campuran.',
  },
  'optics-prism': {
    id: 'optics-prism',
    title: 'Makmal Cermin, Pembiasan & Prisma',
    titleEn: 'Optics, Refraction & Prism Lab',
    form: 1,
    description: 'Terokai pantulan cahaya, pembiasan dan spektrum tujuh warna pelangi.',
  },
  'food-web-lab': {
    id: 'food-web-lab',
    title: 'Siratan Makanan & Ekosistem Sawah Padi',
    titleEn: 'Food Web & Paddy Field Ecosystem Lab',
    form: 2,
    description: 'Uji kesan perubahan populasi organisma terhadap siratan makanan dan piramid bilangan.',
  },
  'ph-lab': {
    id: 'ph-lab',
    title: 'Makmal Skala pH & Peneutralan',
    titleEn: 'pH Scale & Neutralisation Lab',
    form: 2,
    description: 'Uji bahan harian dengan penunjuk semesta dan seimbangkan asid-alkali.',
  },
  'circuit-lab': {
    id: 'circuit-lab',
    title: 'Makmal Litar Bersiri & Selari',
    titleEn: 'Series & Parallel Circuit Lab',
    form: 2,
    description: 'Bina litar dengan suis dan mentol serta pantau bacaan ammeter dan voltmeter.',
  },
  'force-lever': {
    id: 'force-lever',
    title: 'Simulator Tuas & Momen Daya',
    titleEn: 'Lever & Moment of Force Simulator',
    form: 2,
    description: 'Seimbangkan beban dan daya pada jarak fulkrum berbeza.',
  },
  'heat-transfer-lab': {
    id: 'heat-transfer-lab',
    title: 'Makmal Pemindahan Haba (Konduksi, Perolakan & Sinaran)',
    titleEn: 'Heat Transfer Lab (Conduction, Convection & Radiation)',
    form: 2,
    description: 'Bandingkan konduksi rod logam/penebat, bayu laut dan darat serta penyerapan sinaran.',
  },
  'sound-wave': {
    id: 'sound-wave',
    title: 'Osiloskop Gelombang Bunyi',
    titleEn: 'Sound Wave Oscilloscope',
    form: 2,
    description: 'Ubah frekuensi dan amplitud untuk melihat perubahan kelangsingan dan kenyaringan.',
  },
  'respiration-sim': {
    id: 'respiration-sim',
    title: 'Simulator Mekanisme Pernafasan',
    titleEn: 'Breathing Mechanism Simulator',
    form: 3,
    description: 'Perhatikan diafragma, sangkar rusuk dan tekanan udara ketika tarik dan hembus nafas.',
  },
  'heart-circulation': {
    id: 'heart-circulation',
    title: 'Simulasi Jantung & Peredaran Darah',
    titleEn: 'Heart & Blood Circulation Simulator',
    form: 3,
    description: 'Jejaki aliran darah beroksigen dan terdeoksigen melalui empat ruang jantung.',
  },
  'reactivity-lab': {
    id: 'reactivity-lab',
    title: 'Makmal Siri Kereaktifan Logam & Pengekstrakan',
    titleEn: 'Metal Reactivity Series & Extraction Lab',
    form: 3,
    description: 'Uji tindak balas logam dengan oksigen dan pengekstrakan karbon dalam relau bagas.',
  },
  'thermo-lab': {
    id: 'thermo-lab',
    title: 'Makmal Termokimia (Eksotermik vs Endotermik)',
    titleEn: 'Thermochemistry Lab (Exothermic vs Endothermic)',
    form: 3,
    description: 'Campurkan bahan tindak balas dan ukur kenaikan atau penurunan suhu.',
  },
  'transformer-lab': {
    id: 'transformer-lab',
    title: 'Simulator Transformer Injak Naik & Turun',
    titleEn: 'Step-Up & Step-Down Transformer Simulator',
    form: 3,
    description: 'Ubah bilangan lilitan gegelung primer dan sekunder untuk mengira voltan output.',
  },
};

export interface LabRendererProps {
  labId: LabId;
  dlpMode?: boolean;
  onComplete?: () => void;
}

export function LabRenderer({ labId, dlpMode = false, onComplete }: LabRendererProps) {
  switch (labId) {
    case 'density-lab':
      return <DensityLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'cell-explorer':
      return <CellExplorerLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'matter-states':
      return <MatterStatesLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'periodic-table-lab':
      return <PeriodicTableLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'optics-prism':
      return <OpticsPrismLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'food-web-lab':
      return <FoodWebLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'ph-lab':
      return <PhLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'circuit-lab':
      return <CircuitLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'force-lever':
      return <ForceLeverLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'heat-transfer-lab':
      return <HeatTransferLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'sound-wave':
      return <SoundWaveLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'respiration-sim':
      return <RespirationLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'heart-circulation':
      return <HeartCirculationLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'reactivity-lab':
      return <ReactivityLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'thermo-lab':
      return <ThermoLab dlpMode={dlpMode} onComplete={onComplete} />;
    case 'transformer-lab':
      return <TransformerLab dlpMode={dlpMode} onComplete={onComplete} />;
  }
}

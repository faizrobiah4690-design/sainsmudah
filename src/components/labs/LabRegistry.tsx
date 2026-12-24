import { Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import { lazyWithRetry } from '../../lib/lazyWithRetry';
import type { LabId } from '../../types/science';
import { LAB_METADATA, type LabMetadata } from './labMetadata';

export { LAB_METADATA, type LabMetadata };

interface LabComponentProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

const LAZY_LABS: Record<LabId, LazyExoticComponent<ComponentType<LabComponentProps>>> = {
  'density-lab': lazyWithRetry(() => import('./DensityLab').then((m) => ({ default: m.DensityLab }))),
  'cell-explorer': lazyWithRetry(() => import('./CellExplorerLab').then((m) => ({ default: m.CellExplorerLab }))),
  'matter-states': lazyWithRetry(() => import('./MatterStatesLab').then((m) => ({ default: m.MatterStatesLab }))),
  'periodic-table-lab': lazyWithRetry(() => import('./PeriodicTableLab').then((m) => ({ default: m.PeriodicTableLab }))),
  'optics-prism': lazyWithRetry(() => import('./OpticsPrismLab').then((m) => ({ default: m.OpticsPrismLab }))),
  'food-web-lab': lazyWithRetry(() => import('./FoodWebLab').then((m) => ({ default: m.FoodWebLab }))),
  'ph-lab': lazyWithRetry(() => import('./PhLab').then((m) => ({ default: m.PhLab }))),
  'circuit-lab': lazyWithRetry(() => import('./CircuitLab').then((m) => ({ default: m.CircuitLab }))),
  'force-lever': lazyWithRetry(() => import('./ForceLeverLab').then((m) => ({ default: m.ForceLeverLab }))),
  'heat-transfer-lab': lazyWithRetry(() => import('./HeatTransferLab').then((m) => ({ default: m.HeatTransferLab }))),
  'sound-wave': lazyWithRetry(() => import('./SoundWaveLab').then((m) => ({ default: m.SoundWaveLab }))),
  'respiration-sim': lazyWithRetry(() => import('./RespirationLab').then((m) => ({ default: m.RespirationLab }))),
  'heart-circulation': lazyWithRetry(() => import('./HeartCirculationLab').then((m) => ({ default: m.HeartCirculationLab }))),
  'reactivity-lab': lazyWithRetry(() => import('./ReactivityLab').then((m) => ({ default: m.ReactivityLab }))),
  'thermo-lab': lazyWithRetry(() => import('./ThermoLab').then((m) => ({ default: m.ThermoLab }))),
  'transformer-lab': lazyWithRetry(() => import('./TransformerLab').then((m) => ({ default: m.TransformerLab }))),
};

function LabLoadingFallback({ title }: { title: string }) {
  return (
    <div
      className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border p-6 text-center"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div
        className="h-7 w-7 animate-spin rounded-full border-2 border-t-transparent"
        style={{ borderColor: 'var(--accent-primary)', borderTopColor: 'transparent' }}
        aria-hidden="true"
      />
      <p className="mt-3 text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
        Memuatkan {title}...
      </p>
    </div>
  );
}

export interface LabRendererProps {
  labId: LabId;
  dlpMode?: boolean;
  onComplete?: () => void;
}

export function LabRenderer({ labId, dlpMode = false, onComplete }: LabRendererProps) {
  const LabComponent = LAZY_LABS[labId];
  const meta = LAB_METADATA[labId];
  return (
    <Suspense fallback={<LabLoadingFallback title={meta?.title ?? 'Makmal Maya'} />}>
      <LabComponent dlpMode={dlpMode} onComplete={onComplete} />
    </Suspense>
  );
}

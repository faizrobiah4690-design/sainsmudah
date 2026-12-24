export type BiomeParticleKind =
  | 'pollen'
  | 'bubble'
  | 'spark'
  | 'star'
  | 'ember'
  | 'spore';

export interface GamePalette {
  sky: string;
  skyBottom: string;
  ground: string;
  brick: string;
  gold: string;
  crimson: string;
  cyan: string;
  violet: string;
  emerald: string;
  amber: string;
  space: string;
  ink: string;
  panel: string;
  panelBorder: string;
  dangerLane: string;
  fever: string;
  mintGlow: string;
  bezelBg: string;
  bezelRim: string;
  bgCanvas: string;
  bgSurface: string;
  bgElevated: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  inkOnAccent: string;
  accentPrimary: string;
  accentSoft: string;
  themeF1: string;
  themeF2: string;
  themeF3: string;
  danger: string;
  success: string;
}

export interface BiomeColors {
  skyTop: string;
  skyBottom: string;
  ground: string;
  accent: string;
  platform: string;
  hazard: string;
}

export interface BiomeAtmosphere {
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  particleKind: BiomeParticleKind;
  particleColor: string;
}

const FALLBACK_PALETTE: GamePalette = {
  sky: 'deepskyblue',
  skyBottom: 'aliceblue',
  ground: 'seagreen',
  brick: 'sienna',
  gold: 'gold',
  crimson: 'crimson',
  cyan: 'darkcyan',
  violet: 'blueviolet',
  emerald: 'mediumseagreen',
  amber: 'darkorange',
  space: 'midnightblue',
  ink: 'darkslategray',
  panel: 'mintcream',
  panelBorder: 'mediumaquamarine',
  dangerLane: 'rgba(214, 40, 57, 0.24)',
  fever: 'orange',
  mintGlow: 'rgba(0, 184, 107, 0.28)',
  bezelBg: 'darkslategray',
  bezelRim: 'seagreen',
  bgCanvas: 'white',
  bgSurface: 'white',
  bgElevated: 'whitesmoke',
  inkPrimary: 'darkslategray',
  inkSecondary: 'slategray',
  inkMuted: 'gray',
  inkOnAccent: 'white',
  accentPrimary: 'seagreen',
  accentSoft: 'honeydew',
  themeF1: 'seagreen',
  themeF2: 'teal',
  themeF3: 'chocolate',
  danger: 'crimson',
  success: 'seagreen',
};

let cachedThemeKey: string | null = null;
let cachedPalette: GamePalette | null = null;

function readVar(styles: CSSStyleDeclaration, name: string, fallback: string): string {
  const val = styles.getPropertyValue(name).trim();
  return val.length > 0 ? val : fallback;
}

export function readGamePalette(): GamePalette {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return FALLBACK_PALETTE;
  }

  const root = document.documentElement;
  const themeKey = root.getAttribute('data-theme') ?? 'light';
  if (cachedPalette && cachedThemeKey === themeKey) {
    return cachedPalette;
  }

  const styles = window.getComputedStyle(root);
  const next: GamePalette = {
    sky: readVar(styles, '--game-sky', FALLBACK_PALETTE.sky),
    skyBottom: readVar(styles, '--game-sky-bottom', FALLBACK_PALETTE.skyBottom),
    ground: readVar(styles, '--game-ground', FALLBACK_PALETTE.ground),
    brick: readVar(styles, '--game-brick', FALLBACK_PALETTE.brick),
    gold: readVar(styles, '--game-gold', FALLBACK_PALETTE.gold),
    crimson: readVar(styles, '--game-crimson', FALLBACK_PALETTE.crimson),
    cyan: readVar(styles, '--game-cyan', FALLBACK_PALETTE.cyan),
    violet: readVar(styles, '--game-violet', FALLBACK_PALETTE.violet),
    emerald: readVar(styles, '--game-emerald', FALLBACK_PALETTE.emerald),
    amber: readVar(styles, '--game-amber', FALLBACK_PALETTE.amber),
    space: readVar(styles, '--game-space', FALLBACK_PALETTE.space),
    ink: readVar(styles, '--game-ink', FALLBACK_PALETTE.ink),
    panel: readVar(styles, '--game-panel', FALLBACK_PALETTE.panel),
    panelBorder: readVar(styles, '--game-panel-border', FALLBACK_PALETTE.panelBorder),
    dangerLane: readVar(styles, '--game-danger-lane', FALLBACK_PALETTE.dangerLane),
    fever: readVar(styles, '--game-fever', FALLBACK_PALETTE.fever),
    mintGlow: readVar(styles, '--game-mint-glow', FALLBACK_PALETTE.mintGlow),
    bezelBg: readVar(styles, '--game-bezel-bg', FALLBACK_PALETTE.bezelBg),
    bezelRim: readVar(styles, '--game-bezel-rim', FALLBACK_PALETTE.bezelRim),
    bgCanvas: readVar(styles, '--bg-canvas', FALLBACK_PALETTE.bgCanvas),
    bgSurface: readVar(styles, '--bg-surface', FALLBACK_PALETTE.bgSurface),
    bgElevated: readVar(styles, '--bg-elevated', FALLBACK_PALETTE.bgElevated),
    inkPrimary: readVar(styles, '--ink-primary', FALLBACK_PALETTE.inkPrimary),
    inkSecondary: readVar(styles, '--ink-secondary', FALLBACK_PALETTE.inkSecondary),
    inkMuted: readVar(styles, '--ink-muted', FALLBACK_PALETTE.inkMuted),
    inkOnAccent: readVar(styles, '--ink-on-accent', FALLBACK_PALETTE.inkOnAccent),
    accentPrimary: readVar(styles, '--accent-primary', FALLBACK_PALETTE.accentPrimary),
    accentSoft: readVar(styles, '--accent-primary-soft', FALLBACK_PALETTE.accentSoft),
    themeF1: readVar(styles, '--theme-f1', FALLBACK_PALETTE.themeF1),
    themeF2: readVar(styles, '--theme-f2', FALLBACK_PALETTE.themeF2),
    themeF3: readVar(styles, '--theme-f3', FALLBACK_PALETTE.themeF3),
    danger: readVar(styles, '--danger', FALLBACK_PALETTE.danger),
    success: readVar(styles, '--success', FALLBACK_PALETTE.success),
  };

  cachedThemeKey = themeKey;
  cachedPalette = next;
  return next;
}

export function getBiomeColors(biomeKey: string, palette: GamePalette): BiomeColors {
  switch (biomeKey) {
    case 'meadow':
    case 'lab':
      return {
        skyTop: palette.sky,
        skyBottom: palette.skyBottom,
        ground: palette.ground,
        accent: palette.emerald,
        platform: palette.brick,
        hazard: palette.crimson,
      };
    case 'cell':
    case 'bio':
    case 'jungle':
      return {
        skyTop: palette.emerald,
        skyBottom: palette.panel,
        ground: palette.themeF1,
        accent: palette.gold,
        platform: palette.ground,
        hazard: palette.crimson,
      };
    case 'ocean':
    case 'acid':
    case 'water':
      return {
        skyTop: palette.cyan,
        skyBottom: palette.skyBottom,
        ground: palette.themeF2,
        accent: palette.gold,
        platform: palette.cyan,
        hazard: palette.danger,
      };
    case 'volcano':
    case 'thermo':
    case 'lava':
      return {
        skyTop: palette.crimson,
        skyBottom: palette.amber,
        ground: palette.brick,
        accent: palette.gold,
        platform: palette.themeF3,
        hazard: palette.gold,
      };
    case 'prism':
    case 'optic':
    case 'crystal':
      return {
        skyTop: palette.violet,
        skyBottom: palette.space,
        ground: palette.cyan,
        accent: palette.gold,
        platform: palette.violet,
        hazard: palette.crimson,
      };
    case 'electric':
    case 'cyber':
    case 'circuit':
      return {
        skyTop: palette.space,
        skyBottom: palette.cyan,
        ground: palette.themeF2,
        accent: palette.gold,
        platform: palette.cyan,
        hazard: palette.amber,
      };
    case 'space':
    case 'nebula':
    case 'orbit':
    case 'solar':
    case 'cosmos':
    default:
      return {
        skyTop: palette.space,
        skyBottom: palette.violet,
        ground: palette.panelBorder,
        accent: palette.gold,
        platform: palette.cyan,
        hazard: palette.crimson,
      };
  }
}

export function getBiomeAtmosphere(
  biomeKey: string,
  palette: GamePalette,
): BiomeAtmosphere {
  switch (biomeKey) {
    case 'meadow':
    case 'lab':
      return {
        skyTop: palette.sky,
        skyMid: palette.accentSoft,
        skyBottom: palette.skyBottom,
        particleKind: 'pollen',
        particleColor: palette.gold,
      };
    case 'cell':
    case 'bio':
    case 'jungle':
      return {
        skyTop: palette.themeF1,
        skyMid: palette.emerald,
        skyBottom: palette.panel,
        particleKind: 'spore',
        particleColor: palette.panel,
      };
    case 'ocean':
    case 'acid':
    case 'water':
      return {
        skyTop: palette.themeF2,
        skyMid: palette.cyan,
        skyBottom: palette.skyBottom,
        particleKind: 'bubble',
        particleColor: palette.inkOnAccent,
      };
    case 'volcano':
    case 'thermo':
    case 'lava':
      return {
        skyTop: palette.crimson,
        skyMid: palette.themeF3,
        skyBottom: palette.amber,
        particleKind: 'ember',
        particleColor: palette.gold,
      };
    case 'prism':
    case 'optic':
    case 'crystal':
      return {
        skyTop: palette.space,
        skyMid: palette.violet,
        skyBottom: palette.cyan,
        particleKind: 'spark',
        particleColor: palette.gold,
      };
    case 'electric':
    case 'cyber':
    case 'circuit':
      return {
        skyTop: palette.space,
        skyMid: palette.themeF2,
        skyBottom: palette.cyan,
        particleKind: 'spark',
        particleColor: palette.cyan,
      };
    case 'space':
    case 'nebula':
    case 'orbit':
    case 'solar':
    case 'cosmos':
    default:
      return {
        skyTop: palette.space,
        skyMid: palette.bezelBg,
        skyBottom: palette.violet,
        particleKind: 'star',
        particleColor: palette.gold,
      };
  }
}

import { projects } from '../data/projects';
import type { Project } from '../data/types';

/** The six stations of the Aperture experience. */
export type StationId =
  | 'skyv'
  | 'one-dental-lab'
  | 'wedding-invitation'
  | 'imsakiyah'
  | 'operator'
  | 'transmission';

export interface ProjectStation {
  id: StationId;
  no: string;
  project: Project;
}

/** Projects in data order (01–04), using their confirmed content. */
export const projectStations: ProjectStation[] = projects.map((project, index) => ({
  id: project.slug as StationId,
  no: String(index + 1).padStart(2, '0'),
  project,
}));

export const STATION_IDS: StationId[] = [
  ...projectStations.map((station) => station.id),
  'operator',
  'transmission',
];

export interface WorldTheme {
  no: string;
  accent: string;
  glow: string;
  surface: string;
  material: { ar: string; en: string };
}

/**
 * Per-world art direction. The accent only tints the world's DOM layer and
 * lighting; it never replaces the site's single ember signal.
 */
export const WORLD_THEMES: Record<StationId, WorldTheme> = {
  skyv: {
    no: '01',
    accent: '#c3d0d9',
    glow: 'rgba(120, 170, 220, 0.35)',
    surface: '#0b1620',
    material: { ar: 'كروم سائل', en: 'Liquid chrome' },
  },
  'one-dental-lab': {
    no: '02',
    accent: '#e9e3d4',
    glow: 'rgba(233, 227, 212, 0.3)',
    surface: '#10140f',
    material: { ar: 'بورسلين جراحي', en: 'Surgical porcelain' },
  },
  'wedding-invitation': {
    no: '03',
    accent: '#c9a3a0',
    glow: 'rgba(201, 163, 160, 0.32)',
    surface: '#170b0e',
    material: { ar: 'حرير نحاسي', en: 'Copper silk' },
  },
  imsakiyah: {
    no: '04',
    accent: '#7fbfa5',
    glow: 'rgba(127, 191, 165, 0.3)',
    surface: '#0a1020',
    material: { ar: 'زجاج زمردي', en: 'Emerald glass' },
  },
  operator: {
    no: '05',
    accent: '#cfc9ba',
    glow: 'rgba(236, 230, 216, 0.22)',
    surface: '#0a0b0b',
    material: { ar: 'فراغ هادئ', en: 'Quiet space' },
  },
  transmission: {
    no: '06',
    accent: '#ff4d2e',
    glow: 'rgba(255, 77, 46, 0.3)',
    surface: '#0a0b0b',
    material: { ar: 'إشارة', en: 'Signal' },
  },
};

export function isProjectStation(id: StationId): boolean {
  return projectStations.some((station) => station.id === id);
}

export function stationIndex(id: StationId): number {
  return Math.max(0, STATION_IDS.indexOf(id));
}

export function neighbourStation(id: StationId, direction: 1 | -1): StationId {
  const index = stationIndex(id);
  return STATION_IDS[(index + direction + STATION_IDS.length) % STATION_IDS.length];
}

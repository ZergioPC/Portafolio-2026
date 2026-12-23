import skills from '@/db/skills.json';
import type { Lang } from './ui';

/** Stable keys aligned by index with `src/db/skills.json`. */
const skillKeys = [
  'modelado3d',
  'animacion',
  'desarrolloWeb',
  'gameDev',
  'produccionMusical',
  'transmisiones',
  'disenoGrafico',
] as const;

type SkillKey = (typeof skillKeys)[number];

interface SkillLabels {
  name: string;
  specialties: readonly string[];
}

// ES labels come from `skills.json`; EN must match the same keys and shape.
const es = Object.fromEntries(
  skillKeys.map((key, index) => [
    key,
    { name: skills[index].name, specialties: skills[index].specialties },
  ]),
) as Record<SkillKey, SkillLabels>;

const en: typeof es = {
  modelado3d: {
    name: '3D Modeling',
    specialties: ['Hard Surface', 'Low Poly', 'UV Mapping', 'Texturing'],
  },
  animacion: {
    name: 'Animation',
    specialties: ['2D', '3D', 'Motion Graphics', 'Rigging'],
  },
  desarrolloWeb: {
    name: 'Web Development',
    specialties: ['Frontend', 'Responsive Design', 'UI/UX', 'Accessibility'],
  },
  gameDev: {
    name: 'Game Development',
    specialties: ['Gameplay Programming', 'Level Design', 'Prototyping', 'Game Mechanics'],
  },
  produccionMusical: {
    name: 'Music Production',
    specialties: ['Composition', 'Mixing', 'Sound Design', 'Arrangement'],
  },
  transmisiones: {
    name: 'Live Broadcasts',
    specialties: ['Scene Setup', 'Live Audio', 'Streaming', 'Overlays'],
  },
  disenoGrafico: {
    name: 'Graphic Design',
    specialties: ['Branding', 'Illustration', 'Image Editing', 'Visual Composition'],
  },
};

const dictionaries: Record<Lang, Record<SkillKey, SkillLabels>> = { es, en };

/** Skills data with localized category names and specialties. */
export function getLocalizedSkills(lang: Lang) {
  const dict = dictionaries[lang];
  return skills.map((skill, index) => {
    const labels = dict[skillKeys[index]];
    return {
      ...skill,
      name: labels?.name ?? skill.name,
      specialties: [...(labels?.specialties ?? skill.specialties)],
    };
  });
}

import type { Generation } from '../types/forum';

/** All 7 Nissan Z generations, in display order (spec section 2.1). */
export const generations: Generation[] = [
  {
    id: 's30',
    chassis: 'S30',
    models: ['Datsun 240Z', 'Datsun 260Z', 'Datsun 280Z'],
    years: '1969–1978',
    engines: ['L24', 'L26', 'L28'],
    summary: 'The original Z. A light, long-hood coupe with a smooth SOHC straight-six.',
    knownFor: ['L-series six', 'SU carbs', 'Classic lines', 'Restoration'],
    color: '#E8B23A',
    order: 1,
  },
  {
    id: 's130',
    chassis: 'S130',
    models: ['Datsun 280ZX'],
    years: '1979–1983',
    engines: ['L28E', 'L28ET'],
    summary: 'A more comfortable grand tourer Z, offered with the factory turbo L28ET.',
    knownFor: ['L28ET turbo', '2+2 option', 'T-tops', 'Grand tourer'],
    color: '#C9A27E',
    order: 2,
  },
  {
    id: 'z31',
    chassis: 'Z31',
    models: ['Nissan 300ZX'],
    years: '1984–1989',
    engines: ['VG30E', 'VG30ET'],
    summary: 'The first V6 Z, with a wedge shape, optional turbo, and an early digital dash.',
    knownFor: ['VG30 V6', 'Digital dash', 'Shiro Special', '80s wedge'],
    color: '#8E9BAA',
    order: 3,
  },
  {
    id: 'z32',
    chassis: 'Z32',
    models: ['Nissan 300ZX'],
    years: '1990–2000',
    engines: ['VG30DE', 'VG30DETT'],
    summary: 'The twin-turbo icon. Tight engine bay, twin turbos, and optional Super HICAS.',
    knownFor: ['VG30DETT', 'Twin Turbo', 'T-top', 'Tight engine bay'],
    color: '#3B82F6',
    order: 4,
  },
  {
    id: 'z33',
    chassis: 'Z33',
    models: ['Nissan 350Z'],
    years: '2003–2008',
    engines: ['VQ35DE', 'VQ35HR'],
    summary: 'The Z returns. A rear-drive coupe with the VQ35 and strong aftermarket support.',
    knownFor: ['VQ35DE', 'VQ35HR', 'Gallery gasket', 'Track and drift'],
    color: '#F97316',
    order: 5,
  },
  {
    id: 'z34',
    chassis: 'Z34',
    models: ['Nissan 370Z'],
    years: '2009–2020',
    engines: ['VQ37VHR'],
    summary: 'A sharper, stiffer 350Z successor with the VQ37VHR and SynchroRev Match.',
    knownFor: ['VQ37VHR', 'CSC issues', 'NISMO', 'SynchroRev Match'],
    color: '#A855F7',
    order: 6,
  },
  {
    id: 'rz34',
    chassis: 'RZ34',
    models: ['Nissan Z Sport', 'Nissan Z Performance', 'Nissan Z Proto Spec', 'Nissan Z NISMO'],
    years: '2023–present',
    engines: ['VR30DDTT'],
    summary: 'The newest Z. Retro-inspired styling with the twin-turbo VR30DDTT.',
    knownFor: ['VR30DDTT', 'Twin turbo', 'Retro styling', 'NISMO'],
    color: '#E10600',
    order: 7,
  },
];

/** The "All Generations" entry for the switcher (not a real generation id). */
export const allGenerationsOption = {
  id: 'all' as const,
  chassis: 'All',
  label: 'All Generations',
  years: '1969–present',
  color: '#9AA1AD',
  order: 0,
};

export const generationById: Record<Generation['id'], Generation> = Object.fromEntries(
  generations.map((g) => [g.id, g]),
) as Record<Generation['id'], Generation>;

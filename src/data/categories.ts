import type { Category } from '../types/forum';

/** The 6 core subcategories (spec section 2.2). */
export const categories: Category[] = [
  {
    id: 'diy',
    label: 'DIY & Tech Guides',
    shortLabel: 'DIY',
    description: 'Step-by-step guides with tools, time, difficulty, and torque specs.',
  },
  {
    id: 'builds',
    label: 'Build Journals',
    shortLabel: 'Builds',
    description: 'Owner build logs with specs, power figures, and mod timelines.',
  },
  {
    id: 'engine',
    label: 'Engine & Forced Induction',
    shortLabel: 'Engine',
    description: 'Engines, turbos, tuning, intake, and exhaust.',
  },
  {
    id: 'chassis',
    label: 'Brakes, Suspension & Fitment',
    shortLabel: 'Chassis',
    description: 'Brakes, coilovers, sway bars, wheels, offsets, and tires.',
  },
  {
    id: 'maintenance',
    label: 'Maintenance & Troubleshooting',
    shortLabel: 'Maintenance',
    description: 'Service questions and fixes. Solved threads show the answer at the top.',
  },
  {
    id: 'marketplace',
    label: 'Marketplace (FS / WTB)',
    shortLabel: 'Market',
    description: 'Parts and cars for sale or wanted, with price, location, and fitment.',
  },
];

/** The "All Posts" entry for the subcategory pills. */
export const allCategoriesOption = {
  id: 'all' as const,
  label: 'All Posts',
  shortLabel: 'All',
};

export const categoryById: Record<Category['id'], Category> = Object.fromEntries(
  categories.map((c) => [c.id, c]),
) as Record<Category['id'], Category>;

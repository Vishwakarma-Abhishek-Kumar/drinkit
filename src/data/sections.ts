import type { ProductSection } from '@/types';
import { discountPercent } from '@/utils/format';

const byPopularity = (a: { popularity: number }, b: { popularity: number }) => b.popularity - a.popularity;

export const SECTIONS: ProductSection[] = [
  { id: 'bestsellers', title: 'Bestsellers', subtitle: 'What everyone’s sipping right now', filter: (p) => p.tags.includes('bestseller'), sort: byPopularity },
  { id: 'trending', title: 'Trending Drinks', subtitle: 'Hot picks this week', filter: (p) => p.tags.includes('trending'), sort: byPopularity },
  { id: 'summer', title: 'Cold Drinks for Summer', subtitle: 'Beat the heat, chill instantly', filter: (p) => p.tags.includes('summer'), sort: byPopularity },
  { id: 'energy', title: 'Energy Boosters', subtitle: 'Fuel for long days & late nights', filter: (p) => p.tags.includes('energy') || p.category === 'energy-drinks', sort: byPopularity },
  { id: 'juices', title: 'Fresh Juice Collection', subtitle: 'Real fruit, real refreshing', filter: (p) => p.category === 'juices', sort: byPopularity },
  { id: 'coffee', title: 'Coffee Lovers', subtitle: 'Hot brews & chilled cans', filter: (p) => p.tags.includes('coffee'), sort: byPopularity },
  { id: 'healthy', title: 'Healthy & Protein Drinks', subtitle: 'Feel-good sips, guilt-free', filter: (p) => p.tags.includes('healthy') || p.category === 'protein-drinks', sort: byPopularity },
  {
    id: 'under-99', title: 'Under ₹99', subtitle: 'Big refreshment, small price', filter: (p) => p.variants[0].price < 99,
    sort: (a, b) => discountPercent(b.variants[0]) - discountPercent(a.variants[0]) || b.popularity - a.popularity,
  },
  { id: 'new', title: 'Newly Added', subtitle: 'Fresh on the shelves', filter: (p) => p.tags.includes('new'), sort: (a, b) => b.addedAt.localeCompare(a.addedAt) },
];

export const SECTION_MAP = Object.fromEntries(SECTIONS.map((s) => [s.id, s]));

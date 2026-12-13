import type { Category } from '@/types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Drinks', short: 'All', bg: '#FFF4C2', visual: { shape: 'can', body: '#FFD233', accent: '#111111', text: '#111111', label: 'ALL', sub: 'DRINKS', motif: 'bolt', motifColor: '#111111' } },
  { id: 'soft-drinks', name: 'Soft Drinks', short: 'Soft Drinks', bg: '#FFE3E3', visual: { shape: 'can', body: '#E41E2B', accent: '#FFFFFF', text: '#FFFFFF', label: 'COLA', sub: 'FIZZ', font: 'script', motif: 'ribbon', motifColor: '#FFFFFF' } },
  { id: 'energy-drinks', name: 'Energy Drinks', short: 'Energy', bg: '#E4ECFF', visual: { shape: 'slimcan', body: '#1E3F8F', accent: '#C8CED6', text: '#FFD233', label: 'ENERGY', sub: 'BOOST', motif: 'bolt', motifColor: '#FFD233' } },
  { id: 'juices', name: 'Juices', short: 'Juices', bg: '#FFEBD6', visual: { shape: 'carton', body: '#F7941D', accent: '#3FA34D', text: '#FFFFFF', label: 'JUICE', sub: 'FRUIT', motif: 'fruit', motifColor: '#FFD34D' } },
  { id: 'water', name: 'Water', short: 'Water', bg: '#DDF4FF', visual: { shape: 'pet', body: '#0090D6', accent: '#FFFFFF', text: '#FFFFFF', liquid: '#D9F1FF', cap: '#0090D6', label: 'WATER', motif: 'drop', motifColor: '#7FD3FF' } },
  { id: 'milk-dairy', name: 'Milk & Dairy', short: 'Dairy', bg: '#EEF6FF', visual: { shape: 'carton', body: '#FFFFFF', accent: '#2F6FD6', text: '#2F6FD6', label: 'MILK', sub: 'FRESH', motif: 'drop', motifColor: '#BFD7FF' } },
  { id: 'cold-coffee', name: 'Cold Coffee', short: 'Cold Coffee', bg: '#F3E6DB', visual: { shape: 'glass', body: '#6B4226', accent: '#F4E3D0', text: '#F4E3D0', liquid: '#8A5A3B', cap: '#2A1A10', label: 'COLD', sub: 'COFFEE', motif: 'bean', motifColor: '#3B1F14' } },
  { id: 'tea-coffee', name: 'Tea & Coffee', short: 'Tea & Coffee', bg: '#F6EDE4', visual: { shape: 'jar', body: '#C8102E', accent: '#3B1F14', text: '#FFFFFF', liquid: '#3B1F14', cap: '#C8102E', label: 'COFFEE', motif: 'bean', motifColor: '#3B1F14' } },
  { id: 'protein-drinks', name: 'Protein Drinks', short: 'Protein', bg: '#EAF7EC', visual: { shape: 'pet', body: '#1B1B1B', accent: '#34C759', text: '#34C759', liquid: '#5B3A29', cap: '#34C759', label: 'PROTEIN', motif: 'bolt', motifColor: '#34C759' } },
  { id: 'sports-drinks', name: 'Sports Drinks', short: 'Sports', bg: '#FFF0E0', visual: { shape: 'pet', body: '#FF6A00', accent: '#111111', text: '#FFFFFF', liquid: '#5EC8FF', cap: '#FF6A00', label: 'SPORT', motif: 'bolt', motifColor: '#111111' } },
  { id: 'mocktails', name: 'Mocktails', short: 'Mocktails', bg: '#E5FBF1', visual: { shape: 'glass', body: '#2BB673', accent: '#FFFFFF', text: '#FFFFFF', liquid: '#B9F5D0', cap: '#C0C0C0', label: 'MOJITO', motif: 'leaf', motifColor: '#FFFFFF' } },
  { id: 'flavoured-water', name: 'Flavoured Water', short: 'Flavoured', bg: '#F1E8FF', visual: { shape: 'pet', body: '#8E44AD', accent: '#FFFFFF', text: '#FFFFFF', liquid: '#F3D9FF', cap: '#8E44AD', label: 'INFUSED', motif: 'fruit', motifColor: '#F7A8C8' } },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<Category['id'], Category>;

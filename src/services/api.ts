/**
 * Mock data layer. Every function is async and returns plain data so the UI can be
 * pointed at a real backend later by swapping these implementations for fetch calls.
 */
import { PRODUCTS, PRODUCT_BY_SLUG, PRODUCT_BY_ID } from '@/data/products';
import { SECTION_MAP } from '@/data/sections';
import type { Order, Product, ProductQuery } from '@/types';
import { discountPercent } from '@/utils/format';

const LATENCY = 320;
const wait = (ms = LATENCY) => new Promise((r) => setTimeout(r, ms));

export function matchesSearch(p: Product, q: string) {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  const hay = `${p.name} ${p.brand} ${p.category.replace('-', ' ')} ${p.tags.join(' ')} ${p.description}`.toLowerCase();
  return needle.split(/\s+/).every((word) => hay.includes(word));
}

/** Pure, synchronous filtering — shared by the API and instant search suggestions. */
export function queryProducts(query: ProductQuery): Product[] {
  const { category, brands, minPrice, maxPrice, sort = 'popularity', q, section } = query;
  let list = PRODUCTS.filter((p) => {
    if (category && category !== 'all' && p.category !== category) return false;
    if (brands && brands.length && !brands.includes(p.brand)) return false;
    const price = p.variants[0].price;
    if (minPrice != null && price < minPrice) return false;
    if (maxPrice != null && price > maxPrice) return false;
    if (q && !matchesSearch(p, q)) return false;
    if (section && SECTION_MAP[section] && !SECTION_MAP[section].filter(p)) return false;
    return true;
  });
  list = [...list];
  switch (sort) {
    case 'price-asc':
      list.sort((a, b) => a.variants[0].price - b.variants[0].price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.variants[0].price - a.variants[0].price);
      break;
    case 'discount':
      list.sort((a, b) => discountPercent(b.variants[0]) - discountPercent(a.variants[0]));
      break;
    case 'newest':
      list.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
      break;
    default:
      list.sort((a, b) => b.popularity - a.popularity);
  }
  return list;
}

export const api = {
  async getProducts(query: ProductQuery = {}): Promise<Product[]> {
    await wait();
    return queryProducts(query);
  },
  async getProduct(slug: string): Promise<Product | null> {
    await wait(220);
    return PRODUCT_BY_SLUG.get(slug) ?? null;
  },
  async placeOrder(order: Order): Promise<Order> {
    // Simulated payment + order creation. No real payment is processed.
    await wait(1600);
    return order;
  },
};

export function similarProducts(product: Product, limit = 10): Product[] {
  return PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category) || b.popularity - a.popularity)
    .slice(0, limit);
}

/** Simple complementary pairing for "Frequently bought together". */
const PAIRINGS: Partial<Record<Product['category'], Product['category'][]>> = {
  'soft-drinks': ['water', 'mocktails', 'energy-drinks'],
  'energy-drinks': ['water', 'sports-drinks', 'cold-coffee'],
  juices: ['water', 'milk-dairy', 'protein-drinks'],
  water: ['soft-drinks', 'juices', 'sports-drinks'],
  'milk-dairy': ['tea-coffee', 'juices', 'protein-drinks'],
  'cold-coffee': ['protein-drinks', 'energy-drinks', 'milk-dairy'],
  'tea-coffee': ['milk-dairy', 'cold-coffee', 'water'],
  'protein-drinks': ['sports-drinks', 'water', 'juices'],
  'sports-drinks': ['water', 'protein-drinks', 'energy-drinks'],
  mocktails: ['water', 'soft-drinks', 'flavoured-water'],
  'flavoured-water': ['mocktails', 'water', 'juices'],
};

export function frequentlyBoughtWith(product: Product, limit = 2): Product[] {
  const cats = PAIRINGS[product.category] ?? [];
  const picks: Product[] = [];
  for (const cat of cats) {
    const best = PRODUCTS.filter((p) => p.category === cat && p.id !== product.id && !picks.includes(p)).sort(
      (a, b) => b.popularity - a.popularity,
    )[0];
    if (best) picks.push(best);
    if (picks.length >= limit) break;
  }
  return picks;
}

export const getProductById = (id: string) => PRODUCT_BY_ID.get(id);

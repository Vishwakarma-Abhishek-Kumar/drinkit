export type CategoryId =
  | 'all'
  | 'soft-drinks'
  | 'energy-drinks'
  | 'juices'
  | 'water'
  | 'milk-dairy'
  | 'cold-coffee'
  | 'tea-coffee'
  | 'protein-drinks'
  | 'sports-drinks'
  | 'mocktails'
  | 'flavoured-water';

export type ProductTag =
  | 'bestseller'
  | 'trending'
  | 'summer'
  | 'energy'
  | 'juice'
  | 'coffee'
  | 'healthy'
  | 'new'
  | 'sugar-free';

/** Packaging shapes the illustration renderer knows how to draw. */
export type ContainerShape = 'can' | 'slimcan' | 'pet' | 'glass' | 'carton' | 'minicarton' | 'pouch' | 'jar';

export interface ProductVisual {
  shape: ContainerShape;
  /** Main pack colour (can body, carton face, PET label band). */
  body: string;
  /** Secondary label colour (stripes, wave, side face). */
  accent: string;
  /** Text colour on the label. */
  text: string;
  /** Liquid colour for see-through packs. */
  liquid?: string;
  /** Cap / lid colour. */
  cap?: string;
  /** Text printed on the pack; defaults to brand. */
  label?: string;
  /** Small secondary line printed on the pack. */
  sub?: string;
  /** Lettering style for the brand name. */
  font?: 'script' | 'sans' | 'condensed';
  /** Signature graphic drawn behind the label. */
  motif?: 'ribbon' | 'globe' | 'sun' | 'claw' | 'leaf' | 'drop' | 'bolt' | 'fruit' | 'bean' | 'stripes';
  /** Colour for the motif (defaults to accent). */
  motifColor?: string;
  /** Brand mark key (see BrandLogo); when set it replaces the plain text label. */
  logo?: string;
  /** Real-world bottle silhouette for `pet` packs. */
  bottle?: 'standard' | 'contour' | 'swirl' | 'water' | 'sport' | 'squat' | 'sting' | 'juice' | 'longneck' | 'tea';
}

export interface ProductVariant {
  id: string;
  size: string;
  price: number;
  mrp: number;
}

export interface NutritionRow {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, 'all'>;
  description: string;
  variants: ProductVariant[];
  tags: ProductTag[];
  rating: number;
  ratingCount: number;
  /** Higher = more popular; used for "Popularity" sorting. */
  popularity: number;
  deliveryMins: number;
  highlights: string[];
  ingredients?: string;
  nutrition?: NutritionRow[];
  storage?: string;
  visual: ProductVisual;
  /** ISO date the product was listed (drives "Newly Added"). */
  addedAt: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  bg: string;
  visual: ProductVisual;
}

export interface ProductSection {
  id: string;
  title: string;
  subtitle: string;
  /** Returns products for this rail. */
  filter: (p: Product) => boolean;
  sort?: (a: Product, b: Product) => number;
}

export interface CartLine {
  key: string;
  productId: string;
  variantId: string;
  qty: number;
}

/** A cart line joined with its product + variant for display. */
export interface ResolvedCartLine extends CartLine {
  product: Product;
  variant: ProductVariant;
}

export interface DeliveryLocation {
  id: string;
  area: string;
  city: string;
  pincode: string;
  eta: number;
}

export interface Address {
  label: 'Home' | 'Work' | 'Other';
  house: string;
  area: string;
  landmark: string;
  city: string;
  pincode: string;
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
}

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface BillBreakdown {
  itemCount: number;
  mrpTotal: number;
  subtotal: number;
  productSavings: number;
  couponDiscount: number;
  deliveryFee: number;
  handlingFee: number;
  grandTotal: number;
  totalSavings: number;
  freeDeliveryRemaining: number;
}

export interface OrderLine {
  productId: string;
  variantId: string;
  name: string;
  brand: string;
  size: string;
  price: number;
  mrp: number;
  qty: number;
}

export interface Order {
  id: string;
  createdAt: string;
  etaMinutes: number;
  lines: OrderLine[];
  bill: BillBreakdown;
  address: Address;
  customer: Customer;
  instructions: string;
  payment: PaymentMethod;
  coupon?: string;
}

export interface User {
  name: string;
  phone: string;
  email: string;
}

export type SortOption = 'popularity' | 'price-asc' | 'price-desc' | 'discount' | 'newest';

export interface ProductQuery {
  category?: CategoryId;
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: SortOption;
  q?: string;
  section?: string;
}

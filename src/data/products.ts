import type { NutritionRow, Product, ProductTag, ProductVariant, ProductVisual } from '@/types';

/* ------------------------------------------------------------------ */
/*  Category defaults: shared copy that individual products override   */
/* ------------------------------------------------------------------ */

type Cat = Product['category'];

const DEFAULTS: Record<Cat, { storage: string; ingredients: string; nutrition: NutritionRow[]; mins: number }> = {
  'soft-drinks': {
    storage: 'Store in a cool, dry place away from direct sunlight. Best served chilled. Consume within 24 hours of opening.',
    ingredients: 'Carbonated water, sugar, acidity regulator (338), natural colour (150d), caffeine, added flavours (natural & nature-identical).',
    nutrition: [
      { label: 'Energy', value: '44 kcal' },
      { label: 'Carbohydrates', value: '10.9 g' },
      { label: 'Total sugars', value: '10.9 g' },
      { label: 'Protein', value: '0 g' },
      { label: 'Fat', value: '0 g' },
    ],
    mins: 8,
  },
  'energy-drinks': {
    storage: 'Store in a cool, dry place. Serve chilled. Not recommended for children, pregnant or lactating women, or persons sensitive to caffeine.',
    ingredients: 'Carbonated water, sucrose, glucose, acidity regulator (330), taurine, caffeine, vitamins (B3, B5, B6, B12), colours (150d), flavours.',
    nutrition: [
      { label: 'Energy', value: '46 kcal' },
      { label: 'Carbohydrates', value: '11 g' },
      { label: 'Caffeine', value: '32 mg' },
      { label: 'Taurine', value: '400 mg' },
    ],
    mins: 9,
  },
  juices: {
    storage: 'Store in a cool, dry place. Once opened, refrigerate and consume within 2 days. Shake well before use.',
    ingredients: 'Water, fruit juice concentrate / pulp, sugar, acidity regulator (330), antioxidant (300), stabiliser (440).',
    nutrition: [
      { label: 'Energy', value: '56 kcal' },
      { label: 'Carbohydrates', value: '13.8 g' },
      { label: 'Total sugars', value: '12.6 g' },
      { label: 'Vitamin C', value: '12 mg' },
    ],
    mins: 9,
  },
  water: {
    storage: 'Store in a clean, cool and dry place away from direct sunlight and strong odours.',
    ingredients: 'Purified / natural mineral water, added minerals (magnesium sulphate, potassium bicarbonate).',
    nutrition: [
      { label: 'Energy', value: '0 kcal' },
      { label: 'Sodium', value: '< 5 mg' },
      { label: 'pH', value: '7.0 – 7.5' },
    ],
    mins: 7,
  },
  'milk-dairy': {
    storage: 'Keep refrigerated below 4°C. UHT packs can be stored at room temperature until opened; refrigerate after opening and consume within 24 hours.',
    ingredients: 'Toned milk, milk solids, sugar, stabiliser (407), permitted natural flavours.',
    nutrition: [
      { label: 'Energy', value: '72 kcal' },
      { label: 'Protein', value: '3.2 g' },
      { label: 'Carbohydrates', value: '10.4 g' },
      { label: 'Fat', value: '2.0 g' },
      { label: 'Calcium', value: '120 mg' },
    ],
    mins: 10,
  },
  'cold-coffee': {
    storage: 'Store in a cool, dry place. Best served chilled. Refrigerate after opening and consume immediately.',
    ingredients: 'Milk, water, sugar, coffee extract, milk solids, stabilisers (418, 407), emulsifier (471).',
    nutrition: [
      { label: 'Energy', value: '68 kcal' },
      { label: 'Protein', value: '2.6 g' },
      { label: 'Carbohydrates', value: '10.2 g' },
      { label: 'Caffeine', value: '45 mg' },
    ],
    mins: 10,
  },
  'tea-coffee': {
    storage: 'Store in an airtight container in a cool, dry place. Close the lid tightly after every use.',
    ingredients: '100% coffee / tea.',
    nutrition: [
      { label: 'Energy (per cup)', value: '2 kcal' },
      { label: 'Caffeine (per cup)', value: '60 – 80 mg' },
    ],
    mins: 11,
  },
  'protein-drinks': {
    storage: 'Store in a cool, dry place. Refrigerate after opening and consume within 24 hours.',
    ingredients: 'Toned milk, milk protein concentrate, whey protein, cocoa / natural flavours, stabilisers (407, 418).',
    nutrition: [
      { label: 'Energy', value: '160 kcal' },
      { label: 'Protein', value: '15 g' },
      { label: 'Carbohydrates', value: '16 g' },
      { label: 'Added sugar', value: '0 g' },
    ],
    mins: 10,
  },
  'sports-drinks': {
    storage: 'Store in a cool, dry place. Serve chilled. Consume within 24 hours of opening.',
    ingredients: 'Water, sucrose, dextrose, acidity regulator (330), electrolytes (sodium chloride, sodium citrate, monopotassium phosphate), colours, flavours.',
    nutrition: [
      { label: 'Energy', value: '25 kcal' },
      { label: 'Carbohydrates', value: '6 g' },
      { label: 'Sodium', value: '45 mg' },
      { label: 'Potassium', value: '12 mg' },
    ],
    mins: 9,
  },
  mocktails: {
    storage: 'Store in a cool, dry place away from sunlight. Serve chilled over ice.',
    ingredients: 'Carbonated water, sugar, acidity regulators (330, 331), natural flavours, quinine (tonic only).',
    nutrition: [
      { label: 'Energy', value: '38 kcal' },
      { label: 'Carbohydrates', value: '9.4 g' },
      { label: 'Alcohol', value: '0%' },
    ],
    mins: 10,
  },
  'flavoured-water': {
    storage: 'Store in a cool, dry place. Serve chilled. Consume within 24 hours of opening.',
    ingredients: 'Carbonated / purified water, sugar, acidity regulator (330), natural flavours, vitamins.',
    nutrition: [
      { label: 'Energy', value: '22 kcal' },
      { label: 'Carbohydrates', value: '5.5 g' },
      { label: 'Vitamin C', value: '15 mg' },
    ],
    mins: 9,
  },
};

/* ------------------------------------------------------------------ */
/*  Builder                                                           */
/* ------------------------------------------------------------------ */

interface Def {
  id: string;
  name: string;
  brand: string;
  category: Cat;
  description: string;
  variants: [string, number, number][]; // [size, price, mrp]
  tags?: ProductTag[];
  rating: number;
  ratingCount: number;
  popularity: number;
  highlights: string[];
  visual: ProductVisual;
  addedAt?: string;
  ingredients?: string;
  nutrition?: NutritionRow[];
  storage?: string;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

function make(d: Def): Product {
  const base = DEFAULTS[d.category];
  const variants: ProductVariant[] = d.variants.map(([size, price, mrp]) => ({
    id: `${d.id}-${slugify(size)}`,
    size,
    price,
    mrp,
  }));
  return {
    id: d.id,
    slug: slugify(d.name.toLowerCase().includes(d.brand.toLowerCase()) ? d.name : `${d.brand} ${d.name}`),
    name: d.name,
    brand: d.brand,
    category: d.category,
    description: d.description,
    variants,
    tags: d.tags ?? [],
    rating: d.rating,
    ratingCount: d.ratingCount,
    popularity: d.popularity,
    deliveryMins: base.mins,
    highlights: d.highlights,
    ingredients: d.ingredients ?? base.ingredients,
    nutrition: d.nutrition ?? base.nutrition,
    storage: d.storage ?? base.storage,
    visual: d.visual,
    addedAt: d.addedAt ?? '2026-06-01',
  };
}

/* ------------------------------------------------------------------ */
/*  Catalogue                                                         */
/* ------------------------------------------------------------------ */

const DEFS: Def[] = [
  /* ---------------------------- Soft drinks ---------------------------- */
  {
    id: 'p001', name: 'Coca-Cola Original Taste Soft Drink', brand: 'Coca-Cola', category: 'soft-drinks',
    description: 'The iconic, refreshing cola with its unmistakable crisp taste. Perfect with meals, movies and every celebration in between.',
    variants: [['750 ml', 45, 50], ['300 ml Can', 40, 40], ['2.25 L', 95, 105]],
    tags: ['bestseller', 'trending', 'summer'], rating: 4.6, ratingCount: 48210, popularity: 99,
    highlights: ['Iconic cola taste', 'Best served ice-cold', 'Great with food'],
    visual: { shape: 'pet', bottle: 'contour', body: '#E41E2B', accent: '#FFFFFF', text: '#FFFFFF', liquid: '#2B1308', cap: '#E41E2B', label: 'Coca-Cola', sub: 'ORIGINAL TASTE', font: 'script', motif: 'ribbon', motifColor: '#FFFFFF' },
  },
  {
    id: 'p002', name: 'Coca-Cola Zero Sugar', brand: 'Coca-Cola', category: 'soft-drinks',
    description: 'All the great Coca-Cola taste you love with zero sugar and zero calories.',
    variants: [['750 ml', 45, 50], ['300 ml Can', 40, 45]],
    tags: ['sugar-free', 'trending', 'new'], rating: 4.4, ratingCount: 9120, popularity: 84, addedAt: '2026-11-20',
    highlights: ['Zero sugar', 'Zero calories', 'Classic cola taste'],
    ingredients: 'Carbonated water, acidity regulator (338, 331), natural colour (150d), sweeteners (951, 950), caffeine, flavours.',
    nutrition: [{ label: 'Energy', value: '0.3 kcal' }, { label: 'Total sugars', value: '0 g' }, { label: 'Caffeine', value: '9.6 mg' }],
    visual: { shape: 'pet', bottle: 'contour', body: '#141414', accent: '#E41E2B', text: '#E41E2B', liquid: '#2B1308', cap: '#141414', label: 'Coca-Cola', sub: 'ZERO SUGAR', font: 'script', motif: 'ribbon', motifColor: '#E41E2B' },
  },
  {
    id: 'p003', name: 'Pepsi Soft Drink', brand: 'Pepsi', category: 'soft-drinks',
    description: 'Bold, refreshing and full of fizz — Pepsi delivers the cola kick that goes with every mood and every meal.',
    variants: [['750 ml', 40, 45], ['250 ml Can', 35, 40], ['2.25 L', 90, 100]],
    tags: ['bestseller', 'summer'], rating: 4.5, ratingCount: 35110, popularity: 95,
    highlights: ['Bold cola taste', 'Extra fizz', 'Party essential'],
    visual: { shape: 'pet', body: '#004B93', accent: '#E32934', text: '#FFFFFF', liquid: '#2B1308', cap: '#004B93', label: 'PEPSI', motif: 'globe', bottle: 'swirl' },
  },
  {
    id: 'p004', name: 'Pepsi Black No Sugar', brand: 'Pepsi', category: 'soft-drinks',
    description: 'Maximum taste, zero sugar. A bold cola for those who want all the punch without the sugar.',
    variants: [['250 ml Can', 35, 40]],
    tags: ['sugar-free'], rating: 4.3, ratingCount: 5220, popularity: 72,
    highlights: ['No sugar', 'Bold taste', 'Low calorie'],
    nutrition: [{ label: 'Energy', value: '0.4 kcal' }, { label: 'Total sugars', value: '0 g' }],
    visual: { shape: 'can', body: '#0B0B0B', accent: '#1E6BD6', text: '#FFFFFF', label: 'PEPSI', sub: 'BLACK · NO SUGAR', motif: 'globe' },
  },
  {
    id: 'p005', name: 'Sprite Lime Flavoured Soft Drink', brand: 'Sprite', category: 'soft-drinks',
    description: 'Clear, crisp lemon-lime refreshment that cuts through the heat. Caffeine-free and seriously cooling.',
    variants: [['750 ml', 40, 45], ['300 ml Can', 40, 40], ['2.25 L', 95, 100]],
    tags: ['bestseller', 'summer', 'trending'], rating: 4.6, ratingCount: 41200, popularity: 97,
    highlights: ['Lemon-lime taste', 'Caffeine free', 'Clear & crisp'],
    ingredients: 'Carbonated water, sugar, acidity regulators (330, 331), flavours (natural & nature-identical lemon and lime).',
    visual: { shape: 'pet', body: '#00A651', accent: '#FFD100', text: '#FFFFFF', liquid: '#E6FFE9', cap: '#00A651', label: 'Sprite', font: 'script', motif: 'stripes', motifColor: '#FFD100', bottle: 'standard' },
  },
  {
    id: 'p006', name: 'Thums Up Soft Drink', brand: 'Thums Up', category: 'soft-drinks',
    description: 'Strong, fizzy and unmistakably desi. Thums Up packs the thunderous cola taste India loves.',
    variants: [['750 ml', 40, 45], ['1.25 L', 70, 75], ['300 ml Can', 40, 40]],
    tags: ['bestseller', 'trending', 'summer'], rating: 4.7, ratingCount: 52300, popularity: 98,
    highlights: ['Strong fizzy taste', 'India’s favourite', 'Perfect with snacks'],
    visual: { shape: 'pet', body: '#1C2D6B', accent: '#E31B23', text: '#FFFFFF', liquid: '#2B1308', cap: '#E31B23', label: 'Thums Up', font: 'script', motif: 'bolt', motifColor: '#E31B23', bottle: 'contour' },
  },
  {
    id: 'p007', name: 'Thums Up Charged Sparkling Beverage', brand: 'Thums Up', category: 'soft-drinks',
    description: 'Thums Up with an extra jolt of caffeine for when you need to stay switched on.',
    variants: [['250 ml Can', 40, 40]],
    tags: ['energy', 'new'], rating: 4.4, ratingCount: 6100, popularity: 76, addedAt: '2026-11-02',
    highlights: ['Added caffeine', 'Cola thunder', 'Grab-and-go can'],
    visual: { shape: 'can', body: '#0E0E10', accent: '#E31B23', text: '#E31B23', label: 'THUMS UP', sub: 'CHARGED', font: 'condensed', motif: 'bolt', motifColor: '#E31B23' },
  },
  {
    id: 'p008', name: 'Fanta Orange Flavoured Soft Drink', brand: 'Fanta', category: 'soft-drinks',
    description: 'Bright, bubbly and bursting with orange flavour. Fanta makes every hangout more fun.',
    variants: [['750 ml', 40, 45], ['300 ml Can', 40, 40]],
    tags: ['summer'], rating: 4.4, ratingCount: 18300, popularity: 82,
    highlights: ['Fruity orange taste', 'Caffeine free', 'Fun fizz'],
    visual: { shape: 'pet', body: '#1A4FA0', accent: '#F7941D', text: '#FFFFFF', liquid: '#FF8A00', cap: '#F7941D', label: 'Fanta', font: 'script', motif: 'fruit', motifColor: '#F7941D', bottle: 'standard' },
  },
  {
    id: 'p009', name: 'Mountain Dew Soft Drink', brand: 'Mountain Dew', category: 'soft-drinks',
    description: 'A citrus burst with a bold kick. Darr ke aage jeet hai.',
    variants: [['750 ml', 40, 45], ['250 ml Can', 35, 40]],
    tags: ['trending', 'summer'], rating: 4.5, ratingCount: 22900, popularity: 86,
    highlights: ['Citrus kick', 'Bold fizz', 'Adventure fuel'],
    visual: { shape: 'pet', body: '#16502D', accent: '#C6E020', text: '#C6E020', liquid: '#D6EA3A', cap: '#16502D', label: 'MTN DEW', font: 'condensed', motif: 'leaf', motifColor: '#C6E020', bottle: 'swirl' },
  },
  {
    id: 'p010', name: '7UP Nimbooz Lemon Drink', brand: '7UP', category: 'soft-drinks',
    description: 'Real lemon juice with a crisp, clear refreshment — your everyday nimbu-pani, bottled.',
    variants: [['750 ml', 40, 45]],
    tags: ['summer'], rating: 4.3, ratingCount: 9800, popularity: 70,
    highlights: ['Lemon twist', 'Caffeine free', 'Cool & clear'],
    visual: { shape: 'pet', body: '#00A34F', accent: '#E41E2B', text: '#FFFFFF', liquid: '#F2FFF0', cap: '#00A34F', label: '7UP', motif: 'fruit', motifColor: '#C6E020', bottle: 'swirl' },
  },
  {
    id: 'p011', name: 'Limca Lime n Lemoni', brand: 'Limca', category: 'soft-drinks',
    description: 'The tangy, zesty lime and lemon refresher that’s been cooling India for decades.',
    variants: [['750 ml', 40, 45]],
    tags: ['summer'], rating: 4.3, ratingCount: 8700, popularity: 68,
    highlights: ['Zesty lime & lemon', 'Cloudy refreshment', 'Classic Indian'],
    visual: { shape: 'pet', body: '#0B8F3A', accent: '#E9F35C', text: '#FFFFFF', liquid: '#F6FBD8', cap: '#0B8F3A', label: 'Limca', font: 'script', motif: 'fruit', motifColor: '#E9F35C', bottle: 'standard' },
  },
  {
    id: 'p012', name: 'Mirinda Orange Soft Drink', brand: 'Mirinda', category: 'soft-drinks',
    description: 'Orange-flavoured fizz that tastes like a burst of fun.',
    variants: [['750 ml', 38, 45]],
    tags: [], rating: 4.2, ratingCount: 6400, popularity: 61,
    highlights: ['Orange fizz', 'Caffeine free'],
    visual: { shape: 'pet', body: '#F26722', accent: '#0A3D8F', text: '#FFFFFF', liquid: '#FF8A00', cap: '#0A3D8F', label: 'MIRINDA', font: 'condensed', motif: 'fruit', motifColor: '#FF8A00', bottle: 'swirl' },
  },

  /* --------------------------- Energy drinks --------------------------- */
  {
    id: 'p020', name: 'Red Bull Energy Drink', brand: 'Red Bull', category: 'energy-drinks',
    description: 'Vitalises body and mind. Red Bull is appreciated worldwide by athletes, students and busy professionals during long drives and late nights.',
    variants: [['250 ml', 125, 125], ['350 ml', 175, 180], ['4 x 250 ml', 470, 500]],
    tags: ['bestseller', 'energy', 'trending'], rating: 4.7, ratingCount: 39200, popularity: 96,
    highlights: ['Improves performance', 'Caffeine + taurine', 'B-group vitamins'],
    nutrition: [{ label: 'Energy', value: '46 kcal' }, { label: 'Sugars', value: '11 g' }, { label: 'Caffeine', value: '32 mg' }, { label: 'Taurine', value: '400 mg' }],
    visual: { shape: 'slimcan', body: '#1E3F8F', accent: '#C8CED6', text: '#DB0A40', label: 'Red Bull', sub: 'ENERGY DRINK', motif: 'sun', motifColor: '#FFD100' },
  },
  {
    id: 'p021', name: 'Red Bull Sugarfree Energy Drink', brand: 'Red Bull', category: 'energy-drinks',
    description: 'Red Bull wings without the sugar. Same functional formula, only 3 calories.',
    variants: [['250 ml', 125, 125]],
    tags: ['energy', 'sugar-free'], rating: 4.5, ratingCount: 7400, popularity: 74,
    highlights: ['No sugar', 'Caffeine + taurine', 'Only 3 kcal'],
    nutrition: [{ label: 'Energy', value: '3 kcal' }, { label: 'Sugars', value: '0 g' }, { label: 'Caffeine', value: '32 mg' }],
    visual: { shape: 'slimcan', body: '#2B7DE1', accent: '#E8EEF4', text: '#DB0A40', label: 'Red Bull', sub: 'SUGARFREE', motif: 'sun', motifColor: '#FFD100' },
  },
  {
    id: 'p022', name: 'Monster Energy Green', brand: 'Monster', category: 'energy-drinks',
    description: 'Tear into a can of the meanest energy drink on the planet. Smooth flavour, big bad buzz.',
    variants: [['350 ml', 125, 125]],
    tags: ['energy', 'trending', 'bestseller'], rating: 4.6, ratingCount: 21700, popularity: 90,
    highlights: ['Big buzz', 'Smooth taste', 'Gamer favourite'],
    visual: { shape: 'can', body: '#111111', accent: '#7AC142', text: '#7AC142', label: 'MONSTER', sub: 'ENERGY', font: 'condensed', motif: 'claw', motifColor: '#7AC142' },
  },
  {
    id: 'p023', name: 'Monster Energy Ultra White Zero Sugar', brand: 'Monster', category: 'energy-drinks',
    description: 'A lighter-tasting, zero sugar Monster with a crisp citrus flavour.',
    variants: [['350 ml', 125, 125]],
    tags: ['energy', 'sugar-free', 'new'], rating: 4.5, ratingCount: 8800, popularity: 78, addedAt: '2026-10-28',
    highlights: ['Zero sugar', 'Light citrus taste', '10 kcal'],
    nutrition: [{ label: 'Energy', value: '10 kcal' }, { label: 'Sugars', value: '0 g' }, { label: 'Caffeine', value: '150 mg/can' }],
    visual: { shape: 'can', body: '#F4F5F7', accent: '#B9BEC6', text: '#1A1A1A', label: 'MONSTER', sub: 'ULTRA · ZERO SUGAR', font: 'condensed', motif: 'claw', motifColor: '#C9CED6' },
  },
  {
    id: 'p024', name: 'Sting Energy Drink Berry Blast', brand: 'Sting', category: 'energy-drinks',
    description: 'A bold berry energy rush at a pocket-friendly price. Stay charged through every shift.',
    variants: [['250 ml', 20, 20], ['500 ml', 38, 40]],
    tags: ['energy', 'bestseller', 'trending'], rating: 4.4, ratingCount: 30100, popularity: 93,
    highlights: ['Berry blast', 'Pocket friendly', 'Instant energy'],
    visual: { shape: 'pet', body: '#E4002B', accent: '#FFD100', text: '#FFFFFF', liquid: '#E4002B', cap: '#FFD100', label: 'STING', font: 'condensed', motif: 'bolt', motifColor: '#FFD100', bottle: 'sting' },
  },
  {
    id: 'p025', name: 'Sting Energy Drink Gold Rush', brand: 'Sting', category: 'energy-drinks',
    description: 'Tropical gold energy with a smooth, fruity finish.',
    variants: [['250 ml', 20, 20]],
    tags: ['energy', 'new'], rating: 4.3, ratingCount: 4100, popularity: 66, addedAt: '2026-12-01',
    highlights: ['Tropical taste', 'Pocket friendly'],
    visual: { shape: 'pet', body: '#D9A400', accent: '#E4002B', text: '#FFFFFF', liquid: '#F7C600', cap: '#E4002B', label: 'STING', font: 'condensed', motif: 'bolt', motifColor: '#E4002B', bottle: 'sting' },
  },

  /* ------------------------------- Juices ------------------------------ */
  {
    id: 'p030', name: 'Real Fruit Power Mixed Fruit Juice', brand: 'Real', category: 'juices',
    description: 'A delicious blend of 9 fruits — apple, orange, pineapple, mango, banana, guava, pear, grape and apricot — packed with goodness.',
    variants: [['1 L', 125, 140], ['180 ml', 25, 25]],
    tags: ['bestseller', 'juice'], rating: 4.5, ratingCount: 26400, popularity: 91,
    highlights: ['Blend of 9 fruits', 'No added preservatives', 'Rich in vitamin C'],
    visual: { shape: 'carton', body: '#F58220', accent: '#3E9B3A', text: '#FFFFFF', label: 'Réal', sub: 'MIXED FRUIT', font: 'script', motif: 'fruit', motifColor: '#FFB000' },
  },
  {
    id: 'p031', name: 'Real Fruit Power Guava Juice', brand: 'Real', category: 'juices',
    description: 'Thick, pulpy guava goodness, just like the fruit straight from the orchard.',
    variants: [['1 L', 120, 130]],
    tags: ['juice'], rating: 4.4, ratingCount: 9900, popularity: 75,
    highlights: ['Pulpy guava', 'Rich in vitamin C'],
    visual: { shape: 'carton', body: '#E94F7A', accent: '#3E9B3A', text: '#FFFFFF', label: 'Réal', sub: 'GUAVA', font: 'script', motif: 'fruit', motifColor: '#9AD06A' },
  },
  {
    id: 'p032', name: 'Real Activ 100% Orange Juice', brand: 'Real', category: 'juices',
    description: '100% orange juice with no added sugar and no preservatives. Pure sunshine in every glass.',
    variants: [['1 L', 150, 170]],
    tags: ['juice', 'healthy'], rating: 4.5, ratingCount: 11200, popularity: 80,
    highlights: ['100% juice', 'No added sugar', 'No preservatives'],
    ingredients: 'Orange juice made from concentrate.',
    visual: { shape: 'carton', body: '#FFFFFF', accent: '#F7941D', text: '#F7941D', label: 'Réal ACTIV', sub: '100% ORANGE', font: 'script', motif: 'fruit', motifColor: '#F7941D' },
  },
  {
    id: 'p033', name: 'Tropicana 100% Orange Juice', brand: 'Tropicana', category: 'juices',
    description: 'Made from the juiciest oranges, Tropicana 100% gives you the goodness of real fruit with no added sugar.',
    variants: [['1 L', 135, 150], ['200 ml', 30, 30]],
    tags: ['juice', 'trending', 'healthy'], rating: 4.5, ratingCount: 17600, popularity: 85,
    highlights: ['100% juice', 'No added sugar', 'Vitamin C rich'],
    ingredients: 'Orange juice from concentrate.',
    visual: { shape: 'carton', body: '#F7941D', accent: '#2E8B3A', text: '#FFFFFF', label: 'Tropicana', sub: '100% ORANGE', font: 'script', motif: 'leaf', motifColor: '#2E8B3A' },
  },
  {
    id: 'p034', name: 'Tropicana Mixed Fruit Delight', brand: 'Tropicana', category: 'juices',
    description: 'A delightful medley of fruits for a fruity pick-me-up any time of the day.',
    variants: [['1 L', 115, 125]],
    tags: ['juice'], rating: 4.3, ratingCount: 8800, popularity: 71,
    highlights: ['Mixed fruit', 'Great for kids'],
    visual: { shape: 'carton', body: '#D9284B', accent: '#F7941D', text: '#FFFFFF', label: 'Tropicana', sub: 'MIXED FRUIT', font: 'script', motif: 'leaf', motifColor: '#2E8B3A' },
  },
  {
    id: 'p035', name: 'Tropicana Apple Delight', brand: 'Tropicana', category: 'juices',
    description: 'Crisp, sweet apple juice blended for a smooth, refreshing taste.',
    variants: [['1 L', 115, 125]],
    tags: ['juice'], rating: 4.3, ratingCount: 6300, popularity: 64,
    highlights: ['Crisp apple', 'Smooth taste'],
    visual: { shape: 'carton', body: '#C8102E', accent: '#7CB518', text: '#FFFFFF', label: 'Tropicana', sub: 'APPLE', font: 'script', motif: 'fruit', motifColor: '#7CB518' },
  },
  {
    id: 'p036', name: 'Paper Boat Aamras', brand: 'Paper Boat', category: 'juices',
    description: 'Thick, luscious mango pulp just like the aamras from summer holidays at nani’s house.',
    variants: [['200 ml', 30, 35], ['600 ml', 70, 80]],
    tags: ['juice', 'summer', 'trending'], rating: 4.6, ratingCount: 14200, popularity: 87,
    highlights: ['Alphonso & Totapuri mango', 'Thick & pulpy', 'Nostalgic taste'],
    ingredients: 'Water, mango pulp (40%), sugar, acidity regulator (330), antioxidant (300).',
    visual: { shape: 'pouch', body: '#FFB400', accent: '#F26B1D', text: '#5A2A00', label: 'Paper Boat', sub: 'AAMRAS', motif: 'fruit', motifColor: '#FFD34D' },
  },
  {
    id: 'p037', name: 'Paper Boat Jaljeera', brand: 'Paper Boat', category: 'juices',
    description: 'Tangy, spicy and cooling — the classic jaljeera with cumin, mint and black salt.',
    variants: [['250 ml', 30, 30]],
    tags: ['summer'], rating: 4.4, ratingCount: 5300, popularity: 63,
    highlights: ['Cumin & mint', 'Aids digestion', 'Desi classic'],
    ingredients: 'Water, sugar, black salt, cumin, mint, dry mango, spices, acidity regulator (330).',
    visual: { shape: 'pouch', body: '#2E8B57', accent: '#9AD06A', text: '#FFFFFF', label: 'Paper Boat', sub: 'JALJEERA', motif: 'leaf', motifColor: '#9AD06A' },
  },
  {
    id: 'p038', name: 'Paper Boat Coconut Water', brand: 'Paper Boat', category: 'juices',
    description: '100% natural tender coconut water with no added sugar. Nature’s own hydration.',
    variants: [['200 ml', 50, 60], ['1 L', 190, 220]],
    tags: ['healthy', 'new', 'summer'], rating: 4.5, ratingCount: 7600, popularity: 77, addedAt: '2026-11-25',
    highlights: ['100% natural', 'No added sugar', 'Electrolytes'],
    ingredients: 'Tender coconut water (100%).',
    nutrition: [{ label: 'Energy', value: '19 kcal' }, { label: 'Potassium', value: '250 mg' }, { label: 'Sodium', value: '25 mg' }],
    visual: { shape: 'minicarton', body: '#FFFFFF', accent: '#5BA63B', text: '#2F6B1E', label: 'Paper Boat', sub: 'COCONUT WATER', motif: 'leaf', motifColor: '#5BA63B' },
  },
  {
    id: 'p039', name: 'Maaza Mango Drink', brand: 'Maaza', category: 'juices',
    description: 'Thick, rich, golden mango drink that brings back the taste of real mangoes all year round.',
    variants: [['1 L', 95, 105], ['600 ml', 42, 45]],
    tags: ['bestseller', 'summer', 'juice'], rating: 4.6, ratingCount: 31800, popularity: 92,
    highlights: ['Real mango taste', 'Family favourite'],
    visual: { shape: 'pet', body: '#F5A000', accent: '#2E8B3A', text: '#FFFFFF', liquid: '#FFB000', cap: '#FFD000', label: 'Maaza', font: 'script', motif: 'fruit', motifColor: '#FFD000', bottle: 'juice' },
  },

  /* ------------------------------- Water ------------------------------- */
  {
    id: 'p040', name: 'Bisleri Packaged Drinking Water', brand: 'Bisleri', category: 'water',
    description: 'Safe, pure drinking water with added minerals for taste — processed through a 10-stage purification process.',
    variants: [['1 L', 20, 20], ['500 ml', 10, 10], ['2 L', 32, 35], ['5 L', 70, 75]],
    tags: ['bestseller'], rating: 4.7, ratingCount: 68300, popularity: 100,
    highlights: ['10-stage purification', 'Added minerals', 'Trusted for decades'],
    visual: { shape: 'pet', body: '#00A0DF', accent: '#0A6E3A', text: '#FFFFFF', liquid: '#E2F5FF', cap: '#0A6E3A', label: 'Bisleri', font: 'script', motif: 'drop', motifColor: '#7FD3FF', bottle: 'water' },
  },
  {
    id: 'p041', name: 'Kinley Packaged Drinking Water', brand: 'Kinley', category: 'water',
    description: 'Purified drinking water with added minerals. Clean, fresh taste you can trust.',
    variants: [['1 L', 20, 20], ['2 L', 30, 32]],
    tags: [], rating: 4.5, ratingCount: 24800, popularity: 83,
    highlights: ['Added minerals', 'Multi-step purification'],
    visual: { shape: 'pet', body: '#0072BC', accent: '#E41E2B', text: '#FFFFFF', liquid: '#E2F5FF', cap: '#0072BC', label: 'Kinley', font: 'script', motif: 'drop', motifColor: '#7FD3FF', bottle: 'water' },
  },
  {
    id: 'p042', name: 'Aquafina Packaged Drinking Water', brand: 'Aquafina', category: 'water',
    description: 'Pure water, perfect taste. Purified with a rigorous HydRO-7 process.',
    variants: [['1 L', 20, 20], ['500 ml', 10, 10]],
    tags: [], rating: 4.5, ratingCount: 21300, popularity: 81,
    highlights: ['HydRO-7 purification', 'Clean taste'],
    visual: { shape: 'pet', body: '#1C5CAB', accent: '#7CC6F0', text: '#FFFFFF', liquid: '#E8F7FF', cap: '#1C5CAB', label: 'Aquafina', motif: 'sun', motifColor: '#7CC6F0', bottle: 'water' },
  },
  {
    id: 'p043', name: 'Himalayan Natural Mineral Water', brand: 'Himalayan', category: 'water',
    description: 'Sourced from the foothills of the Himalayas, naturally filtered through layers of rock for a balanced mineral profile.',
    variants: [['1 L', 75, 80], ['500 ml', 40, 45]],
    tags: ['healthy'], rating: 4.6, ratingCount: 5900, popularity: 66,
    highlights: ['Natural mineral water', 'Sourced at the Himalayas', 'Premium'],
    ingredients: 'Natural mineral water.',
    visual: { shape: 'pet', body: '#FFFFFF', accent: '#2F7CC2', text: '#2F7CC2', liquid: '#E8F7FF', cap: '#2F7CC2', label: 'Himalayan', motif: 'drop', motifColor: '#BFE3FF', bottle: 'water' },
  },
  {
    id: 'p044', name: 'Kinley Club Soda', brand: 'Kinley', category: 'water',
    description: 'Crisp, sparkling soda water — perfect for mixing mocktails or a fizzy nimbu soda.',
    variants: [['750 ml', 20, 20]],
    tags: [], rating: 4.4, ratingCount: 12400, popularity: 73,
    highlights: ['Strong fizz', 'Perfect mixer'],
    ingredients: 'Carbonated water, sodium bicarbonate.',
    visual: { shape: 'pet', body: '#5A6B7A', accent: '#E41E2B', text: '#FFFFFF', liquid: '#F0F7FF', cap: '#E41E2B', label: 'Kinley', sub: 'SODA', font: 'script', motif: 'drop', motifColor: '#9FB0C0', bottle: 'water' },
  },
  {
    id: 'p045', name: 'Bisleri Club Soda', brand: 'Bisleri', category: 'water',
    description: 'Sparkling club soda with crisp bubbles for your favourite drinks.',
    variants: [['750 ml', 20, 20]],
    tags: [], rating: 4.4, ratingCount: 8800, popularity: 67,
    highlights: ['Fine bubbles', 'Great mixer'],
    ingredients: 'Carbonated water, sodium bicarbonate.',
    visual: { shape: 'pet', body: '#0A6E3A', accent: '#00A0DF', text: '#FFFFFF', liquid: '#F0F7FF', cap: '#0A6E3A', label: 'Bisleri', sub: 'SODA', font: 'script', motif: 'drop', motifColor: '#00A0DF', bottle: 'water' },
  },

  /* -------------------------- Flavoured water -------------------------- */
  {
    id: 'p050', name: 'Bisleri Limonata Sparkling Lemon', brand: 'Bisleri', category: 'flavoured-water',
    description: 'Sparkling water with a zesty lemon twist — light, fizzy and refreshing.',
    variants: [['600 ml', 30, 35]],
    tags: ['summer'], rating: 4.2, ratingCount: 3400, popularity: 58,
    highlights: ['Lemon flavour', 'Light fizz'],
    visual: { shape: 'pet', body: '#F2D21B', accent: '#0A6E3A', text: '#0A6E3A', liquid: '#FFFBD6', cap: '#F2D21B', label: 'Limonata', font: 'script', motif: 'fruit', motifColor: '#FFFBD6', bottle: 'standard' },
  },
  {
    id: 'p051', name: 'Bisleri Spyci Jeera', brand: 'Bisleri', category: 'flavoured-water',
    description: 'A fizzy, tangy jeera drink with a spicy desi kick.',
    variants: [['600 ml', 30, 35]],
    tags: [], rating: 4.2, ratingCount: 2900, popularity: 55,
    highlights: ['Spiced cumin', 'Tangy fizz'],
    visual: { shape: 'pet', body: '#7A4A1D', accent: '#F2B705', text: '#FFFFFF', liquid: '#E8C48A', cap: '#7A4A1D', label: 'Spyci', sub: 'JEERA', font: 'script', motif: 'leaf', motifColor: '#F2B705', bottle: 'standard' },
  },
  {
    id: 'p052', name: 'Glacéau Vitaminwater Power-C Dragonfruit', brand: 'Vitaminwater', category: 'flavoured-water',
    description: 'Lightly sweetened water with vitamin C, zinc and a juicy dragonfruit flavour.',
    variants: [['500 ml', 80, 99]],
    tags: ['healthy', 'new'], rating: 4.3, ratingCount: 1800, popularity: 52, addedAt: '2026-12-05',
    highlights: ['Vitamin C + zinc', 'Light & fruity'],
    visual: { shape: 'pet', body: '#FFFFFF', accent: '#C2185B', text: '#C2185B', liquid: '#F7A8C8', cap: '#C2185B', label: 'vitamin', sub: 'POWER-C', motif: 'drop', motifColor: '#F7A8C8', bottle: 'tea' },
  },

  /* ---------------------------- Milk & Dairy --------------------------- */
  {
    id: 'p060', name: 'Amul Kool Kesar Flavoured Milk', brand: 'Amul', category: 'milk-dairy',
    description: 'Rich, creamy milk flavoured with saffron and cardamom — a royal treat, served chilled.',
    variants: [['180 ml', 25, 25]],
    tags: ['bestseller', 'trending'], rating: 4.6, ratingCount: 21300, popularity: 89,
    highlights: ['Saffron & cardamom', 'Made with real milk', 'Calcium rich'],
    visual: { shape: 'pet', body: '#F2A900', accent: '#D7261E', text: '#FFFFFF', liquid: '#FFE08A', cap: '#D7261E', label: 'Amul Kool', sub: 'KESAR', font: 'script', motif: 'sun', motifColor: '#FFB800', bottle: 'squat' },
  },
  {
    id: 'p061', name: 'Amul Kool Koko Chocolate Milk', brand: 'Amul', category: 'milk-dairy',
    description: 'Smooth chocolate milk loved by kids and grown-ups alike.',
    variants: [['200 ml', 30, 30]],
    tags: ['trending'], rating: 4.5, ratingCount: 9600, popularity: 78,
    highlights: ['Chocolatey', 'Made with real milk'],
    visual: { shape: 'pet', body: '#5A3420', accent: '#D7261E', text: '#FFFFFF', liquid: '#7B4A2D', cap: '#D7261E', label: 'Kool Koko', font: 'script', motif: 'bean', motifColor: '#7B4A2D', bottle: 'squat' },
  },
  {
    id: 'p062', name: 'Amul Masti Spiced Buttermilk', brand: 'Amul', category: 'milk-dairy',
    description: 'Refreshing chaas spiced with green chilli, ginger and coriander. The perfect summer cooler.',
    variants: [['200 ml', 15, 15], ['1 L Pouch', 60, 64]],
    tags: ['bestseller', 'summer', 'healthy'], rating: 4.6, ratingCount: 29900, popularity: 90,
    highlights: ['Probiotic', 'Aids digestion', 'Desi spices'],
    ingredients: 'Toned milk curd, water, salt, green chilli, ginger, coriander, cumin.',
    visual: { shape: 'minicarton', body: '#FFFFFF', accent: '#2E8B3A', text: '#2E8B3A', label: 'Amul Masti', sub: 'BUTTERMILK', font: 'script', motif: 'leaf', motifColor: '#2E8B3A' },
  },
  {
    id: 'p063', name: 'Amul Lassi', brand: 'Amul', category: 'milk-dairy',
    description: 'Thick, sweet and creamy lassi made from fresh curd. A wholesome Punjabi favourite.',
    variants: [['250 ml', 25, 25]],
    tags: ['summer'], rating: 4.5, ratingCount: 11800, popularity: 76,
    highlights: ['Thick & creamy', 'Made from curd'],
    visual: { shape: 'minicarton', body: '#FFFFFF', accent: '#E8A317', text: '#D7261E', label: 'Amul', sub: 'LASSI', font: 'script', motif: 'drop', motifColor: '#E8A317' },
  },
  {
    id: 'p064', name: 'Amul Taaza Toned Milk', brand: 'Amul', category: 'milk-dairy',
    description: 'Long-life UHT toned milk — hygienically packed, no preservatives, ready to drink.',
    variants: [['500 ml', 38, 38], ['1 L', 74, 76]],
    tags: ['bestseller', 'healthy'], rating: 4.6, ratingCount: 33700, popularity: 94,
    highlights: ['UHT processed', '3% fat', 'No preservatives'],
    ingredients: 'Toned milk.',
    visual: { shape: 'carton', body: '#FFFFFF', accent: '#1F5FBF', text: '#1F5FBF', label: 'Amul Taaza', sub: 'TONED MILK', font: 'script', motif: 'drop', motifColor: '#BFD7FF' },
  },
  {
    id: 'p065', name: 'Mother Dairy Toned Milk', brand: 'Mother Dairy', category: 'milk-dairy',
    description: 'UHT toned milk in a long-life pack — no boiling needed. Ideal for tea, coffee and everyday nutrition.',
    variants: [['1 L UHT', 76, 80]],
    tags: ['bestseller'], rating: 4.5, ratingCount: 26600, popularity: 88,
    highlights: ['Farm fresh', 'Delivered chilled'],
    ingredients: 'Toned milk.',
    visual: { shape: 'carton', body: '#E8F1FB', accent: '#1F5FBF', text: '#1F5FBF', label: 'Mother Dairy', sub: 'TONED MILK', motif: 'drop', motifColor: '#BFD7FF' },
  },
  {
    id: 'p066', name: 'Mother Dairy Mango Lassi', brand: 'Mother Dairy', category: 'milk-dairy',
    description: 'Creamy lassi blended with mango pulp for a fruity, cooling treat.',
    variants: [['180 ml', 25, 25]],
    tags: ['new', 'summer'], rating: 4.4, ratingCount: 3200, popularity: 62, addedAt: '2026-12-08',
    highlights: ['Real mango pulp', 'Creamy'],
    visual: { shape: 'pet', body: '#F7B500', accent: '#1F5FBF', text: '#1F5FBF', liquid: '#FFD36A', cap: '#1F5FBF', label: 'Mother Dairy', sub: 'MANGO LASSI', motif: 'fruit', motifColor: '#FFB000', bottle: 'squat' },
  },

  /* ----------------------------- Cold coffee --------------------------- */
  {
    id: 'p070', name: 'Starbucks Frappuccino Mocha Chilled Coffee', brand: 'Starbucks', category: 'cold-coffee',
    description: 'Creamy Starbucks coffee blended with rich mocha and milk. Your café favourite, chilled and ready.',
    variants: [['281 ml', 275, 299]],
    tags: ['coffee', 'trending'], rating: 4.6, ratingCount: 6200, popularity: 79,
    highlights: ['Starbucks coffee', 'Rich mocha', 'Café-style'],
    visual: { shape: 'glass', body: '#00704A', accent: '#F4E3D0', text: '#FFFFFF', liquid: '#7A4A2D', cap: '#E9E4DA', label: 'STARBUCKS', sub: 'MOCHA', motif: 'sun', motifColor: '#FFFFFF' },
  },
  {
    id: 'p071', name: 'Starbucks Doubleshot Espresso', brand: 'Starbucks', category: 'cold-coffee',
    description: 'Bold espresso and cream in a convenient can. Strong, smooth, ready to go.',
    variants: [['200 ml', 249, 275]],
    tags: ['coffee', 'energy', 'new'], rating: 4.5, ratingCount: 2400, popularity: 65, addedAt: '2026-11-18',
    highlights: ['Double espresso', '110 mg caffeine'],
    visual: { shape: 'slimcan', body: '#1E1A17', accent: '#00704A', text: '#F4E3D0', label: 'STARBUCKS', sub: 'DOUBLESHOT', motif: 'bean', motifColor: '#6B4226' },
  },
  {
    id: 'p072', name: 'Nescafé Ready to Drink Intense Café', brand: 'Nescafé', category: 'cold-coffee',
    description: 'Smooth, bold chilled coffee in a can. Real Nescafé coffee blended with milk.',
    variants: [['180 ml', 40, 45]],
    tags: ['coffee', 'bestseller', 'trending'], rating: 4.4, ratingCount: 15400, popularity: 86,
    highlights: ['Real coffee', 'Grab & go', 'Chilled'],
    visual: { shape: 'can', body: '#3B1F14', accent: '#C8102E', text: '#FFFFFF', label: 'NESCAFÉ', sub: 'INTENSE CAFÉ', motif: 'bean', motifColor: '#6B3A22' },
  },
  {
    id: 'p073', name: 'Nescafé Ready to Drink Latte', brand: 'Nescafé', category: 'cold-coffee',
    description: 'A creamy, milky latte with a gentle coffee kick.',
    variants: [['180 ml', 40, 45]],
    tags: ['coffee'], rating: 4.3, ratingCount: 6800, popularity: 70,
    highlights: ['Creamy', 'Real coffee'],
    visual: { shape: 'can', body: '#D8B48C', accent: '#C8102E', text: '#3B1F14', label: 'NESCAFÉ', sub: 'LATTE', motif: 'bean', motifColor: '#8A5A3B' },
  },
  {
    id: 'p074', name: 'Amul Kool Café', brand: 'Amul', category: 'cold-coffee',
    description: 'Ready-to-drink coffee milk with a smooth taste — the budget-friendly caffeine fix.',
    variants: [['200 ml', 30, 30]],
    tags: ['coffee', 'bestseller'], rating: 4.4, ratingCount: 12700, popularity: 81,
    highlights: ['Coffee + milk', 'Value pick'],
    visual: { shape: 'pet', body: '#6B4226', accent: '#D7261E', text: '#FFFFFF', liquid: '#A47551', cap: '#D7261E', label: 'Kool Café', font: 'script', motif: 'bean', motifColor: '#3B1F14', bottle: 'squat' },
  },

  /* ---------------------------- Tea & coffee --------------------------- */
  {
    id: 'p080', name: 'Nescafé Classic Instant Coffee', brand: 'Nescafé', category: 'tea-coffee',
    description: 'The rich aroma and taste of 100% pure coffee. Make your perfect cup in seconds.',
    variants: [['50 g Jar', 185, 195], ['100 g Jar', 355, 375]],
    tags: ['coffee', 'bestseller'], rating: 4.6, ratingCount: 37800, popularity: 88,
    highlights: ['100% pure coffee', 'Rich aroma', 'Instant'],
    visual: { shape: 'jar', body: '#C8102E', accent: '#3B1F14', text: '#FFFFFF', liquid: '#3B1F14', cap: '#C8102E', label: 'NESCAFÉ', sub: 'CLASSIC', motif: 'bean', motifColor: '#3B1F14' },
  },
  {
    id: 'p081', name: 'Nescafé Gold Blend Rich & Smooth Coffee', brand: 'Nescafé', category: 'tea-coffee',
    description: 'Golden roasted arabica and robusta beans for a smooth, rich and well-rounded cup.',
    variants: [['50 g Jar', 375, 410]],
    tags: ['coffee'], rating: 4.6, ratingCount: 8100, popularity: 69,
    highlights: ['Premium blend', 'Smooth & rich'],
    visual: { shape: 'jar', body: '#1A1A1A', accent: '#C9A227', text: '#C9A227', liquid: '#3B1F14', cap: '#C9A227', label: 'NESCAFÉ', sub: 'GOLD', motif: 'bean', motifColor: '#C9A227' },
  },
  {
    id: 'p082', name: 'Starbucks Pike Place Roast Ground Coffee', brand: 'Starbucks', category: 'tea-coffee',
    description: 'A smooth, well-rounded medium roast with subtle notes of cocoa and toasted nuts.',
    variants: [['200 g', 599, 650]],
    tags: ['coffee', 'new'], rating: 4.7, ratingCount: 1900, popularity: 58, addedAt: '2026-12-10',
    highlights: ['Medium roast', '100% arabica'],
    visual: { shape: 'pouch', body: '#1E3932', accent: '#00704A', text: '#FFFFFF', label: 'STARBUCKS', sub: 'PIKE PLACE', motif: 'sun', motifColor: '#00704A' },
  },
  {
    id: 'p083', name: 'Lipton Ice Tea Lemon', brand: 'Lipton', category: 'tea-coffee',
    description: 'Real tea brewed and chilled with a refreshing lemon twist.',
    variants: [['350 ml', 40, 45]],
    tags: ['summer', 'trending'], rating: 4.4, ratingCount: 7700, popularity: 74,
    highlights: ['Real tea', 'Lemon twist', 'Chilled'],
    ingredients: 'Water, sugar, tea extract, acidity regulator (330), lemon juice concentrate, natural flavours.',
    visual: { shape: 'pet', body: '#FFD100', accent: '#E41E2B', text: '#E41E2B', liquid: '#E3A14A', cap: '#FFD100', label: 'Lipton', sub: 'ICE TEA', font: 'script', motif: 'leaf', motifColor: '#2E8B3A', bottle: 'tea' },
  },
  {
    id: 'p084', name: 'Tata Tea Gold', brand: 'Tata Tea', category: 'tea-coffee',
    description: 'A unique blend of fine Assam CTC with 15% long leaves for a rich taste and aroma.',
    variants: [['250 g', 165, 180], ['500 g', 320, 345]],
    tags: ['bestseller'], rating: 4.6, ratingCount: 24300, popularity: 84,
    highlights: ['Assam CTC', '15% long leaves'],
    ingredients: 'Black tea.',
    visual: { shape: 'pouch', body: '#B8860B', accent: '#5A0F0F', text: '#FFFFFF', label: 'TATA TEA', sub: 'GOLD', motif: 'leaf', motifColor: '#3E9B3A' },
  },

  /* --------------------------- Protein drinks -------------------------- */
  {
    id: 'p090', name: 'Amul High Protein Buttermilk', brand: 'Amul', category: 'protein-drinks',
    description: '15g protein per pack with the refreshing taste of spiced chaas. Zero fat, zero added sugar.',
    variants: [['200 ml', 25, 25]],
    tags: ['healthy', 'bestseller', 'trending'], rating: 4.6, ratingCount: 18400, popularity: 87,
    highlights: ['15 g protein', 'Zero fat', 'No added sugar'],
    nutrition: [{ label: 'Energy', value: '76 kcal' }, { label: 'Protein', value: '15 g' }, { label: 'Fat', value: '0 g' }],
    visual: { shape: 'minicarton', body: '#FFFFFF', accent: '#0F7B3E', text: '#0F7B3E', label: 'Amul', sub: 'PROTEIN CHAAS', font: 'script', motif: 'bolt', motifColor: '#0F7B3E' },
  },
  {
    id: 'p091', name: 'Amul High Protein Rose Lassi', brand: 'Amul', category: 'protein-drinks',
    description: 'Creamy rose lassi with 10g protein — a delicious way to fuel up.',
    variants: [['200 ml', 25, 25]],
    tags: ['healthy'], rating: 4.5, ratingCount: 7100, popularity: 73,
    highlights: ['10 g protein', 'Rose flavour'],
    visual: { shape: 'minicarton', body: '#FFE4EC', accent: '#D6336C', text: '#D6336C', label: 'Amul', sub: 'PROTEIN LASSI', font: 'script', motif: 'sun', motifColor: '#F7A8C8' },
  },
  {
    id: 'p092', name: 'Amul Protein Milkshake Chocolate', brand: 'Amul', category: 'protein-drinks',
    description: '20g protein chocolate milkshake. Post-workout fuel that actually tastes great.',
    variants: [['250 ml', 60, 65]],
    tags: ['healthy', 'new'], rating: 4.5, ratingCount: 4200, popularity: 70, addedAt: '2026-11-29',
    highlights: ['20 g protein', 'Chocolate', 'No added sugar'],
    nutrition: [{ label: 'Energy', value: '180 kcal' }, { label: 'Protein', value: '20 g' }, { label: 'Added sugar', value: '0 g' }],
    visual: { shape: 'pet', body: '#3B2416', accent: '#2F8CFF', text: '#FFFFFF', liquid: '#5B3A29', cap: '#2F8CFF', label: 'Amul PRO', sub: 'CHOCOLATE', font: 'condensed', motif: 'bolt', motifColor: '#2F8CFF', bottle: 'tea' },
  },
  {
    id: 'p093', name: 'The Whole Truth Protein Shake Coffee', brand: 'The Whole Truth', category: 'protein-drinks',
    description: '20g protein, no added sugar, no artificial sweeteners — clean protein shake with real coffee.',
    variants: [['330 ml', 99, 125]],
    tags: ['healthy', 'coffee', 'trending'], rating: 4.4, ratingCount: 3600, popularity: 68,
    highlights: ['20 g protein', 'Clean label', 'Real coffee'],
    visual: { shape: 'pet', body: '#F2EDE4', accent: '#6B4226', text: '#3B1F14', liquid: '#A47551', cap: '#1A1A1A', label: 'WHOLE TRUTH', sub: 'COFFEE', font: 'condensed', motif: 'bean', motifColor: '#6B4226', bottle: 'tea' },
  },

  /* ---------------------------- Sports drinks -------------------------- */
  {
    id: 'p100', name: 'Gatorade Blue Bolt Sports Drink', brand: 'Gatorade', category: 'sports-drinks',
    description: 'Scientifically formulated with electrolytes and carbohydrates to help replace what you lose in sweat.',
    variants: [['500 ml', 50, 50]],
    tags: ['healthy', 'trending'], rating: 4.5, ratingCount: 10900, popularity: 80,
    highlights: ['Electrolytes', 'Rehydrates fast', 'Workout partner'],
    visual: { shape: 'pet', body: '#111111', accent: '#FF6A00', text: '#FFFFFF', liquid: '#3BA7FF', cap: '#FF6A00', label: 'Gatorade', sub: 'BLUE BOLT', font: 'condensed', motif: 'bolt', motifColor: '#FF6A00', bottle: 'sport' },
  },
  {
    id: 'p101', name: 'Gatorade Orange Sports Drink', brand: 'Gatorade', category: 'sports-drinks',
    description: 'Thirst-quenching orange flavour with electrolytes to keep you in the game.',
    variants: [['500 ml', 50, 50]],
    tags: ['healthy'], rating: 4.4, ratingCount: 6700, popularity: 71,
    highlights: ['Electrolytes', 'Orange flavour'],
    visual: { shape: 'pet', body: '#111111', accent: '#FF6A00', text: '#FFFFFF', liquid: '#FF9A2E', cap: '#FF6A00', label: 'Gatorade', sub: 'ORANGE', font: 'condensed', motif: 'bolt', motifColor: '#FF6A00', bottle: 'sport' },
  },
  {
    id: 'p102', name: 'Powerade Mountain Blast', brand: 'Powerade', category: 'sports-drinks',
    description: 'ION4 electrolyte system to help replenish four electrolytes lost in sweat.',
    variants: [['500 ml', 45, 50]],
    tags: ['healthy', 'new'], rating: 4.3, ratingCount: 2300, popularity: 57, addedAt: '2026-11-12',
    highlights: ['ION4 electrolytes', 'Berry flavour'],
    visual: { shape: 'pet', body: '#0B2F6B', accent: '#22B5F2', text: '#FFFFFF', liquid: '#3A6BFF', cap: '#22B5F2', label: 'POWERADE', font: 'condensed', motif: 'stripes', motifColor: '#22B5F2', bottle: 'sport' },
  },

  /* ------------------------------ Mocktails ---------------------------- */
  {
    id: 'p110', name: 'Schweppes Indian Tonic Water', brand: 'Schweppes', category: 'mocktails',
    description: 'The original tonic with a crisp, bittersweet taste and lively bubbles. The perfect mocktail base.',
    variants: [['300 ml Can', 60, 60]],
    tags: ['trending'], rating: 4.4, ratingCount: 4800, popularity: 69,
    highlights: ['Bittersweet', 'Lively bubbles', 'Mocktail base'],
    visual: { shape: 'can', body: '#F5F0DC', accent: '#C9A227', text: '#1A1A1A', label: 'Schweppes', sub: 'TONIC WATER', font: 'script', motif: 'stripes', motifColor: '#C9A227' },
  },
  {
    id: 'p111', name: 'Schweppes Ginger Ale', brand: 'Schweppes', category: 'mocktails',
    description: 'Golden, gingery and gently spiced. Great on its own or mixed into a mocktail.',
    variants: [['300 ml Can', 60, 60]],
    tags: [], rating: 4.3, ratingCount: 3100, popularity: 60,
    highlights: ['Real ginger taste', 'Smooth fizz'],
    visual: { shape: 'can', body: '#0F6B3A', accent: '#C9A227', text: '#F5F0DC', label: 'Schweppes', sub: 'GINGER ALE', font: 'script', motif: 'stripes', motifColor: '#C9A227' },
  },
  {
    id: 'p112', name: 'Coolberg Non-Alcoholic Mint Mojito', brand: 'Coolberg', category: 'mocktails',
    description: 'A zingy mint and lime mojito — all the party, zero alcohol.',
    variants: [['330 ml', 79, 99]],
    tags: ['summer', 'trending'], rating: 4.3, ratingCount: 3900, popularity: 67,
    highlights: ['0% alcohol', 'Mint & lime'],
    visual: { shape: 'pet', bottle: 'longneck', body: '#2BB673', accent: '#FFFFFF', text: '#FFFFFF', liquid: '#C8F5D7', cap: '#C0C0C0', label: 'COOLBERG', sub: 'MOJITO', font: 'condensed', motif: 'leaf', motifColor: '#FFFFFF' },
  },
  {
    id: 'p113', name: 'Coolberg Non-Alcoholic Cranberry', brand: 'Coolberg', category: 'mocktails',
    description: 'Tart cranberry with a sparkling finish. Party-ready and alcohol-free.',
    variants: [['330 ml', 79, 99]],
    tags: ['new'], rating: 4.2, ratingCount: 1700, popularity: 54, addedAt: '2026-12-03',
    highlights: ['0% alcohol', 'Cranberry'],
    visual: { shape: 'pet', bottle: 'longneck', body: '#9B1B30', accent: '#FFFFFF', text: '#FFFFFF', liquid: '#C2185B', cap: '#C0C0C0', label: 'COOLBERG', sub: 'CRANBERRY', font: 'condensed', motif: 'fruit', motifColor: '#E94F7A' },
  },
];

export const PRODUCTS: Product[] = DEFS.map(make);

export const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));
export const PRODUCT_BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));

export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort((a, b) => a.localeCompare(b));

export const TRENDING_SEARCHES = ['Coca-Cola', 'Red Bull', 'Cold coffee', 'Coconut water', 'Buttermilk', 'Protein shake', 'Mango', 'Soda'];

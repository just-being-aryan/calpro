export interface UsdaSearchTerm {
  query: string;
  aliases?: string[];
  category: string;
  isVegetarian: boolean;
}

/**
 * Curated list of common Indian-meal food terms to look up against USDA
 * FoodData Central. This is the only place that needs to change to broaden
 * or narrow what UsdaImporter pulls in — the importer itself is generic.
 */
export const usdaSearchTerms: UsdaSearchTerm[] = [
  // Rice dishes
  {
    query: 'steamed white rice',
    aliases: ['rice', 'chawal', 'plain rice'],
    category: 'Grains',
    isVegetarian: true,
  },
  {
    query: 'vegetable pulao',
    aliases: ['veg pulao', 'pulao', 'vegetable rice'],
    category: 'Rice dishes',
    isVegetarian: true,
  },
  { query: 'chicken biryani', aliases: ['biryani'], category: 'Rice dishes', isVegetarian: false },
  {
    query: 'vegetable biryani',
    aliases: ['veg biryani'],
    category: 'Rice dishes',
    isVegetarian: true,
  },
  { query: 'khichdi', aliases: ['kitchari'], category: 'Rice dishes', isVegetarian: true },
  {
    query: 'curd rice',
    aliases: ['yogurt rice', 'thayir sadam'],
    category: 'Rice dishes',
    isVegetarian: true,
  },
  { query: 'lemon rice', aliases: ['chitranna'], category: 'Rice dishes', isVegetarian: true },

  // Breads
  {
    query: 'whole wheat roti',
    aliases: ['chapati', 'phulka', 'roti'],
    category: 'Bread',
    isVegetarian: true,
  },
  { query: 'naan bread', aliases: ['naan'], category: 'Bread', isVegetarian: true },
  { query: 'paratha', aliases: ['parantha'], category: 'Bread', isVegetarian: true },
  { query: 'puri fried bread', aliases: ['poori', 'puri'], category: 'Bread', isVegetarian: true },

  // Lentils / dals
  {
    query: 'dal tadka',
    aliases: ['yellow dal', 'toor dal', 'arhar dal'],
    category: 'Lentils',
    isVegetarian: true,
  },
  {
    query: 'dal makhani',
    aliases: ['black dal', 'urad dal makhani'],
    category: 'Lentils',
    isVegetarian: true,
  },
  { query: 'sambar', aliases: ['sambhar'], category: 'Lentils', isVegetarian: true },
  {
    query: 'rajma masala',
    aliases: ['rajma', 'kidney bean curry'],
    category: 'Legumes',
    isVegetarian: true,
  },
  {
    query: 'chana masala',
    aliases: ['chole', 'chickpea curry'],
    category: 'Legumes',
    isVegetarian: true,
  },

  // Vegetable curries
  {
    query: 'aloo gobi',
    aliases: ['potato cauliflower curry'],
    category: 'Vegetable curry',
    isVegetarian: true,
  },
  {
    query: 'bhindi masala',
    aliases: ['okra curry', 'bhindi fry'],
    category: 'Vegetable curry',
    isVegetarian: true,
  },
  {
    query: 'mixed vegetable curry',
    aliases: ['veg makhanwala', 'vegetable makhani', 'mix veg'],
    category: 'Vegetable curry',
    isVegetarian: true,
  },
  {
    query: 'baingan bharta',
    aliases: ['eggplant curry'],
    category: 'Vegetable curry',
    isVegetarian: true,
  },
  {
    query: 'palak paneer',
    aliases: ['spinach paneer'],
    category: 'Paneer dishes',
    isVegetarian: true,
  },
  {
    query: 'paneer butter masala',
    aliases: ['paneer makhani'],
    category: 'Paneer dishes',
    isVegetarian: true,
  },
  {
    query: 'kadai paneer',
    aliases: ['karahi paneer'],
    category: 'Paneer dishes',
    isVegetarian: true,
  },
  {
    query: 'aloo matar',
    aliases: ['potato peas curry'],
    category: 'Vegetable curry',
    isVegetarian: true,
  },
  {
    query: 'jeera aloo',
    aliases: ['cumin potato'],
    category: 'Vegetable curry',
    isVegetarian: true,
  },
  { query: 'kadhi', aliases: ['kadhi pakora'], category: 'Vegetable curry', isVegetarian: true },

  // Non-veg curries
  {
    query: 'chicken curry',
    aliases: ['murgh curry'],
    category: 'Non-veg curry',
    isVegetarian: false,
  },
  {
    query: 'butter chicken',
    aliases: ['murgh makhani'],
    category: 'Non-veg curry',
    isVegetarian: false,
  },
  { query: 'chicken tikka masala', aliases: [], category: 'Non-veg curry', isVegetarian: false },
  {
    query: 'mutton curry',
    aliases: ['lamb curry', 'goat curry'],
    category: 'Non-veg curry',
    isVegetarian: false,
  },
  { query: 'egg curry', aliases: ['anda curry'], category: 'Non-veg curry', isVegetarian: false },
  {
    query: 'fish curry',
    aliases: ['machli curry'],
    category: 'Non-veg curry',
    isVegetarian: false,
  },
  {
    query: 'keema',
    aliases: ['minced meat curry', 'kheema'],
    category: 'Non-veg curry',
    isVegetarian: false,
  },

  // Soy / protein-forward
  {
    query: 'soy chunks curry',
    aliases: ['soya chunks curry', 'soya chunks sabzi', 'meal maker curry'],
    category: 'Protein',
    isVegetarian: true,
  },

  // South Indian breakfast
  { query: 'idli', aliases: [], category: 'South Indian breakfast', isVegetarian: true },
  {
    query: 'plain dosa',
    aliases: ['dosa'],
    category: 'South Indian breakfast',
    isVegetarian: true,
  },
  { query: 'masala dosa', aliases: [], category: 'South Indian breakfast', isVegetarian: true },
  {
    query: 'uttapam',
    aliases: ['uthappam'],
    category: 'South Indian breakfast',
    isVegetarian: true,
  },
  { query: 'upma', aliases: ['rava upma'], category: 'South Indian breakfast', isVegetarian: true },
  { query: 'vada', aliases: ['medu vada'], category: 'South Indian breakfast', isVegetarian: true },

  // North Indian breakfast / snacks
  { query: 'poha', aliases: ['flattened rice'], category: 'Breakfast', isVegetarian: true },
  { query: 'samosa', aliases: [], category: 'Snacks', isVegetarian: true },
  {
    query: 'pakora',
    aliases: ['bhaji fritters', 'pakoda'],
    category: 'Snacks',
    isVegetarian: true,
  },
  { query: 'dhokla', aliases: [], category: 'Snacks', isVegetarian: true },
  { query: 'chole bhature', aliases: [], category: 'Snacks', isVegetarian: true },
  { query: 'pav bhaji', aliases: [], category: 'Snacks', isVegetarian: true },
  { query: 'vada pav', aliases: [], category: 'Snacks', isVegetarian: true },

  // Dairy / basics
  { query: 'plain yogurt', aliases: ['curd', 'dahi'], category: 'Dairy', isVegetarian: true },
  {
    query: 'paneer raw',
    aliases: ['paneer', 'cottage cheese indian'],
    category: 'Dairy',
    isVegetarian: true,
  },
  { query: 'ghee', aliases: ['clarified butter'], category: 'Fats', isVegetarian: true },
  { query: 'raita', aliases: [], category: 'Dairy', isVegetarian: true },
  { query: 'lassi', aliases: ['sweet lassi'], category: 'Beverages', isVegetarian: true },
  {
    query: 'masala chai',
    aliases: ['chai', 'indian tea'],
    category: 'Beverages',
    isVegetarian: true,
  },

  // Sweets
  { query: 'gulab jamun', aliases: [], category: 'Sweets', isVegetarian: true },
  { query: 'jalebi', aliases: [], category: 'Sweets', isVegetarian: true },
  { query: 'rasgulla', aliases: [], category: 'Sweets', isVegetarian: true },
  {
    query: 'kheer',
    aliases: ['rice pudding indian', 'payasam'],
    category: 'Sweets',
    isVegetarian: true,
  },
  {
    query: 'halwa',
    aliases: ['gajar halwa', 'carrot halwa'],
    category: 'Sweets',
    isVegetarian: true,
  },
  { query: 'ladoo', aliases: ['laddu'], category: 'Sweets', isVegetarian: true },

  // Raw ingredients commonly detected as sides/garnish
  { query: 'raw onion', aliases: ['onion'], category: 'Vegetables', isVegetarian: true },
  { query: 'raw tomato', aliases: ['tomato'], category: 'Vegetables', isVegetarian: true },
  {
    query: 'green chutney',
    aliases: ['mint chutney', 'coriander chutney'],
    category: 'Condiments',
    isVegetarian: true,
  },
  {
    query: 'tamarind chutney',
    aliases: ['sweet chutney'],
    category: 'Condiments',
    isVegetarian: true,
  },
  { query: 'papad', aliases: ['papadum'], category: 'Sides', isVegetarian: true },
];

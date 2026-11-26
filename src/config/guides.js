// The single source of truth for which guide pages the site generates.
// Add or remove an entry here and the homepage + that /[slug] page follow.
//
//   slug        -> URL (/face-moisturizer) and data filename (face-moisturizer.json)
//   title       -> used in "10 Best {title} of {Month Year}" + links
//   keywords    -> the Amazon search query used by the Creators API fetch
//   searchIndex -> Amazon search category ("Beauty" for most; "All" to broaden)
//   category    -> used to group guides on the homepage

export const CATEGORY_ORDER = [
  'Skincare',
  'Makeup',
  'Hair Care',
  'Fragrance & Body',
  'Tools & Nails',
];

export const GUIDES = [
  // Skincare
  { slug: 'face-moisturizer', title: 'Face Moisturizers', keywords: 'face moisturizer', searchIndex: 'Beauty', category: 'Skincare' },
  { slug: 'face-serum', title: 'Face Serums', keywords: 'face serum', searchIndex: 'Beauty', category: 'Skincare' },
  { slug: 'vitamin-c-serum', title: 'Vitamin C Serums', keywords: 'vitamin c serum', searchIndex: 'Beauty', category: 'Skincare' },
  { slug: 'retinol-serum', title: 'Retinol Serums', keywords: 'retinol serum', searchIndex: 'Beauty', category: 'Skincare' },
  { slug: 'niacinamide-serum', title: 'Niacinamide Serums', keywords: 'niacinamide serum', searchIndex: 'Beauty', category: 'Skincare' },
  { slug: 'sunscreen', title: 'Facial Sunscreens', keywords: 'face sunscreen spf', searchIndex: 'Beauty', category: 'Skincare' },
  { slug: 'facial-cleanser', title: 'Facial Cleansers', keywords: 'facial cleanser', searchIndex: 'Beauty', category: 'Skincare' },
  { slug: 'face-mask', title: 'Face Masks', keywords: 'face mask skincare', searchIndex: 'Beauty', category: 'Skincare' },
  { slug: 'eye-cream', title: 'Eye Creams', keywords: 'eye cream', searchIndex: 'Beauty', category: 'Skincare' },

  // Makeup
  { slug: 'foundation', title: 'Foundations', keywords: 'makeup foundation', searchIndex: 'Beauty', category: 'Makeup' },
  { slug: 'concealer', title: 'Concealers', keywords: 'concealer makeup', searchIndex: 'Beauty', category: 'Makeup' },
  { slug: 'mascara', title: 'Mascaras', keywords: 'mascara', searchIndex: 'Beauty', category: 'Makeup' },
  { slug: 'lipstick', title: 'Lipsticks', keywords: 'lipstick', searchIndex: 'Beauty', category: 'Makeup' },
  { slug: 'eyeliner', title: 'Eyeliners', keywords: 'eyeliner', searchIndex: 'Beauty', category: 'Makeup' },
  { slug: 'eyeshadow-palette', title: 'Eyeshadow Palettes', keywords: 'eyeshadow palette', searchIndex: 'Beauty', category: 'Makeup' },
  { slug: 'blush', title: 'Blushes', keywords: 'blush makeup', searchIndex: 'Beauty', category: 'Makeup' },
  { slug: 'setting-spray', title: 'Setting Sprays', keywords: 'makeup setting spray', searchIndex: 'Beauty', category: 'Makeup' },
  { slug: 'makeup-brushes', title: 'Makeup Brush Sets', keywords: 'makeup brush set', searchIndex: 'Beauty', category: 'Makeup' },

  // Hair Care
  { slug: 'shampoo', title: 'Shampoos', keywords: 'shampoo', searchIndex: 'Beauty', category: 'Hair Care' },
  { slug: 'conditioner', title: 'Conditioners', keywords: 'hair conditioner', searchIndex: 'Beauty', category: 'Hair Care' },
  { slug: 'hair-mask', title: 'Hair Masks', keywords: 'hair mask deep conditioner', searchIndex: 'Beauty', category: 'Hair Care' },
  { slug: 'hair-oil', title: 'Hair Oils', keywords: 'hair oil', searchIndex: 'Beauty', category: 'Hair Care' },
  { slug: 'dry-shampoo', title: 'Dry Shampoos', keywords: 'dry shampoo', searchIndex: 'Beauty', category: 'Hair Care' },
  { slug: 'heat-protectant', title: 'Heat Protectants', keywords: 'hair heat protectant spray', searchIndex: 'Beauty', category: 'Hair Care' },
  { slug: 'hair-dryer', title: 'Hair Dryers', keywords: 'hair dryer blow dryer', searchIndex: 'Beauty', category: 'Hair Care' },
  { slug: 'flat-iron', title: 'Flat Irons', keywords: 'flat iron hair straightener', searchIndex: 'Beauty', category: 'Hair Care' },
  { slug: 'curling-iron', title: 'Curling Irons', keywords: 'curling iron', searchIndex: 'Beauty', category: 'Hair Care' },

  // Fragrance & Body
  { slug: 'womens-perfume', title: "Women's Perfumes", keywords: 'womens perfume', searchIndex: 'Beauty', category: 'Fragrance & Body' },
  { slug: 'mens-cologne', title: "Men's Colognes", keywords: 'mens cologne', searchIndex: 'Beauty', category: 'Fragrance & Body' },
  { slug: 'body-lotion', title: 'Body Lotions', keywords: 'body lotion', searchIndex: 'Beauty', category: 'Fragrance & Body' },
  { slug: 'body-wash', title: 'Body Washes', keywords: 'body wash', searchIndex: 'Beauty', category: 'Fragrance & Body' },
  { slug: 'hand-cream', title: 'Hand Creams', keywords: 'hand cream', searchIndex: 'Beauty', category: 'Fragrance & Body' },

  // Tools & Nails
  { slug: 'nail-polish', title: 'Nail Polishes', keywords: 'nail polish', searchIndex: 'Beauty', category: 'Tools & Nails' },
  { slug: 'gua-sha', title: 'Gua Sha Tools', keywords: 'gua sha facial tool', searchIndex: 'Beauty', category: 'Tools & Nails' },
  { slug: 'facial-cleansing-brush', title: 'Facial Cleansing Brushes', keywords: 'facial cleansing brush', searchIndex: 'Beauty', category: 'Tools & Nails' },
];

export function getGuide(slug) {
  return GUIDES.find((g) => g.slug === slug);
}

export function guidesByCategory() {
  const map = new Map(CATEGORY_ORDER.map((c) => [c, []]));
  for (const g of GUIDES) {
    if (!map.has(g.category)) map.set(g.category, []);
    map.get(g.category).push(g);
  }
  return [...map.entries()].filter(([, items]) => items.length > 0);
}

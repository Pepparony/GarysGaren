/* Gray's Garden — product catalog (placeholder data from the design). */
window.GG = window.GG || {};

/*
  tags drive the catalog filter chips:
    low        Low light
    pet        Pet-safe
    easy       Easy care
    statement  Statement size
  "Under $50" is worked out from the price.
  metaShort is the shorter line the mobile design uses under each plant.
*/
GG.products = [
  {
    id: 'monstera',
    name: 'Monstera',
    price: 89,
    image: 'assets/images/monstera.jpg',
    meta: 'Bright light · Easy care',
    metaShort: 'Bright light',
    variant: '3 ft · White pot',
    tags: ['easy', 'statement'],
    care: { light: 'Bright, indirect light', water: 'Water every 7 days' }
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    price: 59,
    image: 'assets/images/snake-plant.jpg',
    meta: 'Low light · Pet-safe',
    metaShort: 'Low light · Pet-safe',
    variant: '2 ft · White pot',
    tags: ['low', 'pet'],
    care: { light: 'Low to bright light', water: 'Water every 3 weeks' }
  },
  {
    id: 'ficus-bonsai',
    name: 'Ficus Bonsai',
    price: 79,
    image: 'assets/images/ficus-bonsai.jpg',
    meta: 'Bright light · Sculptural',
    metaShort: 'Bright light',
    variant: '1 ft · Ceramic pot',
    tags: [],
    care: { light: 'Bright, indirect light', water: 'Water every 5 days' }
  },
  {
    id: 'zz-plant',
    name: 'ZZ Plant',
    price: 69,
    image: 'assets/images/zz-plant.jpg',
    meta: 'Low light · Easy care',
    metaShort: 'Low light · Easy care',
    variant: '2 ft · White pot',
    tags: ['low', 'easy'],
    care: { light: 'Low to bright light', water: 'Water every 3 weeks' }
  },
  {
    id: 'rubber-plant',
    name: 'Rubber Plant',
    price: 65,
    image: 'assets/images/rubber-plant.jpg',
    meta: 'Bright light · Easy care',
    metaShort: 'Bright light',
    variant: '3 ft · White pot',
    tags: ['easy', 'statement'],
    care: { light: 'Bright, indirect light', water: 'Water every 10 days' }
  },
  {
    id: 'haworthia',
    name: 'Haworthia',
    price: 32,
    image: 'assets/images/haworthia.jpg',
    meta: 'Bright light · Pet-safe',
    metaShort: 'Pet-safe',
    variant: '6 in · White pot',
    tags: ['pet'],
    care: { light: 'Bright light', water: 'Water every 3 weeks' }
  },
  {
    id: 'hanging-pothos',
    name: 'Hanging Pothos',
    price: 45,
    image: 'assets/images/hanging-pothos.jpg',
    meta: 'Low light · Easy care',
    metaShort: 'Low light · Easy care',
    variant: 'Hanging · White pot',
    tags: ['low', 'easy'],
    care: { light: 'Low to medium light', water: 'Water every 10 days' }
  },
  {
    id: 'calathea',
    name: 'Calathea',
    price: 55,
    image: 'assets/images/calathea.jpg',
    meta: 'Medium light · Pet-safe',
    metaShort: 'Medium light · Pet-safe',
    variant: '2 ft · Nursery pot',
    tags: ['pet'],
    care: { light: 'Medium, indirect light', water: 'Water every 7 days' }
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Fiddle Leaf Fig',
    price: 129,
    image: 'assets/images/fiddle-leaf-fig.jpg',
    meta: 'Bright light · Statement size',
    metaShort: 'Bright light',
    variant: '4 ft · Stone pot',
    tags: ['statement'],
    care: { light: 'Bright, indirect light', water: 'Water every 10 days' }
  }
];

/* The five signature pieces shown large in the landing page slider, in order. */
GG.featured = ['fiddle-leaf-fig', 'monstera', 'snake-plant', 'zz-plant', 'rubber-plant'];

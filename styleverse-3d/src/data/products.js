export const products = {
  tshirt: {
    id: 'SV-TS-001',
    name: 'Oversized Cotton T-Shirt',
    category: 'T-Shirts',
    collection: 'Everyday Essentials',

    price: 499,
    originalPrice: 699,

    description:
      'A relaxed-fit everyday T-shirt designed for effortless comfort and contemporary styling.',

    model: '/models/clothing/tshirt.glb',
    image: '/images/products/tshirt.png',

    height: 0.85,

    sizes: ['S', 'M', 'L', 'XL', 'XXL'],

    colors: [
      { name: 'Original', value: null },
      { name: 'Light Grey', value: '#d4d4d4' },
      { name: 'Charcoal', value: '#626262' },
      { name: 'Sage Green', value: '#a8b5a2' },
      { name: 'Dusty Rose', value: '#b88c7b' },
      { name: 'Slate Blue', value: '#72889c' },
    ],

    material: 'Cotton',
    fit: 'Oversized',
  },

  hoodie: {
    id: 'SV-HD-001',
    name: 'Premium Relaxed Hoodie',
    category: 'Hoodies',
    collection: 'Modern Comfort',

    price: 999,
    originalPrice: 1499,

    description:
      'A contemporary relaxed-fit hoodie with a soft finish and comfortable everyday silhouette.',

    model: '/models/clothing/hoodie.glb',
    image: '/images/products/hoodie.png',

    height: 0.95,

    sizes: ['S', 'M', 'L', 'XL'],

    colors: [
      { name: 'Original', value: null },
      { name: 'Light Grey', value: '#c8c8c8' },
      { name: 'Graphite', value: '#707070' },
      { name: 'Olive Grey', value: '#a4a49a' },
      { name: 'Sand Beige', value: '#c5b8a7' },
    ],

    material: 'Cotton Blend',
    fit: 'Relaxed',
  },

  shirt: {
    id: 'SV-SH-001',
    name: 'Classic Casual Shirt',
    category: 'Shirts',
    collection: 'Smart Casuals',

    price: 799,
    originalPrice: 1199,

    description:
      'A versatile casual shirt combining a clean silhouette with comfortable everyday styling.',

    model: '/models/clothing/shirt.glb',
    image: '/images/products/shirt.png',

    height: 0.9,

    sizes: ['S', 'M', 'L', 'XL', 'XXL'],

    colors: [
      { name: 'Original', value: null },
      { name: 'Sky Blue', value: '#a9bacb' },
      { name: 'Beige', value: '#c7b4a2' },
      { name: 'Charcoal', value: '#727272' },
      { name: 'Sage', value: '#b6c4ad' },
      { name: 'Dusty Pink', value: '#d2c3bd' },
    ],

    material: 'Cotton Blend',
    fit: 'Regular',
  },
}

export function getProductByModel(model) {
  return Object.values(products).find(
    (product) => product.model === model
  ) ?? null
}

export function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}
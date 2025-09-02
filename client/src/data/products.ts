import { Product } from '@/types';
import Product1 from '@/images/products/product1.png';

export const products: Product[] = [
  // Necklaces
  {
    id: 'swiss-premium-necklace',
    name: 'Swiss Premium Necklace',
    price: 2999,
    originalPrice: 3999,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
    ],
    category: 'necklaces',
    description: 'Exquisite Swiss-crafted necklace featuring premium materials and timeless design.',
    features: [
      'Premium Swiss-made craftsmanship',
      '24K Gold plated finish',
      'Hypoallergenic materials',
      'Adjustable length (18-22 inches)',
      'Lifetime warranty included'
    ],
    inStock: true,
    rating: 4.9,
    reviews: 127
  },
  {
    id: 'diamond-pendant-necklace',
    name: 'Diamond Pendant Necklace',
    price: 4599,
    originalPrice: 5999,
    discount: 23,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
      'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
    ],
    category: 'necklaces',
    description: 'Stunning diamond pendant necklace with brilliant cut diamonds and elegant design.',
    features: [
      '0.5 carat diamond pendant',
      '18K white gold chain',
      'Certified diamonds',
      'Secure clasp design',
      'Gift box included'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 89
  },
  {
    id: 'pearl-strand-necklace',
    name: 'Swiss Pearl Strand Necklace',
    price: 3299,
    originalPrice: 4299,
    discount: 23,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'necklaces',
    description: 'Classic pearl strand necklace with lustrous cultured pearls.',
    features: [
      'Cultured freshwater pearls',
      'Hand-knotted design',
      '18-inch length',
      'Sterling silver clasp',
      'Elegant presentation box'
    ],
    inStock: true,
    rating: 4.7,
    reviews: 156
  },

  // Earrings
  {
    id: 'diamond-stud-earrings',
    name: 'Diamond Stud Earrings',
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'earrings',
    description: 'Classic diamond stud earrings perfect for everyday elegance.',
    features: [
      '0.25 carat each diamond',
      '14K white gold setting',
      'Secure back closure',
      'Conflict-free diamonds',
      'Certificate of authenticity'
    ],
    inStock: true,
    rating: 4.9,
    reviews: 203
  },
  {
    id: 'gold-hoop-earrings',
    name: 'Swiss Gold Hoop Earrings',
    price: 1299,
    originalPrice: 1699,
    discount: 24,
    image: Product1,
    images: [
      Product1
    ],
    category: 'earrings',
    description: 'Elegant gold hoop earrings with Swiss precision craftsmanship.',
    features: [
      '18K yellow gold',
      'Medium size hoops',
      'Lightweight design',
      'Secure latch closure',
      'Polished finish'
    ],
    inStock: true,
    rating: 4.6,
    reviews: 178
  },
  {
    id: 'pearl-drop-earrings',
    name: 'Pearl Drop Earrings',
    price: 899,
    originalPrice: 1199,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'earrings',
    description: 'Graceful pearl drop earrings with sophisticated appeal.',
    features: [
      'Cultured pearls',
      'Sterling silver posts',
      'Elegant drop design',
      'Hypoallergenic',
      'Gift ready packaging'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 142
  },

  // Rings
  {
    id: 'diamond-engagement-ring',
    name: 'Diamond Engagement Ring',
    price: 8999,
    originalPrice: 11999,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'rings',
    description: 'Stunning diamond engagement ring with exceptional brilliance.',
    features: [
      '1 carat center diamond',
      'Platinum band',
      'Ideal cut diamond',
      'VS1 clarity grade',
      'GIA certified'
    ],
    inStock: true,
    rating: 5.0,
    reviews: 67
  },
  {
    id: 'gold-wedding-band',
    name: 'Swiss Gold Wedding Band',
    price: 1599,
    originalPrice: 1999,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'rings',
    description: 'Classic gold wedding band symbolizing eternal love.',
    features: [
      '18K yellow gold',
      '4mm width',
      'Comfort fit design',
      'Polished finish',
      'Lifetime warranty'
    ],
    inStock: true,
    rating: 4.9,
    reviews: 234
  },
  {
    id: 'sapphire-cocktail-ring',
    name: 'Sapphire Cocktail Ring',
    price: 3299,
    originalPrice: 4299,
    discount: 23,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'rings',
    description: 'Bold sapphire cocktail ring perfect for special occasions.',
    features: [
      '3 carat blue sapphire',
      'Diamond accents',
      '14K white gold',
      'Statement design',
      'Certified gemstone'
    ],
    inStock: true,
    rating: 4.7,
    reviews: 98
  },

  // Bracelets
  {
    id: 'tennis-bracelet',
    name: 'Diamond Tennis Bracelet',
    price: 5999,
    originalPrice: 7999,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'bracelets',
    description: 'Exquisite diamond tennis bracelet with continuous brilliance.',
    features: [
      '2 carat total weight',
      'Round brilliant diamonds',
      '14K white gold',
      'Secure clasp',
      'Professional setting'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 76
  },
  {
    id: 'gold-charm-bracelet',
    name: 'Swiss Gold Charm Bracelet',
    price: 1899,
    originalPrice: 2399,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1601021417436-ddc8bb6ec95d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1601021417436-ddc8bb6ec95d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'bracelets',
    description: 'Charming gold bracelet perfect for personal expression.',
    features: [
      '18K yellow gold',
      'Multiple charm attachments',
      'Adjustable length',
      'Secure lobster clasp',
      'Swiss craftsmanship'
    ],
    inStock: true,
    rating: 4.6,
    reviews: 123
  },

  // Jewelry Sets
  {
    id: 'bridal-jewelry-set',
    name: 'Bridal Jewelry Set',
    price: 12999,
    originalPrice: 16999,
    discount: 24,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'sets',
    description: 'Complete bridal jewelry set for your special day.',
    features: [
      'Necklace, earrings & bracelet',
      'Matching design',
      'Pearl and crystal details',
      'Sterling silver base',
      'Luxury gift box'
    ],
    inStock: true,
    rating: 4.9,
    reviews: 45
  },
  {
    id: 'everyday-gold-set',
    name: 'Everyday Gold Set',
    price: 4599,
    originalPrice: 5999,
    discount: 23,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'sets',
    description: 'Perfect gold jewelry set for everyday elegance.',
    features: [
      'Pendant necklace & earrings',
      '14K yellow gold',
      'Minimalist design',
      'Comfortable wear',
      'Coordinated styling'
    ],
    inStock: true,
    rating: 4.7,
    reviews: 189
  },

  // Chains
  {
    id: 'swiss-gold-chain',
    name: 'Swiss Gold Chain',
    price: 2199,
    originalPrice: 2799,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'chains',
    description: 'Premium Swiss-made gold chain for versatile styling.',
    features: [
      '18K yellow gold',
      'Rope chain design',
      '20-inch length',
      'Secure clasp',
      'Swiss precision'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 167
  },
  {
    id: 'swiss-gold-chain-1',
    name: 'Swiss Gold Chain',
    price: 2199,
    originalPrice: 2799,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'chains',
    description: 'Premium Swiss-made gold chain for versatile styling.',
    features: [
      '18K yellow gold',
      'Rope chain design',
      '20-inch length',
      'Secure clasp',
      'Swiss precision'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 167
  },
  {
    id: 'gold-charm-bracelet-1',
    name: 'Swiss Gold Charm Bracelet',
    price: 1899,
    originalPrice: 2399,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1601021417436-ddc8bb6ec95d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
    images: [
      'https://images.unsplash.com/photo-1601021417436-ddc8bb6ec95d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'
    ],
    category: 'bracelets',
    description: 'Charming gold bracelet perfect for personal expression.',
    features: [
      '18K yellow gold',
      'Multiple charm attachments',
      'Adjustable length',
      'Secure lobster clasp',
      'Swiss craftsmanship'
    ],
    inStock: true,
    rating: 4.6,
    reviews: 123
  }

];

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = () => {
  return products.slice(0, 8);
};
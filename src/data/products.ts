import { Product } from '@/types';

const IMAGES = {
  bakery: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=80&auto=format&fit=crop',
  menu: 'https://images.unsplash.com/photo-1563379091339-03246963d17a?w=900&q=80&auto=format&fit=crop',
  beverages: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=80&auto=format&fit=crop',
  pantry: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=900&q=80&auto=format&fit=crop',
  books: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=900&q=80&auto=format&fit=crop',
};

type ProductTemplate = Omit<Product, 'id'>;

const templates: ProductTemplate[] = [
  { name: 'Chocolate Fudge Cake', category: 'Bakery', price: 850, image: IMAGES.bakery, description: 'Rich chocolate cake with fudge frosting', badge: 'Bestseller', rating: 4.8, availability: true },
  { name: 'Strawberry Cheesecake', category: 'Bakery', price: 750, image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=80&auto=format&fit=crop', description: 'Creamy cheesecake with fresh strawberries', rating: 4.7, availability: true },
  { name: 'Blueberry Muffin', category: 'Bakery', price: 120, image: 'https://images.unsplash.com/photo-1585080207988-b5d7f4bca9e8?w=900&q=80&auto=format&fit=crop', rating: 4.5, availability: true },
  { name: 'Butter Croissant', category: 'Bakery', price: 140, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80&auto=format&fit=crop', rating: 4.6, availability: true },
  { name: 'Red Velvet Cupcake', category: 'Bakery', price: 110, image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=900&q=80&auto=format&fit=crop', rating: 4.7, availability: true },

  { name: 'Butter Chicken', category: 'North Indian', price: 320, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&q=80&auto=format&fit=crop', description: 'Creamy butter chicken with basmati rice', badge: 'Bestseller', rating: 4.9, availability: true },
  { name: 'Paneer Tikka', category: 'North Indian', price: 280, image: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?w=900&q=80&auto=format&fit=crop', description: 'Grilled paneer cubes with yogurt marinade', rating: 4.7, availability: true },
  { name: 'Dal Makhani', category: 'North Indian', price: 240, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=80&auto=format&fit=crop', rating: 4.6, availability: true },
  { name: 'Veg Biryani', category: 'North Indian', price: 290, image: IMAGES.menu, rating: 4.7, availability: true },
  { name: 'Chicken Biryani', category: 'North Indian', price: 350, image: IMAGES.menu, badge: "Chef's Special", rating: 4.8, availability: true },

  { name: 'Masala Dosa', category: 'South Indian', price: 180, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=900&q=80&auto=format&fit=crop', description: 'Crispy dosa with spiced potato filling', rating: 4.6, availability: true },
  { name: 'Idli Sambar', category: 'South Indian', price: 140, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900&q=80&auto=format&fit=crop', rating: 4.5, availability: true },
  { name: 'Medu Vada', category: 'South Indian', price: 130, image: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?w=900&q=80&auto=format&fit=crop', rating: 4.4, availability: true },
  { name: 'Lemon Rice', category: 'South Indian', price: 160, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=80&auto=format&fit=crop', rating: 4.4, availability: true },

  { name: 'Hakka Noodles', category: 'Chinese', price: 220, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&q=80&auto=format&fit=crop', rating: 4.5, availability: true },
  { name: 'Veg Fried Rice', category: 'Chinese', price: 210, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900&q=80&auto=format&fit=crop', rating: 4.5, availability: true },
  { name: 'Chilli Paneer', category: 'Chinese', price: 250, image: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?w=900&q=80&auto=format&fit=crop', rating: 4.6, availability: true },
  { name: 'Veg Manchurian', category: 'Chinese', price: 230, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&q=80&auto=format&fit=crop', rating: 4.4, availability: true },

  { name: 'Cold Brew Coffee', category: 'Beverages', price: 150, image: IMAGES.beverages, description: 'Smooth cold brew with a hint of vanilla', rating: 4.7, availability: true },
  { name: 'Masala Chai', category: 'Beverages', price: 60, image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=900&q=80&auto=format&fit=crop', description: 'Traditional Indian spiced chai', badge: 'Bestseller', rating: 4.9, availability: true },
  { name: 'Fresh Orange Juice', category: 'Beverages', price: 120, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=900&q=80&auto=format&fit=crop', rating: 4.5, availability: true },
  { name: 'Cafe Latte', category: 'Beverages', price: 140, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=80&auto=format&fit=crop', rating: 4.7, availability: true },
  { name: 'Mint Lemonade', category: 'Beverages', price: 110, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=900&q=80&auto=format&fit=crop', rating: 4.5, availability: true },

  { name: 'Almonds (250g)', category: 'Pantry', price: 450, image: IMAGES.pantry, rating: 4.6, availability: true },
  { name: 'Mixed Nuts', category: 'Pantry', price: 520, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=900&q=80&auto=format&fit=crop', rating: 4.7, availability: true },
  { name: 'Dark Chocolate Bar', category: 'Pantry', price: 180, image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=900&q=80&auto=format&fit=crop', rating: 4.7, availability: true },
  { name: 'Granola Mix', category: 'Pantry', price: 260, image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900&q=80&auto=format&fit=crop', rating: 4.5, availability: true },
  { name: 'Peanut Butter', category: 'Pantry', price: 220, image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=900&q=80&auto=format&fit=crop', rating: 4.6, availability: true },

  { name: 'The Psychology of Money', category: 'Books', price: 499, image: IMAGES.books, rating: 4.8, availability: true },
  { name: 'Atomic Habits', category: 'Books', price: 399, image: IMAGES.books, rating: 4.9, availability: true },
  { name: 'Deep Work', category: 'Books', price: 420, image: IMAGES.books, rating: 4.7, availability: true },
  { name: 'Notebook A4', category: 'Books', price: 120, image: IMAGES.books, rating: 4.5, availability: true },
  { name: 'Premium Pen Set', category: 'Books', price: 280, image: IMAGES.books, rating: 4.6, availability: true },
];

const variants = [
  'Classic',
  'Signature',
  'Mini',
  'Family Pack',
  'Executive',
  'Festival',
  'Protein',
  'Low Sugar',
  'Spicy',
  'Deluxe',
  'Combo',
  'Value Pack',
];

const priceSteps = [0, 15, 25, 35, 50, 75, 90, 110, 140, 180, 220, 260];

export const PRODUCTS: Product[] = Array.from({ length: 350 }, (_, index) => {
  const template = templates[index % templates.length];
  const variant = variants[Math.floor(index / templates.length) % variants.length];
  const round = Math.floor(index / templates.length);
  const serial = String(index + 1).padStart(3, '0');

  return {
    ...template,
    id: `prd-${serial}`,
    name: round === 0 ? template.name : `${variant} ${template.name}`,
    price: template.price + priceSteps[round % priceSteps.length],
    badge: index % 17 === 0 ? 'New' : template.badge,
    rating: Math.min(5, Number(((template.rating ?? 4.5) + (round % 3) * 0.1).toFixed(1))),
  };
});

export const CATEGORY_IMAGES = IMAGES;

const categoryCache = new Map<string, Product[]>();
const searchCache = new Map<string, Product[]>();
const productByIdCache = new Map(PRODUCTS.map((product) => [product.id, product]));

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return PRODUCTS;
  const cached = categoryCache.get(category);
  if (cached) return cached;

  const result = PRODUCTS.filter((product) => product.category === category);
  categoryCache.set(category, result);
  return result;
}

export function getProductById(id: string): Product | undefined {
  return productByIdCache.get(id);
}

export function searchProducts(query: string): Product[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return PRODUCTS;

  const cached = searchCache.get(normalizedQuery);
  if (cached) return cached;

  const result = PRODUCTS.filter(
    (product) =>
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.description?.toLowerCase().includes(normalizedQuery)
  );
  searchCache.set(normalizedQuery, result);
  return result;
}

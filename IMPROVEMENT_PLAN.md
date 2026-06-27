# Enterprise Cafeteria Platform - Enhancement Plan

## Priority 1: Core Infrastructure

### 1.1 Enhanced Type Safety & Data Models
```typescript
// src/types/index.ts
export type Module = 'menu' | 'bakery' | 'beverages' | 'pantry' | 'bookstall' | 'coupons' | 'bill' | 'analytics';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description?: string;
  badge?: 'Bestseller' | 'New' | 'Chef\'s Special';
  rating?: number;
  availability: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'delivered';
  createdAt: Date;
  orderNumber: string;
}

export interface Analytics {
  revenue: number;
  ordersDaily: number;
  topProducts: Product[];
  recentOrders: Order[];
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  title: string;
  terms: string;
  expiry: Date;
}
```

### 1.2 Better Cart Context with Persistence
```typescript
// src/context/CartContext.tsx (Enhanced)
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Order } from '@/types';

interface CartContextType {
  items: CartItem[];
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  checkout: () => Promise<Order>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load cart:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('cart');
  };

  const checkout = async (): Promise<Order> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((r) => setTimeout(r, 1000));
      const order: Order = {
        id: Math.random().toString(36).substr(2, 9),
        orderNumber: `ORD-${Date.now()}`,
        items,
        total,
        status: 'processing',
        createdAt: new Date(),
      };
      clearCart();
      return order;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CartContext.Provider
      value={{ items, total, addItem, removeItem, updateQuantity, clearCart, checkout, isLoading }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
```

---

## Priority 2: Component Enhancements

### 2.1 FlipCard with Animations
```typescript
// src/components/FlipCard.tsx
import { useState } from 'react';
import styles from '@/styles/FlipCard.module.css';

interface FlipCardProps {
  title: string;
  description: string;
  image: string;
  onClick?: () => void;
  backTitle?: string;
  backDesc?: string;
}

export default function FlipCard({
  title,
  description,
  image,
  onClick,
  backTitle,
  backDesc,
}: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className={`${styles.flipCard} ${isFlipped ? styles.flipped : ''}`}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={onClick}
    >
      <div className={styles.flipInner}>
        <div className={styles.flipFront}>
          <img src={image} alt={title} className={styles.moduleImg} />
          <div className={styles.moduleName}>{title}</div>
          <div className={styles.moduleDesc}>{description}</div>
        </div>
        <div className={styles.flipBack}>
          <div className={styles.flipBackTitle}>{backTitle || title}</div>
          <div className={styles.flipBackDesc}>{backDesc || description}</div>
          <button className={styles.flipBackBtn}>Explore →</button>
        </div>
      </div>
    </div>
  );
}
```

### 2.2 Enhanced ProductCard with Add-to-Cart
```typescript
// src/components/ProductCard.tsx
import { useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import styles from '@/styles/ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({ ...product, quantity: 0 });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className={`${styles.productCard} ${added ? styles.added : ''}`}>
      <div className={styles.productImgWrap}>
        <img src={product.image} alt={product.name} />
        <div className={styles.productOverlay} />
        {product.badge && (
          <div className={styles.productBadge}>{product.badge}</div>
        )}
        <button className={styles.productQuickAdd} onClick={handleAddToCart}>
          ⚡ Quick Add
        </button>
      </div>
      <div className={styles.productInfo}>
        <div className={styles.productName}>{product.name}</div>
        <div className={styles.productCat}>{product.category}</div>
        {product.rating && (
          <div className={styles.productRating}>
            {'★'.repeat(Math.floor(product.rating))} ({product.rating})
          </div>
        )}
        <div className={styles.productRow}>
          <span className={styles.productPrice}>₹{product.price}</span>
          <button
            className={styles.addBtn}
            onClick={handleAddToCart}
            disabled={!product.availability}
          >
            {product.availability ? '+ Add' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
}
```

### 2.3 CartDrawer Component (Enhanced)
```typescript
// src/components/CartDrawer.tsx
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import styles from '@/styles/CartDrawer.module.css';

export default function CartDrawer() {
  const { items, total, removeItem, updateQuantity, checkout, isLoading } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const handleCheckout = async () => {
    try {
      await checkout();
      alert('Order placed successfully!');
      setIsOpen(false);
    } catch (error) {
      console.error('Checkout failed:', error);
    }
  };

  return (
    <>
      <button
        className={styles.cartButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        🛒 Cart ({items.length})
      </button>

      {isOpen && (
        <div className={styles.cartDrawer}>
          <div className={styles.cartHeader}>
            <h2>Your Cart</h2>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>

          {items.length === 0 ? (
            <div className={styles.emptyCart}>Your cart is empty</div>
          ) : (
            <>
              <div className={styles.cartItems}>
                {items.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.itemInfo}>
                      <div className={styles.itemName}>{item.name}</div>
                      <div className={styles.itemPrice}>₹{item.price}</div>
                    </div>
                    <div className={styles.itemControls}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.id)}
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.cartTotal}>
                <strong>Total: ₹{total.toFixed(2)}</strong>
              </div>
              <button
                className={styles.checkoutBtn}
                onClick={handleCheckout}
                disabled={isLoading}
              >
                {isLoading ? 'Processing...' : 'Checkout'}
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
```

---

## Priority 3: Page Implementations

### 3.1 Menu Page
```typescript
// src/pages/menu.tsx
import { useState, useMemo } from 'react';
import Head from 'next/head';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';
import styles from '@/styles/Menu.module.css';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Butter Chicken',
    category: 'North Indian',
    price: 320,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80',
    badge: 'Bestseller',
    availability: true,
  },
  {
    id: '2',
    name: 'Masala Dosa',
    category: 'South Indian',
    price: 180,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80',
    availability: true,
  },
  // ... more products
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const categories = ['all', ...new Set(PRODUCTS.map((p) => p.category))];

  return (
    <>
      <Head>
        <title>Menu - Enterprise Cafeteria</title>
      </Head>
      <div className={styles.menuPage}>
        <h1>Explore Menu</h1>
        <div className={styles.categoryFilter}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={selectedCategory === cat ? styles.active : ''}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
        <div className={styles.productGrid}>
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
```

---

## Priority 4: Styling Structure

### 4.1 Create CSS Module Files
```css
/* src/styles/FlipCard.module.css */
.flipCard {
  perspective: 800px;
  cursor: pointer;
  height: 200px;
}

.flipInner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1);
  transform-style: preserve-3d;
}

.flipped .flipInner {
  transform: rotateY(180deg);
}

.flipFront,
.flipBack {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  text-align: center;
}

.flipFront {
  background: #fff;
  border: 0.5px solid rgba(200, 113, 26, 0.15);
  box-shadow: 0 4px 20px rgba(59, 31, 10, 0.06);
}

.flipBack {
  background: linear-gradient(135deg, #3b1f0a, #c8711a);
  transform: rotateY(180deg);
  color: #fff;
}

/* ... rest of styles */
```

---

## Priority 5: Performance Optimizations

### 5.1 Image Optimization
```typescript
// src/components/OptimizedImage.tsx
import Image from 'next/image';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
}

export default function OptimizedImage({
  src,
  alt,
  className,
  fill = false,
  priority = false,
}: OptimizedImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      fill={fill}
      priority={priority}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      quality={75}
    />
  );
}
```

### 5.2 Lazy Loading for Product Grids
```typescript
// src/hooks/useIntersectionObserver.ts
import { useEffect, useRef, useState } from 'react';

export function useIntersectionObserver(options = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return { ref, isVisible };
}
```

---

## Priority 6: Features to Implement

### Must-Have
- [ ] **Order History** - Track past orders with status
- [ ] **Search & Filter** - Full-text search + advanced filters
- [ ] **Toast Notifications** - Better UX feedback
- [ ] **Animations** - Scroll reveals, transitions
- [ ] **Mobile Responsive** - Test all breakpoints
- [ ] **Coupons System** - Apply discounts to orders
- [ ] **Analytics Dashboard** - Charts for revenue, top products

### Nice-to-Have
- [ ] User authentication/profiles
- [ ] Wishlist functionality
- [ ] Nutritional information
- [ ] Real-time order tracking
- [ ] Dark mode
- [ ] Rating & reviews
- [ ] AI-powered recommendations

---

## Implementation Roadmap

1. **Week 1**: Infrastructure (types, enhanced context, data layer)
2. **Week 2**: Core components (FlipCard, ProductCard, CartDrawer)
3. **Week 3**: Pages (Menu, Bakery, Beverages, Pantry, Bookstall)
4. **Week 4**: Features (Coupons, Bill, Analytics)
5. **Week 5**: Polish (animations, performance, mobile)
6. **Week 6**: Testing & deployment

---

## Dependencies to Add

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "framer-motion": "^10.0.0",
    "zustand": "^4.0.0",
    "react-hot-toast": "^2.4.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "typescript": "^5.0.0",
    "jest": "^29.0.0",
    "@testing-library/react": "^14.0.0"
  }
}
```


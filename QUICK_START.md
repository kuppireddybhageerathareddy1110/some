# Quick Start Implementation Guide

## ✅ What's Ready Now

1. **Type System** (`src/types/index.ts`)
   - Full TypeScript interfaces for Product, CartItem, Order, Coupon
   - Strong typing throughout the app

2. **Product Data** (`src/data/products.ts`)
   - 12+ product samples across all categories
   - Helper functions: `getProductsByCategory`, `searchProducts`
   - Ready to replace with API calls

3. **Enhanced Cart Context** (`src/context/CartContext.tsx`)
   - ✅ Add/remove/update items
   - ✅ Persistent localStorage
   - ✅ Checkout simulation
   - ✅ Order history tracking

4. **App Setup** (`src/pages/_app.tsx`)
   - ✅ CartProvider wrapper
   - ✅ Global styles
   - ✅ Ready for more providers (Auth, Theme, etc.)

5. **Hooks** (`src/hooks/useIntersectionObserver.ts`)
   - Lazy loading support
   - Performance optimization

---

## 🚀 Next Steps (Priority Order)

### Step 1: Build Core Components (2-3 hours)

#### Create `src/components/ProductCard.tsx`
```typescript
// Import Product type and useCart hook
// Display product image, name, price, badge
// Show Add to Cart button with loading state
// Add to cart on click
```

**File to create:**
```bash
touch src/components/ProductCard.tsx
```

#### Create `src/components/CartDrawer.tsx`
```typescript
// Float button showing cart count
// Drawer showing:
//   - All items with quantity controls
//   - Total price
//   - Checkout button
//   - Loading state during checkout
```

#### Update `src/components/FlipCard.tsx`
```typescript
// Flip on hover (use state + CSS)
// Front: image + title + description
// Back: detailed info + button
```

### Step 2: Create Key Pages (4-5 hours)

#### `src/pages/menu.tsx`
```typescript
// Import PRODUCTS from @/data/products
// Add category filter
// Display ProductCard grid
// Use getProductsByCategory helper
```

#### `src/pages/bakery.tsx`
```typescript
// Filter PRODUCTS where category === 'Bakery'
// Show similar layout to menu
```

#### `src/pages/beverages.tsx`
```typescript
// Filter PRODUCTS where category === 'Beverages'
```

#### `src/pages/bill.tsx`
```typescript
// Show order confirmation
// Display items, total, order number
// Print-friendly styling
```

### Step 3: Add Styling (1-2 hours)

Create CSS Modules for components:
```bash
touch src/styles/ProductCard.module.css
touch src/styles/CartDrawer.module.css
touch src/styles/FlipCard.module.css
touch src/styles/Menu.module.css
```

Copy relevant styles from `enterprise_cafeteria_superstore_v2.html`

### Step 4: Features (2-3 hours)

- [ ] Toast notifications for Add to Cart
- [ ] Search functionality in menu pages
- [ ] Coupon code input in cart
- [ ] Order history page
- [ ] Analytics dashboard

### Step 5: Polish (1-2 hours)

- [ ] Mobile responsive testing
- [ ] Animation transitions
- [ ] Loading states
- [ ] Error handling

---

## 📝 Component API Reference

### useCart Hook
```typescript
const { items, total, itemCount, addItem, removeItem, updateQuantity, checkout, isLoading } = useCart();

// Add item to cart
addItem(product);

// Remove by ID
removeItem('product-id');

// Update quantity
updateQuantity('product-id', 3);

// Checkout
const order = await checkout();
```

### Product Interface
```typescript
interface Product {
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
```

---

## 🎯 Component Checklist

### Components to Build
- [ ] ProductCard
- [ ] CartDrawer
- [ ] FlipCard (enhance existing)
- [ ] Toast (notifications)
- [ ] CategoryFilter
- [ ] SearchBar
- [ ] OrderHistory
- [ ] AnalyticsChart

### Pages to Build
- [ ] menu.tsx (complete)
- [ ] bakery.tsx (complete)
- [ ] beverages.tsx (complete)
- [ ] pantry.tsx (complete)
- [ ] bookstall.tsx (complete)
- [ ] coupons.tsx (complete)
- [ ] bill.tsx (complete)
- [ ] analytics.tsx (complete)
- [ ] history.tsx (new - order history)

### Styling
- [ ] ProductCard.module.css
- [ ] CartDrawer.module.css
- [ ] FlipCard.module.css
- [ ] Menu.module.css
- [ ] Bakery.module.css
- [ ] Bill.module.css
- [ ] Analytics.module.css

---

## 🔗 Data Flow

```
User clicks "Add to Cart"
    ↓
ProductCard calls useCart().addItem()
    ↓
CartContext updates items + localStorage
    ↓
CartDrawer re-renders with new count
    ↓
User clicks "Checkout"
    ↓
checkout() simulates API call
    ↓
Order saved to localStorage['cafeteria-orders']
    ↓
Cart cleared, redirect to bill page
```

---

## 📦 Package Installation (Optional Enhancements)

```bash
npm install framer-motion       # Smooth animations
npm install react-hot-toast     # Toast notifications
npm install zustand             # Alternative state management
npm install react-query         # Data fetching
npm install axios               # HTTP client
```

---

## 🧪 Testing Checklist

- [ ] Add item to cart
- [ ] Update quantity in cart
- [ ] Remove item from cart
- [ ] Checkout process
- [ ] Cart persists on refresh
- [ ] Filter products by category
- [ ] Search products
- [ ] Mobile responsive
- [ ] Animations smooth
- [ ] No console errors

---

## 📊 Performance Tips

1. **Images**: Use Next.js Image component
2. **Lazy Load**: Use useIntersectionObserver for products below fold
3. **Memoization**: Wrap ProductCard in React.memo
4. **Code Splitting**: Each page is auto-split by Next.js

---

## 🎨 Styling Tips

The HTML file contains ready-to-use CSS. For each component:
1. Copy relevant styles from the HTML
2. Convert to CSS Module
3. Use BEM naming: `.flipCard`, `.flipCard--active`
4. Test on mobile

---

## 🚨 Common Issues & Solutions

**Issue**: Cart not persisting?
- Check: localStorage key is 'cafeteria-cart'
- Verify: useEffect is running

**Issue**: Products not showing?
- Check: PRODUCTS array is imported
- Verify: Product interface matches data

**Issue**: Styles not applying?
- Check: CSS module imported correctly
- Verify: CSS module path is correct

---

## 📞 Next: What to Build First?

**Recommended order:**
1. ProductCard component (foundational)
2. Menu page (showcases ProductCard)
3. CartDrawer (cart functionality)
4. Bakery/Beverages pages (repeat pattern)
5. Bill page (order confirmation)
6. Coupons & Analytics (advanced)

Start with ProductCard - it's the most important! 🎯

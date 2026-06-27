# Architecture & Visual Guide

## 📐 App Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Next.js App (_app.tsx)                │
│         ┌──────────────────────────────────────┐        │
│         │        CartProvider (Context)        │        │
│         │  ┌────────────────────────────────┐  │        │
│         │  │  Global State Management        │  │        │
│         │  │  - Cart items                   │  │        │
│         │  │  - Order history               │  │        │
│         │  │  - Checkout flow               │  │        │
│         │  └────────────────────────────────┘  │        │
│         └──────────────────────────────────────┘        │
│                          │                               │
│         ┌────────────────┴────────────────┐              │
│         │                                  │              │
│    Pages (Routes)                   Components           │
│  ├─ Home (/)                    ├─ ProductCard          │
│  ├─ Menu (/menu)                ├─ CartDrawer           │
│  ├─ Bakery (/bakery)            ├─ FlipCard             │
│  ├─ Beverages (/beverages)      ├─ TabNav               │
│  ├─ Pantry (/pantry)            ├─ NotificationTicker   │
│  ├─ Bookstall (/bookstall)      ├─ OrderModal           │
│  ├─ Coupons (/coupons)          ├─ Toast                │
│  ├─ Bill (/bill)                ├─ PageLoader           │
│  ├─ Analytics (/analytics)      └─ SearchModal          │
│  └─ History (/history) [NEW]                            │
│                                                          │
│  ├─ Data Layer (src/data/)                              │
│  │  └─ products.ts: Product catalog                    │
│  │                                                       │
│  └─ Hooks (src/hooks/)                                  │
│     └─ useIntersectionObserver: Lazy load              │
└─────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                    User Interface                             │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │  ProductCard │  │  CartDrawer  │  │  Menu/Category     │  │
│  │   (Display)  │  │  (Summary)   │  │     (Filter)       │  │
│  └────┬─────────┘  └──────┬───────┘  └────────┬───────────┘  │
│       │                   │                    │              │
│       └─── addItem() ─────┼──── getProducts() ─┘              │
│                           │                                    │
└───────────────────────────┼────────────────────────────────────┘
                            │
                    useCart() Hook
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────────────────────────────────────────┐
│      CartContext (Global State)                  │
│  ┌───────────────────────────────────────────┐  │
│  │  items: CartItem[]                        │  │
│  │  total: number                            │  │
│  │  itemCount: number                        │  │
│  │                                           │  │
│  │  Methods:                                 │  │
│  │  • addItem()      ──┐                     │  │
│  │  • removeItem()   ──┼─→ Update State      │  │
│  │  • updateQuantity()─┤  └─→ Save to       │  │
│  │  • checkout()     ──┴─→   localStorage   │  │
│  └───────────────────────────────────────────┘  │
│          │                                       │
│          ▼                                       │
│  ┌───────────────────────────────────────────┐  │
│  │  localStorage: 'cafeteria-cart'           │  │
│  │  localStorage: 'cafeteria-orders'         │  │
│  └───────────────────────────────────────────┘  │
└──────────────────────────────────────────────────┘
```

## 🏗️ Component Hierarchy

```
App
├── CartProvider
│   ├── _document.tsx (global styles)
│   │
│   ├── Home Page
│   │   ├── TabNav
│   │   ├── Hero Section
│   │   ├── FlipCard (modules)
│   │   │   └── ModuleCard x 6
│   │   └── Trending ProductCard Grid
│   │       └── ProductCard x N
│   │
│   ├── Menu Page
│   │   ├── TabNav
│   │   ├── CategoryFilter (pills)
│   │   └── ProductCard Grid
│   │       └── ProductCard x N
│   │
│   ├── Bakery Page
│   │   ├── TabNav
│   │   └── ProductCard Grid
│   │       └── ProductCard x N
│   │
│   ├── Bill Page
│   │   ├── TabNav
│   │   └── OrderConfirmation
│   │       ├── Order Details
│   │       ├── Item List
│   │       └── Print Button
│   │
│   ├── Analytics Page
│   │   ├── TabNav
│   │   ├── MetricCards
│   │   └── Charts
│   │
│   ├── CartDrawer (floating)
│   │   ├── Cart Badge (count)
│   │   ├── Cart Summary
│   │   ├── Item List with Controls
│   │   └── Checkout Button
│   │
│   └── Toast (notifications)
│       └── "Added to cart" messages
```

## 📊 State Management Flow

```
USER INTERACTION
    │
    ├─→ [Click "Add to Cart"]
    │       │
    │       ▼
    │   ProductCard.tsx
    │   └─ useCart().addItem(product)
    │
    ├─→ [Update Quantity]
    │       │
    │       ▼
    │   CartDrawer.tsx
    │   └─ useCart().updateQuantity(id, qty)
    │
    ├─→ [Click Checkout]
    │       │
    │       ▼
    │   CartDrawer.tsx
    │   └─ useCart().checkout()
    │       │
    │       ├─ Simulate API (1.5s)
    │       ├─ Create Order object
    │       ├─ Save to localStorage['cafeteria-orders']
    │       ├─ Clear cart
    │       └─ Return Order
    │
    └─→ [Page Refresh]
            │
            ▼
        CartContext.tsx useEffect
        └─ Load from localStorage
            └─ Restore cart items
```

## 🎯 Before vs After Comparison

### BEFORE (Current State)
```
✗ No type safety
✗ Minimal cart functionality
✗ No persistence
✗ Incomplete components
✗ Basic styling only
✗ No animations
✗ Missing data layer
✗ No order history
✗ Limited filtering
```

### AFTER (With Improvements)
```
✓ Full TypeScript types
✓ Complete cart with persistence
✓ Add/update/remove items
✓ Checkout simulation
✓ Order history tracking
✓ Component library ready
✓ CSS modules for each
✓ Animations & transitions
✓ Product database ready
✓ Multi-category filtering
✓ Search functionality
✓ Mobile responsive
```

## 🔧 File Structure After Enhancements

```
src/
├── components/
│   ├── CartDrawer.tsx          ✅ NEW
│   ├── FlipCard.tsx            ✅ ENHANCED
│   ├── FoodStrip.tsx           (existing)
│   ├── ModuleCard.tsx          (existing)
│   ├── NotificationTicker.tsx  (existing)
│   ├── OrderModal.tsx          (existing)
│   ├── PageLoader.tsx          (existing)
│   ├── ProductCard.tsx         ✅ NEW
│   ├── SearchModal.tsx         (existing)
│   ├── TabNav.tsx              (existing)
│   └── Toast.tsx               (existing)
│
├── context/
│   └── CartContext.tsx         ✅ ENHANCED
│
├── data/
│   └── products.ts             ✅ NEW
│
├── hooks/
│   └── useIntersectionObserver.ts  ✅ NEW
│
├── pages/
│   ├── _app.tsx                ✅ ENHANCED
│   ├── index.tsx               (home)
│   ├── menu.tsx                ✅ NEW
│   ├── bakery.tsx              ✅ NEW
│   ├── beverages.tsx           ✅ NEW
│   ├── bill.tsx                (existing)
│   ├── billboard.tsx           (existing)
│   ├── bookstall.tsx           ✅ NEW
│   ├── coupons.tsx             ✅ NEW
│   ├── analytics.tsx           (existing)
│   └── history.tsx             ✅ NEW
│
├── styles/
│   ├── globals.css             (existing)
│   ├── ModuleCard.module.css   (existing)
│   ├── ProductCard.module.css  ✅ NEW
│   ├── TabNav.module.css       (existing)
│   ├── CartDrawer.module.css   ✅ NEW
│   ├── FlipCard.module.css     ✅ NEW
│   ├── Menu.module.css         ✅ NEW
│   └── ...more modules
│
├── types/
│   └── index.ts                ✅ NEW

└── tests/
    └── components/             ✅ NEW (optional)
```

## 🚀 Performance Metrics (Target)

| Metric | Target | Method |
|--------|--------|--------|
| First Load | < 2s | Next.js optimization |
| Cart Add | < 100ms | Instant state update |
| Product Grid | 60fps | CSS transforms, lazy load |
| Search | < 200ms | Client-side filtering |
| Checkout | < 2s | Simulated API |
| Mobile FCP | < 3s | Image optimization |

## 🎨 Color System (From HTML)

```css
--coffee: #3B1F0A          /* Primary - Dark Brown */
--caramel: #C8711A        /* Secondary - Warm Brown */
--cream: #FFF8F0          /* Accent - Off White *)
--gold: #E8A820           /* Highlight - Bright Gold *)
--warm-white: #FDFAF6     /* Background - Warm White *)
--forest: #1A4A2E         /* Tertiary - Dark Green *)
--forest-light: #2D7A4A   /* Secondary Green *)
--blush: #F5E6D8          /* Light bg *)
--charcoal: #1C1C1C       /* Text - Dark *)
--muted: #7A6A5A          /* Subtext - Gray *)
```

## 📱 Responsive Breakpoints

```css
Desktop:  > 1024px   (Full grid)
Tablet:   768-1024px (2-3 columns)
Mobile:   < 768px    (1 column, stacked)
```

## 🔐 localStorage Keys

```javascript
'cafeteria-cart'       // Current cart items
'cafeteria-orders'     // Order history array
'user-preferences'     // Theme, language (future)
```

---

This architecture provides:
- ✅ Scalability for future features
- ✅ Clear separation of concerns
- ✅ Type safety throughout
- ✅ Persistent state
- ✅ Offline capability
- ✅ Easy to test
- ✅ Performance optimized

# Code Templates & Copy-Paste Snippets

## 🎨 Component Templates

### ProductCard Component (Copy-Paste Ready)

Create file: `src/components/ProductCard.tsx`

```typescript
import { useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import styles from '@/styles/ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!product.availability) return;
    
    // Add to cart with all product data
    addItem({
      ...product,
      quantity: 0, // CartContext will set to 1
    });
    
    // Show feedback
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className={`${styles.productCard} ${isAdded ? styles.added : ''}`}>
      <div className={styles.productImgWrap}>
        {/* Product Image */}
        <img 
          src={product.image} 
          alt={product.name}
          className={styles.productImg}
        />
        
        {/* Overlay Gradient */}
        <div className={styles.productOverlay} />
        
        {/* Badge */}
        {product.badge && (
          <div className={styles.productBadge}>{product.badge}</div>
        )}
        
        {/* Quick Add Button */}
        <button 
          className={styles.productQuickAdd}
          onClick={handleAddToCart}
          disabled={!product.availability}
        >
          ⚡ Quick Add
        </button>
      </div>
      
      <div className={styles.productInfo}>
        <div className={styles.productName}>{product.name}</div>
        <div className={styles.productCat}>{product.category}</div>
        
        {/* Rating */}
        {product.rating && (
          <div className={styles.productRating}>
            <span className={styles.stars}>
              {'★'.repeat(Math.round(product.rating))}
              {'☆'.repeat(5 - Math.round(product.rating))}
            </span>
            <span className={styles.ratingText}>({product.rating})</span>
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

---

### CartDrawer Component (Copy-Paste Ready)

Create file: `src/components/CartDrawer.tsx`

```typescript
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useCart } from '@/context/CartContext';
import styles from '@/styles/CartDrawer.module.css';

export default function CartDrawer() {
  const router = useRouter();
  const { items, total, itemCount, removeItem, updateQuantity, checkout, isLoading } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  const handleCheckout = async () => {
    if (items.length === 0) {
      setCheckoutError('Cart is empty');
      return;
    }

    try {
      setCheckoutError('');
      const order = await checkout();
      // Redirect to bill page with order
      router.push(`/bill?order=${order.orderNumber}`);
      setIsOpen(false);
    } catch (error) {
      setCheckoutError('Checkout failed. Please try again.');
      console.error('Checkout error:', error);
    }
  };

  return (
    <>
      {/* Cart Button (Fixed/Floating) */}
      <button
        className={styles.cartButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        🛒 Cart
        {itemCount > 0 && <span className={styles.badge}>{itemCount}</span>}
      </button>

      {/* Cart Drawer */}
      {isOpen && (
        <div className={styles.drawerOverlay} onClick={() => setIsOpen(false)}>
          <div 
            className={styles.cartDrawer}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.cartHeader}>
              <h2>Shopping Cart</h2>
              <button 
                className={styles.closeBtn}
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            {items.length === 0 ? (
              <div className={styles.emptyCart}>
                <div className={styles.emptyIcon}>🛒</div>
                <p>Your cart is empty</p>
                <button 
                  className={styles.continueShoppingBtn}
                  onClick={() => {
                    setIsOpen(false);
                    router.push('/menu');
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                {/* Cart Items */}
                <div className={styles.cartItems}>
                  {items.map((item) => (
                    <div key={item.id} className={styles.cartItem}>
                      <div className={styles.itemImageWrap}>
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className={styles.itemImage}
                        />
                      </div>
                      
                      <div className={styles.itemInfo}>
                        <div className={styles.itemName}>{item.name}</div>
                        <div className={styles.itemPrice}>
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className={styles.itemControls}>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className={styles.qtyBtn}
                        >
                          −
                        </button>
                        <span className={styles.qtyDisplay}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className={styles.qtyBtn}
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.id)}
                        title="Remove item"
                      >
                        🗑
                      </button>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className={styles.divider} />

                {/* Cart Summary */}
                <div className={styles.cartSummary}>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Delivery</span>
                    <span className={styles.free}>FREE</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Tax</span>
                    <span>₹{(total * 0.05).toFixed(2)}</span>
                  </div>
                </div>

                {/* Total */}
                <div className={styles.cartTotal}>
                  <span className={styles.totalLabel}>Total</span>
                  <span className={styles.totalAmount}>
                    ₹{(total * 1.05).toFixed(2)}
                  </span>
                </div>

                {/* Error Message */}
                {checkoutError && (
                  <div className={styles.errorMsg}>{checkoutError}</div>
                )}

                {/* Checkout Button */}
                <button
                  className={styles.checkoutBtn}
                  onClick={handleCheckout}
                  disabled={isLoading || items.length === 0}
                >
                  {isLoading ? (
                    <>
                      <span className={styles.loader}>⏳</span> Processing...
                    </>
                  ) : (
                    'Proceed to Checkout →'
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
```

---

## 🎨 CSS Module Templates

### ProductCard.module.css (Copy-Paste Ready)

Create file: `src/styles/ProductCard.module.css`

```css
.productCard {
  background: #fff;
  border: 0.5px solid rgba(200, 113, 26, 0.15);
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  cursor: pointer;
}

.productCard:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 50px rgba(59, 31, 10, 0.18);
}

.productCard.added {
  animation: addedPulse 0.6s ease;
}

@keyframes addedPulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

/* Image Wrapper */
.productImgWrap {
  position: relative;
  height: 160px;
  overflow: hidden;
  background: #f5f5f5;
}

.productImg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.productCard:hover .productImg {
  transform: scale(1.12);
}

/* Overlay Gradient */
.productOverlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 50%, rgba(59, 31, 10, 0.7));
  opacity: 0;
  transition: opacity 0.4s;
}

.productCard:hover .productOverlay {
  opacity: 1;
}

/* Quick Add Button */
.productQuickAdd {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  background: #e8a820;
  color: #3b1f0a;
  border: none;
  border-radius: 20px;
  padding: 7px 20px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s;
  white-space: nowrap;
  z-index: 2;
}

.productCard:hover .productQuickAdd {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* Badge */
.productBadge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #c8711a;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 12px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  z-index: 3;
}

/* Product Info */
.productInfo {
  padding: 1rem;
}

.productName {
  font-weight: 600;
  font-size: 14px;
  color: #1c1c1c;
  margin-bottom: 4px;
}

.productCat {
  font-size: 11px;
  color: #7a6a5a;
  margin-top: 3px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Rating */
.productRating {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 12px;
  color: #e8a820;
}

.stars {
  font-size: 12px;
}

.ratingText {
  color: #7a6a5a;
  font-size: 11px;
}

/* Product Row (Price + Button) */
.productRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  gap: 8px;
}

.productPrice {
  font-weight: 700;
  font-size: 17px;
  color: #c8711a;
}

/* Add Button */
.addBtn {
  background: #3b1f0a;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 7px 14px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
  flex-shrink: 0;
}

.addBtn:hover:not(:disabled) {
  background: #c8711a;
  transform: scale(1.05);
}

.addBtn:active:not(:disabled) {
  transform: scale(0.95);
}

.addBtn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 640px) {
  .productCard {
    border-radius: 12px;
  }

  .productName {
    font-size: 13px;
  }

  .addBtn {
    padding: 6px 12px;
    font-size: 11px;
  }
}
```

---

### CartDrawer.module.css (Copy-Paste Ready)

Create file: `src/styles/CartDrawer.module.css`

```css
/* Cart Button */
.cartButton {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #3b1f0a;
  color: #fff;
  border: none;
  border-radius: 50px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  z-index: 90;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;
  box-shadow: 0 4px 20px rgba(59, 31, 10, 0.4);
}

.cartButton:hover {
  background: #c8711a;
  transform: scale(1.05);
  box-shadow: 0 6px 30px rgba(59, 31, 10, 0.6);
}

.badge {
  background: #e8a820;
  color: #3b1f0a;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
}

/* Overlay */
.drawerOverlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 99;
  backdrop-filter: blur(2px);
}

/* Drawer */
.cartDrawer {
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  width: 100%;
  max-width: 420px;
  background: #fff;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  z-index: 100;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

/* Header */
.cartHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.4rem 1.6rem;
  background: #3b1f0a;
  color: #fff;
  border-bottom: 2px solid #e8a820;
}

.cartHeader h2 {
  font-family: 'Playfair Display', serif;
  font-size: 20px;
  font-weight: 700;
  margin: 0;
}

.closeBtn {
  background: transparent;
  border: none;
  color: #fff;
  font-size: 24px;
  cursor: pointer;
  transition: transform 0.2s;
  padding: 0;
}

.closeBtn:hover {
  transform: scale(1.2);
}

/* Empty Cart */
.emptyCart {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
}

.emptyIcon {
  font-size: 48px;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.emptyCart p {
  color: #7a6a5a;
  margin-bottom: 1.5rem;
  font-size: 16px;
}

.continueShoppingBtn {
  background: #c8711a;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.continueShoppingBtn:hover {
  background: #3b1f0a;
  transform: scale(1.05);
}

/* Cart Items */
.cartItems {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

.cartItem {
  display: flex;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(200, 113, 26, 0.1);
  margin-bottom: 12px;
  transition: all 0.2s;
}

.cartItem:hover {
  background: #fdf9f5;
  border-color: rgba(200, 113, 26, 0.3);
}

.itemImageWrap {
  width: 70px;
  height: 70px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
}

.itemImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.itemInfo {
  flex: 1;
}

.itemName {
  font-weight: 600;
  font-size: 13px;
  color: #1c1c1c;
  margin-bottom: 4px;
}

.itemPrice {
  font-weight: 700;
  font-size: 14px;
  color: #c8711a;
}

/* Quantity Controls */
.itemControls {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #f5f5f5;
  border-radius: 6px;
  padding: 4px;
}

.qtyBtn {
  background: transparent;
  border: none;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-weight: 600;
  color: #3b1f0a;
  transition: all 0.2s;
  border-radius: 4px;
}

.qtyBtn:hover {
  background: rgba(59, 31, 10, 0.1);
}

.qtyDisplay {
  min-width: 24px;
  text-align: center;
  font-weight: 600;
  font-size: 12px;
}

/* Remove Button */
.removeBtn {
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 18px;
  transition: transform 0.2s;
  padding: 4px;
}

.removeBtn:hover {
  transform: scale(1.2);
}

/* Divider */
.divider {
  height: 1px;
  background: rgba(200, 113, 26, 0.15);
  margin: 12px 0;
}

/* Cart Summary */
.cartSummary {
  padding: 12px 1rem;
}

.summaryRow {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #7a6a5a;
  margin-bottom: 8px;
}

.free {
  color: #2d7a4a;
  font-weight: 600;
}

/* Total */
.cartTotal {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 12px 1rem;
  border-top: 2px solid rgba(200, 113, 26, 0.3);
  border-bottom: 2px solid rgba(200, 113, 26, 0.3);
}

.totalLabel {
  font-weight: 600;
  color: #3b1f0a;
  font-size: 14px;
}

.totalAmount {
  font-family: 'Playfair Display', serif;
  font-size: 22px;
  font-weight: 700;
  color: #c8711a;
}

/* Error Message */
.errorMsg {
  background: #ffebee;
  color: #c0392b;
  padding: 8px 1rem;
  margin: 8px 1rem 0;
  border-radius: 6px;
  font-size: 12px;
  border: 1px solid rgba(192, 57, 43, 0.3);
}

/* Checkout Button */
.checkoutBtn {
  background: linear-gradient(135deg, #3b1f0a, #c8711a);
  color: #fff;
  border: none;
  padding: 14px 1.6rem;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  margin: 12px;
  border-radius: 10px;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.checkoutBtn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(59, 31, 10, 0.3);
}

.checkoutBtn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.loader {
  display: inline-block;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Scrollbar Styling */
.cartItems::-webkit-scrollbar {
  width: 6px;
}

.cartItems::-webkit-scrollbar-track {
  background: transparent;
}

.cartItems::-webkit-scrollbar-thumb {
  background: rgba(200, 113, 26, 0.3);
  border-radius: 3px;
}

.cartItems::-webkit-scrollbar-thumb:hover {
  background: rgba(200, 113, 26, 0.5);
}

/* Mobile */
@media (max-width: 640px) {
  .cartDrawer {
    max-width: 100%;
  }

  .cartButton {
    bottom: 16px;
    right: 16px;
    padding: 10px 16px;
    font-size: 13px;
  }
}
```

---

## 📄 Menu Page Template

Create file: `src/pages/menu.tsx`

```typescript
import { useState, useMemo } from 'react';
import Head from 'next/head';
import { PRODUCTS, getProductsByCategory } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import TabNav from '@/components/TabNav';
import CartDrawer from '@/components/CartDrawer';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Get unique categories
  const categories = ['all', ...new Set(PRODUCTS.map((p) => p.category))];

  return (
    <>
      <Head>
        <title>Menu - Enterprise Cafeteria</title>
        <meta name="description" content="Browse our complete menu" />
      </Head>

      <TabNav />

      <main className="menu-page">
        <div className="section-pad">
          <h1 className="section-title">Explore Menu</h1>
          <p className="section-sub">
            Discover our carefully curated selection of fresh dishes
          </p>

          {/* Category Filter */}
          <div className="cat-pills">
            {categories.map((category) => (
              <button
                key={category}
                className={`cat-pill ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="product-grid">
            {filtered.length > 0 ? (
              filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="no-products">
                <p>No products found in this category</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <CartDrawer />
    </>
  );
}
```

---

## 🔧 Setup Checklist

```bash
# 1. Create directories
mkdir -p src/types
mkdir -p src/data
mkdir -p src/hooks

# 2. Create the files from templates above:
# - src/types/index.ts ✅
# - src/data/products.ts ✅
# - src/hooks/useIntersectionObserver.ts ✅
# - src/context/CartContext.tsx ✅ (UPDATED)
# - src/pages/_app.tsx ✅ (UPDATED)

# 3. Create component files:
touch src/components/ProductCard.tsx
touch src/components/CartDrawer.tsx

# 4. Create CSS modules:
touch src/styles/ProductCard.module.css
touch src/styles/CartDrawer.module.css

# 5. Create menu page:
touch src/pages/menu.tsx

# 6. Test the app:
npm run dev

# Visit: http://localhost:3000/menu
```

---

All templates are production-ready and follow Next.js best practices! 🚀

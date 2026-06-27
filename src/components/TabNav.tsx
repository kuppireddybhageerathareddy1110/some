import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import styles from '@/styles/TabNav.module.css';
import SearchModal from '@/components/SearchModal';
import CartDrawer from '@/components/CartDrawer';
import { useCart } from '@/context/CartContext';

const mainTabs = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/bakery', label: 'Bakery' },
  { href: '/billboard', label: 'Billboard' },
];

const extraTabs = [
  { href: '/pantry', label: 'Pantry' },
  { href: '/bookstall', label: 'Bookstall' },
  { href: '/beverages', label: 'Beverages' },
  { href: '/coupons', label: 'Coupons' },
  { href: '/bill', label: 'Bill' },
  { href: '/analytics', label: 'Analytics' },
];

const tabs = [...mainTabs, ...extraTabs];

export default function TabNav() {
  const router = useRouter();
  const { itemCount } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <nav className={styles.tabNav}>
        <div className={styles.logo}>CafeCorp</div>
        <div className={styles.navContainer}>
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={`${styles.tabBtn} ${router.pathname === tab.href ? styles.active : ''}`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
        <div className={styles.tabActions}>
          <button className={styles.searchBtn} onClick={() => setIsSearchOpen(true)}>
            Search
          </button>
          <button className={styles.cartBtn} onClick={() => setIsCartOpen(true)}>
            Cart
            <span className={styles.cartCount}>{itemCount}</span>
          </button>
        </div>
      </nav>
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

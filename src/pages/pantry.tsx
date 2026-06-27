import Head from 'next/head';
import TabNav from '@/components/TabNav';
import NotificationTicker from '@/components/NotificationTicker';
import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { getProductsByCategory } from '@/data/products';

const pantryItems = getProductsByCategory('Pantry');

export default function Pantry() {
  const { addItem } = useCart();
  const [visibleCount, setVisibleCount] = useState(24);
  const visibleItems = pantryItems.slice(0, visibleCount);

  return (
    <>
      <Head>
        <title>Pantry - Enterprise Cafeteria</title>
        <meta name="description" content="Daily essentials and snacks" />
      </Head>
      <TabNav />
      <NotificationTicker />
      <section className="section-pad">
        <h1 className="section-title">Smart Pantry</h1>
        <p className="section-sub">Daily essentials, snacks, beverages, groceries</p>
        <div className="catalog-meta">{pantryItems.length} items available</div>
        <div className="product-grid">
          {visibleItems.map((item) => (
            <ProductCard key={item.id} {...item} onAdd={() => addItem({ ...item, quantity: 1 })} />
          ))}
        </div>
        {visibleCount < pantryItems.length && (
          <div className="load-more-row">
            <button className="load-more-btn" onClick={() => setVisibleCount((count) => count + 24)}>
              Show more
            </button>
          </div>
        )}
      </section>
    </>
  );
}

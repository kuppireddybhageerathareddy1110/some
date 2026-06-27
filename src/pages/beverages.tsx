import Head from 'next/head';
import TabNav from '@/components/TabNav';
import NotificationTicker from '@/components/NotificationTicker';
import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { getProductsByCategory } from '@/data/products';

const beverageItems = getProductsByCategory('Beverages');

export default function Beverages() {
  const { addItem } = useCart();
  const [visibleCount, setVisibleCount] = useState(24);
  const visibleItems = beverageItems.slice(0, visibleCount);

  return (
    <>
      <Head>
        <title>Beverages - Enterprise Cafeteria</title>
        <meta name="description" content="Hot and cold beverages" />
      </Head>
      <TabNav />
      <NotificationTicker />
      <section className="section-pad">
        <h1 className="section-title">Beverages</h1>
        <p className="section-sub">Hot, cold, fresh juices, premium coffee, artisan teas</p>
        <div className="catalog-meta">{beverageItems.length} items available</div>
        <div className="product-grid">
          {visibleItems.map((item) => (
            <ProductCard key={item.id} {...item} onAdd={() => addItem({ ...item, quantity: 1 })} />
          ))}
        </div>
        {visibleCount < beverageItems.length && (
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

import Head from 'next/head';
import TabNav from '@/components/TabNav';
import NotificationTicker from '@/components/NotificationTicker';
import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { getProductsByCategory } from '@/data/products';

const bookItems = getProductsByCategory('Books');

export default function Bookstall() {
  const { addItem } = useCart();
  const [visibleCount, setVisibleCount] = useState(24);
  const visibleItems = bookItems.slice(0, visibleCount);

  return (
    <>
      <Head>
        <title>Bookstall - Enterprise Cafeteria</title>
        <meta name="description" content="Books, stationery and gifts" />
      </Head>
      <TabNav />
      <NotificationTicker />
      <section className="section-pad">
        <h1 className="section-title">Bookstall</h1>
        <p className="section-sub">Books, stationery, gifts, curated selections</p>
        <div className="catalog-meta">{bookItems.length} items available</div>
        <div className="product-grid">
          {visibleItems.map((item) => (
            <ProductCard key={item.id} {...item} onAdd={() => addItem({ ...item, quantity: 1 })} />
          ))}
        </div>
        {visibleCount < bookItems.length && (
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

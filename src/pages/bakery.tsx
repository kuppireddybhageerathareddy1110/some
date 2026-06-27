import Head from 'next/head';
import TabNav from '@/components/TabNav';
import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { getProductsByCategory } from '@/data/products';

const bakeryItems = getProductsByCategory('Bakery');

export default function Bakery() {
  const { addItem } = useCart();
  const [visibleCount, setVisibleCount] = useState(24);
  const visibleItems = bakeryItems.slice(0, visibleCount);

  return (
    <>
      <Head>
        <title>Bakery - Enterprise Cafeteria</title>
        <meta name="description" content="Artisan bakery offerings" />
      </Head>
      <TabNav />
      <section className="section-pad">
        <h1 className="section-title">Artisan Bakery</h1>
        <p className="section-sub">Made fresh every morning, custom orders welcome</p>
        <div className="catalog-meta">{bakeryItems.length} items available</div>
        <div className="product-grid">
          {visibleItems.map((item) => (
            <ProductCard key={item.id} {...item} onAdd={() => addItem({ ...item, quantity: 1 })} />
          ))}
        </div>
        {visibleCount < bakeryItems.length && (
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

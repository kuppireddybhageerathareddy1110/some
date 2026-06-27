import Head from 'next/head';
import { useMemo, useState } from 'react';
import TabNav from '@/components/TabNav';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { getProductsByCategory } from '@/data/products';

const menuItems = [
  ...getProductsByCategory('North Indian'),
  ...getProductsByCategory('South Indian'),
  ...getProductsByCategory('Chinese'),
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(24);
  const { addItem } = useCart();
  const categories = ['All', ...Array.from(new Set(menuItems.map((item) => item.category)))];
  const visibleItems = useMemo(
    () =>
      activeCategory === 'All'
        ? menuItems
        : menuItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );
  const pagedItems = visibleItems.slice(0, visibleCount);

  return (
    <>
      <Head>
        <title>Menu - Enterprise Cafeteria</title>
        <meta name="description" content="Explore the cafeteria menu" />
      </Head>
      <TabNav />
      <section className="section-pad">
        <h1 className="section-title">Today's Menu</h1>
        <p className="section-sub">Live kitchen, nutritional info, real-time availability</p>
        <div className="category-pills">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-pill ${category === activeCategory ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category);
                setVisibleCount(24);
              }}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="catalog-meta">{visibleItems.length} items available</div>
        <div className="product-grid">
          {pagedItems.map((item) => (
            <ProductCard key={item.id} {...item} onAdd={() => addItem({ ...item, quantity: 1 })} />
          ))}
        </div>
        {visibleCount < visibleItems.length && (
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

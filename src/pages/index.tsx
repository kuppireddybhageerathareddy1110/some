import type { NextPage } from 'next';
import Head from 'next/head';
import { useEffect, useState } from 'react';
import TabNav from '@/components/TabNav';
import FlipCard from '@/components/FlipCard';
import NotificationTicker from '@/components/NotificationTicker';
import PageLoader from '@/components/PageLoader';
import { CATEGORY_IMAGES, PRODUCTS } from '@/data/products';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80&auto=format&fit=crop',
    title: 'Fresh meals',
  },
  {
    image: CATEGORY_IMAGES.bakery,
    title: 'Artisan bakery',
  },
  {
    image: CATEGORY_IMAGES.beverages,
    title: 'Cafe bar',
  },
];

const Home: NextPage = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <Head>
        <title>Enterprise Cafeteria Superstore</title>
        <meta name="description" content="Premium cafeteria and bakery platform" />
      </Head>
      <PageLoader />
      <TabNav />
      <NotificationTicker />
      <main>
        <section className="hero">
          <div className="hero-curtain hero-curtain-left" />
          <div className="hero-curtain hero-curtain-right" />
          <div className="hero-slides">
            {heroSlides.map((slide, index) => (
              <img
                key={slide.title}
                className={`hero-slide ${index === activeSlide ? 'active' : ''}`}
                src={slide.image}
                alt=""
              />
            ))}
          </div>
          <div className="hero-overlay" />
          <div className="hero-bg-text">CAFE</div>
          <div className="floating-dish floating-dish-one">
            <img src={PRODUCTS[0].image} alt="" />
          </div>
          <div className="floating-dish floating-dish-two">
            <img src={PRODUCTS[3].image} alt="" />
          </div>
          <div className="floating-dish floating-dish-three">
            <img src={PRODUCTS[7].image} alt="" />
          </div>
          <div className="hero-badge">Enterprise Platform 2025</div>
          <h1>
            Where Every Break
            <br />
            Becomes a <span>Delight</span>
          </h1>
          <p className="hero-sub">
            Premium cafeteria, artisan bakery, pantry, and bookstall in one intelligent enterprise ecosystem.
          </p>
          <div className="hero-cta-row">
            <button className="btn-primary" onClick={() => (window.location.href = '/menu')}>
              Explore Menu
            </button>
            <button className="btn-outline" onClick={() => (window.location.href = '/analytics')}>
              View Analytics
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">4.8/5</div>
              <div className="hero-stat-label">Avg Rating</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">2,400+</div>
              <div className="hero-stat-label">Orders Daily</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">18+</div>
              <div className="hero-stat-label">Cuisines</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">Rs 12L+</div>
              <div className="hero-stat-label">Monthly Revenue</div>
            </div>
          </div>
          <div className="hero-dots">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.title}
                className={`hero-dot ${index === activeSlide ? 'active' : ''}`}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show ${slide.title}`}
              />
            ))}
          </div>
        </section>

        <section className="section-pad module-showcase">
          <h2 className="section-title reveal">Our Modules</h2>
          <p className="section-sub reveal">One platform, every workplace need. Hover to explore.</p>
          <div className="module-carousel">
            <div className="module-track">
              {[
                {
                  image: CATEGORY_IMAGES.bakery,
                  name: 'Bakery',
                  desc: 'Artisan and celebration cakes',
                  backTitle: 'Artisan Bakery',
                  backDesc: 'Fresh cakes, pastries, croissants, and custom celebration orders daily',
                  href: '/bakery',
                },
                {
                  image: CATEGORY_IMAGES.menu,
                  name: 'Cafeteria',
                  desc: 'South Indian, North Indian, Chinese',
                  backTitle: 'Live Kitchen',
                  backDesc: 'Real-time ordering, QR tables, nutritional info, and meal subscriptions',
                  href: '/menu',
                },
                {
                  image: CATEGORY_IMAGES.pantry,
                  name: 'Pantry',
                  desc: 'Daily essentials and snacks',
                  backTitle: 'Smart Pantry',
                  backDesc: 'FMCG, snacks, beverages with smart restocking alerts',
                  href: '/pantry',
                },
                {
                  image: CATEGORY_IMAGES.books,
                  name: 'Bookstall',
                  desc: 'Books, stationery, gifts',
                  backTitle: 'Smart Bookstall',
                  backDesc: 'Curated books, stationery, gifts, and recommendations',
                  href: '/bookstall',
                },
                {
                  image: CATEGORY_IMAGES.beverages,
                  name: 'Beverages',
                  desc: 'Hot, cold, fresh juices',
                  backTitle: 'Cafe Bar',
                  backDesc: 'Premium coffee, teas, fresh juices, and seasonal cold brew',
                  href: '/beverages',
                },
              ]
                .concat([
                  {
                    image: CATEGORY_IMAGES.bakery,
                    name: 'Bakery',
                    desc: 'Artisan and celebration cakes',
                    backTitle: 'Artisan Bakery',
                    backDesc: 'Fresh cakes, pastries, croissants, and custom celebration orders daily',
                    href: '/bakery',
                  },
                  {
                    image: CATEGORY_IMAGES.menu,
                    name: 'Cafeteria',
                    desc: 'South Indian, North Indian, Chinese',
                    backTitle: 'Live Kitchen',
                    backDesc: 'Real-time ordering, QR tables, nutritional info, and meal subscriptions',
                    href: '/menu',
                  },
                ])
                .map((item, index) => (
                  <FlipCard
                    key={`${item.name}-${index}`}
                    image={item.image}
                    name={item.name}
                    desc={item.desc}
                    backTitle={item.backTitle}
                    backDesc={item.backDesc}
                    onClick={() => (window.location.href = item.href)}
                  />
                ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;

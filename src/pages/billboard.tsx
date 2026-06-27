import Head from 'next/head';
import TabNav from '@/components/TabNav';

export default function Billboard() {
  return (
    <>
      <Head>
        <title>Billboard – Enterprise Cafeteria</title>
        <meta name="description" content="Promotions and campaigns" />
      </Head>
      <TabNav />
      <section className="section-pad">
        <h1 className="section-title">Billboard & Campaigns</h1>
        <p className="section-sub">Visual brand moments and seasonal promotions</p>
        <div className="billboard-section">
          <article className="billboard">
            <span className="billboard-badge">FEATURED</span>
            <h2>Summer Sips & Treats</h2>
            <p>Refreshing cold beverages and frozen desserts available this season</p>
          </article>
          <article className="billboard">
            <span className="billboard-badge">LIMITED TIME</span>
            <h2>Weekend Brunches</h2>
            <p>Special brunch menu exclusively on Saturdays & Sundays</p>
          </article>
          <article className="billboard">
            <span className="billboard-badge">CELEBRATION</span>
            <h2>Custom Cake Orders</h2>
            <p>Personalized cakes for your special moments, book 48 hours in advance</p>
          </article>
        </div>
      </section>
    </>
  );
}

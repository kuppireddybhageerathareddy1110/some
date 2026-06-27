import { useState } from 'react';
import Head from 'next/head';
import TabNav from '@/components/TabNav';
import NotificationTicker from '@/components/NotificationTicker';

const coupons = [
  { code: 'SAVE20', title: '20% Off Orders', terms: 'Min Rs 500, valid till 31 Dec', ribbon: 'HOT' },
  { code: 'BAKERY10', title: 'Bakery Special', terms: 'All cakes and pastries, today only', ribbon: 'NEW' },
  { code: 'DRINKS30', title: '30% Off Beverages', terms: '12 PM - 2 PM flash sale', ribbon: 'FLASH' },
  { code: 'HEALTHY15', title: 'Healthy Meals', terms: '15% off salads and bowls', ribbon: 'FIT' },
];

export default function Coupons() {
  const [copiedCode, setCopiedCode] = useState<string>();

  const handleCopy = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(undefined), 1200);
  };

  return (
    <>
      <Head>
        <title>Coupons - Enterprise Cafeteria</title>
        <meta name="description" content="Exclusive offers and coupons" />
      </Head>
      <TabNav />
      <NotificationTicker />
      <section className="section-pad">
        <h1 className="section-title">Coupons and Offers</h1>
        <p className="section-sub">Exclusive deals for our valued customers</p>
        <div className="coupon-row">
          {coupons.map((coupon) => (
            <button
              key={coupon.code}
              className={`coupon ${copiedCode === coupon.code ? 'copied' : ''}`}
              onClick={() => handleCopy(coupon.code)}
            >
              <div className="coupon-ribbon">{coupon.ribbon}</div>
              <div className="coupon-code">{coupon.code}</div>
              <div className="coupon-title">{coupon.title}</div>
              <div className="coupon-terms">{coupon.terms}</div>
              <div className="coupon-flash">
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>Copied</div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

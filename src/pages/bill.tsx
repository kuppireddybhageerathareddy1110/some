import Head from 'next/head';
import TabNav from '@/components/TabNav';
import NotificationTicker from '@/components/NotificationTicker';

export default function Bill() {
  const items = [
    { name: 'Butter Chicken', qty: 1, price: 280 },
    { name: 'Fried Rice', qty: 1, price: 180 },
    { name: 'Sambar', qty: 2, price: 80 },
    { name: 'Mango Cheesecake', qty: 1, price: 220 },
  ];

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  return (
    <>
      <Head>
        <title>Bill - Enterprise Cafeteria</title>
        <meta name="description" content="Order invoice and receipt" />
      </Head>
      <TabNav />
      <NotificationTicker />
      <div style={{ padding: '3rem 2rem' }}>
        <div className="bill">
          <div className="bill-header">
            <div className="bill-logo">CafeCorp</div>
            <div className="bill-tagline">Enterprise Cafeteria</div>
          </div>
          <div className="bill-meta">
            <div>Order #CC-0001-2024</div>
            <div>Today, 12:45 PM</div>
          </div>
          <div className="bill-items">
            {items.map((item) => (
              <div key={item.name} className="bill-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="item-qty" style={{ fontSize: '11px', background: 'var(--blush)', padding: '2px 6px', borderRadius: '4px' }}>
                    {item.qty}x
                  </span>
                  {item.name}
                </div>
                <span className="item-price">Rs {item.price * item.qty}</span>
              </div>
            ))}
          </div>
          <hr className="bill-divider" />
          <div className="bill-totals">
            <div className="bill-row">
              <span>Subtotal</span>
              <span>Rs {subtotal}</span>
            </div>
            <div className="bill-row">
              <span>GST (5%)</span>
              <span>Rs {gst}</span>
            </div>
            <div className="bill-total">
              <span>Total</span>
              <span>Rs {total}</span>
            </div>
          </div>
          <div className="bill-footer">
            <div className="bill-barcode">|||||||||||</div>
            <div className="bill-footer-note">Thank you. Have a great day.</div>
          </div>
        </div>
      </div>
    </>
  );
}

import Head from 'next/head';
import TabNav from '@/components/TabNav';
import NotificationTicker from '@/components/NotificationTicker';

export default function Analytics() {
  const metrics = [
    { icon: 'Orders', label: 'Total Orders', value: '2,847', change: '+12.5%' },
    { icon: 'Sales', label: 'Revenue', value: 'Rs 45.2L', change: '+8.2%' },
    { icon: 'Rating', label: 'Avg Rating', value: '4.8', change: '+0.3' },
    { icon: 'Users', label: 'Customers', value: '1,240', change: '+5.8%' },
  ];

  const products = [
    { rank: 1, name: 'Butter Chicken', revenue: 'Rs 8,420' },
    { rank: 2, name: 'Chocolate Cake', revenue: 'Rs 7,240' },
    { rank: 3, name: 'Cold Brew', revenue: 'Rs 5,890' },
    { rank: 4, name: 'Masala Dosa', revenue: 'Rs 4,560' },
  ];

  return (
    <>
      <Head>
        <title>Analytics - Enterprise Cafeteria</title>
        <meta name="description" content="Sales and performance analytics" />
      </Head>
      <TabNav />
      <NotificationTicker />
      <section className="section-pad">
        <div className="section-header-row">
          <div className="section-title">Analytics Dashboard</div>
          <div className="category-pill active">Today</div>
        </div>

        <div className="metric-cards">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric-card">
              <div className="metric-icon">{metric.icon}</div>
              <div className="metric-label">{metric.label}</div>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-change up">Up {metric.change}</div>
            </div>
          ))}
        </div>

        <div className="chart-card">
          <div className="chart-title">
            <span>Top Products</span>
            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Last 30 days</span>
          </div>
          <div className="top-products">
            {products.map((product) => (
              <div key={product.rank} className="tp-row">
                <div className="tp-rank">{product.rank}</div>
                <div className="tp-name">{product.name}</div>
                <div className="tp-revenue">{product.revenue}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

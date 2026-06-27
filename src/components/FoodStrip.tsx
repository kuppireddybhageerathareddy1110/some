export default function FoodStrip() {
  const items = [
    'Artisan Bakery',
    'Fresh Pastries',
    'South Indian Specials',
    'Masala Chai',
    'Celebration Cakes',
    'Healthy Meals',
    'Cold Brew Coffee',
    'Books & Stationery',
    'Daily Pantry',
    'Combo Deals',
  ];

  return (
    <div className="notification-bar">
      <div className="notification-inner">
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="notification-item">
            <span className="notification-dot"></span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

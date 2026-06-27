export default function NotificationTicker() {
  const notifications = [
    'Chicken biryani back in stock - order now',
    'New: seasonal mango cheesecake available today',
    'Flash sale: 30% off all beverages from 12-2 PM',
    "Today's healthy special: quinoa buddha bowl",
    'New arrivals in Bookstall - tech and business titles',
    'Custom cakes: pre-order 24 hours in advance',
  ];

  return (
    <div className="notification-bar">
      <div className="notification-inner">
        {[...notifications, ...notifications].map((notification, index) => (
          <div key={index} className="notification-item">
            <span className="notification-dot" />
            {notification}
          </div>
        ))}
      </div>
    </div>
  );
}

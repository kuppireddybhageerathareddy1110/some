import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`page-loader ${isVisible ? '' : 'hidden'}`}>
      <div className="loader-logo">CafeCorp</div>
      <div className="loader-bar">
        <div className="loader-fill" />
      </div>
    </div>
  );
}

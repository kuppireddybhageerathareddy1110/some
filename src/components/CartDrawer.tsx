import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import OrderModal from '@/components/OrderModal';

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, updateQuantity, clearCart, checkout, isLoading } = useCart();
  const [orderId, setOrderId] = useState<string>();
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  const handleCheckout = async () => {
    const order = await checkout();
    setOrderId(order.orderNumber);
    setIsOrderOpen(true);
    onClose();
  };

  return (
    <>
      <div className={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <span className="cart-header-title">Your Cart</span>
          <button className="cart-close-btn" onClick={onClose}>
            X
          </button>
        </div>
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon">Cart</span>
              <span>Your cart is empty</span>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <img className="cart-item-thumb" src={item.image} alt="" />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">Rs {item.price}</div>
                </div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    -
                  </button>
                  <span className="qty-num">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>Rs {subtotal}</span>
            </div>
            <div className="cart-subtotal">
              <span>GST (5%)</span>
              <span>Rs {gst}</span>
            </div>
            <div className="cart-total-row">
              <span>Total</span>
              <span>Rs {grandTotal}</span>
            </div>
            <button className="cart-checkout-btn" onClick={handleCheckout} disabled={isLoading}>
              {isLoading ? 'Processing...' : `Checkout Rs ${grandTotal}`}
            </button>
            <button className="cart-clear-btn" onClick={clearCart}>
              Clear cart
            </button>
          </div>
        )}
      </div>
      <OrderModal isOpen={isOrderOpen} orderId={orderId} onClose={() => setIsOrderOpen(false)} />
    </>
  );
}

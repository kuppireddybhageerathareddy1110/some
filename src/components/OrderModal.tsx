type OrderModalProps = {
  isOpen: boolean;
  orderId?: string;
  onClose: () => void;
};

export default function OrderModal({
  isOpen,
  orderId = 'CC-00001-2024',
  onClose,
}: OrderModalProps) {
  return (
    <div className={`order-modal ${isOpen ? 'open' : ''}`}>
      <div className="order-modal-box">
        <div className="order-modal-icon">OK</div>
        <div className="order-modal-title">Order Placed!</div>
        <div className="order-modal-sub">
          Your order has been confirmed and will be ready in <strong>12-15 minutes</strong>. Pick up at Counter B.
        </div>
        <div className="order-id">{orderId}</div>
        <br />
        <button className="order-modal-close" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { searchProducts } from '@/data/products';

type SearchModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const { addItem } = useCart();

  const filtered = searchProducts(query);

  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="search-modal">
        <div className="search-input-wrap">
          <span className="search-icon">Search</span>
          <input
            className="search-input"
            placeholder="Search food, bakery, pantry..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button className="search-close" onClick={onClose}>
            X
          </button>
        </div>
        <div className="search-results">
          {filtered.map((item) => (
            <button
              key={item.id}
              className="search-result-item"
              onClick={() => addItem({ ...item, quantity: 1 })}
            >
              <img className="cart-item-thumb" src={item.image} alt="" />
              <div className="sri-info">
                <div className="sri-name">{item.name}</div>
                <div className="sri-cat">{item.category}</div>
              </div>
              <div className="sri-price">Rs {item.price}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

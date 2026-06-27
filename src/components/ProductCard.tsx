import styles from '@/styles/ProductCard.module.css';
import { Product } from '@/types';

type ProductCardProps = Pick<Product, 'id' | 'image' | 'name' | 'category' | 'price' | 'rating' | 'badge'> & {
  originalPrice?: number;
  onAdd?: () => void;
};

export default function ProductCard({
  image,
  name,
  category,
  price,
  originalPrice,
  rating = 4.8,
  badge,
  onAdd,
}: ProductCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={image} alt={name} />
        {badge && <span className={styles.badge}>{badge}</span>}
        <div className={styles.overlay} />
        <button className={styles.quickAdd} onClick={onAdd}>
          + Add
        </button>
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.category}>{category}</p>
        <div className={styles.rating}>
          <span className={styles.stars}>*****</span>
          <span className={styles.count}>{rating}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.price}>Rs {price}</span>
          {originalPrice && <span className={styles.original}>Rs {originalPrice}</span>}
          <button className={styles.addBtn} onClick={onAdd}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

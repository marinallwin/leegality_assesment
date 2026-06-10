import { Rating } from 'react-simple-star-rating';
import styles from './StarRating.module.css';

export default function StarRating({ rating, showValue = true, size = 'sm' }) {
  const starSize = size === 'lg' ? 24 : size === 'md' ? 20 : 16;

  return (
    <div className={`${styles.rating} ${styles[size]}`}>
      <div className={styles.stars} aria-label={`Rating ${rating} out of 5`}>
        <Rating
          initialValue={rating}
          readonly={true}
          allowFraction={true}
          size={starSize}
          fillColor="#fbbf24"
          emptyColor="#e5e7eb"
        />
      </div>
      {showValue && <span className={styles.value}>({rating.toFixed(1)})</span>}
    </div>
  );
}

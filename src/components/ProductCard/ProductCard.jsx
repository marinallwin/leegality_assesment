import { useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProductById } from '../../api/products';
import StarRating from '../StarRating/StarRating';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, listingPath }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const detailPath = `/product/${product.id}${listingPath !== '/' ? `?from=${encodeURIComponent(listingPath)}` : ''}`;

  const handleMouseEnter = () => {
    // Prefetch product details on hover
    fetchProductById(product.id).catch(() => {
      // Silently fail - it's just prefetching
    });
  };

  return (
    <Link to={detailPath} className={styles.card} onMouseEnter={handleMouseEnter}>
      <div className={styles.imageWrapper}>
        {!imageLoaded && (
          <div className={styles.imageSkeleton} />
        )}
        <img
          src={product.thumbnail}
          alt={product.title}
          className={`${styles.image} ${imageLoaded ? styles.imageLoaded : styles.imageLoading}`}
          loading="eager"
          onLoad={() => setImageLoaded(true)}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.meta}>
          <span className={styles.price}>${product.price}</span>
          <StarRating rating={product.rating} />
        </div>
      </div>
    </Link>
  );
}

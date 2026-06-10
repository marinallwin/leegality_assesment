import styles from './ProductCard.module.css';

export default function ProductCardSkeleton() {
    return (
        <div className={`${styles.card} ${styles.skeletonCard}`}>
            <div className={styles.imageWrapper}>
                <div className={styles.imageSkeleton} />
            </div>
            <div className={styles.content}>
                <div className={styles.titleSkeleton} />
                <div className={styles.meta}>
                    <div className={styles.priceSkeleton} />
                    <div className={styles.ratingSkeleton} />
                </div>
            </div>
        </div>
    );
}

import styles from './ProductDetailPage.module.css';

export default function ProductDetailSkeleton() {
    return (
        <div className={styles.detailLayout}>
            <div className={styles.leftColumn}>
                <div className={styles.backBtnSkeleton} />

                <div className={styles.imageSection}>
                    <div className={styles.imageSkeleton} />
                </div>

                <div className={styles.paginationSkeleton} />
            </div>

            <div className={styles.infoSection}>
                <div className={styles.titleSkeleton} />

                <div className={styles.priceRow}>
                    <div className={styles.priceSkeleton} />
                    <div className={styles.ratingSkeleton} />
                </div>

                <div className={styles.meta}>
                    <div className={styles.metaItemSkeleton} />
                    <div className={styles.metaItemSkeleton} />
                </div>

                <hr className={styles.divider} />

                <div className={styles.descriptionSkeleton}>
                    <div className={styles.descriptionLineSkeleton} />
                    <div className={styles.descriptionLineSkeleton} />
                    <div className={styles.descriptionLineSkeleton} />
                </div>
            </div>
        </div>
    );
}

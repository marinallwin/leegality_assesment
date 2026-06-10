import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { fetchProductById } from '../api/products';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import Header from '../components/Header/Header';
import Pagination from '../components/Pagination/Pagination';
import StarRating from '../components/StarRating/StarRating';
import { useFilterParams } from '../hooks/useFilterParams';
import { useProducts } from '../hooks/useProducts';
import ProductDetailSkeleton from './ProductDetailSkeleton';
import styles from './ProductDetailPage.module.css';

function formatCategory(category) {
  if (!category) return '';
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { filters, buildListingPath } = useFilterParams();
  const { products } = useProducts(filters);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  const backPath = searchParams.get('from') || buildListingPath();

  const PAGE_SIZE = 8;
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));

  // Find current product index in filtered products
  const currentProductIndex = products.findIndex(p => p.id === Number(id));
  const hasPreviousProduct = currentProductIndex > 0;
  const hasNextProduct = currentProductIndex >= 0 && currentProductIndex < products.length - 1;

  const loadProduct = async () => {
    setLoading(true);
    setError(null);
    setImageLoaded(false);

    try {
      const data = await fetchProductById(id);
      setProduct(data);
    } catch (err) {
      setError(err.message || 'Failed to load product details');
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  const handlePagination = (page) => {
    const [pathname, query] = backPath.split('?');
    const params = new URLSearchParams(query || '');
    params.set('page', String(page));
    const nextQuery = params.toString();
    navigate(nextQuery ? `${pathname}?${nextQuery}` : pathname);
  };

  const handlePreviousProduct = () => {
    if (hasPreviousProduct) {
      const prevProduct = products[currentProductIndex - 1];
      navigate(`/product/${prevProduct.id}?from=${encodeURIComponent(backPath)}`);
    }
  };

  const handleNextProduct = () => {
    if (hasNextProduct) {
      const nextProduct = products[currentProductIndex + 1];
      navigate(`/product/${nextProduct.id}?from=${encodeURIComponent(backPath)}`);
    }
  };

  return (
    <div className={styles.page}>
      <Header
        onMenuToggle={() => navigate(-1)}
        onSearchSubmit={(value) =>
          navigate(value ? `/?search=${encodeURIComponent(value)}` : '/')
        }
        isSidebarOpen={false}
      />

      <div className={styles.wrapper}>
        {loading && <ProductDetailSkeleton />}
        {!loading && error && (
          <ErrorMessage message={error} onRetry={loadProduct} />
        )}
        {!loading && !error && product && (
          <div className={styles.detailLayout}>
            <div className={styles.leftColumn}>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className={styles.backBtn}
              >
                ← Back
              </button>

              <div className={styles.imageSection}>
                {!imageLoaded && (
                  <div className={styles.imageSkeleton} />
                )}
                {imageLoaded && (
                  <img
                    src={product.images?.[0] || product.thumbnail}
                    alt={product.title}
                    className={styles.productImage}
                  />
                )}
                <img
                  src={product.images?.[0] || product.thumbnail}
                  alt={product.title}
                  style={{ display: 'none' }}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageLoaded(true)}
                />
              </div>

              <div className={styles.paginationWrapper}>
                <Pagination
                  currentPage={currentProductIndex >= 0 ? currentProductIndex + 1 : 1}
                  totalPages={products.length}
                  onPageChange={(page) => {
                    const targetProduct = products[page - 1];
                    if (targetProduct) {
                      navigate(`/product/${targetProduct.id}?from=${encodeURIComponent(backPath)}`);
                    }
                  }}
                />
              </div>
            </div>

            <div className={styles.infoSection}>
              <h1 className={styles.title}>{product.title}</h1>

              <div className={styles.priceRow}>
                <span className={styles.price}>${product.price}</span>
                <StarRating rating={product.rating} size="md" />
              </div>

              <div className={styles.meta}>
                <p>
                  <span className={styles.metaLabel}>Brand:</span> {product.brand}
                </p>
                <p>
                  <span className={styles.metaLabel}>Category:</span>{' '}
                  {formatCategory(product.category)}
                </p>
              </div>

              <hr className={styles.divider} />

              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Description</h2>
                <p className={styles.description}>{product.description}</p>
              </section>

              {product.reviews?.length > 0 && (
                <>
                  <hr className={styles.divider} />
                  <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Reviews</h2>
                    <div className={styles.reviews}>
                      {product.reviews.map((review, index) => (
                        <article key={index} className={styles.review}>
                          <div className={styles.reviewHeader}>
                            <strong>{review.reviewerName}</strong>
                            <StarRating
                              rating={review.rating}
                              showValue
                              size="sm"
                            />
                          </div>
                          <p className={styles.reviewComment}>{review.comment}</p>
                        </article>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { fetchCategories } from '../api/products';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import Header from '../components/Header/Header';
import Pagination from '../components/Pagination/Pagination';
import ProductGrid from '../components/ProductGrid/ProductGrid';
import Sidebar from '../components/Sidebar/Sidebar';
import { useFilterParams } from '../hooks/useFilterParams';
import { useProducts } from '../hooks/useProducts';
import { paginateProducts } from '../utils/filterProducts';
import styles from './ProductListingPage.module.css';

const PAGE_SIZE = 8;

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.filterIcon} aria-hidden="true">
      <path
        fill="currentColor"
        d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 9.5 5 13 7.01 13 9.5 11.99 14 9.5 14z"
      />
    </svg>
  );
}

export default function ProductListingPage() {
  const { filters, updateFilters, toggleArrayFilter, setPage, buildListingPath } =
    useFilterParams();
  const { products, brands, loading, error, retry } = useProducts(filters);
  const [categories, setCategories] = useState([]);
  const [categoriesError, setCategoriesError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => setCategoriesError('Failed to load categories'));
  }, []);

  const pagination = useMemo(
    () => paginateProducts(products, filters.page, PAGE_SIZE),
    [products, filters.page],
  );

  useEffect(() => {
    if (filters.page !== pagination.currentPage) {
      setPage(pagination.currentPage);
    }
  }, [filters.page, pagination.currentPage, setPage]);

  const handleSearchSubmit = (value) => {
    updateFilters({ search: value.trim() }, true);
  };

  const handlePriceApply = (minPrice, maxPrice) => {
    updateFilters({ minPrice, maxPrice }, true);
  };

  const handleCategoryToggle = (slug) => {
    toggleArrayFilter('category', slug);
  };

  const handleBrandToggle = (brand) => {
    toggleArrayFilter('brand', brand);
  };

  const listingPath = buildListingPath();

  return (
    <div className={styles.page}>
      <Header
        searchValue={filters.search}
        onSearchSubmit={handleSearchSubmit}
        onMenuToggle={() => setIsSidebarOpen((open) => !open)}
        isSidebarOpen={isSidebarOpen}
      />

      <div className={styles.layout}>
        <Sidebar
          isOpen={isSidebarOpen}
          categories={categories}
          brands={brands}
          selectedCategories={filters.categories}
          selectedBrands={filters.brands}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onCategoryToggle={handleCategoryToggle}
          onBrandToggle={handleBrandToggle}
          onPriceApply={handlePriceApply}
          onSidebarSearch={(value) => handleSearchSubmit(value)}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className={`${styles.main} ${isSidebarOpen ? styles.mainWithSidebar : ''}`}>
          {isSidebarOpen && (
            <div className={styles.filtersBar}>
              <FilterIcon />
              <span>Filters</span>
            </div>
          )}

          {categoriesError && (
            <p className={styles.warning}>{categoriesError}</p>
          )}

          <div className={styles.contentWrapper}>
            {!loading && error && (
              <ErrorMessage message={error} onRetry={retry} />
            )}
            {!error && (
              <ProductGrid
                products={pagination.items}
                listingPath={listingPath}
                loading={loading}
              />
            )}
          </div>

          {!loading && !error && (
            <div className={styles.paginationWrapper}>
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

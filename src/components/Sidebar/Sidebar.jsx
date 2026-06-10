import { useEffect, useState } from 'react';
import styles from './Sidebar.module.css';

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.searchIcon} aria-hidden="true">
      <path
        fill="currentColor"
        d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 9.5 5 13 7.01 13 9.5 11.99 14 9.5 14z"
      />
    </svg>
  );
}

function FilterCheckbox({ id, label, checked, onChange }) {
  return (
    <label className={styles.checkboxLabel} htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        className={styles.checkbox}
        checked={checked}
        onChange={onChange}
      />
      <span className={styles.checkboxText}>{label}</span>
    </label>
  );
}

export default function Sidebar({
  isOpen,
  categories,
  brands,
  selectedCategories,
  selectedBrands,
  minPrice,
  maxPrice,
  onCategoryToggle,
  onBrandToggle,
  onPriceApply,
  onSidebarSearch,
  onClose,
}) {
  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);
  const [sidebarSearch, setSidebarSearch] = useState('');

  useEffect(() => {
    setLocalMin(minPrice);
    setLocalMax(maxPrice);
  }, [minPrice, maxPrice]);

  const handlePriceApply = () => {
    onPriceApply(localMin, localMax);
  };

  const handleSidebarSearchSubmit = (event) => {
    event.preventDefault();
    onSidebarSearch?.(sidebarSearch);
  };

  // Filter categories and brands based on sidebar search
  const searchLower = sidebarSearch.toLowerCase().trim();

  const filteredCategories = categories.filter((category) => {
    if (!searchLower) return true;
    return category.name.toLowerCase().includes(searchLower) ||
      category.slug.toLowerCase().includes(searchLower);
  });

  const filteredBrands = brands.filter((brand) => {
    if (!searchLower) return true;
    return brand.toLowerCase().includes(searchLower);
  });

  return (
    <>
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <form className={styles.sidebarSearch} onSubmit={handleSidebarSearchSubmit}>
          <SearchIcon />
          <input
            type="search"
            className={styles.sidebarSearchInput}
            placeholder="Search..."
            value={sidebarSearch}
            onChange={(event) => setSidebarSearch(event.target.value)}
          />
        </form>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Categories</h2>
          <div className={styles.checkboxGroup}>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <FilterCheckbox
                  key={category.slug}
                  id={`category-${category.slug}`}
                  label={category.name}
                  checked={selectedCategories.includes(category.slug)}
                  onChange={() => onCategoryToggle(category.slug)}
                />
              ))
            ) : (
              <p className={styles.noResults}>No categories found</p>
            )}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Price Range</h2>
          <div className={styles.priceInputs}>
            <input
              type="number"
              className={styles.priceInput}
              placeholder="Min"
              min="0"
              value={localMin}
              onChange={(event) => setLocalMin(event.target.value)}
            />
            <input
              type="number"
              className={styles.priceInput}
              placeholder="Max"
              min="0"
              value={localMax}
              onChange={(event) => setLocalMax(event.target.value)}
            />
          </div>
          <button
            type="button"
            className={styles.applyBtn}
            onClick={handlePriceApply}
          >
            Apply
          </button>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Brands</h2>
          <div className={styles.checkboxGroup}>
            {filteredBrands.length > 0 ? (
              filteredBrands.map((brand) => (
                <FilterCheckbox
                  key={brand}
                  id={`brand-${brand}`}
                  label={brand}
                  checked={selectedBrands.includes(brand)}
                  onChange={() => onBrandToggle(brand)}
                />
              ))
            ) : (
              <p className={styles.noResults}>No brands found</p>
            )}
          </div>
        </section>
      </aside>
      {isOpen && (
        <button
          type="button"
          className={styles.overlay}
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}
    </>
  );
}

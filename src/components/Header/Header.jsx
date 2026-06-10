import { useEffect, useState } from 'react';
import styles from './Header.module.css';

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
      <path
        fill="currentColor"
        d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 9.5 5 13 7.01 13 9.5 11.99 14 9.5 14z"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.menuIcon} aria-hidden="true">
      <path fill="currentColor" d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.headerIcon} aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"
      />
    </svg>
  );
}

function HistoryIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.headerIcon} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="9" r="3" fill="currentColor" />
      <path
        fill="currentColor"
        d="M12 14c-3.5 0-6.5 1.5-6.5 3.5V19h13v-1.5c0-2-3-3.5-6.5-3.5z"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.headerIcon} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
      />
    </svg>
  );
}

export default function Header({
  searchValue = '',
  onSearchChange,
  onSearchSubmit,
  onMenuToggle,
  isSidebarOpen,
}) {
  const [localSearch, setLocalSearch] = useState(searchValue);

  useEffect(() => {
    setLocalSearch(searchValue);
  }, [searchValue]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit?.(localSearch);
  };

  return (
    <header className={styles.header}>
      <button
        type="button"
        className={`${styles.menuBtn} ${isSidebarOpen ? styles.menuActive : ''}`}
        onClick={onMenuToggle}
        aria-label="Toggle filters menu"
        aria-expanded={isSidebarOpen}
      >
        <MenuIcon />
      </button>

      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <SearchIcon />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search products..."
          value={localSearch}
          onChange={(event) => {
            setLocalSearch(event.target.value);
            onSearchChange?.(event.target.value);
          }}
        />
      </form>

      <div className={styles.actions}>
        <button type="button" className={styles.iconBtn} aria-label="Cart">
          <CartIcon />
        </button>
        <button type="button" className={styles.iconBtn} aria-label="Account">
          <HistoryIcon />
        </button>
        <button type="button" className={styles.iconBtn} aria-label="Profile">
          <UserIcon />
        </button>
      </div>
    </header>
  );
}

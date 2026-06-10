import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner({ message = 'Loading products...' }) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.spinner} />
      <p>{message}</p>
    </div>
  );
}

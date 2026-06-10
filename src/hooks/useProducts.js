import { useEffect, useState } from 'react';
import {
  fetchAllProducts,
  fetchProductsByCategory,
} from '../api/products';
import { extractUniqueBrands, filterProducts } from '../utils/filterProducts';

export function useProducts(filters) {
  const [allProducts, setAllProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      let products = [];

      if (filters.categories.length === 1) {
        const data = await fetchProductsByCategory(filters.categories[0]);
        products = data.products;
      } else {
        const data = await fetchAllProducts();
        products = data.products;
      }

      setAllProducts(products);
      setBrands(extractUniqueBrands(products));
    } catch (err) {
      setError(err.message || 'Failed to load products');
      setAllProducts([]);
      setBrands([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [filters.categories.join(',')]);

  const filteredProducts = filterProducts(allProducts, filters);

  return {
    products: filteredProducts,
    brands,
    loading,
    error,
    retry: loadProducts,
  };
}

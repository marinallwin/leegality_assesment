import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export function useFilterParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(
    () => ({
      categories: searchParams.getAll('category'),
      brands: searchParams.getAll('brand'),
      minPrice: searchParams.get('minPrice') ?? '',
      maxPrice: searchParams.get('maxPrice') ?? '',
      search: searchParams.get('search') ?? '',
      page: Number(searchParams.get('page') || '1'),
    }),
    [searchParams],
  );

  const updateFilters = useCallback(
    (updates, resetPage = false) => {
      const next = new URLSearchParams(searchParams);

      Object.entries(updates).forEach(([key, value]) => {
        next.delete(key);

        if (Array.isArray(value)) {
          value.forEach((item) => {
            if (item) next.append(key, item);
          });
        } else if (value !== '' && value !== null && value !== undefined) {
          next.set(key, String(value));
        }
      });

      if (resetPage) {
        next.set('page', '1');
      }

      setSearchParams(next);
    },
    [searchParams, setSearchParams],
  );

  const toggleArrayFilter = useCallback(
    (key, value) => {
      const current = searchParams.getAll(key);
      const exists = current.includes(value);
      const nextValues = exists
        ? current.filter((item) => item !== value)
        : [...current, value];

      updateFilters({ [key]: nextValues }, true);
    },
    [searchParams, updateFilters],
  );

  const setPage = useCallback(
    (page) => {
      updateFilters({ page });
    },
    [updateFilters],
  );

  const buildListingPath = useCallback(() => {
    const query = searchParams.toString();
    return query ? `/?${query}` : '/';
  }, [searchParams]);

  return {
    filters,
    updateFilters,
    toggleArrayFilter,
    setPage,
    buildListingPath,
  };
}

export function filterProducts(products, filters) {
  const {
    categories = [],
    brands = [],
    minPrice = '',
    maxPrice = '',
    search = '',
  } = filters;

  const min = minPrice !== '' ? Number(minPrice) : null;
  const max = maxPrice !== '' ? Number(maxPrice) : null;
  const searchLower = search.trim().toLowerCase();

  return products.filter((product) => {
    if (categories.length > 0 && !categories.includes(product.category)) {
      return false;
    }

    if (brands.length > 0 && !brands.includes(product.brand)) {
      return false;
    }

    if (min !== null && !Number.isNaN(min) && product.price < min) {
      return false;
    }

    if (max !== null && !Number.isNaN(max) && product.price > max) {
      return false;
    }

    if (searchLower) {
      const title = product.title?.toLowerCase() ?? '';
      const brand = product.brand?.toLowerCase() ?? '';
      const category = product.category?.toLowerCase() ?? '';
      const matches =
        title.includes(searchLower) ||
        brand.includes(searchLower) ||
        category.includes(searchLower);
      if (!matches) return false;
    }

    return true;
  });
}

export function extractUniqueBrands(products) {
  const brands = new Set();
  products.forEach((product) => {
    if (product.brand) brands.add(product.brand);
  });
  return Array.from(brands).sort((a, b) => a.localeCompare(b));
}

export function paginateProducts(products, page, pageSize) {
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: products.slice(start, start + pageSize),
    totalPages,
    currentPage: safePage,
    total: products.length,
  };
}

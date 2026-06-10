# Leegality - Product Listing Application

An e-commerce product listing and detail application built with React, React Router, and CSS Modules. Data is fetched from the [DummyJSON Products API](https://dummyjson.com/docs/products).

## 📦 Repository

**GitHub:** https://github.com/marinallwin/leegality_assesment.git

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm installed

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/marinallwin/leegality_assesment.git
cd leegality_assesment
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

---

## 📋 Assumptions Made

### API & Data Handling
1. **Client-side filtering** — DummyJSON API does not support server-side filtering for price range or brands. All filtering (price, brand, search, multi-category) is performed client-side after fetching products.

2. **Category endpoint optimization** — When a single category is selected, we use `/products/category/{slug}` for better performance. When multiple categories are selected or no filter is applied, we fetch all products using `/products?limit=0`.

3. **Brand extraction** — Brands are dynamically extracted from the fetched product data since the API doesn't provide a brands endpoint.

4. **Pagination** — Client-side pagination with 8 products per page (4 columns × 2 rows) for optimal grid layout without scrolling.

### UX & Behavior
5. **Filter behavior** — 
   - Category and brand filters update immediately
   - Price filter requires clicking "Apply" button (prevents excessive re-filtering while typing)
   - All filters work together with AND logic (all must match)
   - Changing any filter resets pagination to page 1

6. **Filter persistence** — All filter state (categories, brands, price range, search, page number) is stored in URL query parameters. This allows:
   - Shareable URLs with filters applied
   - Browser back/forward navigation works naturally
   - Filters remain when navigating back from product detail page

7. **Sidebar search** — The search input in the sidebar filters the categories and brands list in real-time for easier navigation when many options exist.

8. **Navigation** — 
   - Back button and hamburger menu icon on detail page use browser history navigation (`navigate(-1)`)
   - Product detail page pagination navigates between products in the current filtered set

9. **Loading states** — Skeleton loaders are shown instead of spinners for better perceived performance and to indicate the expected layout structure.

### Design
10. **Responsive breakpoints** —
    - Desktop: 4 columns (default)
    - Tablet: 3 columns (≤1200px)
    - Small tablet: 2 columns (≤900px)
    - Mobile: 1 column (≤560px)

11. **Background colors** —
    - Page background: Light gray (#f5f5f5)
    - Sidebar: Slightly darker gray (#f8f9fa)
    - Cards: White (#ffffff)

12. **No scrolling** — Product grid is designed to fit exactly 8 products (4×2 grid) in the viewport without scrolling. Pagination is always visible at the bottom.

---

## 🏗️ Architectural Decisions

### Project Structure
```
src/
├── api/              # API service layer
│   └── products.js   # All API endpoints (categories, products, product by ID)
├── components/       # Reusable UI components with CSS Modules
│   ├── ErrorMessage/
│   ├── Header/
│   ├── Pagination/
│   ├── ProductCard/
│   ├── ProductCardSkeleton.jsx
│   ├── ProductGrid/
│   ├── Sidebar/
│   └── StarRating/
├── hooks/           # Custom React hooks
│   ├── useFilterParams.js  # URL-based filter state management
│   └── useProducts.js      # Product fetching and filtering logic
├── pages/           # Route-level page components
│   ├── ProductDetailPage.jsx
│   ├── ProductDetailSkeleton.jsx
│   └── ProductListingPage.jsx
├── styles/          # Global CSS variables
│   └── variables.css
├── utils/           # Pure utility functions
│   └── filterProducts.js  # Filter and pagination logic
├── App.jsx          # Root component with routing
└── main.jsx         # Application entry point
```

### Key Design Decisions

**1. Separation of Concerns**
- API calls isolated in `api/` folder
- Business logic extracted into custom hooks
- UI components are purely presentational
- Utilities contain pure, testable functions

**2. URL as Single Source of Truth**
- All filter state stored in URL query parameters
- Benefits:
  - Shareable filtered results
  - Browser navigation works naturally
  - No complex state management needed
  - Easy debugging (state visible in URL)

**3. CSS Modules**
- Scoped styling prevents conflicts
- Co-located with components
- Better maintainability than global CSS

**4. Component Composition**
- Small, single-responsibility components
- Reusable across the application
- Easy to test and maintain

**5. Performance Optimizations**
- Skeleton loaders for better perceived performance
- Product data prefetching on card hover
- React hooks (useMemo, useCallback) to prevent unnecessary re-renders
- Image optimization with loading states
- Eager loading for visible products

**6. Responsive Design**
- Mobile-first approach
- Collapsible sidebar for mobile devices
- Flexible grid system adapts to screen size
- Touch-friendly interface elements

---

## 🔄 Improvements if Given More Time

### Testing & Quality
- Unit tests for utility functions (`filterProducts.js`, `paginateProducts`)
- Component tests using React Testing Library
- End-to-end tests with Playwright or Cypress
- TypeScript migration for type safety and better developer experience

### Performance Optimization
- Implement React Query for API caching and background refetching
- Debounced search input to reduce API calls
- Code splitting with React.lazy() for faster initial load
- Image optimization with CDN delivery

### User Experience
- Sort options (price, rating, name)
- Filter clear/reset button
- "Recently viewed" products
- Advanced price range slider instead of text inputs

### Production Readiness
- Error boundaries for graceful error handling
- Error tracking service (Sentry)
- CI/CD pipeline (GitHub Actions)
- Environment variables management
- Performance monitoring (Lighthouse CI)

### Accessibility
- Complete keyboard navigation
- Screen reader testing
- ARIA labels audit
- WCAG AA color contrast compliance

---
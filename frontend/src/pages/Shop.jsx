import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  Grid3X3,
  LayoutGrid,
  Search,
  X,
  Package,
  Filter,
} from 'lucide-react';
import ProductCard from '../common/ProductCard.jsx';
import { fetchProducts, getCategories, searchProducts } from '../services/api.js';

// Skeleton Component
function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
      <div className="aspect-square bg-gray-100" />
      <div className="p-4 space-y-3">
        <div className="h-2.5 bg-gray-100 rounded-full w-1/3" />
        <div className="h-3.5 bg-gray-100 rounded-full w-3/4" />
        <div className="h-2.5 bg-gray-100 rounded-full w-1/2" />
        <div className="h-4 bg-gray-100 rounded-full w-1/4 mt-2" />
      </div>
    </div>
  );
}

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [gridCols, setGridCols] = useState(4);
  const [showFilters, setShowFilters] = useState(false);

  const categories = getCategories();

  // Load category from URL params
  useEffect(() => {
    const urlCategory = searchParams.get('category');
    if (urlCategory && categories.includes(urlCategory)) {
      setActiveCategory(urlCategory);
    }

    // Handle search from SearchBar navigation
    if (location.state?.searchQuery) {
      setSearchQuery(location.state.searchQuery);
    }
  }, [searchParams, location.state]);

  // Fetch products
  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      let data;
      if (searchQuery.trim().length >= 2) {
        data = await searchProducts(searchQuery);
        if (activeCategory !== 'All') {
          data = data.filter((p) => p.category === activeCategory);
        }
      } else {
        data = await fetchProducts(activeCategory);
      }

      // Sorting
      switch (sortBy) {
        case 'price-low':
          data.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          data.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          data.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          data.sort((a, b) => (a.badge === 'New' ? -1 : 1));
          break;
        default:
          break;
      }

      setProducts(data);
    } catch (err) {
      console.error(err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [activeCategory, searchQuery, sortBy]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ===== Page Header ===== */}
      <section className="bg-gradient-to-br from-[#0B3C5D] to-[#0d4a72] py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>
        <div className="relative container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3"
          >
            Shop
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-300 max-w-md mx-auto"
          >
            Find the latest tech products across multiple categories
          </motion.p>
        </div>
      </section>

      {/* ===== Shop Content ===== */}
      <section className="section-padding bg-gray-50/50">
        <div className="container-custom">
          {/* ===== Filters Bar ===== */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 mb-8">
            {/* Top Row - Search + Sort + Grid */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-11 pr-10 py-3 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3C5D]/20 border border-gray-200 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-200"
                  >
                    <X className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                )}
              </div>

              {/* Sort */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="pl-10 pr-8 py-3 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3C5D]/20 border border-gray-200 appearance-none cursor-pointer"
                  >
                    <option value="default">Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="newest">Newest Arrivals</option>
                  </select>
                </div>

                {/* Grid Toggle (Desktop) */}
                <div className="hidden lg:flex items-center gap-1 bg-gray-50 rounded-xl border border-gray-200 p-1">
                  <button
                    onClick={() => setGridCols(3)}
                    className={`p-2 rounded-lg transition-colors ${gridCols === 3
                      ? 'bg-[#0B3C5D] text-white'
                      : 'text-gray-400 hover:text-gray-600'
                      }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setGridCols(4)}
                    className={`p-2 rounded-lg transition-colors ${gridCols === 4
                      ? 'bg-[#0B3C5D] text-white'
                      : 'text-gray-400 hover:text-gray-600'
                      }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                </div>

                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="sm:hidden p-3 bg-gray-50 rounded-xl border border-gray-200"
                >
                  <Filter className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Categories */}
            <AnimatePresence>
              <motion.div
                initial={false}
                animate={{ height: 'auto', opacity: 1 }}
                className={`${showFilters ? 'block' : 'hidden sm:block'}`}
              >
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <motion.button
                      key={category}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCategoryChange(category)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${activeCategory === category
                        ? 'bg-gradient-to-r from-[#0B3C5D] to-[#16A34A] text-white shadow-md'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                        }`}
                    >
                      {category}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Results Count */}
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <p className="text-xs text-gray-400 font-medium">
                {loading
                  ? 'Loading...'
                  : `${products.length} products found`}
              </p>
              {searchQuery && (
                <p className="text-xs text-gray-400">
                  Results for: &quot;{searchQuery}&quot;
                </p>
              )}
            </div>
          </div>

          {/* ===== Products Grid ===== */}
          {loading ? (
            <div
              className={`grid grid-cols-2 ${gridCols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                } gap-4 sm:gap-6`}
            >
              {[...Array(8)].map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            // Empty State
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Package className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                No products found
              </h3>
              <p className="text-sm text-gray-400 mb-6 max-w-sm">
                {searchQuery
                  ? `No results for "${searchQuery}". Try a different term.`
                  : 'There are no products in this category yet.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="px-6 py-3 bg-[#0B3C5D] text-white rounded-2xl text-sm font-semibold hover:bg-[#0B3C5D]/90 transition-colors"
              >
                View all products
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className={`grid grid-cols-2 ${gridCols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                } gap-4 sm:gap-6`}
            >
              <AnimatePresence mode="popLayout">
                {products.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </motion.div>
  );
}

export default Shop;
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, TrendingUp } from 'lucide-react';
import { useUI } from '../../context/UIContext.jsx';
import { searchProducts } from '../../services/api.js';

function SearchBar() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Focus input when opened
  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    if (!isSearchOpen) {
      setQuery('');
      setResults([]);
    }
  }, [isSearchOpen]);

  // Click outside handler
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        closeSearch();
      }
    }
    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSearchOpen, closeSearch]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length >= 2) {
        setIsSearching(true);
        try {
          const data = await searchProducts(query);
          setResults(data);
        } catch {
          setResults([]);
        } finally {
          setIsSearching(false);
        }
      } else {
        setResults([]);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelectProduct = (product) => {
    closeSearch();
    setQuery('');
    setResults([]);
    navigate('/shop', { state: { highlightProduct: product.id } });
  };

  const handleSubmitSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      closeSearch();
      navigate('/shop', { state: { searchQuery: query } });
      setQuery('');
    }
  };

  const trendingSearches = ['iPhone', 'MacBook', 'AirPods', 'PlayStation'];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[55]"
            onClick={closeSearch}
          />

          {/* Search Panel */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-20 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-xl z-[56] bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
          >
            {/* Search Input */}
            <form onSubmit={handleSubmitSearch} className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What are you looking for..."
                className="w-full pl-14 pr-14 py-5 text-base bg-transparent focus:outline-none placeholder:text-gray-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setResults([]);
                    inputRef.current?.focus();
                  }}
                  className="absolute right-5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </form>

            <div className="border-t border-gray-100" />

            {/* Content */}
            <div className="max-h-80 overflow-y-auto">
              {/* Loading */}
              {isSearching && (
                <div className="flex items-center justify-center py-8">
                  <div className="flex items-center gap-3 text-gray-500">
                    <div className="w-5 h-5 border-2 border-[#16A34A] border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm">Searching...</span>
                  </div>
                </div>
              )}

              {/* Results */}
              {!isSearching && results.length > 0 && (
                <div className="py-2">
                  <p className="px-5 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Results ({results.length})
                  </p>
                  {results.slice(0, 6).map((product) => (
                    <motion.button
                      key={product.id}
                      whileHover={{ backgroundColor: '#f9fafb' }}
                      onClick={() => handleSelectProduct(product)}
                      className="w-full flex items-center gap-4 px-5 py-3 text-left transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-14 rounded-2xl object-cover flex-shrink-0 bg-gray-100"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {product.category}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-bold text-[#16A34A]">
                          ${product.price}
                        </p>
                        {product.originalPrice && (
                          <p className="text-[10px] text-gray-400 line-through">
                            ${product.originalPrice}
                          </p>
                        )}
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                    </motion.button>
                  ))}
                </div>
              )}

              {/* No Results */}
              {!isSearching && query.length >= 2 && results.length === 0 && (
                <div className="flex flex-col items-center py-10 text-center">
                  <Search className="w-10 h-10 text-gray-200 mb-3" />
                  <p className="text-sm font-medium text-gray-600">
                    No results found
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Try a different keyword
                  </p>
                </div>
              )}

              {/* Trending - when no query */}
              {!query && (
                <div className="py-4">
                  <p className="px-5 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Trending Searches
                  </p>
                  <div className="px-5 flex flex-wrap gap-2 py-2">
                    {trendingSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="px-4 py-2 bg-gray-50 rounded-full text-xs font-medium text-gray-600 hover:bg-[#0B3C5D]/10 hover:text-[#0B3C5D] transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default SearchBar;
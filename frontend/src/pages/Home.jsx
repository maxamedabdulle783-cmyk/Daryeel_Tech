import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Gamepad2,
  Tablet,
  Sparkles,
  TrendingUp,
  MessageCircle,
} from 'lucide-react';
import HeroSection from '../common/HeroSection.jsx';
import ProductCard from '../common/ProductCard.jsx';
import Button from '../components/ui/Button.jsx';
import { fetchProducts, getCategories } from '../services/api.js';

const categoryIcons = {
  Phones: Smartphone,
  Computers: Laptop,
  Tablets: Tablet,
  Accessories: Headphones,
  Watches: Watch,
  Gaming: Gamepad2,
};

// Skeleton Loader Component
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

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data.slice(0, 8));
      } catch (err) {
        console.error('Products load error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const categories = getCategories().filter((c) => c !== 'All');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ===== Hero ===== */}
      <HeroSection />

      {/* ===== Categories Section ===== */}
      <section className="section-padding bg-gray-50/80">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0B3C5D]/5 rounded-full text-xs font-bold text-[#0B3C5D] uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Categories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C5D] mb-3">
              Choose from diverse categories
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              The latest tech products in various categories
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => {
              const Icon = categoryIcons[category] || Smartphone;
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link to={`/shop?category=${category}`}>
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="bg-white rounded-2xl p-5 sm:p-6 text-center shadow-sm hover:shadow-xl hover:shadow-[#0B3C5D]/8 transition-all duration-500 cursor-pointer border border-gray-100 group"
                    >
                      <div className="w-14 h-14 bg-gradient-to-br from-[#0B3C5D]/8 to-[#16A34A]/8 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:from-[#0B3C5D] group-hover:to-[#16A34A] transition-all duration-500">
                        <Icon className="w-6 h-6 text-[#0B3C5D] group-hover:text-white transition-colors duration-500" />
                      </div>
                      <h3 className="text-sm font-bold text-gray-700 group-hover:text-[#0B3C5D] transition-colors">
                        {category}
                      </h3>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Featured Products ===== */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12"
          >
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#16A34A]/10 rounded-full text-xs font-bold text-[#16A34A] uppercase tracking-wider mb-3">
                <TrendingUp className="w-3.5 h-3.5" />
                Trending Products
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C5D] mb-2">
                Popular Products
              </h2>
              <p className="text-gray-500">
                Products our customers love the most
              </p>
            </div>
            <Link to="/shop" className="hidden sm:block">
              <Button variant="primary" rightIcon={ArrowRight}>
                View all products
              </Button>
            </Link>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {loading
              ? [...Array(8)].map((_, i) => <ProductSkeleton key={i} />)
              : products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                />
              ))}
          </div>

          {/* Mobile View All */}
          <Link to="/shop" className="sm:hidden block mt-8">
            <Button variant="primary" fullWidth rightIcon={ArrowRight}>
              View all products
            </Button>
          </Link>
        </div>
      </section>

      {/* ===== CTA Banner ===== */}
      <section className="section-padding bg-gradient-to-br from-[#0B3C5D] via-[#0B3C5D] to-[#16A34A] relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full blur-3xl"
          />
        </div>

        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <MessageCircle className="w-16 h-16 text-[#25D366] mx-auto" />
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
              Are you ready to buy?
            </h2>
            <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto leading-relaxed">
              Send us your order via WhatsApp, and we will deliver your product to your location.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/252612345678?text=Salaamu%20calaykum!%20Waxaan%20jeclahay%20in%20aan%20wax%20ka%20iibsado."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="whatsapp"
                  size="xl"
                  leftIcon={MessageCircle}
                  rightIcon={ArrowRight}
                >
                  Contact us on WhatsApp
                </Button>
              </a>
              <Link to="/shop">
                <Button variant="outlineLight" size="xl">
                  View Shop
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}

export default Home;
import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, X, AlertCircle } from 'lucide-react';

// Layout Components
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import CartDrawer from './components/layout/CartDrawer.jsx';

// UI Components
import SearchBar from './components/ui/SearchBar.jsx';
import ProductModal from './components/ui/ProductModal.jsx';

// Context
import { useUI } from './context/UIContext.jsx';

// Lazy-loaded Pages
const Home = lazy(() => import('./pages/Home.jsx'));
const Shop = lazy(() => import('./pages/Shop.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

// ===== Page Loading Spinner =====
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full" />
          <div className="absolute inset-0 border-4 border-[#16A34A] rounded-full border-t-transparent animate-spin" />
        </div>
        <p className="text-sm text-gray-500 font-medium animate-pulse">
          Please wait...
        </p>
      </div>
    </div>
  );
}

// ===== Notification Toast =====
function NotificationToast() {
  const { notification, dismissNotification } = useUI();

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -60, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -60, x: '-50%' }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed top-24 left-1/2 z-[100] max-w-sm w-full mx-4"
        >
          <div
            className={`flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl border backdrop-blur-xl ${notification.type === 'success'
                ? 'bg-white/95 border-[#16A34A]/20 shadow-[#16A34A]/10'
                : notification.type === 'error'
                  ? 'bg-white/95 border-red-200 shadow-red-500/10'
                  : 'bg-white/95 border-gray-200'
              }`}
          >
            {notification.type === 'success' ? (
              <div className="w-8 h-8 bg-[#16A34A]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-[#16A34A]" />
              </div>
            ) : (
              <div className="w-8 h-8 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
            )}
            <p className="text-sm font-medium text-gray-800 flex-1">
              {notification.message}
            </p>
            <button
              onClick={dismissNotification}
              className="p-1 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ===== Scroll to Top on Route Change =====
function ScrollToTop() {
  const location = useLocation();

  // Scroll to top on path change
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return null;
}

// ===== Main App Component =====
function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#fafbfc]">
      {/* ===== Global Components ===== */}
      <Navbar />
      <CartDrawer />
      <SearchBar />
      <ProductModal />
      <NotificationToast />
      <ScrollToTop />

      {/* ===== Page Content ===== */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageLoader />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />

              {/* 404 Page */}
              <Route
                path="*"
                element={
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
                  >
                    <motion.h1
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      className="text-8xl font-extrabold text-gradient mb-4"
                    >
                      404
                    </motion.h1>
                    <h2 className="text-2xl font-bold text-[#0B3C5D] mb-2">
                      Page not found
                    </h2>
                    <p className="text-gray-500 mb-8 max-w-sm">
                      The page you are looking for does not exist. Please go
                      back to the home page.
                    </p>
                    <a
                      href="/"
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      Go Home
                    </a>
                  </motion.div>
                }
              />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

export default App;
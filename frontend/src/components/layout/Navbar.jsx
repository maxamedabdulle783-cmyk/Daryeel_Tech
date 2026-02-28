import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {ShoppingCart,Search, Menu, X, Home, Store, Info, Phone, Cpu, ChevronRight,
} from 'lucide-react';
import { useUI } from '../../context/UIContext.jsx';
import { selectCartTotalQuantity } from '../../store/slices/cartSlice.js';

const navLinks = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/shop', label: 'Shop', icon: Store },
  { path: '/about', label: 'About Us', icon: Info },
  { path: '/contact', label: 'Contact Us', icon: Phone },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const {
    openCart,
    openSearch,
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
  } = useUI();
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname, closeMobileMenu]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-white/80 backdrop-blur-2xl shadow-lg shadow-[#0B3C5D]/5 border-b border-white/30'
          : 'bg-white/50 backdrop-blur-xl  '
          }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* ===== Logo ===== */}
            <Link to="/" className="flex items-center gap-2.5 group">
              {/* <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.7 }}
                className="w-10 h-10 bg-gradient-to-br from-[#0B3C5D] to-[#16A34A] rounded-2xl flex items-center justify-center shadow-md"
              >
                <Cpu className="w-5 h-5 text-white" />
              </motion.div> */}
              <div className="leading-tight">
                {/* <h1 className="text-lg font-extrabold text-[#0B3C5D] group-hover:text-[#16A34A] transition-colors duration-300">
                  Daryeel</h1>
                <p className="text-[9px] font-bold text-[#16A34A] tracking-[0.25em] uppercase -mt-0.5">
                  Tech Store</p> */}
                  <img src="/src/assets/Daryeel.png" alt="Daryeel Tech Logo" className="h-30 w-30 " />
              </div>
            </Link>

            {/* ===== Desktop Navigation ===== */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="relative px-5 py-2.5 group"
                  >
                    <span
                      className={`text-sm font-medium transition-colors duration-300 ${isActive
                        ? 'text-[#16A34A]'
                        : 'text-gray-600 group-hover:text-[#0B3C5D]'
                        }`}
                    >
                      {link.label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-3 right-3 h-[3px] bg-gradient-to-r from-[#0B3C5D] to-[#16A34A] rounded-full"
                        transition={{
                          type: 'spring',
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* ===== Right Actions ===== */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={openSearch}
                className="p-2.5 rounded-2xl bg-gray-50 hover:bg-[#0B3C5D]/5 transition-colors duration-300"
                aria-label="Search"
              >
                <Search className="w-5 h-5 text-gray-500" />
              </motion.button>

              {/* Cart */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={openCart}
                className="relative p-2.5 rounded-2xl bg-gray-50 hover:bg-[#16A34A]/5 transition-colors duration-300"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5 text-gray-500" />
                <AnimatePresence>
                  {totalQuantity > 0 && (
                    <motion.span
                      key="cart-badge"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                      className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-[#16A34A] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm"
                    >
                      {totalQuantity > 99 ? '99+' : totalQuantity}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={toggleMobileMenu}
                className="lg:hidden p-2.5 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
                aria-label="Menu"
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-5 h-5 text-gray-600" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-5 h-5 text-gray-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* ===== Mobile Menu ===== */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden border-t border-gray-100/50 bg-white/95 backdrop-blur-2xl"
            >
              <div className="container-custom py-4 space-y-1">
                {navLinks.map((link, index) => {
                  const Icon = link.icon;
                  const isActive = location.pathname === link.path;

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <Link
                        to={link.path}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 ${isActive
                          ? 'bg-gradient-to-r from-[#0B3C5D]/10 to-[#16A34A]/5 text-[#0B3C5D]'
                          : 'text-gray-600 hover:bg-gray-50'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center ${isActive
                              ? 'bg-[#0B3C5D] text-white'
                              : 'bg-gray-100 text-gray-500'
                              }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="font-medium text-sm">
                            {link.label}
                          </span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 ${isActive ? 'text-[#16A34A]' : 'text-gray-300'
                            }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Navbar Spacer */}
      <div className="h-16 lg:h-20" />
    </>
  );
}

export default Navbar;
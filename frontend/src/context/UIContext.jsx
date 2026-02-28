import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const UIContext = createContext(undefined);

export function UIProvider({ children }) {
  // ===== Cart Drawer State =====
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ===== Search State =====
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // ===== Mobile Menu State =====
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ===== Active Category State =====
  const [activeCategory, setActiveCategory] = useState('All');

  // ===== Product Modal State =====
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // ===== Notification State =====
  const [notification, setNotification] = useState(null);

  // ===== Cart Drawer Actions =====
  const openCart = useCallback(() => {
    setIsCartOpen(true);
    setIsMobileMenuOpen(false);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const toggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev);
  }, []);

  // ===== Search Actions =====
  const openSearch = useCallback(() => {
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  const toggleSearch = useCallback(() => {
    setIsSearchOpen((prev) => !prev);
  }, []);

  // ===== Mobile Menu Actions =====
  const openMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  // ===== Product Modal Actions =====
  const openProductModal = useCallback((product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  }, []);

  const closeProductModal = useCallback(() => {
    setIsProductModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 350);
  }, []);

  // ===== Notification Actions =====
  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type, id: Date.now() });
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  }, []);

  const dismissNotification = useCallback(() => {
    setNotification(null);
  }, []);

  // ===== Context Value =====
  const value = useMemo(
    () => ({
      // Cart
      isCartOpen,
      openCart,
      closeCart,
      toggleCart,
      // Search
      isSearchOpen,
      openSearch,
      closeSearch,
      toggleSearch,
      // Mobile Menu
      isMobileMenuOpen,
      openMobileMenu,
      closeMobileMenu,
      toggleMobileMenu,
      // Category
      activeCategory,
      setActiveCategory,
      // Product Modal
      selectedProduct,
      isProductModalOpen,
      openProductModal,
      closeProductModal,
      // Notification
      notification,
      showNotification,
      dismissNotification,
    }),
    [
      isCartOpen, openCart, closeCart, toggleCart,
      isSearchOpen, openSearch, closeSearch, toggleSearch,
      isMobileMenuOpen, openMobileMenu, closeMobileMenu, toggleMobileMenu,
      activeCategory,
      selectedProduct, isProductModalOpen, openProductModal, closeProductModal,
      notification, showNotification, dismissNotification,
    ]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
}

export default UIContext;
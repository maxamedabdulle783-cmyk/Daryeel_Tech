import { useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingCart,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Check,
  Heart,
  Share2,
  MessageCircle,
} from 'lucide-react';
import { useUI } from '../../context/UIContext.jsx';
import { addToCart } from '../../store/slices/cartSlice.js';
import Button from './Button.jsx';

function ProductModal() {
  const {
    isProductModalOpen,
    selectedProduct,
    closeProductModal,
    showNotification,
    openCart,
  } = useUI();
  const dispatch = useDispatch();

  if (!selectedProduct) return null;

  const handleAddToCart = () => {
    dispatch(addToCart(selectedProduct));
    showNotification(`✅ ${selectedProduct.name} added to cart!`);
    closeProductModal();
    setTimeout(() => openCart(), 400);
  };

  const handleWhatsAppInquiry = () => {
    const message = encodeURIComponent(
      `Hello! I would like to know more about this product:\n\n*${selectedProduct.name}*\nPrice: $${selectedProduct.price}\n\nThank you!`
    );
    window.open(`https://wa.me/252612345678?text=${message}`, '_blank');
  };

  const discount = selectedProduct.originalPrice
    ? Math.round(
      ((selectedProduct.originalPrice - selectedProduct.price) /
        selectedProduct.originalPrice) *
      100
    )
    : 0;

  return (
    <AnimatePresence>
      {isProductModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProductModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-3xl sm:max-h-[90vh] bg-white rounded-3xl shadow-2xl z-[90] overflow-hidden flex flex-col"
          >
            {/* Close */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={closeProductModal}
              className="absolute top-4 right-4 z-20 p-2.5 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>

            <div className="flex flex-col sm:flex-row overflow-y-auto flex-1">
              {/* ===== Left - Image ===== */}
              <div className="sm:w-1/2 relative bg-gray-50 flex-shrink-0">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-64 sm:h-full object-cover"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {selectedProduct.badge && (
                    <span className="px-3 py-1 text-xs font-bold bg-[#16A34A] text-white rounded-lg shadow-md">
                      {selectedProduct.badge}
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="px-3 py-1 text-xs font-bold bg-red-500 text-white rounded-lg shadow-md">
                      -{discount}% OFF
                    </span>
                  )}
                </div>

                {/* Share & Favorite */}
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button className="p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-md hover:bg-red-50 transition-colors">
                    <Heart className="w-4 h-4 text-gray-500 hover:text-red-500" />
                  </button>
                  <button className="p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-md hover:bg-blue-50 transition-colors">
                    <Share2 className="w-4 h-4 text-gray-500 hover:text-blue-500" />
                  </button>
                </div>
              </div>

              {/* ===== Right - Details ===== */}
              <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col">
                {/* Category */}
                <span className="text-xs uppercase tracking-widest text-[#16A34A] font-bold mb-2">
                  {selectedProduct.category}
                </span>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D] mb-3 leading-tight">
                  {selectedProduct.name}
                </h2>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(selectedProduct.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-gray-200 text-gray-200'
                          }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 font-medium">
                    {selectedProduct.rating}
                  </span>
                  <span className="text-xs text-gray-400">
                    ({selectedProduct.reviews} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-3xl font-extrabold text-[#0B3C5D]">
                    ${selectedProduct.price}
                  </span>
                  {selectedProduct.originalPrice && (
                    <span className="text-lg text-gray-400 line-through font-medium">
                      ${selectedProduct.originalPrice}
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="px-2 py-1 text-xs font-bold text-red-500 bg-red-50 rounded-lg">
                      {discount}% OFF
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed mb-5">
                  {selectedProduct.description}
                </p>

                {/* Features */}
                {selectedProduct.features && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {selectedProduct.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 text-[11px] font-semibold bg-[#0B3C5D]/5 text-[#0B3C5D] rounded-lg"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                )}

                {/* Stock Status */}
                {selectedProduct.inStock && (
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-5 h-5 bg-[#16A34A] rounded-full flex items-center justify-center shadow-sm shadow-[#16A34A]/30">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-[#16A34A]">
                      Available - Ready to ship
                    </span>
                  </div>
                )}

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {[
                    { icon: Truck, text: 'Free shipping', sub: 'USA' },
                    { icon: Shield, text: 'Warranty', sub: '1 Year' },
                    { icon: RotateCcw, text: 'Returns', sub: '30 Days' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-2xl"
                    >
                      <item.icon className="w-5 h-5 text-[#0B3C5D] mb-1.5" />
                      <span className="text-[10px] font-semibold text-gray-700">
                        {item.text}
                      </span>
                      <span className="text-[9px] text-gray-400">
                        {item.sub}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-auto space-y-3">
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    leftIcon={ShoppingCart}
                    onClick={handleAddToCart}
                    className="bg-gradient-to-r from-[#0B3C5D] to-[#16A34A] shadow-xl"
                  >
                    Add to cart - ${selectedProduct.price}
                  </Button>

                  <Button
                    variant="whatsapp"
                    size="md"
                    fullWidth
                    leftIcon={MessageCircle}
                    onClick={handleWhatsAppInquiry}
                  >
                    Inquire via WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default ProductModal;
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  Package,
} from 'lucide-react';
import { useUI } from '../../context/UIContext.jsx';
import {
  selectCartItems,
  selectCartTotalAmount,
  selectCartTotalQuantity,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} from '../../store/slices/cartSlice.js';
import Button from '../ui/Button.jsx';

function CartDrawer() {
  const { isCartOpen, closeCart } = useUI();
  const items = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotalAmount);
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const dispatch = useDispatch();

  // ===== WhatsApp Checkout Handler =====
  const handleWhatsAppCheckout = () => {
    const phoneNumber = '252612345678';

    let message = `🛒 *NEW ORDER - Daryeel Tech*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

    items.forEach((item, index) => {
      message += `*${index + 1}. ${item.name}*\n`;
      message += `   📦 Quantity: ${item.quantity}\n`;
      message += `   💲 Price: $${item.price.toFixed(2)} × ${item.quantity} = *$${(
        item.price * item.quantity
      ).toFixed(2)}*\n\n`;
    });

    message += `━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `📦 Total Items: ${totalQuantity}\n`;
    message += `🚚 Shipping: Free\n`;
    message += `💰 *TOTAL: $${totalAmount.toFixed(2)}*\n\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `📍 Your Address: _______________\n`;
    message += `📱 Your Phone: _______________\n\n`;
    message += `Please confirm this order ✅\nThank you! 🙏`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* ===== Backdrop ===== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />

          {/* ===== Drawer Panel ===== */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-white shadow-2xl z-[70] flex flex-col"
          >
            {/* ===== Header ===== */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <motion.div
                  initial={{ rotate: -20 }}
                  animate={{ rotate: 0 }}
                  className="w-11 h-11 bg-gradient-to-br from-[#0B3C5D]/10 to-[#16A34A]/10 rounded-2xl flex items-center justify-center"
                >
                  <ShoppingBag className="w-5 h-5 text-[#0B3C5D]" />
                </motion.div>
                <div>
                  <h2 className="text-lg font-bold text-[#0B3C5D]">
                    Your Cart
                  </h2>
                  <p className="text-xs text-gray-400 font-medium">
                    {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeCart}
                className="p-2.5 rounded-2xl bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* ===== Cart Items ===== */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  // Empty State
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full px-6 text-center"
                  >
                    <motion.div
                      animate={{ y: [-5, 5, -5] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-28 h-28 bg-gray-50 rounded-full flex items-center justify-center mb-6"
                    >
                      <Package className="w-14 h-14 text-gray-200" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Your cart is empty
                    </h3>
                    <p className="text-sm text-gray-400 mb-8 max-w-xs">
                      There are currently no items in your cart. Shop around and find products you love.
                    </p>
                    <Button
                      variant="primary"
                      onClick={closeCart}
                      rightIcon={ArrowRight}
                    >
                      Go to Shop
                    </Button>
                  </motion.div>
                ) : (
                  // Cart Items List
                  <div className="p-4 space-y-3">
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{
                          opacity: 0,
                          x: -60,
                          height: 0,
                          marginBottom: 0,
                          padding: 0,
                        }}
                        transition={{ duration: 0.35 }}
                        className="flex gap-4 bg-gray-50/80 rounded-2xl p-3 group"
                      >
                        {/* Item Image */}
                        <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-xl">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Item Details */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <h4 className="text-sm font-semibold text-gray-800 truncate pr-2">
                              {item.name}
                            </h4>
                            <p className="text-[11px] text-gray-400 mt-0.5">
                              {item.category}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-0 bg-white rounded-xl border border-gray-200 overflow-hidden">
                              <motion.button
                                whileTap={{ scale: 0.85 }}
                                onClick={() =>
                                  dispatch(decrementQuantity(item.id))
                                }
                                className="px-2.5 py-1.5 hover:bg-gray-50 text-gray-500 hover:text-[#0B3C5D] transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </motion.button>
                              <span className="px-3 py-1.5 text-xs font-bold text-gray-800 min-w-[32px] text-center border-x border-gray-200">
                                {item.quantity}
                              </span>
                              <motion.button
                                whileTap={{ scale: 0.85 }}
                                onClick={() =>
                                  dispatch(incrementQuantity(item.id))
                                }
                                className="px-2.5 py-1.5 hover:bg-gray-50 text-gray-500 hover:text-[#16A34A] transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </motion.button>
                            </div>

                            {/* Price & Delete */}
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-bold text-[#0B3C5D]">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                              <motion.button
                                whileHover={{ scale: 1.15 }}
                                whileTap={{ scale: 0.85 }}
                                onClick={() =>
                                  dispatch(removeFromCart(item.id))
                                }
                                className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* ===== Footer / Checkout ===== */}
            <AnimatePresence>
              {items.length > 0 && (
                <motion.div
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 100, opacity: 0 }}
                  transition={{ type: 'spring', damping: 25 }}
                  className="border-t border-gray-100 bg-white px-6 py-5 space-y-4"
                >
                  {/* Summary */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Subtotal</span>
                      <span className="font-medium text-gray-700">
                        ${totalAmount.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Shipping</span>
                      <span className="font-medium text-[#16A34A]">
                        Free ✨
                      </span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-gray-800">
                        Total Amount
                      </span>
                      <span className="text-2xl font-extrabold text-[#0B3C5D]">
                        ${totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* WhatsApp Checkout */}
                  <Button
                    variant="whatsapp"
                    size="lg"
                    fullWidth
                    leftIcon={MessageCircle}
                    rightIcon={ArrowRight}
                    onClick={handleWhatsAppCheckout}
                  >
                    Checkout via WhatsApp
                  </Button>

                  {/* Clear Cart */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => dispatch(clearCart())}
                    className="w-full py-2 text-xs font-medium text-gray-400 hover:text-red-500 transition-colors text-center"
                  >
                    🗑️ Clear entire cart
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
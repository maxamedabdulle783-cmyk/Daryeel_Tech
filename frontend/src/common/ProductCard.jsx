import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Star, Heart, Sparkles } from 'lucide-react';
import { addToCart } from "../store/slices/cartSlice.js";
import { useUI } from "../context/UIContext.jsx";

function ProductCard({ product, index = 0 }) {
  const dispatch = useDispatch();
  const { openProductModal, showNotification, openCart } = useUI();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    showNotification(`✅ ${product.name} added to cart!`);
  };

  const discount = product.originalPrice
    ? Math.round(
      ((product.originalPrice - product.price) / product.originalPrice) * 100
    )
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-[#0B3C5D]/10 transition-all duration-500 border border-gray-100/80"
    >
      {/* ===== Image Container ===== */}
      <div
        className="relative overflow-hidden aspect-square cursor-pointer bg-gray-50"
        onClick={() => openProductModal(product)}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* ===== Badges ===== */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: index * 0.06 + 0.3 }}
              className={`inline - flex items - center gap - 1 px - 2.5 py - 1 text - [10px] font - bold uppercase rounded - lg shadow - sm ${product.badge === 'Cusub'
                ? 'bg-[#16A34A] text-white'
                : product.badge === 'Caan'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                  : product.badge === 'Pro'
                    ? 'bg-gradient-to-r from-[#0B3C5D] to-blue-600 text-white'
                    : product.badge === 'Cajiib'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-red-500 text-white'
                } `}
            >
              <Sparkles className="w-3 h-3" />
              {product.badge}
            </motion.span>
          )}
          {discount > 0 && (
            <span className="inline-flex px-2.5 py-1 text-[10px] font-bold bg-red-500 text-white rounded-lg shadow-sm">
              -{discount}%
            </span>
          )}
        </div>

        {/* ===== Quick Action Buttons ===== */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.stopPropagation();
              openProductModal(product);
            }}
            className="p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-lg opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hover:bg-white"
          >
            <Eye className="w-4 h-4 text-[#0B3C5D]" />
          </motion.button>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => e.stopPropagation()}
            className="p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-lg opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-75 hover:bg-red-50"
          >
            <Heart className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
          </motion.button>
        </div>

        {/* ===== Bottom Add to Cart (Desktop) ===== */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out z-10">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAddToCart}
            className="w-full py-3.5 bg-[#0B3C5D]/95 backdrop-blur-sm text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#0B3C5D] transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </motion.button>
        </div>
      </div>

      {/* ===== Product Info ===== */}
      <div className="p-4">
        {/* Category */}
        <p className="text-[10px] uppercase tracking-widest text-[#16A34A] font-bold mb-1.5">
          {product.category}
        </p>

        {/* Name */}
        <h3
          className="text-sm font-bold text-gray-800 truncate group-hover:text-[#0B3C5D] transition-colors duration-300 cursor-pointer"
          onClick={() => openProductModal(product)}
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w - 3 h - 3 ${i < Math.floor(product.rating)
                  ? 'fill-amber-400 text-amber-400'
                  : i < product.rating
                    ? 'fill-amber-400/50 text-amber-400'
                    : 'fill-gray-200 text-gray-200'
                  } `}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-400 font-medium">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-lg font-extrabold text-[#0B3C5D]">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through font-medium">
              ${product.originalPrice}
            </span>
          )}
          {discount > 0 && (
            <span className="text-[10px] font-bold text-[#16A34A] bg-[#16A34A]/10 px-1.5 py-0.5 rounded">
              -{discount}%
            </span>
          )}
        </div>

        {/* Mobile Add to Cart */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className="lg:hidden w-full mt-3 py-2.5 bg-gradient-to-r from-[#0B3C5D] to-[#0B3C5D]/90 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
}

export default ProductCard;
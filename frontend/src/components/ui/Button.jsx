import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const variants = {
  primary:
    'bg-[#0B3C5D] text-white hover:bg-[#0B3C5D]/90 shadow-lg shadow-[#0B3C5D]/20',
  success:
    'bg-[#16A34A] text-white hover:bg-[#16A34A]/90 shadow-lg shadow-[#16A34A]/20',
  outline:
    'border-2 border-[#0B3C5D] text-[#0B3C5D] hover:bg-[#0B3C5D] hover:text-white',
  outlineLight:
    'border-2 border-white/30 text-white hover:bg-white/10',
  ghost:
    'text-gray-600 hover:bg-gray-100 hover:text-[#0B3C5D]',
  danger:
    'bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20',
  whatsapp:
    'bg-[#25D366] text-white hover:bg-[#20BD5A] shadow-lg shadow-[#25D366]/30',
};

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
  xl: 'px-10 py-5 text-lg',
  icon: 'p-2.5',
};

const Button = forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled = false,
      fullWidth = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      className = '',
      onClick,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'inline-flex items-center justify-center gap-2 font-semibold rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0B3C5D]/30 disabled:opacity-50 disabled:cursor-not-allowed';

    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={onClick}
        disabled={disabled || isLoading}
        whileHover={!disabled && !isLoading ? { scale: 1.02, y: -2 } : {}}
        whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
        className={`
          ${baseClasses}
          ${variants[variant]}
          ${sizes[size]}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Please wait...</span>
          </>
        ) : (
          <>
            {LeftIcon && <LeftIcon className="w-4 h-4" />}
            {children}
            {RightIcon && <RightIcon className="w-4 h-4" />}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
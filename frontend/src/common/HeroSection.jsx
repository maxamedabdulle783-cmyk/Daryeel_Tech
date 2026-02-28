import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {ArrowRight,Zap,Shield,Truck,Star,Users,Package,
} from 'lucide-react';
import Button from "../components/ui/Button.jsx";

const stats = [
  { icon: Package, value: '500+', label: 'Badeecad' },
  { icon: Users, value: '2K+', label: 'Macmiil' },
  { icon: Star, value: '4.9', label: 'Rating' },
];

const features = [
  { icon: Truck, text: 'Gaadiid bilaash' },
  { icon: Shield, text: 'Damaanad buuxa' },
  { icon: Zap, text: 'Adeeg degdeg ah' },
];

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3C5D] via-[#0B3C5D] to-[#0d4a72] min-h-[90vh] flex items-center">
      {/* ===== Animated Backgrounds ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#16A34A]/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-[#16A34A]/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white rounded-full blur-3xl"
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative container-custom py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ===== Left - Text Content ===== */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#16A34A]/15 rounded-full border border-[#16A34A]/25 mb-6"
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <Zap className="w-4 h-4 text-[#16A34A]" />
              </motion.div>
              <span className="text-sm text-[#16A34A] font-semibold">
                Teknoolajiyada ugu cusub 2024
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-6"
            >
              Ku soo dhawoow{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#16A34A] via-emerald-400 to-[#16A34A]">
                Daryeel Tech
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base sm:text-lg text-gray-300/90 mb-8 max-w-lg leading-relaxed"
            >
              Waxaan ku siinaa alaabta teknoolajiyada ugu casriga badan,
              qiimo jaban, iyo adeeg heer sare ah. Waxa aanu u adeegnaa
              macaamiisha reer Soomaaliya adduunka oo dhan.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Link to="/shop">
                <Button variant="success" size="lg" rightIcon={ArrowRight}>
                  Dukaanka booqo
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outlineLight" size="lg">
                  Wax badan ka ogow
                </Button>
              </Link>
            </motion.div>

            {/* Trust Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-5"
            >
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-center gap-2.5"
                >
                  <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/5">
                    <feature.icon className="w-4 h-4 text-[#16A34A]" />
                  </div>
                  <span className="text-sm text-gray-300 font-medium">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ===== Right - Hero Visual ===== */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="hidden lg:block relative"
          >
            <motion.div
              animate={{ y: [-12, 12, -12] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Main Image */}
              <div className="relative w-full max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-[#16A34A]/20 to-transparent rounded-3xl" />
                <img
                  src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&h=600&fit=crop&q=80"
                  alt="Daryeel Tech Devices"
                  className="w-full aspect-square object-cover rounded-3xl shadow-2xl shadow-black/30"
                />

                {/* Decorative Ring */}
                <div className="absolute -inset-4 border-2 border-white/10 rounded-[2rem] pointer-events-none" />
              </div>

              {/* Floating Card 1 */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -left-8 top-1/4 bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-xl shadow-black/10 border border-white/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-[#16A34A]/10 rounded-xl flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[#16A34A]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      100% Asal ah
                    </p>
                    <p className="text-[10px] text-gray-500">
                      Damaanad buuxa
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card 2 */}
              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -right-6 bottom-1/3 bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-xl shadow-black/10 border border-white/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      4.9 / 5.0
                    </p>
                    <p className="text-[10px] text-gray-500">
                      2,000+ Review
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex justify-center gap-8 mt-8"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  className="text-center"
                >
                  <p className="text-2xl font-extrabold text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
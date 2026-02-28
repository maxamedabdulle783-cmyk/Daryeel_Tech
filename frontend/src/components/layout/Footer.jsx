import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Cpu,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Send,
  Heart,
  ArrowUpRight,
} from 'lucide-react';

const footerLinks = {
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
  ],
  categories: [
    { label: 'Phones', path: '/shop' },
    { label: 'Computers', path: '/shop' },
    { label: 'Tablets', path: '/shop' },
    { label: 'Accessories', path: '/shop' },
    { label: 'Watches', path: '/shop' },
    { label: 'Gaming', path: '/shop' },
  ],
  socials: [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'Youtube' },
  ],
};

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B3C5D] text-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#16A34A]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#16A34A]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      {/* Main Footer */}
      <div className="relative container-custom pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* ===== Brand Column ===== */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-11 h-11 bg-[#16A34A] rounded-2xl flex items-center justify-center shadow-lg shadow-[#16A34A]/30">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">Daryeel Tech</h3>
                <p className="text-[9px] font-semibold text-[#16A34A] tracking-[0.2em] uppercase">
                  Tech Store
                </p>
              </div>
            </Link>
            <p className="text-sm text-gray-300/80 leading-relaxed mb-6 max-w-xs">
              We are a technology company serving the Somali community.
              We offer the latest products, reasonable prices, and excellent service.
            </p>
            <div className="flex gap-3">
              {footerLinks.socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#16A34A] transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* ===== Quick Links ===== */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#16A34A] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.path + link.label}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-gray-300/80 hover:text-white transition-colors duration-300"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[#16A34A]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Categories ===== */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#16A34A] mb-5">
              Categories
            </h4>
            <ul className="space-y-3">
              {footerLinks.categories.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-gray-300/80 hover:text-white transition-colors duration-300"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[#16A34A]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Contact & Newsletter ===== */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#16A34A] mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3.5 mb-6">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#16A34A] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-300/80">
                  Mogadishu, Hodan District, Somalia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#16A34A] flex-shrink-0" />
                <a
                  href="tel:+252612345678"
                  className="text-sm text-gray-300/80 hover:text-white transition-colors"
                >
                  +252 61 234 5678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#16A34A] flex-shrink-0" />
                <a
                  href="mailto:info@daryeeltech.so"
                  className="text-sm text-gray-300/80 hover:text-white transition-colors"
                >
                  info@daryeeltech.so
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <div>
              <p className="text-xs text-gray-400 mb-3 font-medium">
                Subscribe to our newsletter 📬
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  className="flex-1 px-4 py-3 bg-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#16A34A]/40 border border-white/10 placeholder:text-gray-500 transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-[#16A34A] rounded-xl hover:bg-[#16A34A]/90 transition-colors shadow-lg shadow-[#16A34A]/20"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Bottom Bar ===== */}
        <div className="mt-14 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-400 flex items-center gap-1.5">
              © {currentYear} Daryeel Tech. All rights reserved.
              Made by{' '}
              <Heart className="w-3 h-3 text-red-400 inline fill-red-400" />{' '}
              <span className="text-[#16A34A] font-semibold">
                Daryeel Team
              </span>
            </p>
            <div className="flex items-center gap-6 text-xs text-gray-400">
              <a
                href="#"
                className="hover:text-[#16A34A] transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="hover:text-[#16A34A] transition-colors"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
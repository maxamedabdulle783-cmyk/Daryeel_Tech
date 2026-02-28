import axios from 'axios';

// ===== Axios Instance =====
const apiClient = axios.create({
  baseURL: 'https://api.daryeeltech.so/v1',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ===== Request Interceptor =====
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if exists
    const token = localStorage.getItem('daryeel_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ===== Response Interceptor =====
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || 'An error occurred';
    console.error('API Error:', message);
    return Promise.reject(error);
  }
);

// ===== Mock Product Data =====
const mockProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    price: 1299,
    originalPrice: 1499,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=600&fit=crop&q=80',
    category: 'Phones',
    description:
      'Apple iPhone 15 Pro Max is the most advanced phone. It features a Titanium design, A17 Pro chip, excellent 48MP camera system, and all-day battery life.',
    rating: 4.9,
    reviews: 234,
    inStock: true,
    badge: 'New',
    features: ['A17 Pro Chip', '48MP Camera', 'Titanium Design', 'USB-C'],
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    price: 1199,
    originalPrice: 1399,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop&q=80',
    category: 'Phones',
    description:
      'Samsung Galaxy S24 Ultra, 512GB, Titanium frame, new Galaxy AI technology, and a 200MP camera for incredibly beautiful photos.',
    rating: 4.8,
    reviews: 189,
    inStock: true,
    badge: 'Amazing',
    features: ['Galaxy AI', '200MP Camera', 'S Pen', 'Titanium Frame'],
  },
  {
    id: 3,
    name: 'MacBook Pro 16" M3 Max',
    price: 2499,
    originalPrice: 2799,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop&q=80',
    category: 'Computers',
    description:
      'MacBook Pro 16-inch with M3 Max chip, 36GB RAM, 1TB SSD. Liquid Retina XDR display with beautiful colors. The most powerful computer from Apple.',
    rating: 4.9,
    reviews: 156,
    inStock: true,
    badge: 'Pro',
    features: ['M3 Max Chip', '36GB RAM', 'XDR Display', '22hr Battery'],
  },
  {
    id: 4,
    name: 'iPad Pro 12.9" M2',
    price: 1099,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=600&fit=crop&q=80',
    category: 'Tablets',
    description:
      'iPad Pro 12.9-inch with M2 chip, 256GB. Liquid Retina XDR display, Face ID, USB-C. Perfect for work and entertainment.',
    rating: 4.7,
    reviews: 98,
    inStock: true,
    badge: 'New',
    features: ['M2 Chip', 'XDR Display', 'Face ID', 'Apple Pencil'],
  },
  {
    id: 5,
    name: 'AirPods Pro 2nd Gen',
    price: 249,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&h=600&fit=crop&q=80',
    category: 'Accessories',
    description:
      'AirPods Pro 2nd Generation, excellent Active Noise Cancellation, USB-C, and new Adaptive Audio.',
    rating: 4.8,
    reviews: 312,
    inStock: true,
    badge: 'Popular',
    features: ['ANC', 'Adaptive Audio', 'USB-C', '6hr Battery'],
  },
  {
    id: 6,
    name: 'Sony WH-1000XM5',
    price: 349,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop&q=80',
    category: 'Accessories',
    description:
      'Sony WH-1000XM5, the best noise cancellation in the world, 30 hours battery life, and sweet-sounding Hi-Res Audio.',
    rating: 4.7,
    reviews: 267,
    inStock: true,
    badge: null,
    features: ['Best ANC', '30hr Battery', 'Hi-Res Audio', 'Multipoint'],
  },
  {
    id: 7,
    name: 'Dell XPS 15 OLED',
    price: 1799,
    originalPrice: 2099,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=600&fit=crop&q=80',
    category: 'Computers',
    description:
      'Dell XPS 15, Intel Core i9, 32GB RAM, 1TB SSD, OLED 3.5K InfinityEdge display. Beautifully light and simple design.',
    rating: 4.6,
    reviews: 143,
    inStock: true,
    badge: null,
    features: ['Core i9', '32GB RAM', 'OLED 3.5K', '1TB SSD'],
  },
  {
    id: 8,
    name: 'Apple Watch Ultra 2',
    price: 799,
    originalPrice: 899,
    image: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=600&h=600&fit=crop&q=80',
    category: 'Watches',
    description:
      'Apple Watch Ultra 2, Titanium case, 49mm. GPS + Cellular, new Action button. The most durable watch from Apple.',
    rating: 4.8,
    reviews: 176,
    inStock: true,
    badge: 'New',
    features: ['Titanium', 'GPS+Cellular', 'Action Button', 'Dive Ready'],
  },
  {
    id: 9,
    name: 'Samsung Galaxy Watch 6',
    price: 329,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop&q=80',
    category: 'Watches',
    description:
      'Samsung Galaxy Watch 6 Classic, 47mm, Rotating Bezel, Wear OS. It keeps track of your health.',
    rating: 4.5,
    reviews: 134,
    inStock: true,
    badge: null,
    features: ['Rotating Bezel', 'Wear OS', 'Health Monitor', 'BIA Sensor'],
  },
  {
    id: 10,
    name: 'PlayStation 5 Slim',
    price: 449,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=600&fit=crop&q=80',
    category: 'Gaming',
    description:
      'PlayStation 5 Slim, 1TB SSD, 4K Gaming, new DualSense Controller, and Ray Tracing technology.',
    rating: 4.9,
    reviews: 456,
    inStock: true,
    badge: 'Popular',
    features: ['4K Gaming', 'Ray Tracing', '1TB SSD', 'DualSense'],
  },
  {
    id: 11,
    name: 'Nintendo Switch OLED',
    price: 349,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&h=600&fit=crop&q=80',
    category: 'Gaming',
    description:
      'Nintendo Switch OLED Model, 7-inch OLED screen, 64GB storage, Enhanced audio, Wide adjustable stand.',
    rating: 4.7,
    reviews: 389,
    inStock: true,
    badge: null,
    features: ['OLED Screen', 'Portable', '64GB', 'Joy-Con'],
  },
  {
    id: 12,
    name: 'Samsung Galaxy Tab S9 Ultra',
    price: 849,
    originalPrice: 999,
    image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=600&fit=crop&q=80',
    category: 'Tablets',
    description:
      'Samsung Galaxy Tab S9 Ultra, 14.6" Dynamic AMOLED 2X display, Snapdragon 8 Gen 2, S Pen included.',
    rating: 4.6,
    reviews: 87,
    inStock: true,
    badge: 'New',
    features: ['14.6" AMOLED', 'S Pen', 'Snapdragon 8', 'Water Resistant'],
  },
  {
    id: 13,
    name: 'USB-C Hub 10-in-1',
    price: 59,
    originalPrice: 79,
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&h=600&fit=crop&q=80',
    category: 'Accessories',
    description:
      'USB-C Hub 10-in-1, HDMI 4K output, USB 3.0 ports, SD Card Reader, Ethernet, 100W PD Charging.',
    rating: 4.4,
    reviews: 213,
    inStock: true,
    badge: null,
    features: ['HDMI 4K', 'USB 3.0', 'SD Reader', '100W PD'],
  },
  {
    id: 14,
    name: 'Mechanical Gaming Keyboard',
    price: 129,
    originalPrice: 169,
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&h=600&fit=crop&q=80',
    category: 'Accessories',
    description:
      'Mechanical Gaming Keyboard, RGB Backlit, Cherry MX Blue switches, Aluminum frame, Hot-swappable keys.',
    rating: 4.6,
    reviews: 178,
    inStock: true,
    badge: null,
    features: ['Cherry MX', 'RGB', 'Hot-swap', 'Aluminum'],
  },
  {
    id: 15,
    name: 'MagSafe Wireless Charger',
    price: 39,
    originalPrice: 49,
    image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=600&h=600&fit=crop&q=80',
    category: 'Accessories',
    description:
      'MagSafe Wireless Charger, 15W Fast Charge, Compatible with iPhone 12-15 series. Extremely thin design.',
    rating: 4.3,
    reviews: 156,
    inStock: true,
    badge: 'Cheap',
    features: ['15W Fast', 'MagSafe', 'Slim Design', 'LED Indicator'],
  },
  {
    id: 16,
    name: 'Google Pixel 8 Pro',
    price: 999,
    originalPrice: 1099,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop&q=80',
    category: 'Phones',
    description:
      'Google Pixel 8 Pro, Tensor G3 chip, 12GB RAM, 256GB, 50MP camera, with 7 years of updates.',
    rating: 4.7,
    reviews: 145,
    inStock: true,
    badge: null,
    features: ['Tensor G3', '50MP Camera', '7yr Updates', 'AI Features'],
  },
];

// ===== Mock API Functions =====

/**
 * Fetch all products or by a specific category
 */
export const fetchProducts = async (category = null) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (category && category !== 'All') {
    return mockProducts.filter((product) => product.category === category);
  }

  return [...mockProducts];
};

/**
 * Fetch product by ID
 */
export const fetchProductById = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const product = mockProducts.find((p) => p.id === parseInt(id));
  return product || null;
};

/**
 * Search products
 */
export const searchProducts = async (query) => {
  await new Promise((resolve) => setTimeout(resolve, 400));

  if (!query || query.trim().length < 2) return [];

  const searchTerm = query.toLowerCase().trim();

  return mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
  );
};

/**
 * Get list of categories
 */
export const getCategories = () => [
  'All',
  'Phones',
  'Computers',
  'Tablets',
  'Accessories',
  'Watches',
  'Gaming',
];

/**
 * Submit contact form
 */
export const submitContactForm = async (formData) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulate success
  return {
    success: true,
    message: 'Your message has been sent! We will contact you soon.',
  };
};

export default apiClient;
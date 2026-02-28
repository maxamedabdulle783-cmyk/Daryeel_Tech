import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
  User,
  AtSign,
  FileText,
  AlertCircle,
} from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import { submitContactForm } from '../services/api.js';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Address',
    details: ['Hodan District', 'Mogadishu, Somalia'],
    color: 'from-[#0B3C5D] to-blue-600',
  },
  {
    icon: Phone,
    title: 'Phone',
    details: ['+252 61 234 5678', '+252 63 987 6543'],
    color: 'from-[#16A34A] to-emerald-500',
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['info@daryeeltech.so', 'support@daryeeltech.so'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Sat-Thu: 8:00 - 20:00', 'Friday: 14:00 - 20:00'],
    color: 'from-amber-500 to-orange-500',
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Enter your name';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (formData.phone && !/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Enter a subject';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Enter your message';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await submitContactForm(formData);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ===== Hero ===== */}
      <section className="bg-gradient-to-br from-[#0B3C5D] to-[#0d4a72] py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -bottom-32 -right-32 w-80 h-80 bg-[#16A34A] rounded-full blur-3xl"
          />
        </div>
        <div className="relative container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-300 max-w-lg mx-auto text-lg"
          >
            Questions, suggestions, or new orders - we are ready to assist you!
          </motion.p>
        </div>
      </section>

      {/* ===== Contact Cards ===== */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 -mt-16 relative z-10">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-500"
              >
                <div
                  className={`w-13 h-13 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg w-14 h-14`}
                >
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-[#0B3C5D] mb-2">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-sm text-gray-500">
                    {detail}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Form & Map ===== */}
      <section className="section-padding bg-gray-50/50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* ===== Contact Form ===== */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-extrabold text-[#0B3C5D] mb-2">
                  Send us a message
                </h2>
                <p className="text-sm text-gray-500 mb-8">
                  Fill out the form below, we will contact you within 24 hours.
                </p>

                {isSubmitted ? (
                  // Success State
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="w-20 h-20 bg-[#16A34A]/10 rounded-full flex items-center justify-center mb-6"
                    >
                      <CheckCircle className="w-10 h-10 text-[#16A34A]" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-[#0B3C5D] mb-2">
                      Thank you! 🎉
                    </h3>
                    <p className="text-gray-500 mb-6 max-w-sm">
                      Your message has been received. We will get back to you
                      as soon as possible.
                    </p>
                    <Button
                      variant="primary"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Send another message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                          <User className="w-4 h-4 text-gray-400" />
                          Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Cabdi Maxamed"
                          className={`w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 ${errors.name
                              ? 'border-red-300 focus:ring-red-500/20'
                              : 'border-gray-200 focus:ring-[#0B3C5D]/20 focus:border-[#0B3C5D]/30'
                            }`}
                        />
                        {errors.name && (
                          <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-1 text-xs text-red-500 mt-1.5"
                          >
                            <AlertCircle className="w-3 h-3" />
                            {errors.name}
                          </motion.p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                          <AtSign className="w-4 h-4 text-gray-400" />
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="cabdi@email.com"
                          className={`w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 ${errors.email
                              ? 'border-red-300 focus:ring-red-500/20'
                              : 'border-gray-200 focus:ring-[#0B3C5D]/20 focus:border-[#0B3C5D]/30'
                            }`}
                        />
                        {errors.email && (
                          <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-1 text-xs text-red-500 mt-1.5"
                          >
                            <AlertCircle className="w-3 h-3" />
                            {errors.email}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Phone */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+252 61 234 5678"
                          className={`w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 ${errors.phone
                              ? 'border-red-300 focus:ring-red-500/20'
                              : 'border-gray-200 focus:ring-[#0B3C5D]/20 focus:border-[#0B3C5D]/30'
                            }`}
                        />
                        {errors.phone && (
                          <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-1 text-xs text-red-500 mt-1.5"
                          >
                            <AlertCircle className="w-3 h-3" />
                            {errors.phone}
                          </motion.p>
                        )}
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                          <FileText className="w-4 h-4 text-gray-400" />
                          Subject *
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 appearance-none cursor-pointer ${errors.subject
                              ? 'border-red-300 focus:ring-red-500/20'
                              : 'border-gray-200 focus:ring-[#0B3C5D]/20 focus:border-[#0B3C5D]/30'
                            }`}
                        >
                          <option value="">Select a subject...</option>
                          <option value="General Question">General Question</option>
                          <option value="New Order">New Order</option>
                          <option value="Technical Support">Technical Support</option>
                          <option value="Complaint">Complaint</option>
                          <option value="Suggestion">Advice & Suggestions</option>
                          <option value="Job Opportunity">Job Opportunity</option>
                        </select>
                        {errors.subject && (
                          <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-1 text-xs text-red-500 mt-1.5"
                          >
                            <AlertCircle className="w-3 h-3" />
                            {errors.subject}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                        <MessageCircle className="w-4 h-4 text-gray-400" />
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Write your message here..."
                        className={`w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 resize-none ${errors.message
                            ? 'border-red-300 focus:ring-red-500/20'
                            : 'border-gray-200 focus:ring-[#0B3C5D]/20 focus:border-[#0B3C5D]/30'
                          }`}
                      />
                      {errors.message && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-1 text-xs text-red-500 mt-1.5"
                        >
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      isLoading={isSubmitting}
                      leftIcon={Send}
                    >
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* ===== Map & WhatsApp ===== */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Map */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-64 lg:h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.67!2d45.318!3d2.0469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMsKwMDInNDguOCJOIDQ1wrAxOScwNC44IkU!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Daryeel Tech Location"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-gradient-to-br from-[#25D366] to-[#20BD5A] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <MessageCircle className="w-12 h-12 mb-4" />
                  </motion.div>
                  <h3 className="text-xl font-extrabold mb-2">
                    Contact us via WhatsApp
                  </h3>
                  <p className="text-sm text-white/80 mb-6 leading-relaxed">
                    Get a quick response via WhatsApp. We are available 24 hours.
                  </p>
                  <a
                    href="https://wa.me/252612345678?text=Hello!%20I%20would%20like%20to%20ask%20a%20question."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary" size="lg" fullWidth className="bg-white text-[#25D366] hover:bg-white/90 shadow-xl">
                      Open WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              {/* FAQ Teaser */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-[#0B3C5D] mb-4">
                  Frequently Asked Questions
                </h3>
                {[
                  {
                    q: 'How can I buy products?',
                    a: 'Send us your order via WhatsApp or use the cart.',
                  },
                  {
                    q: 'Is shipping free?',
                    a: 'Yes, shipping is free within Mogadishu.',
                  },
                  {
                    q: 'Can I return an item?',
                    a: 'Yes, you can return items within 30 days.',
                  },
                ].map((faq, i) => (
                  <div key={i} className="py-3 border-b border-gray-100 last:border-0">
                    <p className="text-sm font-semibold text-gray-800">
                      {faq.q}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{faq.a}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default Contact;
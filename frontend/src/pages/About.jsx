import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Users,
  Award,
  Heart,
  Zap,
  Globe,
  Shield,
  Truck,
  Headphones,
  CheckCircle2,
} from 'lucide-react';

const teamMembers = [
  {
    name: 'Cabdi Maxamed',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
  },
  {
    name: 'Faadumo Cali',
    role: 'CTO - Technology',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
  },
  {
    name: 'Maxamuud Xasan',
    role: 'Sales Manager',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
  },
  {
    name: 'Hodan Yuusuf',
    role: 'Customer Service',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
  },
];

const values = [
  {
    icon: Heart,
    title: 'Honesty',
    description: 'We are true partners to our customers.',
    color: 'from-red-500 to-pink-500',
  },
  {
    icon: Zap,
    title: 'High Quality',
    description: 'We provide genuine and top quality products.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Globe,
    title: 'Global',
    description: 'We serve Somalis all over the world.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Customer information is protected.',
    color: 'from-[#16A34A] to-emerald-500',
  },
];

const milestones = [
  { year: '2020', title: 'Founded', desc: 'Daryeel Tech was founded in Mogadishu' },
  { year: '2021', title: '500+ Customers', desc: 'Reached 500 customers' },
  { year: '2022', title: 'Online Store', desc: 'Launched online store' },
  { year: '2023', title: '2,000+ Customers', desc: 'Reached around the world' },
  { year: '2024', title: 'Innovation', desc: 'AI and new services' },
];

function About() {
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
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-[#16A34A]/10 rounded-full blur-3xl"
          />
        </div>
        <div className="relative container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-300 max-w-lg mx-auto text-lg"
          >
            We are the leading technology company serving Somali people
          </motion.p>
        </div>
      </section>

      {/* ===== Mission & Vision ===== */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-500"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#0B3C5D] to-[#16A34A] rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-[#0B3C5D]/20">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B3C5D] mb-3">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We want to make it easier for Somali people to get modern technology.
                We aim to provide affordable prices, good service, and high quality
                products. Our customers deserve genuine products with warranties.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-500"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#16A34A] to-emerald-500 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-[#16A34A]/20">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B3C5D] mb-3">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We hope to be the largest technology company serving Somalia.
                We want Somalis to make their mark in the world of technology.
                We are leading innovation and digital transformation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== Our Values ===== */}
      <section className="section-padding bg-gray-50/80">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C5D] mb-3">
              Our Values
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              What we believe in and what guides our work
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500"
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}
                >
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-bold text-[#0B3C5D] mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Stats ===== */}
      <section className="py-16 bg-gradient-to-r from-[#0B3C5D] to-[#16A34A]">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '2,000+', label: 'Happy Customers' },
              { value: '500+', label: 'Products' },
              { value: '4.9/5', label: 'Rating' },
              { value: '24/7', label: 'Support' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-white/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Timeline ===== */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C5D] mb-3">
              Daryeel Tech Journey
            </h2>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0B3C5D] to-[#16A34A]" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={`relative flex items-center gap-6 mb-10 ${index % 2 === 0
                    ? 'sm:flex-row'
                    : 'sm:flex-row-reverse'
                  }`}
              >
                {/* Dot */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-4 h-4 bg-[#16A34A] rounded-full border-4 border-white shadow-lg z-10" />

                {/* Content */}
                <div
                  className={`ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] ${index % 2 === 0
                      ? 'sm:text-right sm:pr-10'
                      : 'sm:text-left sm:pl-10'
                    }`}
                >
                  <span className="text-sm font-extrabold text-[#16A34A]">
                    {milestone.year}
                  </span>
                  <h4 className="text-lg font-bold text-[#0B3C5D]">
                    {milestone.title}
                  </h4>
                  <p className="text-sm text-gray-500">{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Team ===== */}
      <section className="section-padding bg-gray-50/80">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C5D] mb-3">
              Our Team
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              The people working to get you the best service
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 text-center group"
              >
                <div className="overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-[#0B3C5D]">{member.name}</h4>
                  <p className="text-xs text-[#16A34A] font-medium mt-0.5">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Why Choose Us ===== */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C5D] mb-6">
                Why choose <br />
                <span className="text-[#16A34A]">Daryeel Tech?</span>
              </h2>
              <div className="space-y-4">
                {[
                  '100% genuine products with warranty',
                  'Reasonable and reliable prices',
                  'Free delivery in Mogadishu',
                  '24/7 customer service',
                  'Easy WhatsApp checkout',
                  '30-day returns',
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] flex-shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=500&fit=crop"
                alt="Our Office"
                className="w-full rounded-3xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default About;
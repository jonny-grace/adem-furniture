"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Sofa,
  PenTool,
  Palette,
  ArrowRight,
  Check,
  Sparkles,
  Star,
  Phone,
} from "lucide-react";
import Image from "next/image";

export default function Products() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [activeProduct, setActiveProduct] = useState(0);

  const products = [
    {
      id: 1,
      icon: Sofa,
      title: "Majlis Furniture",
      description:
        "Specialized Majlis seating designed for comfort and elegance",
      image: "/design-1.jpg",
      features: [
        "Traditional and modern Majlis seating sets",
        "Floor seating with cushions and backrests",
        "Elegant fabric and finishing options",
        "Designed for comfort, hospitality, and cultural spaces",
      ],
      gradient: "from-luxury-500 to-luxury-700",
      tag: "Most Popular",
    },
    {
      id: 2,
      icon: PenTool,
      title: "Custom Furniture Designs",
      description: "We create furniture tailored to your needs",
      image: "/design-2.jpg",
      features: [
        "Custom Majlis designs",
        "Personalized sizes, colors, and materials",
        "Unique styles based on customer preference",
        "Furniture designed to match your space perfectly",
      ],
      gradient: "from-blue-500 to-purple-600",
      tag: "Bespoke",
    },
    {
      id: 3,
      icon: Palette,
      title: "Special Design Solutions",
      description: "Exclusive furniture with unique style",
      image: "/slide-1.jpg",
      features: [
        "Creative and modern Majlis concepts",
        "Luxury finishes and detailing",
        "Combination of tradition and modern design",
        "High attention to detail and craftsmanship",
      ],
      gradient: "from-orange-500 to-red-600",
      tag: "Premium",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="products"
      className="relative py-6 md:py-4 overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />

      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(197, 165, 114, 0.3) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            {/* Left Side */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3"
              >
                <div className="h-px w-12 bg-gradient-to-r from-luxury-500 to-transparent" />
                <span className="text-sm font-bold text-luxury-700 uppercase tracking-wider">
                  Our Services
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                Products &{" "}
                <span className="bg-gradient-to-r from-luxury-600 via-luxury-500 to-luxury-600 bg-clip-text text-transparent">
                  Services
                </span>
              </motion.h2>
            </div>

            {/* Right Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4"
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                Discover our range of expertly crafted furniture solutions. Each
                piece is designed to bring{" "}
                <span className="font-bold text-luxury-700">
                  elegance and comfort
                </span>{" "}
                to your space.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full from-luxury-300 to-luxury-500 border-2 border-white flex items-center justify-center text-gray-700 text-xs font-bold"
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-600 font-semibold">
                  500+ Happy Customers
                </span>
              </div>
            </motion.div>
          </div>

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 h-px bg-gradient-to-r from-transparent via-luxury-400 to-transparent"
          />
        </motion.div>

        {/* Products Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-4 justify-center">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  onClick={() => setActiveProduct(index)}
                  className={`group relative px-8 py-4 rounded-full font-semibold transition-all duration-300 ${
                    activeProduct === index
                      ? "bg-gradient-gold from-luxury-500 to-luxury-600 text-white shadow-lg scale-105"
                      : "bg-white text-gray-700 border-2 border-gray-200 hover:border-luxury-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-5 h-5 ${
                        activeProduct === index
                          ? "text-white"
                          : "text-luxury-600"
                      }`}
                    />
                    <span>{product.title}</span>
                  </div>
                  {activeProduct === index && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-luxury-500 to-luxury-600 rounded-full -z-10"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Product Display */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Product Image */}
          <motion.div
            key={activeProduct}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-2xl">
              {/* Image Placeholder */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${products[activeProduct].gradient}`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl font-bold text-white/40 mb-4">
                      {products[activeProduct].title}
                    </div>
                    <div className="text-white/60 text-lg mb-2">
                      Product Showcase Image
                    </div>
                    <div className="text-sm text-white/50">
                      {products[activeProduct].image}
                    </div>
                  </div>
                </div>
              </div>

              <Image
                src={products[activeProduct].image}
                alt={products[activeProduct].title}
                fill
                className="object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Tag Badge */}
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-full shadow-xl">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-luxury-500 text-luxury-500" />
                  <span className="text-sm font-bold text-gray-900">
                    {products[activeProduct].tag}
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative Frame */}
            <div className="absolute -inset-4 border-2 border-luxury-300/30 rounded-3xl -z-10" />

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-luxury-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                  <Check className="w-6 h-6 text-white" strokeWidth={3} />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Quality</div>
                  <div className="text-sm font-bold text-gray-900">
                    Guaranteed
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            key={`details-${activeProduct}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 bg-luxury-100 px-4 py-2 rounded-full mb-4">
                <Sparkles className="w-4 h-4 text-luxury-700" />
                <span className="text-sm font-semibold text-luxury-700">
                  Premium Service
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {products[activeProduct].title}
              </h3>

              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {products[activeProduct].description}
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-luxury-600 rounded-full" />
                What's Included
              </h4>
              <ul className="space-y-3">
                {products[activeProduct].features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="mt-1 p-1.5 bg-luxury-100 rounded-lg group-hover:bg-luxury-200 transition-colors">
                      <Check
                        className="w-4 h-4 text-luxury-700"
                        strokeWidth={3}
                      />
                    </div>
                    <span className="flex-1 text-gray-800">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-3 bg-gradient-gold from-luxury-500 to-luxury-600 hover:from-luxury-600 hover:to-luxury-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:0913750500"
                className="inline-flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 border-2 border-gray-200 hover:border-luxury-400"
              >
                <Phone className="w-5 h-5" />
                <span>Call Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Award,
  Heart,
  Sparkles,
  Users,
  Crown,
  Shield,
  Gem,
  ArrowRight,
  CheckCircle,
  Star,
  Target,
} from "lucide-react";
import Image from "next/image";

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const features = [
    {
      icon: Crown,
      title: "Royal Designs",
      description:
        "Every piece crafted with regal elegance and distinctive character",
      color: "from-luxury-400 to-luxury-600",
      delay: 0.2,
    },
    {
      icon: Heart,
      title: "Comfort First",
      description: "Designed for ultimate relaxation and lasting comfort",
      color: "from-rose-400 to-rose-600",
      delay: 0.3,
    },
    {
      icon: Gem,
      title: "Premium Quality",
      description: "Finest materials ensuring durability and luxury",
      color: "from-blue-400 to-blue-600",
      delay: 0.4,
    },
    {
      icon: Shield,
      title: "Trusted Service",
      description: "Dedicated to exceeding your expectations every time",
      color: "from-green-400 to-green-600",
      delay: 0.5,
    },
  ];

  const milestones = [
    { value: "15+", label: "Years of Expertise", icon: "🏆" },
    { value: "500+", label: "Satisfied Clients", icon: "😊" },
    { value: "1000+", label: "Custom Pieces", icon: "🎨" },
    { value: "100%", label: "Quality Assured", icon: "✨" },
  ];

  const values = [
    { text: "Specialized Majlis seating designed for comfort and elegance" },
    {
      text: "Furniture crafted with precision and care using quality materials",
    },
    {
      text: "Designs that reflect tradition, luxury, and modern craftsmanship",
    },
    { text: "Perfect for homes, guest spaces, and cultural seating areas" },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-b from-white via-luxury-50/30 to-white"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-luxury-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-luxury-300/20 rounded-full blur-3xl" />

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
        {/* NEW Section Header Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Main Title */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3"
              >
                <div className="h-px w-12 bg-gradient-to-r from-luxury-500 to-transparent" />
                <span className="text-sm font-bold text-luxury-700 uppercase tracking-wider">
                  About Us
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                Adem Bilisuma
                <span className="block text-gradient-gold bg-clip-text mt-2">
                  Furniture
                </span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-4"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-luxury-500 text-luxury-500"
                    />
                  ))}
                </div>
                <span className="text-gray-600 font-semibold">
                  Trusted by 500+ Clients
                </span>
              </motion.div>
            </div>

            {/* Right Side - Description & Stats */}
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-gray-700 leading-relaxed"
              >
                Your trusted destination for{" "}
                <span className="font-bold text-luxury-700">
                  unique and high-quality
                </span>{" "}
                Majlis furniture. We blend traditional Ethiopian craftsmanship
                with contemporary design excellence.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="grid grid-cols-3 gap-6"
              >
                <div className="text-center p-4 bg-white rounded-xl shadow-md border border-luxury-100">
                  <div className="text-3xl font-bold text-luxury-600 mb-1">
                    15+
                  </div>
                  <div className="text-xs text-gray-600 font-semibold">
                    Years
                  </div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-md border border-luxury-100">
                  <div className="text-3xl font-bold text-luxury-600 mb-1">
                    500+
                  </div>
                  <div className="text-xs text-gray-600 font-semibold">
                    Clients
                  </div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-md border border-luxury-100">
                  <div className="text-3xl font-bold text-luxury-600 mb-1">
                    100%
                  </div>
                  <div className="text-xs text-gray-600 font-semibold">
                    Quality
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 h-px bg-gradient-to-r from-transparent via-luxury-400 to-transparent"
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center mb-20">
          {/* Left - Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about.jpg"
                  alt="Adem Bilisuma Furniture Workshop"
                  fill
                  className="object-cover"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border-2 border-luxury-300/30 rounded-3xl -z-10" />
              <div className="absolute -inset-2 border border-luxury-200/30 rounded-3xl -z-10" />

              {/* Floating Badge - Years */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-2xl border-4 border-luxury-100"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-xl flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-luxury-600">
                      15+
                    </div>
                    <div className="text-sm text-gray-700 font-semibold">
                      Years Legacy
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Small Image 1 */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1, type: "spring" }}
                className="absolute -top-8 -left-8 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
              >
                <Image
                  src="/images/detail-1.jpg"
                  alt="Detail"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Small Image 2 */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2, type: "spring" }}
                className="absolute top-1/2 -right-8 w-28 h-28 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
              >
                <Image
                  src="/images/detail-2.jpg"
                  alt="Detail"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-luxury-300/20 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-luxury-400/20 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Main Title */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-2 h-12 bg-gradient-to-b from-luxury-500 to-luxury-600 rounded-full" />
                Crafting Excellence Since Day One
              </h3>

              <div className="space-y-4 text-gray-800 leading-relaxed">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="mt-1 p-2 bg-luxury-100 rounded-lg group-hover:bg-luxury-200 transition-colors shadow-sm">
                      <CheckCircle className="w-5 h-5 text-luxury-700" />
                    </div>
                    <p className="flex-1 text-gray-800">{value.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Commitment Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="relative bg-gradient-to-br from-luxury-50 to-luxury-100/60 p-8 rounded-2xl border-2 border-luxury-200 overflow-hidden group hover:shadow-xl transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-300/30 rounded-full blur-3xl" />

              <div className="relative flex items-start gap-4">
                <div className="flex-1">
                  <h4 className="font-bold text-xl text-gray-900 mb-3">
                    Our Commitment
                  </h4>
                  <p className="text-gray-800 leading-relaxed">
                    At Adem Bilisuma Furniture, we are committed to delivering
                    products that showcase{" "}
                    <span className="font-bold text-luxury-700">
                      uniqueness, comfort, and Ethiopian-made quality
                    </span>
                    .
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 }}
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-3 bg-gradient-gold from-luxury-500 to-luxury-600 hover:from-luxury-600 hover:to-luxury-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <span>View Our Products</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: feature.delay }}
                className="group relative"
              >
                <div className="relative h-full bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-luxury-100 overflow-hidden">
                  {/* Hover Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />

                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-luxury-200/50 to-luxury-300/50 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                    <div
                      className={`relative w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-luxury-700 transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative Line */}
                  <div className="mt-6 h-1 w-12 bg-gradient-to-r from-luxury-400 to-transparent rounded-full group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Milestones Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative bg-gradient-to-br from-gray-900 via-luxury-900 to-gray-900 rounded-3xl p-12 md:p-16 overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c5a572' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-luxury-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-luxury-600/20 rounded-full blur-3xl" />

          {/* Content */}
          <div className="relative">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
                Our Journey in Numbers
              </h3>
              <p className="text-white text-lg drop-shadow-md">
                Milestones that define our excellence
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                  className="group text-center"
                >
                  <div className="mb-4">
                    <div className="text-5xl mb-3 group-hover:scale-110 transition-transform drop-shadow-lg">
                      {milestone.icon}
                    </div>
                    <div className="text-5xl md:text-6xl font-bold text-gradient-gold mb-2 group-hover:scale-110 transition-transform drop-shadow-2xl">
                      {milestone.value}
                    </div>
                    <div className="h-1 w-20 bg-gradient-to-r from-transparent via-gradient-gold to-transparent mx-auto mb-3" />
                  </div>
                  <div className="text-sm text-white uppercase tracking-wider font-semibold drop-shadow-lg">
                    {milestone.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

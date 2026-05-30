"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Check,
  Sparkles,
  Star,
  Shield,
  Award,
  Heart,
  Zap,
  Clock,
  Users,
  Target,
  TrendingUp,
  Gift,
} from "lucide-react";

export default function Benefits() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const benefits = [
    {
      icon: Star,
      title: "Unique Designs",
      description:
        "Stand out with custom and creative furniture that reflects your personality and style",
      color: "from-yellow-400 to-orange-500",
      delay: 0.1,
    },
    {
      icon: Heart,
      title: "Comfort Focused",
      description:
        "Designed for relaxation and long seating use with premium cushioning materials",
      color: "from-rose-400 to-pink-600",
      delay: 0.2,
    },
    {
      icon: Award,
      title: "High Quality Materials",
      description:
        "Durable and long-lasting construction using the finest imported materials",
      color: "from-blue-400 to-blue-600",
      delay: 0.3,
    },
    {
      icon: Zap,
      title: "Customization Options",
      description:
        "Furniture tailored to your exact needs, sizes, colors, and preferences",
      color: "from-purple-400 to-purple-600",
      delay: 0.4,
    },
    {
      icon: Shield,
      title: "Ethiopia Made",
      description:
        "Proudly supporting local craftsmanship and Ethiopian artisan traditions",
      color: "from-green-400 to-green-600",
      delay: 0.5,
    },
    {
      icon: Shield,
      title: "Reliable Service",
      description:
        "Trusted and professional customer support from inquiry to delivery",
      color: "from-luxury-400 to-luxury-600",
      delay: 0.6,
    },
  ];

  const guarantees = [
    { icon: Clock, text: "Fast Delivery", subtext: "On-time, Every time" },
    { icon: Shield, text: "100% Quality", subtext: "Guaranteed Excellence" },
    { icon: Award, text: "Expert Team", subtext: "15+ Years Experience" },
    { icon: Gift, text: "Best Value", subtext: "Premium at Fair Prices" },
  ];

  return (
    <section
      ref={sectionRef}
      id="benefits"
      className="relative py-6 md:py-10 overflow-hidden bg-gradient-to-b from-white via-luxury-50/20 to-white"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-luxury-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />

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
                  Why Choose Us
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                Key{" "}
                <span className="bg-linear-to-r text-orange-400">Benefits</span>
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
                Experience the difference with our commitment to{" "}
                <span className="font-bold text-luxury-700">excellence</span>.
                Every piece we create is a testament to quality and
                craftsmanship.
              </p>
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

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: benefit.delay }}
                className="group relative"
              >
                <div className="relative h-full bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
                  {/* Top Accent Line */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${benefit.color}`}
                  />

                  {/* Hover Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />

                  {/* Number Badge */}
                  <div className="absolute top-6 right-6 w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-luxury-50 transition-colors">
                    <span className="text-2xl font-bold text-gray-300 group-hover:text-luxury-400 transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="relative mb-6">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-20 rounded-2xl blur-xl group-hover:blur-2xl transition-all`}
                    />
                    <div
                      className={`relative w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-luxury-700 transition-colors pr-12">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>

                  {/* Decorative Bottom Line */}
                  <div
                    className={`mt-6 h-1 w-12 bg-gradient-to-r ${benefit.color} rounded-full group-hover:w-full transition-all duration-500`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantees Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-20"
        >
          <div className="bg-gradient-to-br from-luxury-50 via-white to-luxury-50 rounded-3xl p-8 md:p-12 border-2 border-luxury-200 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c5a572' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />
            </div>

            <div className="relative">
              {/* Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-luxury-200 mb-4">
                  <Target className="w-4 h-4 text-luxury-600" />
                  <span className="text-sm font-semibold text-luxury-700">
                    Our Promise
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  What We Guarantee
                </h3>
                <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                  We stand behind every piece with our commitment to quality,
                  craftsmanship, and customer satisfaction
                </p>
              </div>

              {/* Guarantees Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {guarantees.map((guarantee, idx) => {
                  const Icon = guarantee.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 1 + idx * 0.1, type: "spring" }}
                      className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-luxury-100 group"
                    >
                      <div className="w-14 h-14 bg-gradient-to-br from-luxury-400 to-luxury-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h4 className="font-bold text-lg text-gray-900 mb-1">
                        {guarantee.text}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {guarantee.subtext}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Features */}
              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                {[
                  "Lifetime Craftsmanship Support",
                  "Free Design Consultation",
                  "Timely Delivery Guaranteed",
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.4 + idx * 0.1 }}
                    className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-luxury-100"
                  >
                    <div className="p-1 bg-green-100 rounded-lg">
                      <Check
                        className="w-4 h-4 text-green-600"
                        strokeWidth={3}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

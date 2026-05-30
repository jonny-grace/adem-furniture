"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Phone,
  Send,
  MapPin,
  Clock,
  Mail,
  MessageCircle,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Majlis Furniture",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      value: "0913750500",
      link: "tel:0913750500",
      color: "from-green-400 to-green-600",
    },
    {
      icon: Send,
      title: "Telegram",
      value: "@AdemBilisumaFurniture",
      link: "https://t.me/AdemBilisumaFurniture",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Addis Ababa, Ethiopia",
      link: "#",
      color: "from-red-400 to-red-600",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Mon - Sat: 8AM - 6PM",
      link: "#",
      color: "from-purple-400 to-purple-600",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Handle form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Message sent! We will contact you soon.");
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-b from-white via-luxury-50/20 to-white"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-luxury-100/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-blue-100/20 to-transparent rounded-full blur-3xl" />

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
        {/* UNIQUE Section Header - Center Aligned with Icon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Icon Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-8"
          >
            <div className="relative">
              {/* Outer Ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-luxury-400 to-luxury-600 rounded-full blur-2xl opacity-30 animate-pulse" />

              {/* Main Circle */}
              <div className="relative w-24 h-24 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-full flex items-center justify-center shadow-2xl">
                <MessageCircle className="w-12 h-12 text-white" />
              </div>

              {/* Floating Dots */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                  <div
                    key={i}
                    className="absolute w-3 h-3 bg-luxury-400 rounded-full"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-60px)`,
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg border border-luxury-200 mb-6"
          >
            <Sparkles className="w-4 h-4 text-luxury-600" />
            <span className="text-sm font-bold text-luxury-700 uppercase tracking-wider">
              Get In Touch
            </span>
            <Sparkles className="w-4 h-4 text-luxury-600" />
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Let's Create{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-luxury-600 via-luxury-500 to-luxury-600 bg-clip-text text-transparent">
                Something Amazing
              </span>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-luxury-400 via-luxury-500 to-luxury-600 rounded-full"
              />
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Ready to transform your space? Let's discuss your vision and bring
            it to life with our expert craftsmanship.
          </motion.p>

          {/* Decorative Lines */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-4 mt-8"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 1, duration: 0.6 }}
              className="h-px w-24 bg-gradient-to-r from-transparent to-luxury-400"
            />
            <div className="w-2 h-2 bg-luxury-500 rounded-full" />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 1, duration: 0.6 }}
              className="h-px w-24 bg-gradient-to-l from-transparent to-luxury-400"
            />
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Main Contact Card */}
            <div className="relative bg-white rounded-3xl shadow-xl border border-luxury-100 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-luxury-400 via-luxury-500 to-luxury-600" />

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-2xl shadow-lg">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      Contact Information
                    </h3>
                    <p className="text-sm text-luxury-600 font-semibold">
                      We're here to help
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 mb-8 leading-relaxed">
                  Reach out to us for custom designs, orders, or any inquiries.
                  Our team is ready to assist you in creating the perfect Majlis
                  furniture.
                </p>

                {/* Contact Methods */}
                <div className="space-y-4">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <motion.a
                        key={index}
                        href={info.link}
                        target={
                          info.link.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          info.link.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        className="group flex items-center gap-4 p-5 rounded-xl hover:bg-luxury-50 transition-all duration-300 border border-transparent hover:border-luxury-200"
                      >
                        <div
                          className={`w-14 h-14 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}
                        >
                          <Icon className="w-7 h-7" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-500 mb-1 font-medium">
                            {info.title}
                          </p>
                          <p className="font-bold text-gray-900 group-hover:text-luxury-700 transition-colors">
                            {info.value}
                          </p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-luxury-600 group-hover:translate-x-1 transition-all" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Quick Action Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="relative bg-gradient-to-br from-gray-900 via-luxury-900 to-gray-900 rounded-3xl p-8 md:p-10 overflow-hidden"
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

              {/* Decorative Orbs */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-luxury-500/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-luxury-600/20 rounded-full blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-8 h-8 text-luxury-400" />
                  <CheckCircle className="w-6 h-6 text-luxury-400" />
                  <CheckCircle className="w-4 h-4 text-luxury-400" />
                </div>

                <h4 className="text-2xl md:text-3xl font-bold text-white mb-3 drop-shadow-lg">
                  Quick Response Guaranteed
                </h4>
                <p className="text-gray-300 mb-6 leading-relaxed drop-shadow">
                  Get expert advice and quotes within 24 hours. We value your
                  time and are committed to prompt, professional service.
                </p>

                <div className="space-y-3">
                  <a
                    href="tel:0913750500"
                    className="group flex items-center justify-center gap-3 w-full bg-gradient-to-r from-luxury-500 to-luxury-600 text-white px-6 py-4 rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now: 0913750500</span>
                  </a>

                  <a
                    href="https://t.me/AdemBilisumaFurniture"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full bg-white/10 backdrop-blur-sm text-white px-6 py-4 rounded-full font-bold border-2 border-white/30 hover:bg-white/20 transition-all"
                  >
                    <Send className="w-5 h-5" />
                    <span>Message on Telegram</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border-2 border-luxury-200/50 rounded-3xl -z-10" />

            <div className="relative bg-white rounded-3xl shadow-2xl border border-luxury-100 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-luxury-400 via-luxury-500 to-luxury-600" />

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-4 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-2xl shadow-lg">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      Send Us a Message
                    </h3>
                    <p className="text-sm text-luxury-600 font-semibold">
                      We'll respond within 24 hours
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Your Name <span className="text-luxury-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-500 focus:border-luxury-500 transition-all outline-none hover:border-luxury-300 bg-gray-50 focus:bg-white"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Phone Number <span className="text-luxury-600">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-500 focus:border-luxury-500 transition-all outline-none hover:border-luxury-300 bg-gray-50 focus:bg-white"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  {/* Service Select */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Service Interested In{" "}
                      <span className="text-luxury-600">*</span>
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-500 focus:border-luxury-500 transition-all outline-none hover:border-luxury-300 bg-gray-50 focus:bg-white"
                    >
                      <option>Majlis Furniture</option>
                      <option>Custom Furniture Designs</option>
                      <option>Special Design Solutions</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Your Message <span className="text-luxury-600">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-500 focus:border-luxury-500 transition-all resize-none outline-none hover:border-luxury-300 bg-gray-50 focus:bg-white"
                      placeholder="Tell us about your project or inquiry..."
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full bg-gradient-to-r from-luxury-500 to-luxury-600 hover:from-luxury-600 hover:to-luxury-700 text-white py-5 rounded-xl font-bold text-lg transition-all hover:shadow-xl hover:scale-[1.02] flex items-center justify-center gap-3 relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </span>
                    {!isSubmitting && (
                      <div className="absolute inset-0 bg-gradient-to-r from-luxury-600 to-luxury-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                    )}
                  </button>
                </form>

                {/* Trust Badges */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="font-semibold">Quick Response</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-luxury-500 rounded-full animate-pulse" />
                      <span className="font-semibold">
                        Professional Service
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                      <span className="font-semibold">Free Consultation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

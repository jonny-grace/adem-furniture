"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Phone,
  Send,
  MapPin,
  Clock,
  Mail,
  ArrowRight,
  Sparkles,
  Star,
  CheckCircle,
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
      title: "Call Us",
      value: "0913750500",
      link: "tel:0913750500",
      gradient: "from-green-400 to-green-600",
    },
    {
      icon: Send,
      title: "Telegram",
      value: "@AdemBilisumaFurniture",
      link: "https://t.me/AdemBilisumaFurniture",
      gradient: "from-blue-400 to-blue-600",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: "Adama, Ethiopia",
      link: "#",
      gradient: "from-red-400 to-red-600",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Mon - Sat: 8AM - 6PM",
      link: "#",
      gradient: "from-purple-400 to-purple-600",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Message sent! We will contact you soon.");
      setFormData({
        name: "",
        phone: "",
        service: "Majlis Furniture",
        message: "",
      });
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
      className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-b from-white via-luxury-50/40 to-white"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-luxury-300/30 rounded-full blur-3xl" />

      {/* Pattern */}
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-luxury-500 to-luxury-600 px-6 py-2 rounded-full mb-6 shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-gradient-gold" />
            <span className="text-sm font-bold text-gradient-gold uppercase tracking-wider">
              Contact Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4"
          >
            Get in <span className="text-gradient-gold">Touch</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Ready to start your project? We'd love to hear from you.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Left - Contact Info (2 columns) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-luxury-100 to-luxury-50 rounded-3xl -z-10 opacity-50" />
                <div className="bg-white rounded-2xl p-6 border-2 border-luxury-200 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Let's Talk
                  </h3>
                  <p className="text-gray-600">
                    Have a question or ready to start your custom furniture
                    project? Reach out to us using any of the methods below.
                  </p>
                </div>
              </div>

              {/* Contact Cards */}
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
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="group flex items-center gap-4 p-5 bg-white rounded-xl border-2 border-gray-100 hover:border-luxury-300 hover:shadow-lg transition-all duration-300"
                    >
                      <div
                        className={`w-12 h-12 bg-gradient-to-br ${info.gradient} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 font-medium">
                          {info.title}
                        </p>
                        <p className="font-semibold text-gray-900 group-hover:text-luxury-700 transition-colors">
                          {info.value}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-luxury-600 group-hover:translate-x-1 transition-all" />
                    </motion.a>
                  );
                })}
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="relative overflow-hidden p-5 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-xl text-white text-center shadow-lg">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10" />
                  <div className="relative">
                    <div className="text-3xl font-bold mb-1 text-gradient-gold">
                      24h
                    </div>
                    <div className="text-sm opacity-90 text-black">
                      Response Time
                    </div>
                  </div>
                </div>
                <div className="relative overflow-hidden p-5 bg-gradient-to-br from-luxury-600 to-luxury-700 rounded-xl text-white text-center shadow-lg">
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full -ml-10 -mb-10" />
                  <div className="relative">
                    <div className="text-3xl font-bold mb-1 text-gradient-gold">
                      100%
                    </div>
                    <div className="text-sm opacity-90 text-black">
                      Satisfaction
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Rating Card */}
            </motion.div>
            {/* Right - Contact Form (3 columns) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-3"
            >
              <div className="relative">
                {/* Decorative border */}
                <div className="absolute -inset-1 bg-gradient-to-r from-luxury-400 via-luxury-500 to-luxury-600 rounded-2xl opacity-20 blur" />

                <div className="relative bg-white rounded-2xl border-2 border-luxury-200 p-8 shadow-xl">
                  <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-lg">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          Send a Message
                        </h3>
                        <p className="text-sm text-luxury-600 font-semibold">
                          We'll respond within 24 hours
                        </p>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name & Phone Row */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Full Name <span className="text-luxury-600">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-500 focus:border-luxury-500 transition-all outline-none hover:border-luxury-300"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Phone Number{" "}
                          <span className="text-luxury-600">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-500 focus:border-luxury-500 transition-all outline-none hover:border-luxury-300"
                          placeholder="Your phone"
                        />
                      </div>
                    </div>

                    {/* Service Select */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Service <span className="text-luxury-600">*</span>
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-500 focus:border-luxury-500 transition-all outline-none bg-white hover:border-luxury-300"
                      >
                        <option>Majlis Furniture</option>
                        <option>Custom Furniture Designs</option>
                        <option>Special Design Solutions</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>

                    {/* Message Textarea */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Message <span className="text-luxury-600">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-luxury-500 focus:border-luxury-500 transition-all resize-none outline-none hover:border-luxury-300"
                        placeholder="Tell us about your project..."
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full bg-gradient-to-r from-luxury-500 to-luxury-600 hover:from-luxury-600 hover:to-luxury-700 text-white py-4 rounded-xl font-bold text-lg transition-all hover:shadow-xl hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            {/* <Send className="w-5 h-5 bg-gradient-gold" /> */}
                            <span className="bg-gradient-gold text-white px-4 py-2 rounded-lg">
                              Send Message
                            </span>
                          </>
                        )}
                      </span>
                      {!isSubmitting && (
                        <div className="absolute inset-0 bg-gradient-to-r from-luxury-600 to-luxury-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                      )}
                    </button>
                  </form>

                  {/* Trust Indicators */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex flex-wrap items-center justify-center gap-6">
                      {[
                        {
                          icon: CheckCircle,
                          text: "Quick Response",
                          color: "text-green-600",
                        },
                        {
                          icon: CheckCircle,
                          text: "Free Consultation",
                          color: "text-blue-600",
                        },
                        {
                          icon: CheckCircle,
                          text: "Expert Team",
                          color: "text-luxury-600",
                        },
                      ].map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <div key={idx} className="flex items-center gap-2">
                            <Icon className={`w-5 h-5 ${item.color}`} />
                            <span className="text-sm font-semibold text-gray-700">
                              {item.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

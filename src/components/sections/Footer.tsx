"use client";

import { motion } from "framer-motion";
import { Crown, Phone, Send, MapPin, Heart, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: "About Us", href: "#about" },
      { name: "Our Products", href: "#products" },
      { name: "Gallery", href: "#gallery" },
      { name: "Contact", href: "#contact" },
    ],
    services: [
      { name: "Majlis Furniture", href: "#products" },
      { name: "Custom Designs", href: "#products" },
      { name: "Special Solutions", href: "#products" },
      // { name: "Consultation", href: "#contact" },
    ],
    support: [
      { name: "Customer Service", href: "#contact" },
      { name: "Quality Guarantee", href: "#benefits" },
      // { name: "Testimonials", href: "#about" },
      // { name: "FAQs", href: "#contact" },
    ],
  };

  const socialLinks = [
    {
      icon: Send,
      href: "https://t.me/AdemBilisumaFurniture",
      label: "Telegram",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-bronze-900 to-gray-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="relative container-custom py-16 md:py-20">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-600 rounded-xl shadow-gold">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-gradient-gold">
                  Adem Bilisuma
                </h3>
                <p className="text-xs text-gray-400 uppercase tracking-wider">
                  Furniture Excellence
                </p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Crafting unique Majlis designs with comfort and quality. Ethiopian
              craftsmanship at its finest.
            </p>
          </motion.div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links], columnIndex) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: columnIndex * 0.1 }}
            >
              <h4 className="text-lg font-bold mb-6 text-white capitalize flex items-center gap-2">
                <div className="h-px w-8 bg-gold-500" />
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-0 h-px bg-gold-400 group-hover:w-4 transition-all" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-600 rounded-lg">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Call Us</p>
              <a
                href="tel:0913750500"
                className="text-white font-semibold hover:text-gold-400 transition-colors"
              >
                0913750500
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-600 rounded-lg">
              <Send className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Telegram</p>
              <a
                href="https://t.me/AdemBilisumaFurniture"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:text-gold-400 transition-colors"
              >
                @AdemBilisumaFurniture
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-600 rounded-lg">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Location</p>
              <p className="text-white font-semibold">Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm text-center md:text-left"
            >
              © {currentYear} Adem Bilisuma Furniture. All rights reserved.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-sm text-gray-400"
            >
              Made with{" "}
              <Heart className="w-4 h-4 text-gold-500 fill-gold-500" /> in
              Ethiopia
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-bronze-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </footer>
  );
}

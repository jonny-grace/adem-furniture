"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

const navItems: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Benefits", href: "#benefits" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gold-200/30"
          : "bg-transparent",
      )}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div
              className={cn(
                "p-2 rounded-lg transition-all duration-300",
                scrolled ? "bg-gold-50" : "bg-white/10 backdrop-blur-sm",
              )}
            >
              <Crown
                className={cn(
                  "w-8 h-8 transition-colors",
                  scrolled ? "text-gold-600" : "text-gold-400",
                )}
              />
            </div>
            <div>
              <div
                className={cn(
                  "text-2xl md:text-3xl font-display font-bold tracking-tight",
                  scrolled ? "text-gradient-gold" : "text-white",
                )}
              >
                Adem Bilisuma Furniture
              </div>
              <div
                className={cn(
                  "text-xs tracking-widest uppercase",
                  scrolled ? "text-gold-600" : "text-gold-300",
                )}
              >
                Furniture Excellence
              </div>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "px-5 py-2 font-medium transition-all relative group rounded-lg",
                  scrolled
                    ? "text-gray-700 hover:text-gold-600"
                    : "text-white hover:text-gold-300",
                )}
              >
                {item.name}
                <span
                  className={cn(
                    "absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold-500 transition-all group-hover:w-3/4",
                  )}
                />
              </motion.a>
            ))}
            <motion.a
              href="tel:0913750500"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="ml-4 flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-gold-lg transition-all transform bg-orange-500 px-4 py-3 rounded hover:scale-105"
            >
              <Phone size={18} />
              <span className="hidden xl:inline">Call Now</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "lg:hidden p-3 rounded-xl transition-all",
              scrolled
                ? "hover:bg-gold-50"
                : "hover:bg-white/10 backdrop-blur-sm",
            )}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X
                className={cn(
                  "w-7 h-7",
                  scrolled ? "text-gray-700" : "text-white",
                )}
              />
            ) : (
              <Menu
                className={cn(
                  "w-7 h-7",
                  scrolled ? "text-gray-700" : "text-white",
                )}
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-gold-200/30 shadow-xl"
          >
            <div className="container-custom py-6 space-y-2">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="block px-6 py-4 text-gray-700 hover:bg-gold-50 hover:text-gold-600 rounded-xl font-medium transition-all border border-transparent hover:border-gold-200"
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.a
                href="tel:0913750500"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-white px-6 py-4 rounded-xl font-semibold mt-4 hover:shadow-gold"
              >
                <Phone size={18} />
                Call: 0913750500
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

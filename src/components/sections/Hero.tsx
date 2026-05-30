"use client";

import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowRight,
  Phone,
  Star,
  Award,
  Sparkles,
  TrendingUp,
  Users,
  CheckCircle,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { features } from "process";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const { scrollY } = useScroll();

  // Parallax effects
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.05]);

  // Background images slideshow
  const heroSlides = [
    {
      image: "/images/hero/slide1.jpg",
      title: "Exquisite Majlis Collection",
      subtitle: "Where Tradition Meets Modern Luxury",
      //   tag: "Premium Craftsmanship",
    },
    {
      image: "/images/hero/slide-2.jpg",
      title: "Custom Furniture Design",
      subtitle: "Tailored to Your Vision",
      //   tag: "Bespoke Solutions",
    },
    {
      image: "/images/hero/slide-3.jpg",
      title: "Ethiopian Heritage",
      subtitle: "Crafted with Passion & Precision",
      //   tag: "Local Excellence",
    },
  ];

  // Auto-slide effect
  useEffect(() => {
    if (!isAutoPlay) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlay, heroSlides.length]);

  const floatingCards = [
    {
      icon: "⭐",
      title: "5.0 Rating",
      desc: "500+ Reviews",
      position: "bottom-32 right-16",
      delay: 0.8,
    },
    {
      icon: "🎨",
      title: "Custom Design",
      desc: "Your Vision, Our Craft",
      position: "top-20 right-10",
      delay: 0.5,
    },
  ];

  return (
    <section
      id="home"
      className="relative h-screen min-h-200 overflow-hidden bg-black"
    >
      {/* Background Image Slideshow with Parallax */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <motion.div style={{ scale }} className="w-full h-full">
              {/* Image Placeholder */}
              <div className="absolute inset-0 bg-linear-to-br from-luxury-900 via-luxury-800 to-luxury-900">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <div className="text-center text-white/50">
                    <div className="text-8xl font-bold mb-4">
                      Hero Image {currentSlide + 1}
                    </div>
                    <div className="text-2xl">
                      Beautiful Majlis Furniture Background
                    </div>
                    <div className="text-sm mt-2">
                      /public/images/hero/slide{currentSlide + 1}.jpg
                    </div>
                  </div>
                </div>
              </div>

              {/* Real Image - Uncomment when you have images */}
              <Image
                src={heroSlides[currentSlide].image}
                alt={heroSlides[currentSlide].title}
                fill
                className="object-cover"
                priority
                quality={100}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Static Gradient Overlays for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/50 z-10" />
      </div>

      {/* Animated Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 z-10">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c5a572' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity }}
        className="relative h-full container-custom z-20"
      >
        <div className="flex flex-col justify-center h-full py-20">
          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          ></motion.div>

          {/* Main Heading with Smooth Transitions */}
          <div className="max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="mb-6"
              >
                {/* Tag */}
                {/* <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block px-6 py-3 bg-luxury-500/30 backdrop-blur-xl rounded-xl mb-6 border border-luxury-400/50 shadow-xl"
                ></motion.div> */}

                {/* Title */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-6">
                  {heroSlides[currentSlide].title.split(" ").map((word, i) => {
                    const isLastWord =
                      i ===
                      heroSlides[currentSlide].title.split(" ").length - 1;
                    return (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                        className="inline-block mr-4"
                      >
                        {isLastWord ? (
                          <span className="bg-gradient-to-r from-luxury-300 via-luxury-400 to-luxury-200 bg-clip-text text-transparent drop-shadow-2xl">
                            {word}
                          </span>
                        ) : (
                          <span
                            className="text-white drop-shadow-2xl"
                            style={{
                              textShadow: "2px 4px 8px rgba(0,0,0,0.8)",
                            }}
                          >
                            {word}
                          </span>
                        )}
                      </motion.span>
                    );
                  })}
                </h1>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-2xl md:text-4xl text-orange-400 font-light drop-shadow-xl"
                  style={{ textShadow: "2px 3px 6px rgba(0,0,0,0.9)" }}
                >
                  {heroSlides[currentSlide].subtitle}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* Description - Static */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed drop-shadow-lg"
              style={{ textShadow: "1px 2px 4px rgba(0,0,0,0.8)" }}
            >
              Experience the perfect blend of traditional Ethiopian
              craftsmanship and contemporary design. Each piece is meticulously
              handcrafted to transform your space into a haven of elegance.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a
                href="#products"
                className="group relative inline-flex items-center justify-center gap-3 bg-luxury-500 hover:bg-luxury-600 text-white px-8 py-5 rounded-full font-bold text-lg transition-all duration-300 overflow-hidden shadow-2xl hover:shadow-luxury-500/50 hover:scale-105"
              >
                <span className="relative z-10">Explore Our Collection</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform relative z-10" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-luxury-600 to-luxury-700"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </a>

              <a
                href="tel:0913750500"
                className="group inline-flex items-center justify-center gap-3 bg-white/15 hover:bg-white/25 backdrop-blur-xl text-white px-8 py-5 rounded-full font-bold text-lg transition-all duration-300 border-2 border-white/40 hover:border-white/60 shadow-2xl"
              >
                <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                <span>Call: 0913750500</span>
              </a>
            </motion.div>

            {/* Feature Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl"
            ></motion.div>
          </div>

          {/* Floating Cards */}
          {floatingCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: card.delay, type: "spring" }}
              className={`hidden lg:block absolute ${card.position} z-30`}
            >
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotate: [-2, 2, -2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
                className="bg-white/95 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-luxury-200 min-w-[200px] hover:scale-110 transition-transform cursor-pointer"
              >
                <div className="text-4xl mb-3">{card.icon}</div>
                <div className="font-bold text-gray-900 text-lg mb-1">
                  {card.title}
                </div>
                <div className="text-sm text-gray-600">{card.desc}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4">
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="p-3 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all shadow-xl"
          aria-label="Toggle autoplay"
        >
          {isAutoPlay ? (
            <Volume2 className="w-5 h-5 text-white drop-shadow-lg" />
          ) : (
            <VolumeX className="w-5 h-5 text-white drop-shadow-lg" />
          )}
        </button>

        <div className="flex gap-3 bg-white/15 backdrop-blur-xl px-6 py-3 rounded-full border border-white/30 shadow-xl">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                setIsAutoPlay(false);
              }}
              className="group relative"
              aria-label={`Go to slide ${index + 1}`}
            >
              <div
                className={`w-12 h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "bg-luxury-400"
                    : "bg-white/40 group-hover:bg-white/60"
                }`}
              >
                {currentSlide === index && isAutoPlay && (
                  <motion.div
                    className="h-full bg-luxury-300 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    key={currentSlide}
                    transition={{ duration: 5, ease: "linear" }}
                  />
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="px-4 py-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 shadow-xl">
          <span className="text-white text-sm font-semibold drop-shadow-lg">
            {String(currentSlide + 1).padStart(2, "0")} /{" "}
            {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 right-8 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 cursor-pointer group"
          onClick={() =>
            document
              .querySelector("#about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span className="text-sm text-white/90 font-medium group-hover:text-luxury-300 transition-colors drop-shadow-lg">
            Scroll Down
          </span>
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2 group-hover:border-luxury-400 transition-colors shadow-xl backdrop-blur-sm bg-white/5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-luxury-400 rounded-full shadow-lg"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 pointer-events-none z-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-8 left-8 w-32 h-32 border-4 border-luxury-400/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute top-12 left-12 w-24 h-24 border-2 border-luxury-300/20 rounded-full"
        />
      </div>

      <div className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none z-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-8 right-8 w-32 h-32 border-4 border-luxury-400/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-12 right-12 w-24 h-24 border-2 border-luxury-300/20 rounded-full"
        />
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/50 to-transparent pointer-events-none z-10" />
    </section>
  );
}

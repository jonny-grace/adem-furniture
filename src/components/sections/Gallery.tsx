"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  X,
  ZoomIn,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Grid3x3,
} from "lucide-react";
import Image from "next/image";

export default function Gallery() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");

  const images = [
    {
      src: "/images/gallery/gallery-1.jpg",
      title: "Modern Majlis Setup",
      description: "Contemporary design with traditional comfort",
      category: "majlis",
    },
    {
      src: "/images/gallery/gallery-2.jpg",
      title: "Custom Living Space",
      description: "Tailored to perfection for your home",
      category: "custom",
    },
    {
      src: "/images/gallery/gallery-3.jpg",
      title: "Quality Craftsmanship",
      description: "Attention to every detail",
      category: "details",
    },
    {
      src: "/images/gallery/gallery-4.jpg",
      title: "Complete Arrangement",
      description: "Full Majlis showing comfort and style",
      category: "majlis",
    },
    {
      src: "/images/gallery/gallery-5.jpg",
      title: "Luxury Interior",
      description: "Premium materials and finishes",
      category: "custom",
    },
    {
      src: "/images/gallery/gallery-6.jpg",
      title: "Traditional Excellence",
      description: "Classic Ethiopian design",
      category: "majlis",
    },
    {
      src: "/images/gallery/gallery-7.jpg",
      title: "Elegant Finishing",
      description: "Sophisticated fabric choices",
      category: "details",
    },
    {
      src: "/images/gallery/gallery-8.jpg",
      title: "Spacious Design",
      description: "Perfect for large gatherings",
      category: "majlis",
    },
  ];

  const categories = [
    { id: "all", label: "All Work", icon: Grid3x3 },
    { id: "majlis", label: "Majlis Sets", icon: Sparkles },
    { id: "custom", label: "Custom Designs", icon: ZoomIn },
    { id: "details", label: "Details", icon: Maximize2 },
  ];

  const filteredImages =
    filter === "all" ? images : images.filter((img) => img.category === filter);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const navigateImage = useCallback(
    (direction: "prev" | "next") => {
      if (selectedImage === null) return;
      const newIndex =
        direction === "next"
          ? (selectedImage + 1) % filteredImages.length
          : (selectedImage - 1 + filteredImages.length) % filteredImages.length;
      setSelectedImage(newIndex);
    },
    [selectedImage, filteredImages.length],
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigateImage("prev");
      if (e.key === "ArrowRight") navigateImage("next");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, closeLightbox, navigateImage]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (selectedImage !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-luxury-100/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-100/30 to-transparent rounded-full blur-3xl" />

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
                  Our Work
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                Featured{" "}
                <span className="bg-gradient-to-r from-luxury-600 via-luxury-500 to-luxury-600 bg-clip-text text-transparent">
                  Gallery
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
                Explore our portfolio of{" "}
                <span className="font-bold text-luxury-700">
                  exquisite furniture creations
                </span>
                . Each piece showcases our dedication to quality and artistry.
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

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setFilter(category.id)}
                  className={`group relative px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    filter === category.id
                      ? "bg-gradient-gold from-luxury-500 to-luxury-600 text-white shadow-lg scale-105"
                      : "bg-white text-gray-700 border-2 border-gray-200 hover:border-luxury-300"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`w-4 h-4 ${
                        filter === category.id
                          ? "text-white"
                          : "text-luxury-600"
                      }`}
                    />
                    <span>{category.label}</span>
                  </div>
                  {filter === category.id && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-gradient-to-r from-luxury-500 to-luxury-600 rounded-full -z-10"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="text-center mt-6">
            <span className="text-sm text-gray-600">
              Showing{" "}
              <span className="font-bold text-luxury-700">
                {filteredImages.length}
              </span>{" "}
              {filteredImages.length === 1 ? "project" : "projects"}
            </span>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.src}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-px w-8 bg-luxury-400" />
                      <Sparkles className="w-4 h-4 text-luxury-400" />
                    </div>
                    <h3 className="text-lg font-bold mb-1">{image.title}</h3>
                    <p className="text-sm text-gray-300">{image.description}</p>
                  </div>
                </div>

                <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 border border-white/30">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>

                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-luxury-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-luxury-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute top-4 left-4 w-8 h-8 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  {index + 1}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex flex-col"
              style={{ top: 0, left: 0, right: 0, bottom: 0 }}
              onClick={closeLightbox}
            >
              {/* Top Bar - Fixed at top with high z-index */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="relative z-[10000] flex-shrink-0 flex items-center justify-between px-4 sm:px-6 md:px-8 pt-6 sm:pt-8 pb-4"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image Counter */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-luxury-400" />
                    <span className="text-white/90 text-xs sm:text-sm font-semibold">
                      {selectedImage + 1}
                      <span className="text-white/40 mx-1">/</span>
                      {filteredImages.length}
                    </span>
                  </div>
                  <div className="hidden sm:block h-4 w-px bg-white/20" />
                  <span className="hidden sm:inline-block text-white/50 text-sm capitalize">
                    {filteredImages[selectedImage].category}
                  </span>
                </div>

                {/* Title - Center (desktop only) */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
                  <h3 className="text-white font-semibold text-lg truncate max-w-xs lg:max-w-md">
                    {filteredImages[selectedImage].title}
                  </h3>
                </div>

                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 bg-white/10 hover:bg-red-500/80 backdrop-blur-sm rounded-full text-white transition-all duration-300 border border-white/10 hover:border-red-400/50 group"
                  aria-label="Close lightbox"
                >
                  <span className="hidden sm:inline text-sm font-medium">
                    Close
                  </span>
                  <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </motion.div>

              {/* Main Content Area */}
              <div
                className="flex-1 flex items-center justify-center relative min-h-0 px-4 sm:px-6 md:px-8 pb-6 sm:pb-8"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Previous Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage("prev");
                  }}
                  className="absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 md:p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all duration-300 border border-white/10 hover:border-white/30 group hover:scale-110 active:scale-95"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform duration-300" />
                </button>

                {/* Next Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage("next");
                  }}
                  className="absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 md:p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all duration-300 border border-white/10 hover:border-white/30 group hover:scale-110 active:scale-95"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform duration-300" />
                </button>

                {/* Image + Info Container */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full flex flex-col items-center justify-center max-w-5xl mx-auto px-10 sm:px-16 md:px-20"
                  >
                    {/* Image */}
                    <div className="relative w-full flex-1 min-h-0 max-h-[55vh] sm:max-h-[60vh] md:max-h-[65vh] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                      <Image
                        src={filteredImages[selectedImage].src}
                        alt={filteredImages[selectedImage].title}
                        fill
                        className="object-contain"
                        priority
                        sizes="(max-width: 640px) 95vw, (max-width: 1024px) 85vw, 75vw"
                      />
                    </div>

                    {/* Image Info */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.15 }}
                      className="w-full mt-4 sm:mt-6 text-center flex-shrink-0"
                    >
                      {/* Mobile Title */}
                      <h3 className="md:hidden text-lg sm:text-xl font-bold text-white mb-1">
                        {filteredImages[selectedImage].title}
                      </h3>
                      <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto">
                        {filteredImages[selectedImage].description}
                      </p>

                      {/* Dot Navigation */}
                      <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-5 flex-wrap">
                        {filteredImages.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedImage(idx)}
                            className={`transition-all duration-300 rounded-full ${
                              idx === selectedImage
                                ? "w-8 sm:w-10 h-2 sm:h-2.5 bg-gradient-to-r from-luxury-400 to-luxury-500"
                                : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-white/20 hover:bg-white/40"
                            }`}
                            aria-label={`Go to image ${idx + 1}`}
                          />
                        ))}
                      </div>

                      {/* Keyboard Hints - Desktop */}
                      <div className="hidden md:flex items-center justify-center gap-4 mt-4 text-white/30 text-xs">
                        <span className="flex items-center gap-1.5">
                          <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] font-mono">
                            ←
                          </kbd>
                          <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] font-mono">
                            →
                          </kbd>
                          Navigate
                        </span>
                        <span className="flex items-center gap-1.5">
                          <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] font-mono">
                            ESC
                          </kbd>
                          Close
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

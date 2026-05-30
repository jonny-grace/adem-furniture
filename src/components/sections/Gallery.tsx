"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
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

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return;
    const newIndex =
      direction === "next"
        ? (selectedImage + 1) % filteredImages.length
        : (selectedImage - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(newIndex);
  };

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
                {/* Image */}
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {/* Overlay */}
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

                {/* Zoom Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 border border-white/30">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-luxury-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-luxury-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Number Badge */}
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
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="relative max-w-7xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="absolute -top-16 right-0 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all border border-white/30 group"
                >
                  <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
                </button>

                {/* Navigation Buttons */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage("prev");
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-4 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all border border-white/30 group"
                >
                  <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage("next");
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all border border-white/30 group"
                >
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Image Container */}
                <div className="relative">
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src={filteredImages[selectedImage].src}
                      alt={filteredImages[selectedImage].title}
                      fill
                      className="object-contain"
                      priority
                      sizes="100vw"
                    />
                  </div>

                  {/* Image Info */}
                  <div className="mt-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <div className="h-px w-8 bg-luxury-400" />
                      <Sparkles className="w-5 h-5 text-luxury-400" />
                      <div className="h-px w-8 bg-luxury-400" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {filteredImages[selectedImage].title}
                    </h3>
                    <p className="text-gray-300 text-lg mb-4">
                      {filteredImages[selectedImage].description}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-luxury-400 text-sm font-semibold">
                        {selectedImage + 1} / {filteredImages.length}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

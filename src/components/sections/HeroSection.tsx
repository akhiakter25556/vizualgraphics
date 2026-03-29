"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import Link from "next/link";

const SLIDES = [
  {
    title: "Visual Assets for E-Commerce",
    subtitle: "and Brand Marketing",
    description: "Best quality Image Editing, Video Editing & CGI.",
    video: "https://vizualgraphics.com/storage/home/hero/JCI3E96TCq54fY1bLJoGyAJKSGB5NkVvBP5Zj9I7.mp4"
  },
  {
    title: "Professional Photo Editing",
    subtitle: "for Online Retailers",
    description: "Transform your product images with expert retouching.",
    video: "https://vizualgraphics.com/storage/home/hero/JCI3E96TCq54fY1bLJoGyAJKSGB5NkVvBP5Zj9I7.mp4"
  },
  {
    title: "3D CGI & Animation",
    subtitle: "Bring Your Vision to Life",
    description: "Stunning 3D renders and animations for your brand.",
    video: "https://vizualgraphics.com/storage/home/hero/JCI3E96TCq54fY1bLJoGyAJKSGB5NkVvBP5Zj9I7.mp4"
  }
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const ensureVideoPlays = () => {
      const video = videoRef.current;
      if (video && video.paused && isPlaying) {
        video.play().catch(console.error);
      }
    };
    const interval = setInterval(ensureVideoPlays, 5000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const autoSlide = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(autoSlide);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Toggle video play/pause
  const toggleVideo = () => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-100">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          key={currentSlide}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source
            src={SLIDES[currentSlide].video}
            type="video/mp4"
          />
        </video>
        
        {/* Lighter Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Left Navigation Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 border-white/80 hover:border-white hover:bg-white/10 flex items-center justify-center transition-all duration-300 group backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Right Navigation Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 border-white/80 hover:border-white hover:bg-white/10 flex items-center justify-center transition-all duration-300 group backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
        {showContent && (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-2xl">
                {SLIDES[currentSlide].title}{" "}
                <span className="text-yellow-400">{SLIDES[currentSlide].subtitle}</span>
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-white/95 drop-shadow-lg max-w-2xl mx-auto font-light italic">
                {SLIDES[currentSlide].description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contact"
                  className="bg-green-400 hover:bg-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2 group shadow-lg uppercase tracking-wide"
                >
                  Free Trial
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Dot Pagination - Bottom Center */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              // Middle dot (index 1) এ ক্লিক করলে video toggle
              if (index === 1) {
                toggleVideo();
              } else {
                goToSlide(index);
              }
            }}
            className={`transition-all duration-300 rounded-full relative ${
              currentSlide === index
                ? "w-8 h-3 bg-white"
                : "w-3 h-3 bg-white/50 hover:bg-white/75"
            }`}
            aria-label={index === 1 ? (isPlaying ? "Pause video" : "Play video") : `Go to slide ${index + 1}`}
          >
            {/* Middle dot এ play/pause icon দেখাবে */}
            {index === 1 && currentSlide === 1 && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2">
                {isPlaying ? (
                  <Pause className="w-4 h-4 text-white drop-shadow-lg" />
                ) : (
                  <Play className="w-4 h-4 text-white drop-shadow-lg" />
                )}
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
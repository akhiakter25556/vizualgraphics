"use client";

import { motion } from "framer-motion";

const MARQUEE_SERVICES = [
  "Photo Color Correction",
  "Video Editing", 
  "E-Commerce Editing",
  "Editorial Retouching",
  "CGI & 3D"
];

export default function MarqueeSection() {
  return (
    <section className="py-12 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 overflow-hidden border-y border-gray-200">
      <div className="relative">
        {/* Marquee Container */}
        <div className="flex whitespace-nowrap">
          {/* First Set */}
          <motion.div
            className="flex items-center gap-12 pr-12"
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {MARQUEE_SERVICES.map((service, index) => (
              <div key={`first-${index}`} className="flex items-center gap-12">
                <span 
                  className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500 bg-clip-text text-transparent drop-shadow-sm"
                  style={{ 
                    fontFamily: "'Inter', 'SF Pro Display', -apple-system, system-ui, sans-serif",
                    WebkitTextStroke: "1px rgba(234, 179, 8, 0.1)"
                  }}
                >
                  {service}
                </span>
                <div className="w-4 h-4 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full shadow-lg shadow-yellow-500/50 animate-pulse"></div>
              </div>
            ))}
          </motion.div>

          {/* Second Set (for seamless loop) */}
          <motion.div
            className="flex items-center gap-12 pr-12"
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {MARQUEE_SERVICES.map((service, index) => (
              <div key={`second-${index}`} className="flex items-center gap-12">
                <span 
                  className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500 bg-clip-text text-transparent drop-shadow-sm"
                  style={{ 
                    fontFamily: "'Inter', 'SF Pro Display', -apple-system, system-ui, sans-serif",
                    WebkitTextStroke: "1px rgba(234, 179, 8, 0.1)"
                  }}
                >
                  {service}
                </span>
                <div className="w-4 h-4 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full shadow-lg shadow-yellow-500/50 animate-pulse"></div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Gradient Overlays for fade effect */}
        <div className="absolute top-0 left-0 w-40 h-full bg-gradient-to-r from-gray-100 via-gray-100/80 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-gray-100 via-gray-100/80 to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
}
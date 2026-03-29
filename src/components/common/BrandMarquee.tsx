"use client";

import { motion } from "framer-motion";

interface Brand {
  name: string;
  icon?: string;
  style?: string;
}

interface BrandMarqueeProps {
  brands?: Brand[];
  title?: string;
  speed?: number;
  className?: string;
}

const DEFAULT_BRANDS: Brand[] = [
  { name: "asics", icon: "🏃", style: "italic font-bold" },
  { name: "PACSUN", icon: "👕", style: "tracking-widest font-black" },
  { name: "BESTSELLER", icon: "🛍️", style: "font-black uppercase" },
  { name: "Accenture", icon: "💼", style: "uppercase font-bold" },
  { name: "ALDO", icon: "👞", style: "font-black tracking-wide" },
  { name: "zalando", icon: "🛒", style: "italic font-semibold" },
  { name: "MANGO", icon: "🥭", style: "tracking-wide font-bold" },
  { name: "H&M", icon: "👗", style: "font-black" },
  { name: "ZARA", icon: "✨", style: "tracking-widest font-bold" }
];

export default function BrandMarquee({ 
  brands = DEFAULT_BRANDS, 
  title = "Trusted by Industry Leaders",
  speed = 25,
  className = ""
}: BrandMarqueeProps) {
  return (
    <div className={`py-16 bg-white ${className}`}>
      <div className="container mx-auto px-6 text-center">
        {title && (
          <h2 className="text-2xl font-black text-gray-900 mb-12">
            {title}
          </h2>
        )}
        
        <div className="relative overflow-hidden">
          {/* Marquee Container */}
          <div className="flex whitespace-nowrap">
            {/* First Set */}
            <motion.div
              className="flex items-center gap-16 pr-16"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                duration: speed,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {brands.map((brand, index) => (
                <div key={`first-${index}`} className="flex items-center gap-4">
                  {brand.icon && (
                    <span className="text-2xl animate-bounce">{brand.icon}</span>
                  )}
                  <span 
                    className={`text-2xl md:text-3xl font-black text-gray-600 hover:text-yellow-500 transition-all duration-300 hover:scale-110 ${brand.style || ''}`}
                  >
                    {brand.name}
                  </span>
                  <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full opacity-60 animate-pulse"></div>
                </div>
              ))}
            </motion.div>

            {/* Second Set (for seamless loop) */}
            <motion.div
              className="flex items-center gap-16 pr-16"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                duration: speed,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {brands.map((brand, index) => (
                <div key={`second-${index}`} className="flex items-center gap-4">
                  {brand.icon && (
                    <span className="text-2xl animate-bounce">{brand.icon}</span>
                  )}
                  <span 
                    className={`text-2xl md:text-3xl font-black text-gray-600 hover:text-yellow-500 transition-all duration-300 hover:scale-110 ${brand.style || ''}`}
                  >
                    {brand.name}
                  </span>
                  <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full opacity-60 animate-pulse"></div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Gradient Overlays for fade effect */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
}
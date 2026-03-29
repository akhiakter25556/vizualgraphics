"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

export default function DigitalTwinsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-black text-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Images Grid - 3 portrait images */}
          <motion.div
            className="grid grid-cols-3 gap-4"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Image 1 - Fashion Woman */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <div className="relative w-full h-full">
                <Image
                  src="https://picsum.photos/seed/fashion-model-woman/300/400?random=10"
                  alt="Fashion Model"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/70 via-pink-300/30 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20"></div>
                
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="text-white font-bold text-sm bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                    Fashion Model
                  </span>
                </div>
              </div>
            </div>

            {/* Image 2 - Business Man */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <div className="relative w-full h-full">
                <Image
                  src="https://picsum.photos/seed/business-professional-man/300/400?random=20"
                  alt="Business Professional"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/70 via-blue-300/30 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20"></div>
                
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="text-white font-bold text-sm bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                    Business Pro
                  </span>
                </div>
              </div>
            </div>

            {/* Image 3 - Creative Woman */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <div className="relative w-full h-full">
                <Image
                  src="https://picsum.photos/seed/creative-artist-woman/300/400?random=30"
                  alt="Creative Artist"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-500/70 via-green-300/30 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20"></div>
                
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="text-white font-bold text-sm bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                    Creative Art
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-yellow-500">DIGITAL TWINS</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Transform your visual content with our advanced digital twin technology. 
              Create stunning, realistic representations that captivate your audience 
              and elevate your brand presence in the digital world.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-300">High-quality digital representations</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-300">Advanced AI-powered enhancement</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-300">Perfect for e-commerce and marketing</span>
              </div>
            </div>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
              Explore Digital Twins
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
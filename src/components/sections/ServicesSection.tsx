"use client";

import { motion } from "framer-motion";
import { Image, Scissors, Palette, Edit3, Workflow, Sparkles, ArrowRight } from "lucide-react";
import { SERVICES } from "../../lib/constants";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const iconMap = {
  Image,
  Scissors,
  Palette,
  Edit3,
  Workflow,
  Sparkles,
};

export default function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-600 text-lg font-medium">EXPLORE</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            EDITING <span className="text-yellow-500">SERVICES</span>
          </h2>
        </motion.div>

        {/* Services Grid - 2 rows, 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];
            
            return (
              <motion.div
                key={service.id}
                className={`${service.color} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-200`}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition-colors shadow-sm">
                  <IconComponent className="w-8 h-8 text-gray-700 group-hover:text-white transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
                  {service.description}
                </p>
                
                {/* Price */}
                <div className="text-yellow-600 font-semibold text-lg mb-4">
                  {service.price}
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 2).map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-center">
                      <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button className="w-full bg-white hover:bg-yellow-500 text-gray-700 hover:text-white py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 group border border-gray-200 hover:border-yellow-500">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
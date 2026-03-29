"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCounter } from "@/hooks/useCounter";

const STATS = [
  {
    id: 1,
    number: 15,
    suffix: "k",
    label: "Projects",
    description: "Successfully completed projects"
  },
  {
    id: 2,
    number: 250,
    suffix: "+",
    label: "Clients",
    description: "Happy clients worldwide"
  },
  {
    id: 3,
    number: 7500,
    suffix: "+",
    label: "Images Edited",
    description: "Professional photo editing"
  }
];

export default function StatsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Years of <span className="text-yellow-500">Experience</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our track record speaks for itself. Here's what we've accomplished together with our clients.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, index) => {
            const count = useCounter({
              end: stat.number,
              duration: 2000,
              isVisible
            });

            return (
              <motion.div
                key={stat.id}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 border border-white/10">
                  {/* Number */}
                  <div className="text-4xl md:text-5xl font-bold text-yellow-500 mb-2">
                    {count}{stat.suffix}
                  </div>
                  
                  {/* Label */}
                  <h3 className="text-xl font-semibold mb-2 text-white">
                    {stat.label}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-400 text-sm">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-gray-300 mb-6 text-lg">
            Ready to join our growing list of satisfied clients?
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Start Your Project
          </button>
        </motion.div>
      </div>
    </section>
  );
}
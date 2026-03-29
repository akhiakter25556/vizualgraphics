"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "@/lib/constants";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "../../lib/utils";
import type { PortfolioItem } from "@/types";
import BrandMarquee from "../common/BrandMarquee";

// --- ডাইনামিক Before/After স্লাইডার কম্পোনেন্ট ---
const BeforeAfterSlider = ({ beforeImage, afterImage, title }: { beforeImage: string, afterImage: string, title: string }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  
  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const position = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  return (
    <div className="relative w-full h-full cursor-col-resize select-none" onPointerMove={handleMove} onTouchMove={(e) => {
        const touch = e.touches[0];
        const rect = e.currentTarget.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        setSliderPosition(Math.max(0, Math.min(100, (x / rect.width) * 100)));
    }}>
      <Image src={afterImage} alt={title} fill className="object-cover" />
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden" 
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image src={beforeImage} alt={title} fill className="object-cover" />
      </div>
      
      {/* স্লাইডার লাইন এবং হ্যান্ডেল */}
      <div className="absolute top-0 bottom-0 z-10 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.3)]" style={{ left: `${sliderPosition}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
          <div className="flex gap-1">
            <div className="w-0.5 h-3 bg-gray-400"></div>
            <div className="w-0.5 h-3 bg-gray-400"></div>
          </div>
        </div>
      </div>

      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full z-10">Before</div>
      <div className="absolute top-4 right-4 bg-yellow-500/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full z-10">After</div>
    </div>
  );
};

export default function PortfolioGridSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredPortfolio: readonly PortfolioItem[] = activeCategory === "all"
    ? PORTFOLIO.filter(item => 
        searchTerm === "" || 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : PORTFOLIO.filter(item => 
        item.category === activeCategory && (
          searchTerm === "" || 
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );

  return (
    <section ref={ref} className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tighter uppercase">
            Our Work <span className="text-yellow-500">Highlights</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 font-medium">
            We differentiate ourselves from other editing companies with our unique approach to visual excellence.
          </p>

          {/* AI Section Navbar - Enhanced Navigation with Search and Stats */}
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 max-w-6xl mx-auto">
            {/* Search Bar */}
            <div className="mb-4 flex justify-center">
              <div className="relative max-w-md w-full">
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 pl-10 pr-4 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Category Navigation */}
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {PORTFOLIO_CATEGORIES.map((category, index) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 uppercase tracking-wider relative overflow-hidden group",
                    activeCategory === category.id
                      ? "bg-yellow-500 text-white shadow-lg shadow-yellow-200 scale-105"
                      : "bg-gray-50 text-gray-600 hover:bg-yellow-50 hover:text-yellow-600 hover:shadow-md"
                  )}
                  style={{
                    animationDelay: `${index * 0.1}s`
                  }}
                >
                  <span className="relative z-10">{category.label}</span>
                  {activeCategory === category.id && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600"
                      layoutId="activeTab"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                </button>
              ))}
            </div>
            
            {/* Active Category Info with Stats and View Toggle */}
            <motion.div 
              className="text-center"
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-center">
                <div className="flex justify-center items-center gap-6 text-sm text-gray-500 font-medium flex-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span>
                      {activeCategory === "all" 
                        ? `${filteredPortfolio.length} Total Projects` 
                        : `${filteredPortfolio.length} ${PORTFOLIO_CATEGORIES.find(cat => cat.id === activeCategory)?.label} Projects`
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>100% Quality Assured</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>24h Delivery</span>
                  </div>
                </div>
                
                {/* View Toggle */}
                <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "p-2 rounded-md transition-all duration-200",
                      viewMode === "grid" ? "bg-white shadow-sm text-yellow-600" : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "p-2 rounded-md transition-all duration-200",
                      viewMode === "list" ? "bg-white shadow-sm text-yellow-600" : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Portfolio Grid/List - Dynamic Layout */}
        {filteredPortfolio.length > 0 ? (
          <motion.div
            className={cn(
              "mb-20",
              viewMode === "grid" 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10" 
                : "space-y-6"
            )}
            layout
          >
            {filteredPortfolio.map((item, index) => (
              <motion.div
                key={item.id}
                className={cn(
                  "group cursor-pointer",
                  viewMode === "list" && "flex gap-6 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                layout
                whileHover={{ y: viewMode === "grid" ? -10 : 0 }}
              >
                {viewMode === "grid" ? (
                  <div className="relative aspect-[4/3] rounded-[40px] overflow-hidden bg-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[8px] border-white transition-all">
                    {"beforeImage" in item && item.beforeImage ? (
                       <BeforeAfterSlider 
                         beforeImage={item.beforeImage!} 
                         afterImage={item.image} 
                         title={item.title} 
                       />
                    ) : (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                      <div className="p-8 w-full">
                        <span className="text-yellow-500 text-xs font-black uppercase tracking-[2px]">
                          {item.category.replace("-", " ")}
                        </span>
                        <h3 className="text-2xl font-bold text-white mt-2 leading-tight">{item.title}</h3>
                        <button 
                          onClick={() => setSelectedItem(item)}
                          className="mt-6 bg-yellow-500 hover:bg-white hover:text-black text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all"
                        >
                          View Project
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* List View Layout */}
                    <div className="relative w-48 h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <span className="text-yellow-500 text-xs font-black uppercase tracking-[2px] mb-2">
                        {item.category.replace("-", " ")}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">{item.title}</h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                      <button 
                        onClick={() => setSelectedItem(item)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-wider transition-all self-start"
                      >
                        View Details
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            className="text-center py-20 mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Projects Found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm 
                  ? `No projects match "${searchTerm}" in the ${activeCategory === "all" ? "portfolio" : PORTFOLIO_CATEGORIES.find(cat => cat.id === activeCategory)?.label + " category"}.`
                  : `No projects available in the ${PORTFOLIO_CATEGORIES.find(cat => cat.id === activeCategory)?.label} category.`
                }
              </p>
              <div className="flex gap-3 justify-center">
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-xl font-bold transition-all"
                  >
                    Clear Search
                  </button>
                )}
                <button
                  onClick={() => setActiveCategory("all")}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-xl font-bold transition-all"
                >
                  View All Projects
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ব্র্যান্ড লোগো সেকশন */}
        <BrandMarquee 
          title="Trusted by the Industry Leaders"
          speed={30}
          className="pt-20 border-t border-gray-100"
        />

        {/* View More Button */}
        <motion.div className="text-center mt-20">
          <a href="/portfolio" className="bg-black hover:bg-yellow-500 text-white px-12 py-5 rounded-full font-black uppercase text-xs tracking-[4px] transition-all shadow-2xl inline-block">
            View Complete Portfolio
          </a>
        </motion.div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-6 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              className="bg-white rounded-[40px] max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-2/3 relative bg-gray-100 aspect-square md:aspect-auto">
                 <Image src={selectedItem.image} alt={selectedItem.title} fill className="object-cover" />
              </div>
              <div className="w-full md:w-1/3 p-10 flex flex-col justify-center">
                <span className="text-yellow-500 text-xs font-black uppercase tracking-widest mb-4 inline-block">
                    {selectedItem.category}
                </span>
                <h3 className="text-4xl font-black text-gray-900 mb-6 leading-none">{selectedItem.title}</h3>
                <p className="text-gray-500 mb-8 leading-relaxed font-medium">{selectedItem.description}</p>
                
                <button className="w-full bg-yellow-500 text-white py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-black transition-all">
                    Start Similar Project
                </button>
                <button onClick={() => setSelectedItem(null)} className="mt-4 text-gray-400 font-bold hover:text-black transition-all">
                    Close Details
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
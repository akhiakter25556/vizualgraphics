"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Check, Sparkles, Video, Camera, Layout, Cpu } from "lucide-react";

const contentData = {
  "E-COMMERCE": {
    icon: <Layout className="w-5 h-5" />,
    services: ["Background Removal", "Color Correction", "Clipping Path", "Image Resize", "Ghost Mannequin"],
    images: [
      "https://vizualgraphics.com/uploads/h24-imgb12.webp",
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80"
    ]
  },
  "EDITORIAL": {
    icon: <Camera className="w-5 h-5" />,
    services: ["High-end Retouching", "Skin Smoothing", "Frequency Separation", "Magazine Quality", "Color Grading"],
    images: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80"
    ]
  },
  "VIDEO": {
    icon: <Video className="w-5 h-5" />,
    services: ["Color Grading", "Motion Graphics", "Product Reels", "Transitions", "Sound Design"],
    images: [
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80",
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80"
    ]
  },
  "AI GENERATED": {
    icon: <Cpu className="w-5 h-5" />,
    services: ["AI Upscaling", "Background Synthesis", "Generative Fill", "Face Restoration", "Style Transfer"],
    images: [
      "https://images.unsplash.com/photo-1675271591211-126ad94e495d?w=800&q=80",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80"
    ]
  }
};

export default function VideoEditingSection() {
  const [activeTab, setActiveTab] = useState<keyof typeof contentData>("E-COMMERCE");

  return (
    <section className="py-32 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header - Floating Effect */}
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/20 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-[10px] font-black uppercase tracking-widest">Premium Assets</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
            All Your <span className="text-yellow-400">Creative</span> <br /> Assets in One Place
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left - Interactive Image Gallery */}
          <div className="lg:col-span-7 relative h-[600px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.1, rotate: 2 }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className="relative w-full h-full"
              >
                {/* Image 1 - Main */}
                <div className="absolute top-0 left-0 w-2/3 h-4/5 rounded-[40px] overflow-hidden border-4 border-white/5 shadow-2xl z-20">
                  <Image
                    src={contentData[activeTab].images[0]}
                    alt="Main Visual"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Image 2 - Overlapping */}
                <div className="absolute bottom-10 right-0 w-3/5 h-3/5 rounded-[40px] overflow-hidden border-8 border-[#0a0a0a] shadow-2xl z-30">
                  <Image
                    src={contentData[activeTab].images[1]}
                    alt="Secondary Visual"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Background Text Decor */}
                <div className="absolute -bottom-10 -left-10 text-[180px] font-black text-white/[0.02] select-none uppercase leading-none">
                  {activeTab.split(' ')[0]}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right - Functional Tabs & Content */}
          <div className="lg:col-span-5 space-y-4">
            {Object.keys(contentData).map((tab) => (
              <div key={tab} className="group">
                <button
                  onClick={() => setActiveTab(tab as keyof typeof contentData)}
                  className={`w-full flex items-center justify-between p-6 rounded-3xl border-2 transition-all duration-500 ${
                    activeTab === tab 
                    ? "bg-yellow-400 border-yellow-400 text-black shadow-[0_20px_40px_rgba(250,204,21,0.2)]" 
                    : "bg-white/5 border-white/10 text-white hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${activeTab === tab ? "bg-black text-yellow-400" : "bg-white/10 text-white"}`}>
                      {contentData[tab as keyof typeof contentData].icon}
                    </div>
                    <span className="font-black uppercase tracking-widest text-sm">{tab}</span>
                  </div>
                  {activeTab === tab && <motion.div layoutId="arrow"><Check className="w-6 h-6" /></motion.div>}
                </button>

                {/* Dropdown Content for Active Tab */}
                <AnimatePresence>
                  {activeTab === tab && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <ul className="py-6 px-8 grid grid-cols-1 gap-4">
                        {contentData[tab as keyof typeof contentData].services.map((s, idx) => (
                          <motion.li 
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            key={idx} 
                            className="flex items-center gap-3 text-gray-400 font-medium"
                          >
                            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                            {s}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner - Visual Graphics Vibe */}
        <motion.div 
          className="mt-32 p-12 bg-yellow-400 rounded-[50px] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
        >
          <div className="relative z-10">
            <h4 className="text-black text-4xl font-black uppercase leading-none mb-2">Ready to transform?</h4>
            <p className="text-black/60 font-bold uppercase tracking-widest text-xs">Start your first project with Visual Graphics today.</p>
          </div>
          <button className="relative z-10 bg-black text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-110 transition-transform">
            Get Started Now
          </button>
          {/* Aesthetic Shape Decor */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-black/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        </motion.div>

      </div>
    </section>
  );
}
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock, User } from "lucide-react";

const blogs = [
  // ── Photography ──
  {
    id: 1,
    category: "Photography",
    catClass: "bg-yellow-400 text-black",
    title: "How to Photograph Clothing Flat Lays: A Comprehensive Guide",
    excerpt: "Master flat lay photography with studio lighting tricks, composition secrets, and post-processing techniques used by top e-commerce brands.",
    author: "VizualGraphics",
    date: "July 13, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
  {
    id: 2,
    category: "Photography",
    catClass: "bg-yellow-400 text-black",
    title: "Product Photography Lighting: 3-Point Light System Explained",
    excerpt: "Build a professional 3-point lighting setup at home and shoot e-commerce photos that rival any professional studio quality.",
    author: "VizualGraphics",
    date: "July 5, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&q=80",
  },
  {
    id: 3,
    category: "Photography",
    catClass: "bg-yellow-400 text-black",
    title: "Jewelry Photography Tips: Stunning Macro Shots for E-Commerce",
    excerpt: "Discover macro lens choices, reflection control tricks, and styling secrets for flawless, high-end gemstone product shots.",
    author: "VizualGraphics",
    date: "June 18, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
  },
  // ── Retouching ──
  {
    id: 4,
    category: "Retouching",
    catClass: "bg-gray-900 text-white",
    title: "Advanced Photoshop Retouching Techniques for E-Commerce Images",
    excerpt: "Learn frequency separation, dodge & burn, and smart color correction workflows that make your product images pop on every marketplace.",
    author: "VizualGraphics",
    date: "June 28, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&q=80",
  },
  {
    id: 5,
    category: "Retouching",
    catClass: "bg-gray-900 text-white",
    title: "Retouch Product Images Without Losing Natural Texture",
    excerpt: "Over-retouching kills authenticity. Here's how to enhance photos while preserving fabric texture, surface detail, and true colors.",
    author: "VizualGraphics",
    date: "June 14, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80",
  },
  {
    id: 6,
    category: "Retouching",
    catClass: "bg-gray-900 text-white",
    title: "Batch Retouching Workflow: Edit 100 Fashion Photos in Half the Time",
    excerpt: "Speed up editing with Photoshop Actions, Lightroom presets, and batch-processing workflows used by large-scale editing studios.",
    author: "VizualGraphics",
    date: "May 30, 2025",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
  },
  // ── Background Removal ──
  {
    id: 7,
    category: "Background Removal",
    catClass: "bg-yellow-400 text-black",
    title: "Ghost Mannequin Effect: The Complete Guide for Fashion Brands",
    excerpt: "Step-by-step process to create the invisible mannequin effect that gives clothing a professional, 3D shape without a model.",
    author: "VizualGraphics",
    date: "June 10, 2025",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
  {
    id: 8,
    category: "Background Removal",
    catClass: "bg-yellow-400 text-black",
    title: "Pen Tool vs AI: Which Background Removal Method Wins in 2025?",
    excerpt: "We compare manual clipping paths against AI tools like Remove.bg and Photoshop AI Select for accuracy, speed, and edge quality.",
    author: "VizualGraphics",
    date: "May 25, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&q=80",
  },
  {
    id: 9,
    category: "Background Removal",
    catClass: "bg-yellow-400 text-black",
    title: "White Background Product Photos: Amazon & Shopify Complete Guide",
    excerpt: "Marketplace-ready white background images boost conversion rates. Learn exact specs, shooting techniques, and common mistakes.",
    author: "VizualGraphics",
    date: "May 10, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",
  },
  // ── Video Editing ──
  {
    id: 10,
    category: "Video Editing",
    catClass: "bg-gray-900 text-white",
    title: "Color Grading Secrets for Consistent Brand Visual Identity",
    excerpt: "Discover the LUTs, color wheels, and grading workflows used by professional editors to create cinematic, brand-consistent videos.",
    author: "VizualGraphics",
    date: "May 22, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
  },
  {
    id: 11,
    category: "Video Editing",
    catClass: "bg-gray-900 text-white",
    title: "Smooth Transitions in Premiere Pro for Fashion Brand Videos",
    excerpt: "Elevate fashion videos with whip pans, zoom transitions, and beat-sync cuts that keep viewers hooked from first to last frame.",
    author: "VizualGraphics",
    date: "May 8, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&q=80",
  },
  {
    id: 12,
    category: "Video Editing",
    catClass: "bg-gray-900 text-white",
    title: "Short-Form Video Editing for Instagram Reels & TikTok in 2025",
    excerpt: "Short-form demands fast cuts and strong hooks. Master pacing, captions, and sound design tricks that drive real engagement.",
    author: "VizualGraphics",
    date: "April 20, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
  },
];

const categories = ["All", "Photography", "Retouching", "Background Removal", "Video Editing"];

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const BlogSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? blogs
      : blogs.filter((b) => b.category === activeCategory);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <section className="bg-white py-32 px-6 md:px-[60px] relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ 
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)", 
          backgroundSize: "32px 32px" 
        }}
      />

      {/* Yellow blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-50 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div {...fadeInUp} className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <p className="text-yellow-500 text-[10px] font-black uppercase tracking-[6px] mb-3">Our Journal</p>
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-gray-900 leading-none">
              Blogs<span className="text-yellow-400">.</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-lg text-sm leading-7">
              From basic edits to advanced techniques — your guide to stunning, professional-quality visuals.
            </p>
          </div>
          <a
            href="/blog"
            className="group inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[4px] text-gray-900 border-b-2 border-gray-900 pb-1 hover:text-yellow-500 hover:border-yellow-500 transition-all self-end"
          >
            View All Posts
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Category Filter */}
        <motion.div {...fadeInUp} transition={{ delay: 0.1, duration: 0.6 }} className="flex flex-wrap gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[3px] border-2 transition-all ${
                activeCategory === cat
                  ? "bg-yellow-400 border-yellow-400 text-black"
                  : "bg-white border-gray-200 text-gray-500 hover:border-yellow-400 hover:text-yellow-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {featured && (
          <>
            {/* Top: Featured + Side */}
            <div className="grid lg:grid-cols-5 gap-8 mb-8">
              {/* Featured */}
              <motion.div
                {...fadeInUp}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="lg:col-span-3 group relative rounded-3xl overflow-hidden cursor-pointer"
              >
                <div className="relative h-[480px] overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute top-5 left-5 bg-yellow-400 text-black text-[9px] font-black uppercase tracking-[3px] px-3 py-1.5 rounded-full">
                    Featured
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className={`inline-block text-[9px] font-black uppercase tracking-[3px] px-3 py-1 rounded-full mb-4 ${featured.catClass}`}>
                      {featured.category}
                    </span>
                    <h3 className="text-white font-black text-2xl leading-tight mb-3 group-hover:text-yellow-400 transition-colors">
                      {featured.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-6 mb-5 line-clamp-2">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1.5">
                          <User size={11} /> {featured.author}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={11} /> {featured.readTime}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center">
                        <ArrowRight size={15} className="text-black" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Side Cards */}
              <div className="lg:col-span-2 flex flex-col gap-5">
                {rest.slice(0, 2).map((blog, i) => (
                  <motion.div
                    key={blog.id}
                    {...fadeInUp}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                    className="group flex gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-4 hover:border-yellow-300 hover:bg-yellow-50/50 transition-all cursor-pointer"
                  >
                    <div className="w-28 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-col justify-between py-1">
                      <div>
                        <span className={`inline-block text-[8px] font-black uppercase tracking-[2px] px-2 py-1 rounded-full mb-2 ${blog.catClass}`}>
                          {blog.category}
                        </span>
                        <h3 className="text-gray-900 font-black text-sm leading-snug group-hover:text-yellow-500 transition-colors line-clamp-2">
                          {blog.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400 text-[9px] font-bold uppercase tracking-widest">
                        <Clock size={10} /> {blog.readTime} · {blog.date}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* CTA Box */}
                <motion.div
                  {...fadeInUp}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="bg-gray-900 rounded-2xl p-6 flex flex-col justify-between flex-1 min-h-[110px]"
                >
                  <p className="text-gray-500 text-[10px] font-black uppercase tracking-[4px]">Want More?</p>
                  <div className="flex items-end justify-between mt-4">
                    <p className="text-white font-black text-lg leading-tight">
                      Explore all<br />
                      <span className="text-yellow-400">our articles →</span>
                    </p>
                    <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center cursor-pointer hover:bg-yellow-300 transition-colors">
                      <ArrowRight size={15} className="text-black" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Bottom Grid */}
            {rest.slice(2).length > 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.slice(2).map((blog, i) => (
                  <motion.div
                    key={blog.id}
                    {...fadeInUp}
                    transition={{ delay: 0.08 * i, duration: 0.6 }}
                    className="group rounded-2xl overflow-hidden border border-gray-100 hover:border-yellow-300 hover:shadow-xl transition-all cursor-pointer bg-white"
                  >
                    <div className="h-52 overflow-hidden">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <span className={`inline-block text-[8px] font-black uppercase tracking-[2px] px-2 py-1 rounded-full mb-3 ${blog.catClass}`}>
                        {blog.category}
                      </span>
                      <h3 className="text-gray-900 font-black text-base leading-snug group-hover:text-yellow-500 transition-colors mb-2 line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-gray-400 text-xs leading-6 line-clamp-2 mb-4">
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock size={10} /> {blog.readTime}
                        </span>
                        <span>{blog.date}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/8801829317005?text=Hello!%20I'm%20interested%20in%20your%20photo%20editing%20services"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: "spring" }}
        className="fixed bottom-8 right-8 z-50 group"
        aria-label="Chat on WhatsApp"
      >
        <div className="relative">
          {/* Pulse rings */}
          <span className="absolute inset-0 w-16 h-16 rounded-full bg-[#25D366] animate-ping opacity-20" />
          <span className="absolute inset-0 w-16 h-16 rounded-full bg-[#25D366] animate-pulse opacity-30" />
          
          {/* Main button */}
          <div className="relative w-16 h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full shadow-2xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(37,211,102,0.6)]">
            {/* WhatsApp Icon */}
            <svg 
              className="w-9 h-9 text-white" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </div>

          {/* Tooltip */}
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap">
            <div className="bg-gray-900 text-white px-4 py-2 rounded-lg shadow-xl text-xs font-bold uppercase tracking-wider">
              Chat with us!
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-45 w-2 h-2 bg-gray-900" />
            </div>
          </div>
        </div>
      </motion.a>
    </section>
  );
};

export default BlogSection;
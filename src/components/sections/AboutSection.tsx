"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Mail, Phone, Clock, MapPin } from "lucide-react";




import { 
  Check,  Sparkles, Award, 
 Target, Lightbulb, TrendingUp, Shield, Users,
  Palette, Film, Wand2,  ChevronUp
} from "lucide-react";


const AboutSection = () => {
  const [open, setOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDD = (id: string) => {
    setOpen(open === id ? null : id);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7 }
  };

// --- DATA SECTIONS ---
const pricingPlans = [
  {
    id: "basic",
    name: "BASIC",
    price: "$4.00",
    bgColor: "bg-gradient-to-br from-yellow-50 to-yellow-100",
    textColor: "text-amber-900",
    buttonColor: "bg-black hover:bg-yellow-600",
    features: ["Editing", "Color Grading", "File Format Transcoding", "Color Correction", "30 sec Reviews Required", "Resolution up to - 1080 by 1920 px"]
  },
  {
    id: "intermediate",
    name: "INTERMEDIATE",
    price: "$8.49",
    bgColor: "bg-gradient-to-br from-yellow-100 to-yellow-200",
    textColor: "text-amber-900",
    buttonColor: "bg-black hover:bg-yellow-700",
    isPopular: true,
    features: ["Complete all the Basic features", "Editing", "Color Grading", "Noise Reduction/Temperature", "Audio level", "Background Music", "Essential VFX animation", "Load speed"]
  },
  {
    id: "advanced",
    name: "ADVANCED",
    price: "$10.49",
    bgColor: "bg-gradient-to-br from-yellow-200 to-yellow-300",
    textColor: "text-amber-900",
    buttonColor: "bg-black hover:bg-yellow-800",
    features: ["Editing", "3D Text", "Cropping", "Audio level/VFX Rate", "Sharpening", "Technology", "Titles-Captions", "2D & 3D CGI Clip Conversion", "AI Sub Audio Alignment", "Color Expert"]
  }
];

const services = [
  { icon: Palette, title: "Outstanding Quality", description: "Premium, budget-friendly solutions that elevate brands." },
  { icon: Award, title: "Color Correction", description: "Perfect color temperature for professional videos." },
  { icon: Clock, title: "Your Deadline", description: "We stay one day ahead of your project deadline." },
  { icon: Shield, title: "Advanced VFX", description: "Expert color grading with advanced techniques." },
  { icon: TrendingUp, title: "Social Supports", description: "Optimized outputs for every social platform." },
  { icon: Users, title: "Visual effects", description: "Complex to simple or just a static image to a video." }
];

const faqs = [
  { question: "What types of design do you offer?", answer: "We offer comprehensive video editing, color grading, and VFX." },
  { question: "Do you offer free trial?", answer: "Yes! Contact us to claim your free edit." }
];

const brandNames = ["ASICS", "ACCENTURE", "ALDO", "PACSUN", "BESTSELLER", "NIKE", "ADIDAS"];


  const brandLogos = [
    { name: "Accenture Song", type: "text" },
    { name: "ALDO", type: "text" },
    { name: "zalando", type: "text" },
    { name: "MANGO", type: "text" },
    { name: "asics", type: "text" },
    { name: "PACSUN", type: "text" },
  ];

  // Contact Page UI
  if (showContact) {
    return (
      <div className="w-full bg-white font-sans text-[#111] min-h-screen">
        {/* Contact Page Navbar */}
        <nav className="flex justify-between items-center px-8 md:px-[60px] h-[80px] border-b">
          <div onClick={() => setShowContact(false)} className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded font-bold group-hover:bg-yellow-400 transition-colors">VG</div>
            <div className="font-bold leading-tight uppercase tracking-tighter text-xl">
              vizual<span className="block text-yellow-500 text-[10px] tracking-[3px] font-semibold -mt-1">graphics</span>
            </div>
          </div>
          <button onClick={() => setShowContact(false)} className="text-xs font-black uppercase tracking-widest border-b-2 border-black hover:border-yellow-500 hover:text-yellow-500 transition-colors">Back to Home</button>
        </nav>

        {/* Hero Section (Hello!) */}
     <section className="relative h-[500px] flex items-center justify-center text-center overflow-hidden bg-white">

  {/* Background image */}
<img
  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
  className="absolute inset-0 w-full h-full object-cover opacity-25"
  alt="bg"
/>

  {/* Yellow blob left */}
<div className="absolute left-0 top-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-yellow-100 rounded-full blur-3xl opacity-30 pointer-events-none" />
<div className="absolute right-0 top-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-yellow-50 rounded-full blur-3xl opacity-25 pointer-events-none" />
  {/* Thin top line */}
  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

  <div className="relative z-10 px-6">

    {/* Label */}
    <div className="inline-flex items-center gap-3 mb-6">
      <div className="w-8 h-[2px] bg-yellow-400" />
      <p className="text-yellow-500 text-[10px] font-black uppercase tracking-[6px]">Contact Us</p>
      <div className="w-8 h-[2px] bg-yellow-400" />
    </div>

    {/* HELLO — outlined + filled mix */}
    <div className="relative inline-block">
      <h1 className="text-[100px] md:text-[160px] font-black uppercase leading-none tracking-tighter select-none">
        <span className="text-gray-900">HEL</span><span className="text-yellow-400">LO</span>
        <span className="text-gray-900">!</span>
      </h1>
      {/* Outline ghost text behind */}
      <h1 className="absolute inset-0 text-[100px] md:text-[160px] font-black uppercase leading-none tracking-tighter text-transparent"
        style={{ WebkitTextStroke: "1px rgba(234,179,8,0.15)" }}>
        HELLO!
      </h1>
    </div>

    {/* Subtitle */}
    <p className="text-gray-500 font-bold uppercase tracking-[5px] text-xs mt-2">
      Let's Stay Connected —{" "}
      <span className="text-gray-900">Always Pleased to Hear From You.</span>
    </p>

  </div>

  {/* Thin bottom line */}
  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

</section>

        {/* Form & Illustration */}
 <section className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-0 items-stretch rounded-3xl overflow-hidden shadow-2xl border border-gray-100 my-12">
  
  {/* Left — Dark Info Panel */}
  <div className="bg-gray-900 text-white p-14 flex flex-col justify-between relative overflow-hidden">
    <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-40 h-40 bg-yellow-400/5 rounded-full translate-y-1/3 -translate-x-1/3 pointer-events-none" />

    <div className="relative z-10">
      <p className="text-yellow-400 font-black text-[10px] uppercase tracking-[5px] mb-4">Get In Touch</p>
      <h2 className="text-4xl font-black leading-tight mb-6">
        Let's Build Something <span className="text-yellow-400">Great Together.</span>
      </h2>
      <p className="text-gray-400 text-sm leading-7">
        Tell us about your project and we'll get back to you within 24 hours with a tailored solution.
      </p>
    </div>

    <div className="relative z-10 space-y-6 mt-12">
      <div className="flex items-center gap-4 group">
        <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center group-hover:bg-yellow-400 transition-all">
          <Mail size={15} className="text-yellow-400 group-hover:text-black transition-colors" />
        </div>
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Email</p>
          <p className="text-sm font-bold text-white">info@vizualgraphics.com</p>
        </div>
      </div>
      <div className="flex items-center gap-4 group">
        <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center group-hover:bg-yellow-400 transition-all">
          <Phone size={15} className="text-yellow-400 group-hover:text-black transition-colors" />
        </div>
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Phone</p>
          <p className="text-sm font-bold text-white">+8801799586088</p>
        </div>
      </div>
      <div className="flex items-center gap-4 group">
        <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center group-hover:bg-yellow-400 transition-all">
          <Clock size={15} className="text-yellow-400 group-hover:text-black transition-colors" />
        </div>
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Availability</p>
          <p className="text-sm font-bold text-white">24/7 Always Online</p>
        </div>
      </div>
    </div>
  </div>

  {/* Right — Form Panel */}
  <div className="bg-white p-14 flex flex-col justify-center">
    <h3 className="text-2xl font-black mb-8 text-gray-900">
      Send a <span className="text-yellow-500">Message</span>
    </h3>

    <div className="space-y-6">
      {/* Row 1 */}
      <div className="grid grid-cols-2 gap-5">
        <div className="relative group">
          <input type="text" placeholder=" " id="name"
            className="peer w-full pt-5 pb-2 px-4 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white" />
          <label htmlFor="name"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-bold uppercase tracking-widest transition-all peer-focus:top-3 peer-focus:text-[9px] peer-focus:text-yellow-500 peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[9px]">
            Name
          </label>
        </div>
        <div className="relative group">
          <input type="text" placeholder=" " id="company"
            className="peer w-full pt-5 pb-2 px-4 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white" />
          <label htmlFor="company"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-bold uppercase tracking-widest transition-all peer-focus:top-3 peer-focus:text-[9px] peer-focus:text-yellow-500 peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[9px]">
            Company
          </label>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-2 gap-5">
        <div className="relative group">
          <input type="text" placeholder=" " id="phone"
            className="peer w-full pt-5 pb-2 px-4 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white" />
          <label htmlFor="phone"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-bold uppercase tracking-widest transition-all peer-focus:top-3 peer-focus:text-[9px] peer-focus:text-yellow-500 peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[9px]">
            Phone
          </label>
        </div>
        <div className="relative group">
          <input type="email" placeholder=" " id="email"
            className="peer w-full pt-5 pb-2 px-4 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white" />
          <label htmlFor="email"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-bold uppercase tracking-widest transition-all peer-focus:top-3 peer-focus:text-[9px] peer-focus:text-yellow-500 peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[9px]">
            Email
          </label>
        </div>
      </div>

      {/* Message */}
      <div className="relative">
        <textarea rows={4} placeholder=" " id="msg"
          className="peer w-full pt-6 pb-2 px-4 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white resize-none" />
        <label htmlFor="msg"
          className="absolute left-4 top-5 text-xs text-gray-400 font-bold uppercase tracking-widest transition-all peer-focus:top-2 peer-focus:text-[9px] peer-focus:text-yellow-500 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[9px]">
          Your Message
        </label>
      </div>

      {/* Submit */}
      <button className="w-full bg-yellow-400 text-black py-4 rounded-xl font-black text-[11px] uppercase tracking-[5px] hover:bg-gray-900 hover:text-yellow-400 transition-all duration-300 flex items-center justify-center gap-3 group">
        Send Message
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </button>

      <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
        We reply within <span className="text-yellow-500">24 hours</span>
      </p>
    </div>
  </div>

</section>

        {/* Location */}
<section className="relative py-32 px-8 md:px-[60px] overflow-hidden bg-white">

  {/* Decorative blobs */}
  <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-yellow-100/60 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
  <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-yellow-100/60 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

  <div className="max-w-7xl mx-auto relative z-10">

    {/* Header */}
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
      <div>
        <p className="text-yellow-500 text-[10px] font-black uppercase tracking-[6px] mb-3">Find Us</p>
        <h2 className="text-7xl md:text-8xl font-black uppercase tracking-tighter text-gray-900 leading-none">
          Location<span className="text-yellow-400">.</span>
        </h2>
      </div>
      <p className="text-gray-500 max-w-sm text-sm leading-7 md:text-right">
        Fill out the form or email us at{" "}
        <span className="text-yellow-500 font-bold">info@vizualgraphics.com</span>{" "}
        and we'll get back to you straight away.
      </p>
    </div>

    {/* Info Cards Row */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

      {/* Address Card */}
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:bg-yellow-50 hover:border-yellow-200 transition-all group">
        <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center mb-4 group-hover:bg-yellow-400 transition-all">
          <MapPin size={16} className="text-yellow-500 group-hover:text-black transition-colors" />
        </div>
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-[4px] mb-2">Bangladesh HQ</p>
        <p className="text-gray-800 font-bold text-sm leading-6">
          Zamurun Nesa Palace, House-85/1,<br />Road-1, North Adabor, Dhaka-1207
        </p>
      </div>

      {/* Phone Card */}
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:bg-yellow-50 hover:border-yellow-200 transition-all group">
        <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center mb-4 group-hover:bg-yellow-400 transition-all">
          <Phone size={16} className="text-yellow-500 group-hover:text-black transition-colors" />
        </div>
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-[4px] mb-2">Call Us</p>
        <p className="text-yellow-500 font-black text-xl tracking-tight">+8801799586088</p>
        <p className="text-gray-400 text-xs mt-1 font-bold">Available 24/7</p>
      </div>

      {/* Email Card */}
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:bg-yellow-50 hover:border-yellow-200 transition-all group">
        <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center mb-4 group-hover:bg-yellow-400 transition-all">
          <Mail size={16} className="text-yellow-500 group-hover:text-black transition-colors" />
        </div>
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-[4px] mb-2">Email</p>
        <p className="text-gray-800 font-bold text-sm">info@vizualgraphics.com</p>
        <p className="text-gray-400 text-xs mt-1 font-bold">Reply within 24hrs</p>
      </div>

    </div>

    {/* Full-Width Map */}
    <div className="relative w-full h-[550px] rounded-[32px] overflow-hidden border-2 border-yellow-200 shadow-[0_0_60px_rgba(234,179,8,0.1)]">

      {/* Corner badge */}
      <div className="absolute top-5 left-5 z-10 bg-white/95 backdrop-blur border border-yellow-200 rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
        <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
        <span className="text-gray-900 text-[10px] font-black uppercase tracking-[3px]">Vizual Graphics HQ</span>
      </div>

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.0977!2d90.3676!3d23.7756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ2JzMyLjIiTiA5MMKwMjInMDMuNCJF!5e0!3m2!1sen!2sbd!4v1234567890"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

  </div>
</section>

        {/* Footer CTA */}
       <footer className="bg-white py-24 px-8 border-t border-gray-100 relative overflow-hidden">

  {/* Decorative blobs */}
  <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-yellow-100/50 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
  <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-yellow-50 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

  <div className="max-w-6xl mx-auto relative z-10">
    <div className="grid md:grid-cols-2 gap-16 items-center">

      {/* Left — CTA Text */}
      <div className="text-left">
        <p className="text-yellow-500 text-[10px] font-black uppercase tracking-[6px] mb-4">Ready to Begin?</p>
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-gray-900 leading-none mb-8">
          WANT TO<br />
          START A<br />
          PROJECT<span className="text-yellow-400">?</span>
        </h2>
        <button
          onClick={() => setShowContact(false)}
          className="group inline-flex items-center gap-4 bg-yellow-400 text-black px-10 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[4px] hover:bg-gray-900 hover:text-yellow-400 transition-all duration-300"
        >
          Contact Us Today
          <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
        </button>
      </div>

      {/* Right — Visual Cards Grid */}
      <div className="grid grid-cols-2 gap-4">

        {/* Card 1 — Video Editing */}
        <div className="bg-yellow-400 rounded-3xl p-6 flex flex-col justify-between h-44 group hover:bg-yellow-500 transition-colors">
          <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center text-2xl">🎬</div>
          <div>
            <p className="text-black font-black text-sm uppercase tracking-tight">Video</p>
            <p className="text-black/60 text-[10px] font-bold uppercase tracking-widest">Editing</p>
          </div>
        </div>

        {/* Card 2 — Web Design (offset down) */}
        <div className="bg-gray-900 rounded-3xl p-6 flex flex-col justify-between h-44 mt-6 group hover:bg-gray-800 transition-colors">
          <div className="w-10 h-10 bg-yellow-400/20 rounded-xl flex items-center justify-center text-2xl">🖥️</div>
          <div>
            <p className="text-white font-black text-sm uppercase tracking-tight">Web</p>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Design</p>
          </div>
        </div>

        {/* Card 3 — Photo Editing (offset up) */}
        <div className="bg-gray-100 rounded-3xl p-6 flex flex-col justify-between h-44 -mt-6 group hover:bg-gray-200 transition-colors">
          <div className="w-10 h-10 bg-yellow-400/30 rounded-xl flex items-center justify-center text-2xl">📸</div>
          <div>
            <p className="text-gray-900 font-black text-sm uppercase tracking-tight">Photo</p>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Editing</p>
          </div>
        </div>

        {/* Card 4 — Branding */}
        <div className="bg-gray-900 rounded-3xl p-6 flex flex-col justify-between h-44 group hover:bg-gray-800 transition-colors border-2 border-yellow-400/30">
          <div className="w-10 h-10 bg-yellow-400/20 rounded-xl flex items-center justify-center text-2xl">✨</div>
          <div>
            <p className="text-white font-black text-sm uppercase tracking-tight">Brand</p>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Identity</p>
          </div>
        </div>

      </div>
    </div>

    {/* Bottom bar */}
    <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[3px]">© 2026 Vizual Graphics Ltd. All Rights Reserved.</p>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[3px]">Available for new projects</p>
      </div>
    </div>

  </div>
</footer>
      </div>
    );
  }

  // Main About Page UI
  return (
    <div className="w-full text-[#111] bg-white font-sans selection:bg-yellow-100 overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative text-white text-center px-6 py-[160px] flex flex-col items-center justify-center min-h-[70vh]">
        <img src="https://l450v.alamy.com/450v/et2b6d/large-group-of-people-et2b6d.jpg" alt="Team" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/65"></div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative z-10 max-w-5xl">
          <h1 className="text-5xl md:text-8xl font-black leading-[1.1] mb-6 uppercase tracking-tight">Excellence <span className="text-yellow-400">ACROSS BORDERS</span></h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">Founded in 2018 with Ambition, Vizual Graphics fueled our Desire a legacy of 500+ highly skilled Editing professionals.</p>
        </motion.div>
      </section>


{/* 2. WHO WE ARE */}
      <section className="max-w-7xl mx-auto px-8 md:px-[60px] py-28 grid md:grid-cols-2 gap-20 items-start">
        <motion.div {...fadeInUp}>
          <h2 className="text-4xl font-black mb-8 relative inline-block text-gray-900">Who We Are<span className="absolute -bottom-2 left-0 w-16 h-1 bg-yellow-400"></span></h2>
          <p className="text-gray-600 leading-8 text-lg">Welcome to Vizual Graphics — where creativity meets purpose. We're more than a design studio; we're your partner in crafting visuals that captivate and convert.</p>
        </motion.div>
        <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-gray-50 p-12 border-l-[6px] border-yellow-400 italic">
          <span className="text-6xl text-yellow-400 font-serif leading-none">"</span>
          <p className="text-2xl font-bold text-gray-800 -mt-6 mb-4">Quality is never an accident; it is always the result of intelligent effort.</p>
        </motion.div>
      </section>

   











      {/* Who We Are & Quote */}
      <section className="max-w-7xl mx-auto px-8 md:px-[60px] py-28 grid md:grid-cols-2 gap-20 items-start">
        <motion.div {...fadeInUp}>
          <h2 className="text-4xl font-black mb-8 relative inline-block text-gray-900">Who We Are<span className="absolute -bottom-2 left-0 w-16 h-1 bg-yellow-400"></span></h2>
          <p className="text-gray-600 leading-8 text-lg">Welcome to Vizual Graphics — where creativity meets purpose. We're more than a design studio; we're your partner in crafting visuals that captivate and convert.</p>
        </motion.div>
        <motion.div {...fadeInUp} transition={{ delay: 0.2, duration: 0.7 }} className="bg-gray-50 p-12 border-l-[6px] border-yellow-400 italic">
          <span className="text-6xl text-yellow-400 font-serif leading-none">"</span>
          <p className="text-2xl font-bold text-gray-800 -mt-6 mb-4">Quality is never an accident; it is always the result of intelligent effort.</p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div>
              <div className="text-3xl font-black text-yellow-500 mb-2">500+</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Professionals</div>
            </div>
            <div>
              <div className="text-3xl font-black text-yellow-500 mb-2">10K+</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Projects Done</div>
            </div>
            <div>
              <div className="text-3xl font-black text-yellow-500 mb-2">50+</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Countries</div>
            </div>
            <div>
              <div className="text-3xl font-black text-yellow-500 mb-2">24/7</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Support</div>
            </div>
            <div>
              <div className="text-3xl font-black text-yellow-500 mb-2">2018</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">Founded</div>
            </div>
          </div>
        </div>
      </section>

      {/* Startups & Largest Companies */}
     {/* 6. TOGETHER WE ARE STRONG (Stats Grid) */}
      <section className="py-28 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-black mb-8">Together we are <span className="text-yellow-400">Strong</span></h2>
            <p className="text-gray-400 text-lg mb-12">Our collaborative approach ensures that every project benefits from the collective expertise of our global team.</p>
            <div className="grid grid-cols-2 gap-8">
               <div className="border-l-4 border-yellow-400 pl-6">
                 <h4 className="text-4xl font-black text-white">250+</h4>
                 <p className="text-gray-500 uppercase tracking-widest text-xs font-bold mt-2">Active Clients</p>
               </div>
               <div className="border-l-4 border-yellow-400 pl-6">
                 <h4 className="text-4xl font-black text-white">12+</h4>
                 <p className="text-gray-500 uppercase tracking-widest text-xs font-bold mt-2">Years Exp</p>
               </div>
               <div className="border-l-4 border-yellow-400 pl-6">
                 <h4 className="text-4xl font-black text-white">500+</h4>
                 <p className="text-gray-500 uppercase tracking-widest text-xs font-bold mt-2">Team Members</p>
               </div>
            </div>
          </div>
          <div className="relative">
             <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80" alt="Work" className="rounded-3xl grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
        </div>
      </section>

      {/* How it Started Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-8">
              How it <span className="text-yellow-500">Started</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed">
                In 2018, Vizual Graphics Limited was a small photo editing company that started first journey with just 5 staff. Clients kept coming, beginnings, they were determined to provide top-quality photo editing services to businesses and individuals. With a strong work ethic and commitment to excellence, they began to grow their client base and establish a firm industry.
              </p>
              
              <p className="text-gray-600 leading-relaxed">
                Vizual Graphics Limited built focused to continued a profitable business. The years to come and they remained focused on providing the highest level of service to their clients.
              </p>
              
              <p className="text-gray-600 leading-relaxed">
                and commitment to excellence, they began to grow their client base and establish a firm industry.
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed">
                In 2018, Vizual Graphics Limited was a small photo editing company that started first journey with just 5 staff. Clients kept coming, beginnings, they were determined to provide top-quality photo editing services to businesses and individuals. With a strong work ethic and commitment to excellence, they began to grow their client base and establish a firm industry.
              </p>
              
              <p className="text-gray-600 leading-relaxed">
                Vizual Graphics Limited built focused to continued a profitable business. The years to come and they remained focused on providing the highest level of service to their clients.
              </p>
              
              <p className="text-gray-600 leading-relaxed">
                and commitment to excellence, they began to grow their client base and establish a firm industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bringing Brands Closer Section */}
{/* 5. BRINGING BRANDS CLOSER (With Requested Image) */}
      <section className="py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
           <motion.div {...fadeInUp} className="order-2 lg:order-1">
             <img 
               src="https://vizualgraphics.com/uploads/friends.webp" 
               alt="Global Brands Closer" 
               className="rounded-[40px] shadow-2xl w-full object-cover h-[500px]" 
             />
           </motion.div>
           <motion.div {...fadeInUp} className="order-1 lg:order-2">
             <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">Bringing Brands Closer through <span className="text-yellow-500 italic">Visual Experiences</span></h2>
             <p className="text-gray-600 text-lg leading-relaxed mb-8">Whether you are a small startup or a large corporation, Vizual Graphics Limited has the tools and expertise to help you succeed.</p>
             <button className="bg-black text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-yellow-500 transition-colors">Learn More</button>
           </motion.div>
        </div>
      </section>

{/* 8. JOIN OUR TEAM */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto bg-yellow-400 rounded-[50px] p-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-left">
            <h2 className="text-5xl font-black text-black mb-4 uppercase leading-none">Join Our Team</h2>
            <p className="text-black/70 font-bold max-w-md">We're always looking for talented individuals to join our global creative family.</p>
          </div>
          <button className="bg-black text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-transform">Apply Now</button>
        </div>
      </section>


{/* 4. SERVICES SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <s.icon className="w-10 h-10 text-yellow-600 mb-4"/>
              <h4 className="font-bold text-lg mb-2">{s.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </section>
{/* 7. MEET OUR TEAM */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-black mb-16 uppercase italic">Meet Our <span className="text-yellow-500 underline">Amazing Team</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { role: "Creative Director", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
              { role: "VFX Specialist", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
              { role: "Lead Editor", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" }
            ].map((member, i) => (
              <motion.div key={i} {...fadeInUp} transition={{ delay: i * 0.1 }}>
                <div className="h-[400px] bg-gray-100 rounded-[40px] mb-6 overflow-hidden group">
                  <img src={member.img} alt="Team" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <p className="text-yellow-500 font-black uppercase tracking-widest text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA & Footer */}
      <footer className="bg-black text-white py-24 px-8 text-center border-t border-white/5">
        <motion.div {...fadeInUp}>
          <h2 className="text-4xl md:text-6xl font-black mb-12 uppercase tracking-tighter italic">Want to start a <span className="text-yellow-400">project?</span></h2>
          <button 
            onClick={() => setShowContact(true)} 
            className="text-yellow-400 font-black border-b-4 border-yellow-400 pb-2 text-2xl hover:text-white hover:border-white transition-all uppercase tracking-widest"
          >
            Contact Us Today →
          </button>
        </motion.div>
        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] font-bold tracking-[3px] uppercase">
          <p>© 2026 Vizual Graphics Ltd. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutSection;
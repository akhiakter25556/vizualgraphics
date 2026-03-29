"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Clock, Zap, Play, Star, Users, Award, CheckCircle } from "lucide-react";
import { FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const ThreeDCGISection = () => {
  return (
    <div className="bg-white text-black selection:bg-yellow-200 overflow-x-hidden font-sans">
      {/* 1. Hero Section - 3D & CGI */}
      <section className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-yellow-500 font-black uppercase tracking-[10px] text-[10px] mb-6 block">
              3D & CGI Services
            </span>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] uppercase tracking-tighter mb-8">
              3D & <span className="text-yellow-400">CGI</span>
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-lg">
              Transform your ideas into stunning 3D visuals and CGI animations. Professional 3D modeling, rendering, and visual effects for all industries.
            </p>
            <div className="flex gap-4">
              <button className="bg-yellow-500 text-white px-8 py-4 rounded-full font-black uppercase text-sm tracking-widest hover:bg-black transition-all">
                Get Started
              </button>
              <a href="/portfolio" className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-black uppercase text-sm tracking-widest hover:border-yellow-500 hover:text-yellow-500 transition-all inline-block text-center">
                View Portfolio
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gray-100 rounded-3xl p-8 h-[400px] flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-yellow-400 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                  <Zap size={40} className="text-white" />
                </div>
                <h3 className="text-2xl font-black mb-4">3D Visualization</h3>
                <p className="text-gray-600">Professional 3D modeling and rendering services</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Services Grid */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              Our <span className="text-yellow-500">Services</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Complete 3D and CGI solutions for your business needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "3D Modeling", desc: "High-quality 3D models for products, architecture, and characters", icon: "📦" },
              { title: "CGI Rendering", desc: "Photorealistic renders and visualizations", icon: "🎨" },
              { title: "Animation", desc: "Smooth 3D animations and motion graphics", icon: "🎬" },
              { title: "Product Visualization", desc: "Stunning product renders for e-commerce", icon: "🛍️" },
              { title: "Architectural Rendering", desc: "Realistic building and interior visualizations", icon: "🏢" },
              { title: "Character Design", desc: "Custom 3D characters and mascots", icon: "👤" }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-black mb-4 group-hover:text-yellow-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Crafting New Realities Section */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800" 
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              alt="3D Design Process"
            />
            <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-black p-6 rounded-2xl">
              <div className="text-3xl font-black">500+</div>
              <div className="text-sm font-bold uppercase tracking-widest">Projects Done</div>
            </div>
          </motion.div>
          
          <div className="space-y-8">
            <div>
              <span className="text-yellow-500 font-black uppercase tracking-[6px] text-[10px] mb-4 block">
                Innovation
              </span>
              <h2 className="text-5xl font-black uppercase leading-tight tracking-tighter mb-6">
                Crafting <span className="text-yellow-500">New Realities</span>
              </h2>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              We transform concepts into immersive 3D experiences. Our team combines artistic vision with technical expertise to deliver stunning visual solutions that captivate and engage your audience.
            </p>
            
            <div className="space-y-4">
              {[
                "Professional 3D modeling and texturing",
                "Photorealistic rendering and lighting",
                "Advanced animation and rigging",
                "VR/AR ready 3D assets"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-yellow-500" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>
            
            <button className="flex items-center gap-3 font-black uppercase text-sm tracking-widest text-yellow-600 hover:text-black transition-colors">
              Learn More <ArrowRight size={18}/>
            </button>
          </div>
        </div>
      </section>



      {/* 5. Amazing Experience for E-commerce */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              Amazing experience for <span className="text-yellow-500">E-commerce</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Transform your product catalog with stunning 3D visualizations that increase conversions and reduce returns. Give your customers an immersive shopping experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "360° Product Views", desc: "Interactive product rotation", icon: "🔄" },
              { title: "AR Integration", desc: "Augmented reality preview", icon: "📱" },
              { title: "Customization Tools", desc: "Real-time product variants", icon: "🎨" },
              { title: "High-Quality Renders", desc: "Photorealistic product images", icon: "📸" }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-black mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Motion Graphics and Animations Video Section */}
      <section className="py-20 px-6 md:px-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Video */}
            <div className="relative order-2 lg:order-1">
              <div 
                className="relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
                onClick={(e) => {
                  const video = e.currentTarget.querySelector('video') as HTMLVideoElement;
                  if (video) {
                    if (video.paused) {
                      video.play();
                    } else {
                      video.pause();
                    }
                  }
                }}
              >
                {/* Video Element */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-[300px] md:h-[400px] object-cover relative z-10"
                  style={{ 
                    backgroundColor: '#1f2937',
                    minHeight: '300px'
                  }}
                  onLoadedData={(e) => {
                    const video = e.target as HTMLVideoElement;
                    // Hide fallback when video loads
                    const fallback = video.parentElement?.querySelector('.fallback-content') as HTMLElement;
                    if (fallback) fallback.style.display = 'none';
                    
                    video.play().catch((error) => {
                      // Autoplay prevented - this is normal in many browsers
                    });
                  }}
                  onError={(e) => {
                    // Show fallback when video fails
                    const video = e.target as HTMLVideoElement;
                    video.style.display = 'none';
                    const fallback = video.parentElement?.querySelector('.fallback-content') as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                  onCanPlay={(e) => {
                    const video = e.target as HTMLVideoElement;
                    video.play().catch(() => {
                      // Video play failed - this is normal in many browsers
                    });
                  }}
                >
                  {/* Try multiple video sources */}
                  <source src="https://vizualgraphics.com/uploads/beauty-products_binnzv.mp4" type="video/mp4" />
                  <source src="/uploads/beauty-products_binnzv.mp4" type="video/mp4" />
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                </video>
                
                {/* Fallback content - always visible as background */}
                <div className="fallback-content absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black flex items-center justify-center text-white z-0">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                      <Play size={32} className="text-yellow-400 ml-1" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Motion Graphics Preview</h3>
                    <p className="text-gray-300 text-sm">Professional animations and visual effects</p>
                    <p className="text-yellow-400 text-xs mt-2">Click to play video</p>
                  </div>
                </div>
                
                {/* Play/Pause overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center z-20">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={24} className="text-white ml-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-6 leading-tight">
                  Motion Graphics and <span className="text-yellow-400">Animations</span>
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  Simplify the process of building customer trust by using our product review app to gather authentic reviews from multiple platforms, providing valuable social proof!
                </p>
              </div>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-black uppercase text-sm tracking-widest hover:bg-white transition-all">
                  FREE TRIAL
                </button>
                <button className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-black uppercase text-sm tracking-widest hover:border-yellow-500 hover:text-yellow-500 transition-all">
                  Learn More
                </button>
              </div>

              {/* Features List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8">
                {[
                  "Logo Animations",
                  "Product Videos", 
                  "Social Media Content",
                  "Brand Storytelling"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-gray-300 text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Portfolio Grid */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              Our <span className="text-yellow-500">Work</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1,2,3,4,5,6,7,8].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center group hover:bg-yellow-100 transition-all cursor-pointer"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-400 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Zap size={24} className="text-white" />
                  </div>
                  <p className="font-bold text-gray-700">3D Project {item}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Reliable Creative Trendy Section */}
      <section className="py-32 px-6 bg-black text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4 mb-12">
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
                RELIABLE
              </h2>
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-yellow-400">
                CREATIVE
              </h2>
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
                TRENDY
              </h2>
            </div>
            
            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed mb-12">
              We combine reliability with creativity to deliver trendy 3D solutions that exceed expectations. Our team stays ahead of industry trends to provide cutting-edge visual experiences.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              {[
                { title: "500+", desc: "Projects Completed", icon: <Award size={32} /> },
                { title: "50+", desc: "Happy Clients", icon: <Users size={32} /> },
                { title: "5+", desc: "Years Experience", icon: <Star size={32} /> }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="text-center"
                >
                  <div className="text-yellow-400 mb-4 flex justify-center">{stat.icon}</div>
                  <div className="text-4xl font-black mb-2">{stat.title}</div>
                  <div className="text-gray-400 uppercase tracking-widest text-sm">{stat.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
            Frequently Asked <span className="text-yellow-500">Questions</span>
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {[
            { q: "What 3D software do you use?", a: "We use industry-standard software including Blender, Maya, 3ds Max, and Cinema 4D." },
            { q: "How long does a 3D project take?", a: "Project timelines vary based on complexity, typically ranging from 1-4 weeks." },
            { q: "Do you provide source files?", a: "Yes, we provide all source files and project assets upon completion." },
            { q: "Can you create VR/AR ready models?", a: "Absolutely! We optimize 3D models for VR/AR platforms and applications." }
          ].map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-50 p-6 rounded-2xl"
            >
              <h3 className="font-black text-lg mb-3">{faq.q}</h3>
              <p className="text-gray-600">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 10. Contact Section */}
      <section className="py-32 px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <h2 className="text-7xl font-black uppercase tracking-tighter">Get In Touch</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="bg-yellow-400 p-3 rounded-xl">
                  <MapPin size={24}/>
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-widest text-xs">Address</h4>
                  <p className="text-gray-500 mt-2 font-medium">
                    123 Design Lane, Creative City <br /> 
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start">
                <div className="bg-black text-white p-3 rounded-xl">
                  <Clock size={24}/>
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-widest text-xs">Working Hours</h4>
                  <p className="text-gray-500 mt-2 font-medium">
                    Monday - Saturday <br /> 
                    09:00 AM - 08:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ y: 50, opacity: 0 }} 
            whileInView={{ y: 0, opacity: 1 }} 
            className="bg-gray-50 p-12 rounded-[50px] border border-gray-100 shadow-xl"
          >
            <h3 className="text-3xl font-black mb-10 uppercase tracking-tight">Start Your Project</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="YOUR NAME *" 
                className="w-full p-5 bg-white border border-gray-100 rounded-2xl font-bold text-xs outline-none focus:border-yellow-400 transition-all" 
              />
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS *" 
                className="w-full p-5 bg-white border border-gray-100 rounded-2xl font-bold text-xs outline-none focus:border-yellow-400 transition-all" 
              />
              <textarea 
                placeholder="PROJECT DETAILS *" 
                rows={4} 
                className="w-full p-5 bg-white border border-gray-100 rounded-2xl font-bold text-xs outline-none focus:border-yellow-400 transition-all"
              />
              <button className="w-full bg-yellow-500 hover:bg-black text-white py-6 rounded-2xl font-black uppercase text-xs tracking-[4px] shadow-lg transition-all">
                Submit Project Request
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="bg-black text-white py-24 px-6 md:px-16 rounded-t-[60px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-white text-black px-2 py-1 font-black text-xl">VG</div>
                <span className="font-black uppercase tracking-tighter text-xl">Vizual Graphics</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Professional 3D modeling, CGI rendering, and visual effects services for businesses worldwide.
              </p>
            </div>
            
            <div>
              <h4 className="font-black uppercase tracking-widest text-sm mb-6">Services</h4>
              <div className="space-y-3 text-gray-400">
                <p>3D Modeling</p>
                <p>CGI Rendering</p>
                <p>Animation</p>
                <p>Product Visualization</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-black uppercase tracking-widest text-sm mb-6">Company</h4>
              <div className="space-y-3 text-gray-400">
                <p>About Us</p>
                <p>Portfolio</p>
                <p>Careers</p>
                <p>Contact</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-black uppercase tracking-widest text-sm mb-6">Connect</h4>
              <div className="flex gap-4 mb-6">
                <FaFacebook className="hover:text-yellow-400 cursor-pointer transition-colors" size={24} />
                <FaLinkedin className="hover:text-yellow-400 cursor-pointer transition-colors" size={24} />
                <FaInstagram className="hover:text-yellow-400 cursor-pointer transition-colors" size={24} />
              </div>
              <p className="text-gray-400">info@vizualgraphics.com</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2026 Vizual Graphics. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ThreeDCGISection;
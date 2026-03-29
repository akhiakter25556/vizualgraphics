"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MoveRight, CheckCircle2, Star, Clock, Users, Award } from "lucide-react";

export default function BackgroundRemoveSection() {
  return (
    <div className="bg-white text-black selection:bg-yellow-200 overflow-x-hidden font-sans">
      {/* 1. Hero Section with Video Background */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-black">
        {/* Background Video/Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black opacity-90" />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
        </div>

        <div className="container relative z-10 mx-auto px-6 py-20 text-center">
          {/* Typography: Highlighted Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-[1.1]">
              <span className="text-yellow-400">BACKGROUND</span> <br />
              REMOVAL SERVICES
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
              Professional background removal services for e-commerce, portraits, and product photography. Get clean, precise results with fast turnaround times.
            </p>
          </motion.div>

          {/* Smart CTA Buttons with Hover Effects */}
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <button className="group relative bg-white text-black px-10 py-5 rounded-sm font-bold uppercase text-xs tracking-[3px] overflow-hidden transition-all hover:pr-14">
              <span className="relative z-10 flex items-center gap-2">
                Free Trial <MoveRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-yellow-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button className="text-white border border-white/30 px-10 py-5 rounded-sm font-bold uppercase text-xs tracking-[3px] hover:bg-white hover:text-black transition-all">
              View Portfolio
            </button>
          </motion.div>

          {/* Trust Badges/Features */}
          <motion.div 
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {["High-Quality Results", "Precisely Edited", "Fast Delivery", "24/7 Support"].map((feature, i) => (
              <div key={i} className="flex items-center justify-center gap-2 text-white/70 text-sm font-bold uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4 text-yellow-400" />
                {feature}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dynamic Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-1 h-2 bg-yellow-400 rounded-full" />
        </motion.div>
      </section>

      {/* 2. Professional Background Removal Services */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              Professional <span className="text-yellow-500">Background Removal</span> Services
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              We differentiate ourselves from other image editing companies with our unique approach to split the editing process into objective and subjective steps.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Simple Background Remove", 
                price: "Starting $2", 
                desc: "Basic background removal for simple objects",
                features: ["Clean edges", "White background", "24hr delivery", "1 revision"]
              },
              { 
                title: "Complex Background Remove", 
                price: "Starting $5", 
                desc: "Advanced removal for complex shapes and hair",
                features: ["Hair masking", "Complex shapes", "Natural edges", "2 revisions"]
              },
              { 
                title: "Bulk Background Remove", 
                price: "Starting $1.5", 
                desc: "Volume discounts for large orders",
                features: ["Volume pricing", "Consistent quality", "Fast turnaround", "Dedicated support"]
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="text-center">
                  <h3 className="text-2xl font-black mb-4 group-hover:text-yellow-500 transition-colors">
                    {service.title}
                  </h3>
                  <div className="text-3xl font-black text-yellow-500 mb-4">{service.price}</div>
                  <p className="text-gray-600 mb-6">{service.desc}</p>
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 size={16} className="text-yellow-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-yellow-500 text-white py-3 rounded-lg font-bold hover:bg-black transition-all">
                    Order Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Use Photo Background Removal */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="relative"
          >
            <Image 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=500&fit=crop&q=80" 
              alt="Background Removal Example"
              width={600}
              height={500}
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-black p-6 rounded-2xl">
              <div className="text-3xl font-black">99%</div>
              <div className="text-sm font-bold uppercase tracking-widest">Accuracy</div>
            </div>
          </motion.div>
          
          <div className="space-y-8">
            <div>
              <span className="text-yellow-500 font-black uppercase tracking-[6px] text-[10px] mb-4 block">
                Professional Quality
              </span>
              <h2 className="text-5xl font-black uppercase leading-tight tracking-tighter mb-6">
                Why Use Photo <span className="text-yellow-500">Background Removal</span> for eCommerce?
              </h2>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              Professional background removal enhances your product images, increases sales conversion, and creates a consistent brand experience across all your marketing materials.
            </p>
            
            <div className="space-y-4">
              {[
                "Increase conversion rates by up to 40%",
                "Create consistent product catalogs",
                "Professional marketplace compliance",
                "Enhanced brand presentation"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-yellow-500" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>
            
            <button className="flex items-center gap-3 font-black uppercase text-sm tracking-widest text-yellow-600 hover:text-black transition-colors">
              Learn More <MoveRight size={18}/>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Dependable, Innovative, Experienced */}
      <section className="py-32 px-6 bg-black text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4 mb-12">
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
                DEPENDABLE
              </h2>
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-yellow-400">
                INNOVATIVE
              </h2>
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
                EXPERIENCED
              </h2>
            </div>
            
            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed mb-12">
              With over 5 years of experience and 10,000+ satisfied clients, we deliver consistent, high-quality background removal services that exceed expectations.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              {[
                { title: "10K+", desc: "Images Processed", icon: <Award size={32} /> },
                { title: "5+", desc: "Years Experience", icon: <Clock size={32} /> },
                { title: "99%", desc: "Client Satisfaction", icon: <Star size={32} /> }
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

      {/* 5. See Our Work */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              See Our <span className="text-yellow-500">Work</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop&q=80",
                title: "Product Background Remove"
              },
              {
                id: 2,
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&q=80",
                title: "Fashion Background Remove"
              },
              {
                id: 3,
                image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&q=80",
                title: "Jewelry Background Remove"
              },
              {
                id: 4,
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&q=80",
                title: "Shoe Background Remove"
              },
              {
                id: 5,
                image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=400&fit=crop&q=80",
                title: "Apparel Background Remove"
              },
              {
                id: 6,
                image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop&q=80",
                title: "Electronics Background Remove"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="aspect-square bg-gray-200 relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-black text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">Professional background removal with clean edges</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. High-Quality Results & Precisely Edited */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl font-black uppercase leading-tight tracking-tighter mb-6">
                High-Quality <span className="text-yellow-500">Results</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our expert team ensures every image meets the highest quality standards with precise edge detection and natural-looking results.
              </p>
            </div>
            
            <div className="space-y-6">
              {[
                { title: "Precise Edge Detection", desc: "Advanced algorithms for perfect cutouts" },
                { title: "Natural Hair Masking", desc: "Specialized techniques for complex hair details" },
                { title: "Color Matching", desc: "Seamless integration with new backgrounds" },
                { title: "Quality Assurance", desc: "Multiple review stages for perfection" }
              ].map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={20} className="text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="relative"
          >
            <Image 
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=500&fit=crop&q=80" 
              alt="High Quality Results"
              width={600}
              height={500}
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 7. Pricing Section */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-16">
            Don't Let <span className="text-yellow-500">Backgrounds Hold</span> You Back!
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { service: "Simple", price: "$2", time: "24 hours" },
              { service: "Complex", price: "$5", time: "48 hours" },
              { service: "Super Complex", price: "$8", time: "72 hours" }
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <h3 className="text-2xl font-black mb-4">{plan.service}</h3>
                <div className="text-4xl font-black text-yellow-500 mb-2">{plan.price}</div>
                <div className="text-gray-600 mb-6">per image</div>
                <div className="text-sm text-gray-500 mb-8">Delivery: {plan.time}</div>
                <button className="w-full bg-yellow-500 text-white py-3 rounded-lg font-bold hover:bg-black transition-all">
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
          
          <button className="bg-black text-white px-12 py-5 rounded-full font-black uppercase text-xs tracking-[4px] hover:bg-yellow-500 transition-all">
            Request Custom Quote
          </button>
        </div>
      </section>
    </div>
  );
}
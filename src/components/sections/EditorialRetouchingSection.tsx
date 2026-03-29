"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MoveRight, CheckCircle2, Star, Clock, Award } from "lucide-react";

export default function EditorialRetouchingSection() {
  return (
    <div className="bg-white text-black selection:bg-yellow-200 overflow-x-hidden font-sans">
      {/* 1. Hero Section */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
        </div>

        <div className="container relative z-10 mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-[1.1]">
              <span className="text-yellow-400">ECOMMERCE</span> <br />
              RETOUCHING SERVICES
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
              Professional e-commerce photo retouching services for online stores, marketplaces, and product catalogs. High-quality results that drive sales.
            </p>
          </motion.div>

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

          <motion.div 
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {["Product Photos", "E-commerce Ready", "Fast Delivery", "High Quality"].map((feature, i) => (
              <div key={i} className="flex items-center justify-center gap-2 text-white/70 text-sm font-bold uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4 text-yellow-400" />
                {feature}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-1 h-2 bg-yellow-400 rounded-full" />
        </motion.div>
      </section>

      {/* 2. Let's Make Something Great Together! */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="relative"
            >
              <Image 
                src="https://vizualgraphics.com/uploads/ecommerce-retouching-1.webp" 
                alt="Editorial Retouching Example"
                width={628}
                height={320}
                className="rounded-3xl shadow-2xl w-full object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-black p-6 rounded-2xl">
                <div className="text-3xl font-black">Pro</div>
                <div className="text-sm font-bold uppercase tracking-widest">Quality</div>
              </div>
            </motion.div>
            
            <div className="space-y-8">
              <div>
                <span className="text-yellow-500 font-black uppercase tracking-[6px] text-[10px] mb-4 block">
                  Collaboration
                </span>
                <h2 className="text-5xl font-black uppercase leading-tight tracking-tighter mb-6">
                  Let's Make Something <span className="text-yellow-500">Great Together!</span>
                </h2>
              </div>
              
              <p className="text-gray-600 text-lg leading-relaxed">
                Our e-commerce retouching services bring your product images to life with professional quality and commercial appeal. We work with online retailers to create stunning product photos that convert browsers into buyers.
              </p>
              
              <div className="space-y-4">
                {[
                  "Product background removal",
                  "Color correction and enhancement", 
                  "Shadow and reflection creation",
                  "E-commerce ready formatting"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-yellow-500" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="flex items-center gap-3 font-black uppercase text-sm tracking-widest text-yellow-600 hover:text-black transition-colors">
                Start Project <MoveRight size={18}/>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why is E-Commerce Photo Retouching Service Essential? */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <span className="text-yellow-500 font-black uppercase tracking-[6px] text-[10px] mb-4 block">
                Essential Service
              </span>
              <h2 className="text-5xl font-black uppercase leading-tight tracking-tighter mb-6">
                Why is E-Commerce Photo <span className="text-yellow-500">Retouching Service</span> Essential?
              </h2>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              E-commerce photo retouching is crucial for creating compelling product images that drive sales. Professional retouching enhances product appeal, ensures consistency, and builds customer trust through high-quality visuals.
            </p>
            
            <div className="space-y-4">
              {[
                "Increase conversion rates significantly",
                "Create consistent brand presentation",
                "Enhance product appeal and desirability",
                "Build customer trust and confidence"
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
          
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="relative"
          >
            <Image 
              src="https://vizualgraphics.com/uploads/ecommerce-retouching-2.webp" 
              alt="E-commerce Retouching"
              width={646}
              height={590}
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 4. Expert, Reputed, Effective with Video */}
      <section className="py-32 px-6 bg-black text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-4 mb-8">
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                  EXPERT
                </h2>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-yellow-400">
                  REPUTED
                </h2>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                  EFFECTIVE
                </h2>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed mb-12">
                Our expert team delivers reputed quality with effective results. We combine technical expertise with artistic vision to create stunning editorial retouching that exceeds expectations.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "20K+", desc: "Images Retouched", icon: <Award size={32} /> },
                  { title: "10+", desc: "Years Experience", icon: <Clock size={32} /> },
                  { title: "98%", desc: "Client Satisfaction", icon: <Star size={32} /> }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="text-center"
                  >
                    <div className="text-yellow-400 mb-4 flex justify-center">{stat.icon}</div>
                    <div className="text-3xl font-black mb-2">{stat.title}</div>
                    <div className="text-gray-400 uppercase tracking-widest text-sm">{stat.desc}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-[600px] object-cover"
                >
                  <source 
                    src="https://res.cloudinary.com/dnroxwdfm/video/upload/q_auto/f_auto:video/v1//videos/black-dress-model_ntzewo.mp4" 
                    type="video/mp4" 
                  />
                  Your browser does not support the video tag.
                </video>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-sm font-bold uppercase tracking-widest mb-2">Editorial Retouching</div>
                  <div className="text-xs text-gray-300">Professional Enhancement</div>
                </div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-yellow-400 text-black p-4 rounded-2xl">
                <div className="text-2xl font-black">4K</div>
                <div className="text-xs font-bold uppercase tracking-widest">Quality</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Professional E-Commerce Photo Retouching */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              Professional <span className="text-yellow-500">E-Commerce Photo</span> Retouching
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Transform your product images with our professional e-commerce retouching services. Perfect for online stores, marketplaces, and digital catalogs.
            </p>
          </div>
          
          <div className="relative">
            <Image 
              src="https://vizualgraphics.com/uploads/picss.webp" 
              alt="E-commerce Photo Retouching"
              width={1481}
              height={650}
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. Our Offered Services */}
      <section className="py-20 px-6 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              Our Offered <span className="text-yellow-500">Services</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                image: "https://vizualgraphics.com/uploads/before18.webp",
                title: "Fashion Retouching",
                category: "Premium",
                desc: "High-end fashion photography retouching"
              },
              {
                id: 2,
                image: "https://vizualgraphics.com/uploads/before19.webp",
                title: "Beauty Enhancement",
                category: "Advanced",
                desc: "Professional beauty and portrait retouching"
              },
              {
                id: 3,
                image: "https://vizualgraphics.com/uploads/before20.webp",
                title: "Product Retouching",
                category: "Standard",
                desc: "E-commerce product image enhancement"
              },
              {
                id: 4,
                image: "https://vizualgraphics.com/uploads/before21.webp",
                title: "Skin Retouching",
                category: "Premium",
                desc: "Natural skin enhancement and correction"
              },
              {
                id: 5,
                image: "https://vizualgraphics.com/uploads/before22.webp",
                title: "Commercial Retouching",
                category: "Advanced",
                desc: "Commercial photography enhancement"
              },
              {
                id: 6,
                image: "https://vizualgraphics.com/uploads/before23.webp",
                title: "Editorial Enhancement",
                category: "Premium",
                desc: "Magazine-quality editorial retouching"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group border border-gray-100"
              >
                <div className="aspect-square bg-gray-200 relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-black text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why is Visual Graphics the Best E-Commerce Photo Editing Service? */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl font-black uppercase leading-tight tracking-tighter mb-6">
                Why is Visual Graphics the Best <span className="text-yellow-500">E-Commerce Photo</span> Editing Service?
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We combine technical expertise with creative vision to deliver exceptional results. Our team understands the unique requirements of e-commerce photography and delivers consistent, high-quality results.
              </p>
            </div>
            
            <div className="space-y-6">
              {[
                { title: "Expert Team", desc: "Skilled professionals with years of experience" },
                { title: "Fast Turnaround", desc: "Quick delivery without compromising quality" },
                { title: "Consistent Quality", desc: "Reliable results across all projects" },
                { title: "Competitive Pricing", desc: "Affordable rates for premium services" }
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
              src="https://vizualgraphics.com/uploads/before24.webp" 
              alt="Best E-commerce Photo Editing"
              width={600}
              height={500}
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 8. Pricing Section */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-16">
            Ready to Get <span className="text-yellow-500">Started?</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { service: "Basic", price: "$8", desc: "Basic e-commerce retouching" },
              { service: "Standard", price: "$15", desc: "Professional product enhancement" },
              { service: "Premium", price: "$25", desc: "High-end e-commerce finish" }
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <h3 className="text-2xl font-black mb-4">{plan.service}</h3>
                <div className="text-4xl font-black text-yellow-500 mb-2">{plan.price}</div>
                <div className="text-gray-600 mb-6">per image</div>
                <div className="text-sm text-gray-500 mb-8">{plan.desc}</div>
                <button className="w-full bg-yellow-500 text-white py-3 rounded-lg font-bold hover:bg-black transition-all">
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
          
          <p className="text-gray-600 mb-8">Frequently Asked Questions</p>
          <button className="bg-black text-white px-12 py-5 rounded-full font-black uppercase text-xs tracking-[4px] hover:bg-yellow-500 transition-all">
            Contact Support
          </button>
        </div>
      </section>
    </div>
  );
}
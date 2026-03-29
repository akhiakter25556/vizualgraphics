"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MoveRight, CheckCircle2, Star, Clock, Users, Award, Shirt, Target, Zap } from "lucide-react";

export default function GhostMannequinSection() {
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
              <span className="text-yellow-400">GHOST</span> <br />
              MANNEQUIN SERVICES
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
              Professional ghost mannequin effect services for fashion and apparel photography. Create invisible mannequin effects that showcase your clothing perfectly.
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
            {["Invisible Effect", "Natural Look", "Fast Delivery", "Professional Quality"].map((feature, i) => (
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

      {/* 2. Professional Ghost Mannequin Service */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              Professional <span className="text-yellow-500">Ghost Mannequin</span> Service
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              We provide professional ghost mannequin effects that make your clothing appear naturally worn while removing the mannequin completely.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Basic Ghost Effect", 
                price: "Starting $8", 
                desc: "Simple garments with basic ghost mannequin effect",
                icon: <Shirt size={32} />,
                features: ["Basic clothing", "Simple shapes", "24hr delivery", "2 revisions"]
              },
              { 
                title: "Advanced Ghost Effect", 
                price: "Starting $15", 
                desc: "Complex garments with detailed ghost effect",
                icon: <Target size={32} />,
                features: ["Complex clothing", "Multiple layers", "48hr delivery", "3 revisions"]
              },
              { 
                title: "Premium Ghost Effect", 
                price: "Starting $25", 
                desc: "High-end fashion with perfect ghost mannequin",
                icon: <Zap size={32} />,
                features: ["Luxury garments", "Perfect finish", "72hr delivery", "Unlimited revisions"]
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
                  <div className="w-16 h-16 bg-yellow-100 rounded-2xl mx-auto mb-6 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-white transition-all">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-black mb-4 group-hover:text-yellow-500 transition-colors">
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

      {/* 3. Invisible Ghost Mannequin Service for eCommerce */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="relative"
          >
            <Image 
              src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=500&fit=crop&q=80" 
              alt="Ghost Mannequin Example"
              width={600}
              height={500}
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-black p-6 rounded-2xl">
              <div className="text-3xl font-black">95%</div>
              <div className="text-sm font-bold uppercase tracking-widest">Success Rate</div>
            </div>
          </motion.div>
          
          <div className="space-y-8">
            <div>
              <span className="text-yellow-500 font-black uppercase tracking-[6px] text-[10px] mb-4 block">
                E-commerce Solution
              </span>
              <h2 className="text-5xl font-black uppercase leading-tight tracking-tighter mb-6">
                Invisible Ghost <span className="text-yellow-500">Mannequin Service</span> for eCommerce
              </h2>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              Perfect for online stores, our ghost mannequin service creates the illusion that clothing is being worn by an invisible person, giving customers a better understanding of fit and shape.
            </p>
            
            <div className="space-y-4">
              {[
                "Increase sales conversion by 35%",
                "Professional e-commerce presentation",
                "Better product visualization",
                "Consistent brand appearance"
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

      {/* 4. Effective, Reliable, Professional */}
      <section className="py-32 px-6 bg-black text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Text content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-4 mb-8">
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                  EFFECTIVE
                </h2>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-yellow-400">
                  RELIABLE
                </h2>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                  PROFESSIONAL
                </h2>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed mb-12">
                Our ghost mannequin photo editing services allow you to showcase your clothing in a realistic way. Remove the mannequin and achieve a flawless 3D look that highlights the style and fit of your apparel.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "25K+", desc: "Garments Processed", icon: <Award size={32} /> },
                  { title: "6+", desc: "Years Experience", icon: <Clock size={32} /> },
                  { title: "97%", desc: "Client Satisfaction", icon: <Star size={32} /> }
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

            {/* Right side - Video */}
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
                
                {/* Video overlay with branding */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-sm font-bold uppercase tracking-widest mb-2">Ghost Mannequin Effect</div>
                  <div className="text-xs text-gray-300">Professional Fashion Photography</div>
                </div>
              </div>
              
              {/* Floating badge */}
              <div className="absolute -top-6 -right-6 bg-yellow-400 text-black p-4 rounded-2xl">
                <div className="text-2xl font-black">3D</div>
                <div className="text-xs font-bold uppercase tracking-widest">Effect</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Our Work */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              Our <span className="text-yellow-500">Work</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop&q=80",
                title: "Dress Ghost Effect",
                category: "Basic"
              },
              {
                id: 2,
                image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop&q=80",
                title: "Shirt Ghost Mannequin",
                category: "Advanced"
              },
              {
                id: 3,
                image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=400&fit=crop&q=80",
                title: "Jacket Ghost Effect",
                category: "Premium"
              },
              {
                id: 4,
                image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop&q=80",
                title: "Blouse Ghost Mannequin",
                category: "Advanced"
              },
              {
                id: 5,
                image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop&q=80",
                title: "Coat Ghost Effect",
                category: "Premium"
              },
              {
                id: 6,
                image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=400&fit=crop&q=80",
                title: "Sweater Ghost Mannequin",
                category: "Basic"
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
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-black text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">Professional ghost mannequin effect</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. When To Use? */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl font-black uppercase leading-tight tracking-tighter mb-6">
                When To <span className="text-yellow-500">Use?</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Ghost mannequin effects are perfect when you want to showcase clothing in a natural, worn appearance without showing the actual model or mannequin.
              </p>
            </div>
            
            <div className="space-y-6">
              {[
                { title: "E-commerce Product Photos", desc: "Show clothing shape and fit naturally" },
                { title: "Fashion Catalogs", desc: "Professional presentation for print materials" },
                { title: "Online Fashion Stores", desc: "Increase customer confidence in purchases" },
                { title: "Brand Lookbooks", desc: "Consistent styling across collections" }
              ].map((useCase, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={20} className="text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg mb-2">{useCase.title}</h3>
                    <p className="text-gray-600">{useCase.desc}</p>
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
              src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=500&fit=crop&q=80" 
              alt="When to Use Ghost Mannequin"
              width={600}
              height={500}
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 7. How Can We Help? */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-6">
              How Can We <span className="text-yellow-500">Help?</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Our expert team provides comprehensive ghost mannequin solutions tailored to your fashion photography needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Free Consultation", 
                desc: "Discuss your project requirements with our experts",
                icon: "💬"
              },
              { 
                title: "Custom Solutions", 
                desc: "Tailored ghost mannequin effects for unique garments",
                icon: "⚙️"
              },
              { 
                title: "Quality Guarantee", 
                desc: "100% satisfaction guarantee with unlimited revisions",
                icon: "✅"
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-black mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Pricing Section */}
      <section className="py-20 px-6 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-16">
            Still <span className="text-yellow-500">Hesitating?</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { service: "Basic", price: "$8", desc: "Simple garments" },
              { service: "Advanced", price: "$15", desc: "Complex clothing" },
              { service: "Premium", price: "$25", desc: "Luxury fashion" }
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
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
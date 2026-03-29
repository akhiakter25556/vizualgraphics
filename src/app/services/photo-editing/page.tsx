"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Camera, Palette, Scissors } from "lucide-react";

export default function PhotoEditingPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <motion.h1 
                className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Photo <span className="text-yellow-400">Editing</span>
              </motion.h1>
              <motion.p 
                className="text-xl text-gray-300 mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Professional photo editing services for e-commerce, portraits, and commercial photography. Transform your images with expert retouching.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <a 
                  href="/contact"
                  className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-bold hover:bg-white transition-all inline-flex items-center gap-2"
                >
                  Start Editing Project <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: <Scissors className="w-12 h-12" />,
                  title: "Background Removal",
                  description: "Clean, precise background removal for product and portrait photos"
                },
                {
                  icon: <Palette className="w-12 h-12" />,
                  title: "Color Correction",
                  description: "Professional color grading and white balance adjustment"
                },
                {
                  icon: <Camera className="w-12 h-12" />,
                  title: "Photo Retouching",
                  description: "Advanced retouching for fashion, beauty, and commercial photography"
                }
              ].map((service, i) => (
                <motion.div
                  key={i}
                  className="text-center p-8"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                >
                  <div className="text-yellow-500 mb-4 flex justify-center">{service.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-6">Photo Editing Packages</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Basic Editing",
                  price: "$5",
                  unit: "per image",
                  features: ["Color Correction", "Brightness/Contrast", "Basic Retouching", "24hr Delivery", "1 Revision"]
                },
                {
                  title: "Advanced Editing",
                  price: "$15",
                  unit: "per image",
                  features: ["Background Removal", "Object Removal", "Skin Retouching", "12hr Delivery", "3 Revisions"],
                  popular: true
                },
                {
                  title: "Premium Editing",
                  price: "$30",
                  unit: "per image",
                  features: ["Complex Retouching", "Composite Images", "High-end Finishing", "6hr Delivery", "Unlimited Revisions"]
                }
              ].map((service, i) => (
                <motion.div
                  key={i}
                  className={`bg-white p-8 rounded-2xl shadow-lg border-2 ${
                    service.popular ? "border-yellow-500 scale-105" : "border-gray-100"
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {service.popular && (
                    <div className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full text-center mb-4">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl font-black mb-4">{service.title}</h3>
                  <div className="text-4xl font-black text-yellow-500 mb-2">{service.price}</div>
                  <div className="text-gray-600 mb-6">{service.unit}</div>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-yellow-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a 
                    href="/contact"
                    className="w-full bg-yellow-500 text-white py-3 rounded-lg font-bold hover:bg-black transition-all block text-center"
                  >
                    Get Started
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Before/After Gallery */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-6">Before & After Gallery</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {Array.from({ length: 6 }, (_, i) => (
                <motion.div
                  key={i}
                  className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="aspect-video bg-gradient-to-r from-gray-400 to-yellow-400 flex items-center justify-center">
                    <div className="text-white text-xl font-black">Before → After</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">Photo Editing {i + 1}</h3>
                    <p className="text-gray-600">Professional photo editing with color correction and retouching.</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
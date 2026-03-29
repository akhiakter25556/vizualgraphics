"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Monitor, Smartphone, Zap } from "lucide-react";

export default function WebDesignPage() {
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
                Web <span className="text-yellow-400">Design</span>
              </motion.h1>
              <motion.p 
                className="text-xl text-gray-300 mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Modern, responsive websites that convert visitors into customers. Professional web design services for businesses of all sizes.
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
                  Start Your Website <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: <Monitor className="w-12 h-12" />,
                  title: "Responsive Design",
                  description: "Websites that look perfect on all devices and screen sizes"
                },
                {
                  icon: <Zap className="w-12 h-12" />,
                  title: "Fast Loading",
                  description: "Optimized for speed and performance to keep visitors engaged"
                },
                {
                  icon: <Smartphone className="w-12 h-12" />,
                  title: "Mobile First",
                  description: "Designed with mobile users in mind for the best experience"
                }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  className="text-center p-8"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                >
                  <div className="text-yellow-500 mb-4 flex justify-center">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-6">Web Design Packages</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Business Website",
                  price: "$2,999",
                  features: ["5-10 Pages", "Custom Design", "Mobile Responsive", "SEO Optimized", "Contact Forms", "1 Year Support"]
                },
                {
                  title: "E-commerce Store",
                  price: "$4,999",
                  features: ["Product Catalog", "Shopping Cart", "Payment Gateway", "Inventory Management", "Order Tracking", "Admin Panel"],
                  popular: true
                },
                {
                  title: "Landing Page",
                  price: "$999",
                  features: ["Single Page", "Custom Design", "Mobile Responsive", "Contact Form", "Fast Loading", "3 Months Support"]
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
                  <div className="text-4xl font-black text-yellow-500 mb-6">{service.price}</div>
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

        {/* Portfolio Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-6">Recent Projects</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {Array.from({ length: 4 }, (_, i) => (
                <motion.div
                  key={i}
                  className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="aspect-video bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                    <div className="text-white text-2xl font-black">Website {i + 1}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">Project {i + 1}</h3>
                    <p className="text-gray-600">Modern responsive website with custom design and functionality.</p>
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
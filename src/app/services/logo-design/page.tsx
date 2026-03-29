"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import BrandMarquee from "@/components/common/BrandMarquee";

export default function LogoDesignPage() {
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
                Logo <span className="text-yellow-400">Design</span>
              </motion.h1>
              <motion.p 
                className="text-xl text-gray-300 mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Professional logo design services that capture your brand's essence and make a lasting impression.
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
                  Start Your Logo Project <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-6">Our Logo Design Services</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Brand Identity",
                  price: "$299",
                  features: ["Logo Design", "Color Palette", "Typography", "Brand Guidelines"]
                },
                {
                  title: "Logo Package",
                  price: "$199",
                  features: ["3 Logo Concepts", "Unlimited Revisions", "Vector Files", "Social Media Kit"],
                  popular: true
                },
                {
                  title: "Basic Logo",
                  price: "$99",
                  features: ["1 Logo Concept", "3 Revisions", "High-Res Files", "Commercial License"]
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

        {/* Portfolio Showcase */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-6">Logo Portfolio</h2>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              {Array.from({ length: 8 }, (_, i) => (
                <motion.div
                  key={i}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-4xl font-black text-gray-400">LOGO</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trusted Brands Section */}
        <BrandMarquee 
          title="Trusted by Leading Brands"
          speed={35}
        />
      </main>
      <Footer />
    </>
  );
}
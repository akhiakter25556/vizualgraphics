"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import BrandMarquee from "@/components/common/BrandMarquee";

export default function ImagePricingPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section with Image */}
        <section className="relative bg-gray-900 text-white overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://vizualgraphics.com/uploads/image-editing-pricing_2_r6bake.webp"
              alt="Image Editing Pricing"
              fill
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
          </div>
          
          <div className="relative container mx-auto px-6 py-32">
            <div className="max-w-4xl">
              <motion.h1 
                className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Image Editing <span className="text-yellow-400">PRICING</span>
              </motion.h1>
              <motion.p 
                className="text-xl text-gray-300 max-w-3xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                At bZm we always try to offer a solution within your budget. Try the below calculator to get an idea about our Starting price. However, the price will vary depending on the Volume, Consistency, Turnaround time etc. Still confused? Simply reach out to us.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Pricing Calculator Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Side - Service List */}
              <div className="space-y-6">
                <h2 className="text-3xl font-black text-gray-900 mb-8">Select Service</h2>
                
                {[
                  { service: "Clipping Path", price: "$0.5", popular: false },
                  { service: "Background Removal", price: "$0.5", popular: true },
                  { service: "Image Masking", price: "$2", popular: false },
                  { service: "Color Correction", price: "$0.5", popular: false },
                  { service: "Photo Retouching", price: "$5", popular: false },
                  { service: "Jewelry Retouching", price: "$15", popular: false }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      item.popular 
                        ? "border-yellow-500 bg-yellow-50" 
                        : "border-gray-200 hover:border-yellow-300"
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        item.popular ? "border-yellow-500 bg-yellow-500" : "border-gray-300"
                      }`} />
                      <span className="font-bold text-gray-900">{item.service}</span>
                    </div>
                    <span className="font-black text-yellow-600">{item.price}</span>
                  </motion.div>
                ))}
              </div>

              {/* Right Side - Price Calculator */}
              <div className="bg-gray-50 p-8 rounded-2xl">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-black text-gray-900 mb-4">Base Price</h3>
                  <div className="text-6xl font-black text-yellow-500 mb-2">$0.40</div>
                  <p className="text-gray-600">Includes Background removal, Includes Background removal</p>
                </div>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Volume Discount</span>
                    <span className="font-bold text-green-600">-15%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Turnaround Time</span>
                    <span className="font-bold">24 Hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Quality Level</span>
                    <span className="font-bold">Premium</span>
                  </div>
                </div>

                <Link 
                  href="/contact"
                  className="w-full bg-black text-white py-4 rounded-lg font-black uppercase tracking-widest hover:bg-yellow-500 transition-all block text-center"
                >
                  Get Started
                </Link>
                
                <p className="text-center text-sm text-gray-500 mt-4">
                  *For questions on image editing pricing call us
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Three Service Cards */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: "🎯",
                  title: "Bulk Processing",
                  description: "High volume image processing with consistent quality and fast turnaround times."
                },
                {
                  icon: "⚡",
                  title: "Fast Turnaround",
                  description: "Quick delivery without compromising on quality. Get your images back in 24 hours."
                },
                {
                  icon: "💎",
                  title: "Premium Quality",
                  description: "Professional-grade editing with attention to detail and pixel-perfect results."
                }
              ].map((card, i) => (
                <motion.div
                  key={i}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                >
                  <div className="text-4xl mb-4">{card.icon}</div>
                  <h3 className="text-xl font-black mb-4">{card.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{card.description}</p>
                  <button className="mt-6 bg-yellow-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-black transition-all">
                    Learn More
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trusted Brands Section */}
        <BrandMarquee 
          title="From Startups to the World's Largest Companies"
          speed={25}
        />

        {/* Solution Partner Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-black text-gray-900 mb-6">
                  Solution Partner For High Volume Image Editing
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  We are your dedicated editing team - providing solutions for your image editing needs. Our team of skilled graphic designers are experienced in working with high volume image editing projects and can handle any type of image editing requirements.
                </p>
                
                <div className="space-y-4 mb-8">
                  {[
                    "Dedicated team of expert editors",
                    "Scalable solutions for any volume",
                    "Consistent quality across all projects",
                    "24/7 customer support"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-yellow-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Link 
                  href="/contact"
                  className="bg-black text-white px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:bg-yellow-500 transition-all flex items-center gap-2"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="relative">
                <Image
                  src="https://vizualgraphics.com/uploads/solution-partner-banner_f6gxn0.webp"
                  alt="Solution Partner"
                  width={720}
                  height={500}
                  className="rounded-2xl shadow-2xl w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-gray-900 mb-4">
                Frequently Asked <span className="text-yellow-500">Questions</span>
              </h2>
            </div>
            
            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  question: "What types of images do you edit?",
                  answer: "We edit all types of images including product photos, portraits, real estate, fashion, and more."
                },
                {
                  question: "What is the cost of image editing?",
                  answer: "Our pricing starts from $0.40 per image and varies based on complexity, volume, and turnaround time."
                },
                {
                  question: "What is the cost of this editing services?",
                  answer: "The cost depends on the specific service required. Please use our calculator above for an estimate."
                },
                {
                  question: "Do you offer free trial?",
                  answer: "Yes, we offer a free trial for new customers to test our quality and service."
                },
                {
                  question: "How will I get output?",
                  answer: "We deliver edited images through secure cloud storage or your preferred delivery method."
                },
                {
                  question: "What is the format we will get the output?",
                  answer: "We provide output in all major formats including JPEG, PNG, PSD, TIFF, and more as per your requirements."
                }
              ].map((faq, i) => (
                <motion.div
                  key={i}
                  className="bg-gray-50 p-6 rounded-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <h3 className="font-bold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-black text-white">
          <div className="container mx-auto px-6 text-center">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-left">
                <h2 className="text-4xl font-black mb-6">
                  WANT TO START A PROJECT WITH US?
                </h2>
                <Link
                  href="/contact"
                  className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:bg-white transition-all"
                >
                  Contact Us
                </Link>
              </div>
              
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop&q=80"
                  alt="Start Project"
                  width={600}
                  height={400}
                  className="rounded-2xl w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
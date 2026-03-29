"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Check, ArrowRight, Sparkles, Zap, Play, Award, 
  Clock, Target, Lightbulb, TrendingUp, Shield, Users,
  Palette, Film, Wand2, ChevronDown, ChevronUp
} from "lucide-react";

// Pricing Plans Data
const pricingPlans = [
  {
    id: "basic",
    name: "BASIC",
    price: "$4.00",
    bgColor: "bg-gradient-to-br from-yellow-50 to-yellow-100",
    textColor: "text-amber-900",
    buttonColor: "bg-black hover:bg-yellow-600",
    features: [
      "Editing",
      "Color Grading",
      "File Format Transcoding",
      "Color Correction",
      "30 sec Reviews Required",
      "Resolution up to - 1080 by 1920 px"
    ]
  },
  {
    id: "intermediate",
    name: "INTERMEDIATE",
    price: "$8.49",
    bgColor: "bg-gradient-to-br from-yellow-100 to-yellow-200",
    textColor: "text-amber-900",
    buttonColor: "bg-black hover:bg-yellow-700",
    isPopular: true,
    features: [
      "Complete all the Basic features",
      "Editing",
      "Color Grading",
      "File Format Transcoding",
      "Noise Reduction/Temperature",
      "Audio level",
      "Background Music or Voice Over",
      "White Balance/Temperature",
      "Adjustment",
      "Rotation and Straightening",
      "Basic text or animation or graphics",
      "Essential VFX animation",
      "Color Correction in Essential VFX",
      "Framing Tool (change composition)",
      "Load speed",
      "Audio level"
    ]
  },
  {
    id: "advanced",
    name: "ADVANCED",
    price: "$10.49",
    bgColor: "bg-gradient-to-br from-yellow-200 to-yellow-300",
    textColor: "text-amber-900",
    buttonColor: "bg-black hover:bg-yellow-800",
    features: [
      "Editing",
      "3D Text",
      "Cropping",
      "Adjustment",
      "Audio level/VFX Rate",
      "White Balance/Temperature",
      "Adjustment",
      "Sharpening",
      "Technology",
      "Color Grading",
      "File Format Transcoding",
      "Titles-Captions",
      "Cropping Ratio",
      "Sound Level/Color Correction",
      "Noise Mask, Denoise Adjusted (AI) and Manual",
      "Color Correction in Essential VFX",
      "2D & 3D CGI Clip Conversion",
      "Audio Mixer (Ai Audio) AI Sub Audio Alignment",
      "Load speed",
      "Background Music or Voice Over AI",
      "Color Expert",
      "AI Sag Test1"
    ]
  }
];

// Services Data
const services = [
  {
    icon: Palette,
    title: "Outstanding Quality, Cost-Effective",
    description: "Premium, budget-friendly solutions that elevate brands without compromising quality. We make high-quality editing possible within your budget."
  },
  {
    icon: Award,
    title: "White Balance/Temperature Correction",
    description: "Perfect color temperature for natural, professional-looking videos. We ensure accurate skin tones and color consistency."
  },
  {
    icon: Target,
    title: "Navigate to Protocol",
    description: "Establish a standard to talk with our specialist and the output. We follow industry-standard protocols and guidelines."
  },
  {
    icon: Shield,
    title: "Advanced Color Correction",
    description: "Expert color grading with advanced techniques to ensure your video's aesthetic excellence."
  },
  {
    icon: Film,
    title: "Naturally True Tone",
    description: "Achieve the highest quality of color in the natural range. We maintain natural-looking colors while enhancing vibrancy."
  },
  {
    icon: Clock,
    title: "You Deadline",
    description: "We stay one day ahead of your project deadline and we guarantee it early delivery at no extra cost."
  },
  {
    icon: Lightbulb,
    title: "Fair & Low Cost Consultant",
    description: "Get expert advice at a reasonable cost. Our consultants help you make the right choices for your video projects."
  },
  {
    icon: Wand2,
    title: "Cropping Plan- video to portrait, square, widescreen or any custom size",
    description: "Flexible cropping options for all platforms and aspect ratios."
  },
  {
    icon: TrendingUp,
    title: "Editted Video Supports- will create all social media file size & type",
    description: "Optimized outputs for every social platform with perfect specifications."
  },
  {
    icon: Users,
    title: "Visual effects- complex to simple or just a static image to a video",
    description: "From simple transitions to complex VFX, we bring your creative vision to life."
  }
];


// const faqs = [
//   { question: "What types of design do you offer?", answer: "We offer comprehensive video editing, color grading, and VFX." },
//   { question: "Do you offer free trial?", answer: "Yes! Contact us to claim your free edit." }
// ];

const brandNames = ["ASICS", "ACCENTURE", "ALDO", "PACSUN", "BESTSELLER", "NIKE", "ADIDAS"];
// FAQ Data
const faqs = [
  {
    question: "What types of design do you offer?",
    answer: "We offer comprehensive video editing services including color grading, VFX, motion graphics, audio mixing, and complete post-production solutions for all types of videos."
  },
  {
    question: "What pricing will service have?",
    answer: "Our pricing is transparent and fixed based on complexity. We offer three tiers: Basic ($4), Intermediate ($8.49), and Advanced ($10.49) to suit different needs and budgets."
  },
  {
    question: "What is the cost of photo editing services?",
    answer: "Photo editing is priced separately based on complexity. Please contact us for detailed photo editing pricing or visit our photo editing pricing page."
  },
  {
    question: "Do you offers free trial?",
    answer: "Yes! We offer a free trial for new clients to experience our quality and service. Contact us to claim your free edit."
  },
  {
    question: "How can I get started?",
    answer: "Simply click 'Start Now' on any package, fill out the brief form, and our team will contact you within 24 hours to discuss your project requirements."
  },
  {
    question: "What if I'm not satisfied with the results?",
    answer: "We offer unlimited revisions until you're 100% satisfied. Your happiness is our priority, and we work closely with you to achieve your vision."
  }
];

// 2. Updated Brands Data with real SVG logos (using SVGL or similar CDN)
const brands = [
  { 
    name: "ASICS", 
    logo: "https://cdnjs.cloudflare.com/ajax/libs/simple-icons/11.10.0/asics.svg" 
  },
  { 
    name: "ACCENTURE", 
    logo: "https://cdnjs.cloudflare.com/ajax/libs/simple-icons/11.10.0/accenture.svg" 
  },
  { 
    name: "ALDO", 
    // Aldo-র জন্য এই ক্লিন টেক্সট লোগোটি ব্যবহার করুন
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Aldo_Group_logo.svg/512px-Aldo_Group_logo.svg.png" 
  },
  { 
    name: "PACSUN", 
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/PacSun_logo.svg/512px-PacSun_logo.svg.png" 
  },
  { 
    name: "BESTSELLER", 
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Bestseller_Logo.svg/512px-Bestseller_Logo.svg.png" 
  }
];

// আপনার অ্যানিমেশন সেকশনটি এভাবে আপডেট করুন (সরাসরি কপি-পেস্ট করুন)
<div className="relative flex overflow-x-hidden border-y border-gray-100 py-10 bg-white">
  <motion.div
    className="flex whitespace-nowrap gap-16 items-center"
    animate={{ x: ["0%", "-50%"] }}
    transition={{
      ease: "linear",
      duration: 25,
      repeat: Infinity,
    }}
  >
    {/* ১০ বার লুপ করছি যাতে স্ক্রলটা স্মুথ হয় */}
    {[...brands, ...brands, ...brands].map((brand, index) => (
      <div 
        key={index} 
        className="flex-shrink-0 w-32 md:w-48 px-4 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100"
      >
        <img
          src={brand.logo}
          alt={brand.name}
          className="h-10 md:h-14 w-auto object-contain"
          onError={(e) => {
            // যদি কোনো লোগো লোড না হয় তবে এটি টেক্সট দেখাবে
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
    ))}
  </motion.div>
</div>


export default function VideoEditingPricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleStartProject = () => {
    window.open('https://wa.me/YOUR_NUMBER?text=Hello, I want to start a video editing project', '_blank');
  };

  const handleGetPackage = (planName: string, price: string) => {
    const message = encodeURIComponent(`Hello Visual Graphics, I'm interested in the ${planName} package (${price})`);
    window.open(`https://wa.me/YOUR_NUMBER?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-yellow-50/30 to-white">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-4 tracking-tight leading-none">
                Video Editing
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">
                  Price
                </span>
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed"
            >
              Work at your own time! We can help you meet complete video editing goals on a{" "}
              <span className="text-yellow-400 font-semibold">limited budget</span>. Contact us for a{" "}
              <span className="text-yellow-400 font-semibold">special price</span>
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-yellow-500/50 transition-all duration-300 inline-flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Get Started
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center p-2"
            >
              <div className="w-1 h-2 bg-yellow-400 rounded-full"></div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ===== OUR PACKAGES SECTION ===== */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">Packages</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
              Whether you need a simple touchup or comprehensive quality,{" "}
              <span className="font-semibold text-gray-800"> We make high-quality editing possible within your budget</span>.{" "}
              For a custom package, please{" "}
              <span className="font-semibold text-gray-800">visit our free trial</span> which provides a personalized rate quote to fit your budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-3xl p-8 ${plan.bgColor} shadow-xl hover:shadow-2xl transition-all duration-500 group ${
                  plan.isPopular ? 'ring-4 ring-yellow-500 scale-105' : ''
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-600 text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-sm font-black uppercase tracking-widest text-amber-800 mb-4">
                    {plan.name}
                  </h3>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-5xl font-black text-amber-900">{plan.price}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 min-h-[400px]">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <div className="mt-0.5 flex-shrink-0">
                        <div className="w-5 h-5 rounded-full bg-yellow-600 flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      <span className={`${plan.textColor} font-medium leading-snug`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleGetPackage(plan.name, plan.price)}
                  className={`w-full py-4 rounded-xl font-bold text-white ${plan.buttonColor} shadow-lg transition-all duration-300 uppercase tracking-wide text-sm`}
                >
                  Start Now →
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMPETITIVE SECTION ===== */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <h3 className="text-6xl font-black mb-4">
                  <span className="text-gray-800">Competitive</span>
                  <span className="block text-gray-400 text-4xl mt-2">without sacrificing quality</span>
                </h3>
              </div>

              <div>
                <h3 className="text-6xl font-black mb-4">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">
                    Transparent
                  </span>
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We help our customers create optimal content to convey their core brand message and win in our first competitive pricing.
                </p>
              </div>

              <div>
                <h3 className="text-6xl font-black text-gray-800">
                  Competitive
                </h3>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                <img
                  src="https://vizualgraphics.com/uploads/photographer.webp"
                  alt="Photographer at work"
                  className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Stats Badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-gray-900">15k+</div>
                    <div className="text-xs text-gray-600 font-semibold">Projects Done</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== OUR APPROACH SECTION ===== */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            {/* Left Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 md:order-1"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                <img
                  src="https://vizualgraphics.com/uploads/model-smile.webp"
                  alt="Happy client"
                  className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Floating Badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -top-6 -right-6 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-2xl shadow-xl p-6 text-white"
              >
                <div className="text-center">
                  <div className="text-3xl font-black">100%</div>
                  <div className="text-xs font-semibold uppercase tracking-wider">Satisfaction</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8 order-1 md:order-2"
            >
              <div>
                <h2 className="text-5xl md:text-6xl font-black mb-6">
                  Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">Approach</span>
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  We strive each year to be the best team to worry the least, we want to let the clients say what you just imagined and you are able to think about on your business.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Memorable</h4>
                    <p className="text-gray-600">
                      your are memorable when to the clients
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <Lightbulb className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Creativity</h4>
                    <p className="text-gray-600">
                      on the process to the needs you
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Unlimited</h4>
                    <p className="text-gray-600">
                      we think about on your business
                    </p>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, x: 5 }}
                className="bg-black text-white px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2 hover:bg-yellow-600 transition-colors"
              >
                Start Your →
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO EDITING SERVICES SECTION ===== */}
      <section className="py-24 bg-gradient-to-br from-yellow-50/50 to-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              Video Editing <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">Services</span>
            </h2>
            <p className="text-gray-600 max-w-4xl mx-auto text-lg leading-relaxed">
              We believe in the power of transformation, we believe in a product as it could be. Our industry standard and production qualified editors will give us the opportunity to design the best editing work.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <service.icon className="w-8 h-8 text-yellow-600" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center text-yellow-600 font-semibold group-hover:gap-2 transition-all">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BRANDS SECTION ===== */}


// 3. Replace your existing Brands section with this:
{/* ===== BRANDS SECTION (Infinite Scroll) ===== */}
{/* 3. BRANDS SECTION (LEFT TO RIGHT SCROLL) */}
      <section className="py-20 bg-white border-y border-gray-100 overflow-hidden">
        <div className="container mx-auto px-6 mb-10 text-center">
          <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">Trusted by global brands</p>
        </div>
        <div className="flex select-none">
          <motion.div
            className="flex whitespace-nowrap gap-20 items-center"
            animate={{ x: ["-50%", "0%"] }} // বাম থেকে ডানে চলাচলের জন্য
            transition={{ ease: "linear", duration: 15, repeat: Infinity }}
          >
            {[...brandNames, ...brandNames, ...brandNames].map((name, i) => (
              <span key={i} className="text-4xl md:text-5xl font-black text-gray-200 hover:text-yellow-500 transition-colors cursor-default">
                {name}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="py-24 bg-gradient-to-br from-yellow-50/50 to-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">Question</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-yellow-50/50 transition-colors"
                >
                  <span className="font-bold text-gray-900 text-lg pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0">
                    {openFaq === index ? (
                      <ChevronUp className="w-6 h-6 text-yellow-600" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>
                
                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === index ? "auto" : 0,
                    opacity: openFaq === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FOOTER SECTION ===== */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                WANT TO START
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">
                  A PROJECT WITH US?
                </span>
              </h2>
              
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                We are just one email or call away. Let's create something amazing together.
              </p>

              <motion.button
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStartProject}
                className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:shadow-yellow-500/50 transition-all duration-300 inline-flex items-center gap-3"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://vizualgraphics.com/uploads/f2.jpg"
                  alt="Video editing workspace"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>

              {/* Play Button Overlay */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl group"
                >
                  <Play className="w-8 h-8 text-yellow-600 ml-1 group-hover:scale-110 transition-transform" />
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
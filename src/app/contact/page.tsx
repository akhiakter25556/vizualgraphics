"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { sendEmail } from "@/lib/emailjs";

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        phone: "",
        email: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
    const [activeContactMethod, setActiveContactMethod] = useState("form");

    const contactMethods = [
        { id: "form", label: "Contact Form", icon: "📝", description: "Send us a detailed message" },
        { id: "phone", label: "Phone Call", icon: "📞", description: "Speak directly with our team" },
        { id: "email", label: "Email Us", icon: "✉️", description: "Send us an email directly" },
        { id: "location", label: "Visit Us", icon: "📍", description: "Find our office location" }
    ];

    const scrollToContent = () => {
        const contentSection = document.getElementById('contact-content');
        if (contentSection) {
            contentSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleContactMethodChange = (methodId: string) => {
        setActiveContactMethod(methodId);
        // Small delay to allow state update, then scroll
        setTimeout(() => {
            scrollToContent();
        }, 100);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus("idle");

        try {
            const result = await sendEmail({
                from_name: formData.name,
                from_email: formData.email,
                company: formData.company,
                phone: formData.phone,
                message: formData.message,
                to_name: "Visual Graphics Team"
            });

            if (result.success) {
                setSubmitStatus("success");
                setFormData({
                    name: "",
                    company: "",
                    phone: "",
                    email: "",
                    message: ""
                });
            } else {
                setSubmitStatus("error");
            }
        } catch (error) {
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full min-h-screen bg-white text-slate-900 font-sans">
            <Header />
            
            <section className="relative text-center py-24 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center mt-16">
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative z-10 max-w-6xl mx-auto px-6">
                    <motion.h1 
                        className="text-6xl md:text-8xl font-black text-yellow-300 tracking-widest"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        HELLO !
                    </motion.h1>
                    <motion.p 
                        className="mt-4 text-white text-lg md:text-2xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Let&apos;s stay connected. Always pleased to hear from you.
                    </motion.p>
                    
                    {/* Contact Methods Navbar */}
                    <motion.div 
                        className="mt-12 bg-white/10 backdrop-blur-md rounded-2xl p-2 max-w-4xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="flex flex-wrap justify-center gap-2">
                            {contactMethods.map((method, index) => (
                                <button
                                    key={method.id}
                                    onClick={() => handleContactMethodChange(method.id)}
                                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 uppercase tracking-wider relative overflow-hidden group ${
                                        activeContactMethod === method.id
                                            ? "bg-yellow-500 text-white shadow-lg shadow-yellow-200 scale-105"
                                            : "bg-white/20 text-white hover:bg-white/30 hover:shadow-md"
                                    }`}
                                    style={{
                                        animationDelay: `${index * 0.1}s`
                                    }}
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        <span>{method.icon}</span>
                                        <span className="hidden sm:inline">{method.label}</span>
                                    </span>
                                    {activeContactMethod === method.id && (
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600"
                                            layoutId="activeContactTab"
                                            initial={false}
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                        
                        {/* Active Method Info */}
                        <motion.div 
                            className="mt-4 text-center"
                            key={activeContactMethod}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <p className="text-white/80 text-sm font-medium">
                                {contactMethods.find(method => method.id === activeContactMethod)?.description}
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            <section id="contact-content" className="max-w-7xl mx-auto px-6 md:px-12 py-16">
                {/* Dynamic Content Based on Active Contact Method */}
                <motion.div
                    key={activeContactMethod}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {activeContactMethod === "form" && (
                        <div className="grid md:grid-cols-2 gap-10 items-start">
                            <div className="bg-white border border-gray-200 shadow-lg rounded-3xl p-8">
                                <h2 className="text-3xl font-black text-slate-900 mb-4">Send us a message</h2>
                                <p className="text-sm text-slate-600 mb-8">Fill this form &amp; we&apos;ll get back to you as soon as possible.</p>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {submitStatus === "success" && (
                                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                                            Thank you! Your message has been sent successfully. We'll get back to you soon.
                                        </div>
                                    )}
                                    {submitStatus === "error" && (
                                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                                            Sorry, there was an error sending your message. Please try again or contact us directly.
                                        </div>
                                    )}
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input 
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-yellow-400" 
                                            placeholder="Name *" 
                                            required 
                                        />
                                        <input 
                                            name="company"
                                            value={formData.company}
                                            onChange={handleInputChange}
                                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-yellow-400" 
                                            placeholder="Company Name *" 
                                            required 
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input 
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-yellow-400" 
                                            placeholder="Phone Number *" 
                                            required 
                                        />
                                        <input 
                                            type="email" 
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-yellow-400" 
                                            placeholder="Email *" 
                                            required 
                                        />
                                    </div>
                                    <textarea 
                                        rows={6} 
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-yellow-400" 
                                        placeholder="Message *" 
                                        required 
                                    />
                                    <button 
                                        type="submit" 
                                        disabled={isSubmitting}
                                        className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-lg py-3 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                    </button>
                                </form>
                            </div>

                            <div className="rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-50 via-slate-100 to-white border border-gray-100">
                                <img
                                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
                                    alt="Contact Illustration"
                                    className="w-full h-[420px] object-cover"
                                />
                                <div className="p-8">
                                    <h3 className="text-2xl font-black mb-4">Get in Touch</h3>
                                    <p className="text-slate-700 leading-relaxed mb-4">
                                        Ready to transform your visual content? Let's discuss your project requirements and create something amazing together.
                                    </p>
                                    <div className="space-y-2">
                                        <p className="text-slate-600">📧 info@vizualgraphics.com</p>
                                        <p className="text-slate-600">📞 +8801799586088</p>
                                        <p className="text-slate-600">⏰ Mon-Fri: 9AM-6PM (GMT+6)</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeContactMethod === "phone" && (
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="bg-white border border-gray-200 shadow-lg rounded-3xl p-12">
                                <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="text-4xl">📞</span>
                                </div>
                                <h2 className="text-4xl font-black text-slate-900 mb-6">Call Us Directly</h2>
                                <p className="text-lg text-slate-600 mb-8">Speak with our team for immediate assistance and project consultation.</p>
                                
                                <div className="grid md:grid-cols-2 gap-6 mb-8">
                                    <div className="bg-gray-50 rounded-2xl p-6">
                                        <h3 className="text-xl font-bold mb-3">Bangladesh Office</h3>
                                        <p className="text-2xl font-black text-yellow-600 mb-2">+8801799586088</p>
                                        <p className="text-sm text-slate-600">Available: Mon-Fri, 9AM-6PM (GMT+6)</p>
                                    </div>
                                    <div className="bg-gray-50 rounded-2xl p-6">
                                        <h3 className="text-xl font-bold mb-3">WhatsApp</h3>
                                        <p className="text-2xl font-black text-green-600 mb-2">+8801799586088</p>
                                        <p className="text-sm text-slate-600">Quick responses, 24/7 availability</p>
                                    </div>
                                </div>
                                
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <a href="tel:+8801799586088" className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded-xl transition">
                                        📞 Call Now
                                    </a>
                                    <a href="https://wa.me/8801799586088" className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-xl transition">
                                        💬 WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeContactMethod === "email" && (
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="bg-white border border-gray-200 shadow-lg rounded-3xl p-12">
                                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="text-4xl">✉️</span>
                                </div>
                                <h2 className="text-4xl font-black text-slate-900 mb-6">Email Us</h2>
                                <p className="text-lg text-slate-600 mb-8">Send us detailed project requirements and get a comprehensive quote.</p>
                                
                                <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                                    <h3 className="text-2xl font-bold mb-4">Primary Email</h3>
                                    <p className="text-3xl font-black text-blue-600 mb-4">info@vizualgraphics.com</p>
                                    <p className="text-slate-600 mb-6">We typically respond within 2-4 hours during business hours</p>
                                    
                                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                                        <div>
                                            <h4 className="font-bold mb-2">For Quotes</h4>
                                            <p className="text-slate-600">Include project details, timeline, and budget</p>
                                        </div>
                                        <div>
                                            <h4 className="font-bold mb-2">For Support</h4>
                                            <p className="text-slate-600">Existing project questions and revisions</p>
                                        </div>
                                        <div>
                                            <h4 className="font-bold mb-2">For Partnerships</h4>
                                            <p className="text-slate-600">Business collaborations and bulk projects</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <a href="mailto:info@vizualgraphics.com" className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-8 py-3 rounded-xl transition">
                                    📧 Send Email
                                </a>
                            </div>
                        </div>
                    )}

                    {activeContactMethod === "location" && (
                        <div className="space-y-10">
                            <div className="grid md:grid-cols-2 gap-10">
                                <div className="bg-white border border-gray-200 shadow-lg rounded-3xl p-8">
                                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                                        <span className="text-2xl">📍</span>
                                    </div>
                                    <h2 className="text-3xl font-black text-slate-900 mb-4">Visit Our Office</h2>
                                    <div className="space-y-4">
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Bangladesh Office</h3>
                                            <p className="text-slate-700 leading-relaxed">
                                                Zamirun nessa palace, House-86/1, Road-1, North Adabor,
                                                <br />
                                                Adabor, Dhaka-1207, Bangladesh
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">Office Hours</h4>
                                            <p className="text-slate-600">Monday - Friday: 9:00 AM - 6:00 PM (GMT+6)</p>
                                            <p className="text-slate-600">Saturday: 10:00 AM - 4:00 PM (GMT+6)</p>
                                            <p className="text-slate-600">Sunday: Closed</p>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">Contact</h4>
                                            <p className="text-green-600 font-bold">📞 +8801799586088</p>
                                            <p className="text-blue-600 font-bold">📧 info@vizualgraphics.com</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-50 via-slate-100 to-white border border-gray-100">
                                    <img
                                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                                        alt="Office Building"
                                        className="w-full h-[300px] object-cover"
                                    />
                                    <div className="p-8">
                                        <h3 className="text-2xl font-black mb-4">Modern Workspace</h3>
                                        <p className="text-slate-700 leading-relaxed mb-4">
                                            Our state-of-the-art facility is equipped with the latest technology for professional photo editing, video production, and 3D rendering services.
                                        </p>
                                        <div className="flex gap-3">
                                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">High-Speed Internet</span>
                                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Professional Setup</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="h-96 rounded-3xl overflow-hidden border border-gray-200">
                                <iframe
                                    title="Location map"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.0149247801184!2d90.36859891500808!3d23.748196984577154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b82f08a4caf3%3A0xc8ffd4a8f673a97e!2sAdabor%2C%20Dhaka%201206%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1700000000000"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>
                    )}
                </motion.div>
            </section>

            <Footer />
        </div>
    );
};

export default ContactPage;

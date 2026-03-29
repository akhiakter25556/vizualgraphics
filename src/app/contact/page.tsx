"use client";

import { useState } from "react";
import Link from "next/link";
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
            <section className="relative text-center py-24 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center">
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative z-10 max-w-6xl mx-auto px-6">
                    <h1 className="text-6xl md:text-8xl font-black text-yellow-300 tracking-widest">HELLO !</h1>
                    <p className="mt-4 text-white text-lg md:text-2xl">Let&apos;s stay connected. Always pleased to hear from you.</p>
                    <Link href="/" className="inline-flex items-center mt-8 px-8 py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-xl transition">
                        Back to Home
                    </Link>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid md:grid-cols-2 gap-10 items-start">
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
                        <h3 className="text-2xl font-black mb-4">Location.</h3>
                        <p className="text-slate-700 leading-relaxed mb-3">
                            Bangladesh Address
                            <br />
                            Zamirun nessa palace, House-86/1, Road-1, North Adabor,
                            <br />
                            Adabor, Dhaka-1207
                        </p>
                        <p className="text-green-600 font-bold">+8801799586088</p>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 md:px-12 pb-20">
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
            </section>
        </div>
    );
};

export default ContactPage;

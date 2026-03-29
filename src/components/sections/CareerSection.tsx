"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowUpRight, Zap, Heart, Star, Send, X, CheckCircle, AlertCircle, Upload, FileText } from "lucide-react";

interface Job {
  id: number;
  title: string;
  type: string;
  location: string;
  category: string;
  salary: string;
  description: string;
  requirements: string[];
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  portfolioLink: string;
  coverLetter: string;
  experience: string;
  position: string;
}

interface FormErrors {
  [key: string]: string;
}

const CareerSection = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    portfolioLink: '',
    coverLetter: '',
    experience: '',
    position: ''
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7 }
  };

  const jobs = [
    { 
      id: 1,
      title: "Senior Photo Editor", 
      type: "Full-Time", 
      location: "Remote / Dhaka", 
      category: "Editing",
      salary: "$2,500 - $4,000",
      description: "Lead photo editing projects for e-commerce brands. Expert in Photoshop, color correction, and batch processing.",
      requirements: ["5+ years photo editing experience", "Advanced Photoshop skills", "E-commerce background", "Portfolio required"]
    },
    { 
      id: 2,
      title: "Motion Graphics Designer", 
      type: "Contract", 
      location: "Remote", 
      category: "Design",
      salary: "$3,000 - $5,000",
      description: "Create stunning motion graphics for social media campaigns and brand videos. After Effects expertise required.",
      requirements: ["3+ years motion graphics experience", "After Effects mastery", "Creative portfolio", "Brand video experience"]
    },
    { 
      id: 3,
      title: "Creative Art Director", 
      type: "Full-Time", 
      location: "Hybrid", 
      category: "Management",
      salary: "$4,000 - $6,500",
      description: "Lead creative vision for client projects. Manage design teams and ensure brand consistency across all deliverables.",
      requirements: ["7+ years creative leadership", "Team management experience", "Brand strategy knowledge", "Client communication skills"]
    },
    { 
      id: 4,
      title: "QA Specialist (Visuals)", 
      type: "Full-Time", 
      location: "Dhaka", 
      category: "Quality Control",
      salary: "$1,800 - $2,800",
      description: "Ensure all visual deliverables meet quality standards. Review and approve final outputs before client delivery.",
      requirements: ["2+ years QA experience", "Attention to detail", "Visual design knowledge", "Process improvement mindset"]
    },
  ];

  const benefits = [
    { icon: <Zap className="text-yellow-500" />, title: "Fast Growth", desc: "We move fast, and your career will too." },
    { icon: <Heart className="text-red-500" />, title: "Health & Wellness", desc: "Comprehensive health plans for you." },
    { icon: <Star className="text-blue-500" />, title: "Skill Up", desc: "Monthly budget for your learning & courses." },
  ];

  // Form validation
  const validateForm = () => {
    const errors: any = {};
    
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    if (!formData.portfolioLink.trim()) errors.portfolioLink = "Portfolio link is required";
    if (!formData.coverLetter.trim()) errors.coverLetter = "Cover letter is required";
    if (!formData.experience.trim()) errors.experience = "Experience is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle job application
  const handleJobApply = (job: Job) => {
    setSelectedJob(job);
    setFormData(prev => ({
      ...prev,
      position: job.title
    }));
    setShowApplicationForm(true);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate success/error randomly for demo
      if (Math.random() > 0.2) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          portfolioLink: '',
          coverLetter: '',
          experience: '',
          position: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Close modal
  const closeModal = () => {
    setShowApplicationForm(false);
    setSelectedJob(null);
    setSubmitStatus(null);
    setFormErrors({});
  };

  return (
    <div className="w-full bg-white text-[#111] font-sans overflow-x-hidden selection:bg-yellow-100">
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 px-8 flex flex-col items-center text-center bg-gray-50/50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl"
        >
          <span className="text-[10px] font-black uppercase tracking-[6px] text-yellow-600 mb-6 block">Join the Revolution</span>
          <h1 className="text-6xl md:text-8xl font-black leading-none uppercase tracking-tighter mb-8">
            Shape the Future of <span className="text-yellow-500">Visuals</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            At <span className="font-bold text-black">Visual Graphics</span>, we don't just edit images; we craft emotions. Join our global team of 500+ creatives.
          </p>
        </motion.div>
      </section>

      {/* 2. Culture / Benefits */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="grid md:grid-cols-3 gap-12">
          {benefits.map((item, idx) => (
            <motion.div 
              key={idx} 
              {...fadeInUp} 
              transition={{ delay: idx * 0.1 }}
              className="p-10 bg-white border border-gray-100 rounded-[40px] hover:shadow-2xl hover:shadow-yellow-100/50 transition-all group"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-2xl font-black mb-4">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Open Positions */}
      <section className="bg-black text-white py-28 px-8 rounded-[60px] mx-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                Current <br /> <span className="text-yellow-400">Openings</span>
              </h2>
            </div>
            <p className="text-gray-400 max-w-sm font-medium">
              We are always looking for people who are passionate about visual excellence.
            </p>
          </div>

          <div className="space-y-4">
            {jobs.map((job, idx) => (
              <motion.div 
                key={job.id}
                whileHover={{ x: 15 }}
                className="group flex flex-col md:flex-row justify-between items-start md:items-center p-8 border-b border-white/10 hover:bg-white/5 transition-all cursor-pointer rounded-2xl"
                onClick={() => handleJobApply(job)}
              >
                <div className="flex-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500 mb-2 block">
                    {job.category}
                  </span>
                  <h4 className="text-2xl md:text-3xl font-bold mb-2">{job.title}</h4>
                  <p className="text-gray-400 mb-4 max-w-2xl">{job.description}</p>
                  <div className="flex flex-wrap gap-6 text-gray-400 text-sm font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-2">
                      <MapPin size={14}/> {job.location}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={14}/> {job.type}
                    </span>
                    <span className="flex items-center gap-2">
                      <Briefcase size={14}/> {job.salary}
                    </span>
                  </div>
                </div>
                <div className="mt-6 md:mt-0 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-black transition-all">
                  <ArrowUpRight />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. General Application Form */}
      <section className="max-w-4xl mx-auto px-8 py-28 text-center">
        <motion.div {...fadeInUp}>
          <h2 className="text-4xl font-black mb-6 uppercase">Don't see a fit?</h2>
          <p className="text-gray-500 mb-12 text-lg">Send us your portfolio anyway! We love meeting talented creators.</p>
          
          <button 
            onClick={() => setShowApplicationForm(true)}
            className="bg-black text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 mx-auto hover:bg-yellow-400 hover:text-black transition-all"
          >
            Apply Now <Send size={18} />
          </button>
        </motion.div>
      </section>

      {/* Application Modal */}
      <AnimatePresence>
        {showApplicationForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-black mb-2">
                    {selectedJob ? `Apply for ${selectedJob.title}` : 'General Application'}
                  </h3>
                  {selectedJob && (
                    <div className="flex items-center gap-4 text-gray-500 text-sm">
                      <span className="flex items-center gap-1">
                        <MapPin size={14}/> {selectedJob.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase size={14}/> {selectedJob.salary}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Success/Error Messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={20} />
                  <p className="text-green-800 font-medium">Application submitted successfully! We'll get back to you soon.</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3">
                  <AlertCircle className="text-red-600" size={20} />
                  <p className="text-red-800 font-medium">Something went wrong. Please try again.</p>
                </div>
              )}

              {/* Job Requirements */}
              {selectedJob && (
                <div className="mb-8 p-6 bg-gray-50 rounded-2xl">
                  <h4 className="font-black mb-4 flex items-center gap-2">
                    <FileText size={18} />
                    Requirements
                  </h4>
                  <ul className="space-y-2">
                    {selectedJob.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Application Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Full Name *"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none font-medium ${formErrors.fullName ? 'ring-2 ring-red-400' : ''}`}
                    />
                    {formErrors.fullName && <p className="text-red-500 text-sm mt-1">{formErrors.fullName}</p>}
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address *"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none font-medium ${formErrors.email ? 'ring-2 ring-red-400' : ''}`}
                    />
                    {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none font-medium ${formErrors.phone ? 'ring-2 ring-red-400' : ''}`}
                    />
                    {formErrors.phone && <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>}
                  </div>
                  
                  <div>
                    <input
                      type="url"
                      name="portfolioLink"
                      placeholder="Portfolio Link *"
                      value={formData.portfolioLink}
                      onChange={handleInputChange}
                      className={`w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none font-medium ${formErrors.portfolioLink ? 'ring-2 ring-red-400' : ''}`}
                    />
                    {formErrors.portfolioLink && <p className="text-red-500 text-sm mt-1">{formErrors.portfolioLink}</p>}
                  </div>
                </div>

                <div>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className={`w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none font-medium ${formErrors.experience ? 'ring-2 ring-red-400' : ''}`}
                  >
                    <option value="">Years of Experience *</option>
                    <option value="0-1">0-1 years</option>
                    <option value="2-3">2-3 years</option>
                    <option value="4-5">4-5 years</option>
                    <option value="6-10">6-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                  {formErrors.experience && <p className="text-red-500 text-sm mt-1">{formErrors.experience}</p>}
                </div>

                <div>
                  <textarea
                    name="coverLetter"
                    placeholder="Cover Letter - Tell us why you're perfect for this role *"
                    rows={6}
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    className={`w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none font-medium resize-none ${formErrors.coverLetter ? 'ring-2 ring-red-400' : ''}`}
                  />
                  {formErrors.coverLetter && <p className="text-red-500 text-sm mt-1">{formErrors.coverLetter}</p>}
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 py-4 px-6 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-4 px-6 bg-black text-white rounded-2xl font-bold hover:bg-yellow-400 hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Application <Send size={18} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Branding */}
      <footer className="py-12 border-t border-gray-100 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded font-bold text-xs">VG</div>
          <span className="font-bold uppercase tracking-tighter">Visual Graphics</span>
        </div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[4px]">© 2026 Career Portal</p>
      </footer>
    </div>
  );
};

export default CareerSection;
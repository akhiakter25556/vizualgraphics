// Service types
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  price: string;
  features: string[];
  category: string;
}

// Portfolio types
export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  beforeImage?: string;
  description: string;
}

export interface PortfolioCategory {
  id: string;
  label: string;
}

// Testimonial types
export interface Testimonial {
  id: number;
  name: string;
  company: string;
  image: string;
  rating: number;
  text: string;
}

// Team member types
export interface TeamMember {
  id: number;
  name: string;
  position: string;
  image: string;
  bio: string;
  social: {
    facebook: string;
    linkedin: string;
    instagram: string;
  };
}

// FAQ types
export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

// Pricing plan types
export interface PricingPlan {
  id: number;
  name: string;
  price: string;
  period: string;
  features: string[];
  popular: boolean;
}

// Contact form types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
}

// Navigation types
export interface NavItem {
  href: string;
  label: string;
}

// Site config types
export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  phone: string;
  email: string;
  address: string;
  links: {
    facebook: string;
    instagram: string;
    linkedin: string;
    whatsapp: string;
  };
}
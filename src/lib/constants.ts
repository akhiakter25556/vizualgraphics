// Site configuration constants
export const SITE_CONFIG = {
  name: "Visual Graphics",
  description: "Professional visual graphics and design solutions",
  url: "https://vizualgraphics.com",
  ogImage: "/images/og-image.jpg",
  phone: "+880 1234-567890",
  email: "info@vizualgraphics.com",
  address: "Dhaka, Bangladesh",
  links: {
    facebook: "https://facebook.com/vizualgraphics",
    instagram: "https://instagram.com/vizualgraphics",
    linkedin: "https://linkedin.com/company/vizualgraphics",
    whatsapp: "https://wa.me/8801234567890",
  },
} as const;

// Navigation items with dropdown structure
export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { 
    href: "/services", 
    label: "Services",
    hasDropdown: true,
    dropdownItems: [
      {
        href: "/pricing/image-pricing",
        label: "Image Pricing",
        icon: "🎨",
        description: "Professional photo editing services",
        hasSubmenu: true,
        submenuItems: [
          {
            href: "/services/background-remove",
            label: "Background Remove",
            icon: "✂️",
            description: "Professional background removal"
          },
          {
            href: "/services/clipping-path", 
            label: "Clipping Path",
            icon: "�",
            description: "Precise clipping path services"
          },
          {
            href: "/services/ghost-mannequin",
            label: "Ghost Mannequin",
            icon: "👻",
            description: "Ghost mannequin effect"
          },
          {
            href: "/services/color-correction",
            label: "Color Correction", 
            icon: "🎨",
            description: "Professional color correction"
          },
          {
            href: "/services/ecommerce-retouching",
            label: "Ecommerce Retouching",
            icon: "🛒",
            description: "E-commerce photo retouching"
          }
        ]
      },
      {
        href: "/video-pricing",
        label: "Video Pricing", 
        icon: "🎬",
        description: "Professional video production"
      },
      {
        href: "/services/3d-cgi",
        label: "3D & CGI",
        icon: "📦", 
        description: "3D modeling & rendering"
      }
    ]
  },
  { 
    href: "/pricing", 
    label: "Pricing",
    hasDropdown: true,
    dropdownItems: [
      {
        href: "/pricing/image-pricing",
        label: "Image Pricing",
        icon: "🎨",
        description: "Photo editing pricing plans"
      },
      {
        href: "/video-pricing", 
        label: "Video Pricing",
        icon: "🎬",
        description: "Video editing pricing plans"
      },
      {
        href: "/pricing/3d-cgi",
        label: "3D & CGI",
        icon: "📦",
        description: "3D services pricing"
      }
    ]
  },
  { href: "/portfolio", label: "Portfolios" },
  { 
    href: "/company", 
    label: "Company",
    hasDropdown: true,
    dropdownItems: [
      {
        href: "/about",
        label: "About Us",
        icon: "ℹ️",
        description: "Learn about our company"
      },
      {
        href: "/contact",
        label: "Contact",
        icon: "📞", 
        description: "Get in touch with us"
      },
      {
        href: "/career",
        label: "Career",
        icon: "💼",
        description: "Join our team"
      },
      {
        href: "/blog",
        label: "Blog",
        icon: "📝",
        description: "Latest news and insights"
      }
    ]
  }
] as const;

// Image editing services for submenu
export const IMAGE_EDITING_SERVICES = [
  {
    href: "/services/background-remove",
    label: "Background Remove",
    icon: "✂️",
    description: "Professional background removal"
  },
  {
    href: "/services/clipping-path", 
    label: "Clipping Path",
    icon: "📐",
    description: "Precise clipping path services"
  },
  {
    href: "/services/ghost-mannequin",
    label: "Ghost Mannequin",
    icon: "👻",
    description: "Ghost mannequin effect"
  },
  {
    href: "/services/color-correction",
    label: "Color Correction", 
    icon: "🎨",
    description: "Professional color correction"
  },
  {
    href: "/services/ecommerce-retouching",
    label: "Ecommerce Retouching",
    icon: "🛒",
    description: "E-commerce photo retouching"
  }
] as const;

// Services data - Updated to match image layout
export const SERVICES = [
  {
    id: 1,
    title: "Background Removal",
    description: "Professional background removal and replacement services",
    icon: "Scissors",
    price: "Starting from $2",
    features: ["Clean Edges", "Natural Look", "Fast Delivery", "High Quality"],
    category: "photo-editing",
    color: "bg-gray-100"
  },
  {
    id: 2,
    title: "Photo Editing",
    description: "Complete photo enhancement and retouching services",
    icon: "Image",
    price: "Starting from $5",
    features: ["Color Correction", "Skin Retouching", "Object Removal", "Enhancement"],
    category: "photo-editing",
    color: "bg-yellow-100"
  },
  {
    id: 3,
    title: "Clipping Path",
    description: "Precise clipping path services for e-commerce products",
    icon: "Edit3",
    price: "Starting from $3",
    features: ["Simple Clipping", "Complex Clipping", "Multi Clipping", "Super Complex"],
    category: "clipping-path",
    color: "bg-gray-100"
  },
  {
    id: 4,
    title: "Color Services",
    description: "Professional color correction and enhancement",
    icon: "Palette",
    price: "Starting from $4",
    features: ["Color Matching", "White Balance", "Exposure Fix", "Saturation"],
    category: "color-services",
    color: "bg-yellow-100"
  },
  {
    id: 5,
    title: "Workflow Strategies",
    description: "Streamlined workflow solutions for bulk processing",
    icon: "Workflow",
    price: "Starting from $50",
    features: ["Bulk Processing", "Quality Control", "Fast Turnaround", "Consistency"],
    category: "workflow",
    color: "bg-yellow-100"
  },
  {
    id: 6,
    title: "Retouching",
    description: "High-end retouching for fashion and beauty photography",
    icon: "Sparkles",
    price: "Starting from $15",
    features: ["Skin Retouching", "Hair Enhancement", "Makeup Touch-up", "Body Shaping"],
    category: "retouching",
    color: "bg-yellow-100"
  }
] as const;

// Portfolio data - Updated with real portfolio images
export const PORTFOLIO = [
  // Background Remove Category
  {
    id: 1,
    title: "Professional Product Background Removal",
    category: "background-remove",
    image: "https://vizualgraphics.com/storage/portfolios/Inf0bvIe5EZDtsYZP0fQ6GDtgM6cyO0SAYBRHaZ7.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/Inf0bvIe5EZDtsYZP0fQ6GDtgM6cyO0SAYBRHaZ7.png",
    description: "Professional background removal for e-commerce products with clean white background"
  },
  {
    id: 2,
    title: "E-commerce Product Enhancement",
    category: "background-remove", 
    image: "https://vizualgraphics.com/storage/portfolios/qQsX9fhmM2A2H6swHFeBOLts3fhTA3Fm3iLWan8D.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/qQsX9fhmM2A2H6swHFeBOLts3fhTA3Fm3iLWan8D.png",
    description: "Clean background removal for fashion photography and model portraits"
  },
  {
    id: 3,
    title: "Premium Product Photography",
    category: "background-remove",
    image: "https://vizualgraphics.com/storage/portfolios/Exs9K53P32syp9rqBagbkqcq2NOIP3J6zjxjMGfR.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/Exs9K53P32syp9rqBagbkqcq2NOIP3J6zjxjMGfR.png",
    description: "Precise background removal for jewelry and luxury products"
  },

  // Clipping Path Category
  {
    id: 4,
    title: "Complex Clipping Path Service",
    category: "clipping-path",
    image: "https://vizualgraphics.com/storage/portfolios/VDQsIJEYmkSDkQ304pHb6fcZXn0Cy2BvGaq12awQ.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/VDQsIJEYmkSDkQ304pHb6fcZXn0Cy2BvGaq12awQ.png",
    description: "Advanced clipping path for products with complex details and curves"
  },
  {
    id: 5,
    title: "Professional Photo Editing",
    category: "clipping-path",
    image: "https://vizualgraphics.com/storage/portfolios/HnF0J7MpkRAfv5m9QPob0EElqh9onbFb5jcns6Aq.jpg",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/HnF0J7MpkRAfv5m9QPob0EElqh9onbFb5jcns6Aq.jpg",
    description: "Multiple clipping paths for detailed product editing and compositing"
  },
  {
    id: 6,
    title: "High-End Retouching",
    category: "clipping-path",
    image: "https://vizualgraphics.com/storage/portfolios/qfXAIkCK00pZsUa3K1DWnqdhcnlroixu9LZ2ci4C.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/qfXAIkCK00pZsUa3K1DWnqdhcnlroixu9LZ2ci4C.png",
    description: "Professional retouching with precise clipping path techniques"
  },

  // Color Correction Category
  {
    id: 7,
    title: "Portrait Color Correction",
    category: "color-correction",
    image: "https://vizualgraphics.com/storage/portfolios/Inf0bvIe5EZDtsYZP0fQ6GDtgM6cyO0SAYBRHaZ7.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/Inf0bvIe5EZDtsYZP0fQ6GDtgM6cyO0SAYBRHaZ7.png",
    description: "Professional color correction and white balance adjustment for portrait photography"
  },
  {
    id: 8,
    title: "Product Color Enhancement",
    category: "color-correction",
    image: "https://vizualgraphics.com/storage/portfolios/qQsX9fhmM2A2H6swHFeBOLts3fhTA3Fm3iLWan8D.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/qQsX9fhmM2A2H6swHFeBOLts3fhTA3Fm3iLWan8D.png",
    description: "Color enhancement and white balance correction for product photography"
  },
  {
    id: 9,
    title: "Fashion Color Grading",
    category: "color-correction",
    image: "https://vizualgraphics.com/storage/portfolios/Exs9K53P32syp9rqBagbkqcq2NOIP3J6zjxjMGfR.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/Exs9K53P32syp9rqBagbkqcq2NOIP3J6zjxjMGfR.png",
    description: "Professional color grading and tone adjustment for fashion photography"
  },

  // Ecommerce Retouch Category
  {
    id: 10,
    title: "E-commerce Product Retouch",
    category: "ecommerce-retouch",
    image: "https://vizualgraphics.com/storage/portfolios/VDQsIJEYmkSDkQ304pHb6fcZXn0Cy2BvGaq12awQ.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/VDQsIJEYmkSDkQ304pHb6fcZXn0Cy2BvGaq12awQ.png",
    description: "Complete e-commerce product retouching for online stores and marketplaces"
  },
  {
    id: 11,
    title: "Online Store Image Enhancement",
    category: "ecommerce-retouch",
    image: "https://vizualgraphics.com/storage/portfolios/HnF0J7MpkRAfv5m9QPob0EElqh9onbFb5jcns6Aq.jpg",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/HnF0J7MpkRAfv5m9QPob0EElqh9onbFb5jcns6Aq.jpg",
    description: "Professional image enhancement and optimization for online retail"
  },
  {
    id: 12,
    title: "Marketplace Product Editing",
    category: "ecommerce-retouch",
    image: "https://vizualgraphics.com/storage/portfolios/qfXAIkCK00pZsUa3K1DWnqdhcnlroixu9LZ2ci4C.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/qfXAIkCK00pZsUa3K1DWnqdhcnlroixu9LZ2ci4C.png",
    description: "Marketplace-ready product image editing and quality enhancement"
  },

  // Ghost Mannequin Category
  {
    id: 13,
    title: "Ghost Mannequin Effect",
    category: "ghost-mannequin",
    image: "https://vizualgraphics.com/storage/portfolios/Inf0bvIe5EZDtsYZP0fQ6GDtgM6cyO0SAYBRHaZ7.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/Inf0bvIe5EZDtsYZP0fQ6GDtgM6cyO0SAYBRHaZ7.png",
    description: "Professional ghost mannequin effect for clothing and apparel photography"
  },
  {
    id: 14,
    title: "Invisible Mannequin Service",
    category: "ghost-mannequin",
    image: "https://vizualgraphics.com/storage/portfolios/qQsX9fhmM2A2H6swHFeBOLts3fhTA3Fm3iLWan8D.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/qQsX9fhmM2A2H6swHFeBOLts3fhTA3Fm3iLWan8D.png",
    description: "Invisible mannequin effect for fashion products and clothing items"
  },
  {
    id: 15,
    title: "Apparel Ghost Effect",
    category: "ghost-mannequin",
    image: "https://vizualgraphics.com/storage/portfolios/Exs9K53P32syp9rqBagbkqcq2NOIP3J6zjxjMGfR.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/Exs9K53P32syp9rqBagbkqcq2NOIP3J6zjxjMGfR.png",
    description: "Ghost mannequin effect for apparel photography and fashion shoots"
  },

  // Editorial Retouching Category
  {
    id: 16,
    title: "High-End Beauty Retouching",
    category: "editorial-retouching",
    image: "https://vizualgraphics.com/storage/portfolios/VDQsIJEYmkSDkQ304pHb6fcZXn0Cy2BvGaq12awQ.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/VDQsIJEYmkSDkQ304pHb6fcZXn0Cy2BvGaq12awQ.png",
    description: "Professional beauty retouching for editorial and high-end fashion photography"
  },
  {
    id: 17,
    title: "Fashion Editorial Retouch",
    category: "editorial-retouching",
    image: "https://vizualgraphics.com/storage/portfolios/HnF0J7MpkRAfv5m9QPob0EElqh9onbFb5jcns6Aq.jpg",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/HnF0J7MpkRAfv5m9QPob0EElqh9onbFb5jcns6Aq.jpg",
    description: "High-end fashion editorial retouching with professional skin enhancement and color grading"
  },
  {
    id: 18,
    title: "Magazine Quality Retouching",
    category: "editorial-retouching",
    image: "https://vizualgraphics.com/storage/portfolios/qfXAIkCK00pZsUa3K1DWnqdhcnlroixu9LZ2ci4C.png",
    beforeImage: "https://vizualgraphics.com/storage/portfolios/qfXAIkCK00pZsUa3K1DWnqdhcnlroixu9LZ2ci4C.png",
    description: "Magazine-quality professional retouching and photo enhancement"
  },

  // Video Editing Category
  {
    id: 19,
    title: "Corporate Video Editing",
    category: "video-editing",
    image: "https://vizualgraphics.com/storage/portfolios/Inf0bvIe5EZDtsYZP0fQ6GDtgM6cyO0SAYBRHaZ7.png",
    description: "Professional corporate video editing, color grading and post-production services"
  },
  {
    id: 20,
    title: "Social Media Video Content",
    category: "video-editing",
    image: "https://vizualgraphics.com/storage/portfolios/qQsX9fhmM2A2H6swHFeBOLts3fhTA3Fm3iLWan8D.png",
    description: "Engaging social media video content creation and editing for all platforms"
  },
  {
    id: 21,
    title: "Product Video Production",
    category: "video-editing",
    image: "https://vizualgraphics.com/storage/portfolios/Exs9K53P32syp9rqBagbkqcq2NOIP3J6zjxjMGfR.png",
    description: "Professional product video editing, motion graphics and visual effects"
  }
] as const;

// Portfolio categories
export const PORTFOLIO_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "background-remove", label: "Background Remove" },
  { id: "clipping-path", label: "Clipping Path" },
  { id: "color-correction", label: "Color Correction" },
  { id: "ecommerce-retouch", label: "Ecommerce Retouch" },
  { id: "ghost-mannequin", label: "Ghost Mannequin" },
  { id: "editorial-retouching", label: "Editorial Retouching" },
  { id: "video-editing", label: "Video Editing" }
] as const;

// Testimonials data
export const TESTIMONIALS = [
  {
    id: 1,
    name: "John Smith",
    company: "E-commerce Store Owner",
    image: "/images/testimonials/t1.jpg",
    rating: 5,
    text: "Excellent work quality and fast delivery. Highly recommended for photo editing services."
  },
  {
    id: 2,
    name: "Sarah Johnson",
    company: "Fashion Brand",
    image: "/images/testimonials/t2.jpg",
    rating: 5,
    text: "Professional clipping path service. They understand our requirements perfectly."
  },
  {
    id: 3,
    name: "Mike Wilson",
    company: "Digital Agency",
    image: "/images/testimonials/t3.jpg",
    rating: 5,
    text: "Great logo design and branding work. Very creative and professional team."
  }
] as const;

// Team members data
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Alex Rahman",
    position: "Creative Director",
    image: "/images/team/team1.jpg",
    bio: "10+ years experience in graphic design and photo editing",
    social: {
      facebook: "#",
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    id: 2,
    name: "Maria Khan",
    position: "Senior Designer",
    image: "/images/team/team2.jpg",
    bio: "Expert in clipping path and photo retouching services",
    social: {
      facebook: "#",
      linkedin: "#",
      instagram: "#"
    }
  }
] as const;

// FAQ data
export const FAQS = [
  {
    id: 1,
    question: "What is your turnaround time?",
    answer: "We typically deliver projects within 24-48 hours depending on complexity and volume."
  },
  {
    id: 2,
    question: "Do you offer revisions?",
    answer: "Yes, we offer unlimited revisions until you are 100% satisfied with the work."
  },
  {
    id: 3,
    question: "What file formats do you accept?",
    answer: "We accept all major image formats including JPG, PNG, PSD, AI, EPS, and RAW files."
  },
  {
    id: 4,
    question: "How do I place an order?",
    answer: "You can contact us through our contact form, email, or WhatsApp to discuss your project requirements."
  }
] as const;

// Pricing plans
export const PRICING_PLANS = [
  {
    id: 1,
    name: "Basic",
    price: "$5",
    period: "per image",
    features: [
      "Basic photo editing",
      "Color correction",
      "Brightness adjustment",
      "24-hour delivery",
      "1 revision"
    ],
    popular: false
  },
  {
    id: 2,
    name: "Standard",
    price: "$10",
    period: "per image",
    features: [
      "Advanced photo editing",
      "Background removal",
      "Object removal",
      "12-hour delivery",
      "3 revisions"
    ],
    popular: true
  },
  {
    id: 3,
    name: "Premium",
    price: "$20",
    period: "per image",
    features: [
      "Professional retouching",
      "Complex editing",
      "Multiple formats",
      "6-hour delivery",
      "Unlimited revisions"
    ],
    popular: false
  }
] as const;

// Animation constants
export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
} as const;

// Video editing services
export const VIDEO_EDITING_SERVICES = [
  {
    id: 1,
    title: "E-Commerce Video Production",
    description: "Professional product videos that convert browsers into buyers",
    features: ["Product Showcase", "Brand Integration", "Call-to-Action", "Mobile Optimization"],
    price: "Starting from $50",
    category: "ecommerce"
  },
  {
    id: 2,
    title: "Social Media Video Content",
    description: "Engaging short-form videos for social media platforms",
    features: ["Instagram Reels", "TikTok Videos", "YouTube Shorts", "Facebook Stories"],
    price: "Starting from $30",
    category: "social-media"
  },
  {
    id: 3,
    title: "Corporate Video Editing",
    description: "Professional corporate videos for business communication",
    features: ["Training Videos", "Presentations", "Company Profiles", "Event Coverage"],
    price: "Starting from $100",
    category: "corporate"
  },
  {
    id: 4,
    title: "Advanced Post-Production",
    description: "Complete video editing with color grading and effects",
    features: ["Color Grading", "Sound Design", "Visual Effects", "Motion Graphics"],
    price: "Starting from $150",
    category: "advanced"
  }
] as const;

// Digital twins showcase
export const DIGITAL_TWINS_SHOWCASE = [
  {
    id: 1,
    title: "Fashion Model Twin",
    description: "High-end fashion photography with digital enhancement",
    image: "/images/digital-twins/fashion1.jpg",
    category: "fashion"
  },
  {
    id: 2,
    title: "Corporate Portrait Twin",
    description: "Professional business portraits with digital perfection",
    image: "/images/digital-twins/corporate1.jpg",
    category: "corporate"
  },
  {
    id: 3,
    title: "Creative Art Twin",
    description: "Artistic digital representations for creative projects",
    image: "/images/digital-twins/creative1.jpg",
    category: "creative"
  }
] as const;

// Contact form fields
export const CONTACT_FORM_FIELDS = {
  name: { required: true, type: "text", placeholder: "Your Name" },
  email: { required: true, type: "email", placeholder: "Your Email" },
  phone: { required: false, type: "tel", placeholder: "Your Phone" },
  service: { required: true, type: "select", placeholder: "Select Service" },
  message: { required: true, type: "textarea", placeholder: "Your Message" }
} as const;
import { 
  Person, 
  Share, 
  Star, 
  QrCode, 
  Phone, 
  Email, 
  LinkedIn, 
  GitHub, 
  Language, 
  Speed, 
  Security, 
  Devices, 
  Analytics, 
  CheckCircle, 
  ArrowForward,
  PlayArrow,
  CloudSync,
  Timeline,
  Groups,
  ContactPage,
  CardMembership,
  Smartphone,
  Public,
  TrendingUp,
  Shield,
  ThumbUp,
  BusinessCenter,
  Camera,
  Print,
  Download,
  Edit,
  Visibility,
  LocationOn,
  Schedule,
  AttachMoney,
  VerifiedUser
} from "@mui/icons-material";

export interface StatItem {
  number: string;
  label: string;
  color?: string;
}

export interface FeatureItem {
  icon: any;
  title: string;
  description: string;
  category?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
  company?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon?: any;
}

export interface BenefitItem {
  icon: any;
  title: string;
  description: string;
}

export const stats: StatItem[] = [
  { number: "100K+", label: "Digital Cards Created", color: "#1976d2" },
  { number: "5M+", label: "Contact Exchanges", color: "#42a5f5" },
  { number: "99.9%", label: "Uptime Guarantee", color: "#4caf50" },
  { number: "150+", label: "Countries Served", color: "#ff9800" }
];

export const features: FeatureItem[] = [
  {
    icon: Person,
    title: "Smart Digital Cards",
    description: "Create professional digital business cards with AI-powered templates and instant customization",
    category: "Core"
  },
  {
    icon: QrCode,
    title: "QR Code & NFC",
    description: "Generate QR codes and NFC tags for instant contact sharing at networking events",
    category: "Sharing"
  },
  {
    icon: ContactPage,
    title: "One-Click Contact Save",
    description: "Recipients can save your contact info directly to their phone with a single tap",
    category: "Sharing"
  },
  {
    icon: Analytics,
    title: "Real-Time Analytics",
    description: "Track who viewed your card, when, and from where with detailed engagement insights",
    category: "Analytics"
  },
  {
    icon: CloudSync,
    title: "Auto-Sync Updates",
    description: "Update your info once and it syncs everywhere - no more outdated business cards",
    category: "Core"
  },
  {
    icon: Security,
    title: "Privacy Controls",
    description: "Control who sees what information with granular privacy settings and data protection",
    category: "Security"
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Optimized for mobile viewing with responsive layouts and touch-friendly interactions",
    category: "Core"
  },
  {
    icon: Public,
    title: "Global Accessibility",
    description: "Share your profile worldwide with multi-language support and timezone awareness",
    category: "Core"
  },
  {
    icon: Groups,
    title: "Team Collaboration",
    description: "Manage company-wide digital cards with consistent branding and bulk updates",
    category: "Business"
  }
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Sarah Chen",
    role: "Software Engineer",
    company: "Google",
    content: "This platform revolutionized how I network. My profile views increased by 300% after switching to digital cards! The analytics feature is incredible.",
    avatar: "SC",
    rating: 5
  },
  {
    name: "Michael Rodriguez",
    role: "Marketing Director",
    company: "Microsoft",
    content: "The team management feature is a game-changer. We can maintain consistent branding across all our representatives while tracking engagement.",
    avatar: "MR",
    rating: 5
  },
  {
    name: "Emily Johnson",
    role: "Freelance Designer",
    company: "Independent",
    content: "I love how professional my digital card looks. Clients are always impressed with the seamless sharing experience and modern design.",
    avatar: "EJ",
    rating: 5
  },
  {
    name: "David Kim",
    role: "Sales Manager",
    company: "Salesforce",
    content: "The QR code feature is perfect for conferences. I've collected 10x more meaningful connections compared to traditional business cards.",
    avatar: "DK",
    rating: 5
  },
  {
    name: "Lisa Wang",
    role: "Product Manager",
    company: "Meta",
    content: "Real-time analytics help me understand my network reach. It's like having a CRM for my personal brand with actionable insights.",
    avatar: "LW",
    rating: 5
  },
  {
    name: "James Thompson",
    role: "Entrepreneur",
    company: "StartupXYZ",
    content: "As a startup founder, this tool helps me present professionally to investors. The export features save me hours of manual contact management.",
    avatar: "JT",
    rating: 5
  }
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Create Your Profile",
    description: "Fill out our intuitive 7-step form with your professional information, skills, education, and social links.",
    icon: Edit
  },
  {
    step: "02",
    title: "Customize & Preview",
    description: "Review your profile, upload a professional photo, customize your digital card appearance, and preview the final result.",
    icon: Visibility
  },
  {
    step: "03",
    title: "Share & Network",
    description: "Share your profile via QR code, direct link, or social media. Track engagement metrics and grow your professional network.",
    icon: Share
  }
];

export const benefits: BenefitItem[] = [
  {
    icon: CheckCircle,
    title: "Free Forever",
    description: "Core features always free"
  },
  {
    icon: Speed,
    title: "5-Minute Setup",
    description: "Get started instantly"
  },
  {
    icon: VerifiedUser,
    title: "No Credit Card",
    description: "No payment required"
  },
  {
    icon: Public,
    title: "Global Access",
    description: "Available worldwide"
  }
];

export const additionalFeatures: FeatureItem[] = [
  {
    icon: Camera,
    title: "Smart Photo AI",
    description: "AI-powered photo optimization with background removal and professional enhancement",
    category: "AI"
  },
  {
    icon: Download,
    title: "Lead Capture",
    description: "Automatically capture leads when someone views your card with built-in CRM integration",
    category: "Business"
  },
  {
    icon: Schedule,
    title: "Calendar Integration",
    description: "Let contacts book meetings directly from your card with calendar sync",
    category: "Integration"
  },
  {
    icon: LocationOn,
    title: "Location Services",
    description: "Share your current location or office address with interactive maps",
    category: "Location"
  },
  {
    icon: Print,
    title: "Hybrid Cards",
    description: "Print QR codes on traditional cards that link to your digital profile",
    category: "Hybrid"
  },
  {
    icon: Language,
    title: "Multi-Language",
    description: "Create cards in multiple languages with automatic translation support",
    category: "Global"
  },
  {
    icon: AttachMoney,
    title: "Payment Links",
    description: "Accept payments directly through your card with integrated payment processing",
    category: "Commerce"
  },
  {
    icon: TrendingUp,
    title: "Social Proof",
    description: "Display testimonials, reviews, and social media metrics on your card",
    category: "Social"
  },
  {
    icon: BusinessCenter,
    title: "Industry Specific",
    description: "Specialized features for real estate, healthcare, consulting, and other industries",
    category: "Industry"
  }
];

export const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: [
      "1 Digital Card",
      "Basic Analytics",
      "QR Code Sharing",
      "Standard Templates",
      "5GB Storage"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "$9",
    period: "month",
    features: [
      "Unlimited Digital Cards",
      "Advanced Analytics",
      "Custom Branding",
      "Premium Templates",
      "50GB Storage",
      "Priority Support"
    ],
    popular: true
  },
  {
    name: "Business",
    price: "$29",
    period: "month",
    features: [
      "Team Management",
      "White-label Solution",
      "API Access",
      "Custom Integrations",
      "Unlimited Storage",
      "24/7 Support"
    ],
    popular: false
  }
];

export const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Templates", href: "#templates" },
    { label: "Analytics", href: "#analytics" },
    { label: "API", href: "#api" }
  ],
  resources: [
    { label: "Blog", href: "/blog" },
    { label: "Help Center", href: "/help" },
    { label: "API Docs", href: "/docs" },
    { label: "Community", href: "/community" },
    { label: "Tutorials", href: "/tutorials" }
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
    { label: "Press", href: "/press" },
    { label: "Partners", href: "/partners" }
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "GDPR", href: "/gdpr" }
  ]
};

export const contactInfo = {
  email: "hello@digitalcardpro.com",
  phone: "+1 (555) 123-4567",
  address: "San Francisco, CA",
  socialLinks: [
    { platform: "Twitter", url: "https://twitter.com/digitalcardpro", icon: "Twitter" },
    { platform: "LinkedIn", url: "https://linkedin.com/company/digitalcardpro", icon: "LinkedIn" },
    { platform: "GitHub", url: "https://github.com/digitalcardpro", icon: "GitHub" }
  ]
};

export type Project = {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  client: string;
  imageId: string;
  category: 'Logos' | 'Posters' | 'Branding' | 'Social Media' | 'Illustrations';
};

export type Testimonial = {
  id: number;
  name: string;
  company: string;
  quote: string;
  avatarId?: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  iconName: string;
};

export type PricingPackage = {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    title: 'Aura Coffee Branding',
    description: 'Logo and brand identity for a modern coffee shop.',
    longDescription: 'Developed a full brand identity for Aura Coffee, including logo design, color palette, typography, and packaging. The goal was to create a warm, inviting, and modern brand that stands out.',
    client: 'Aura Coffee Co.',
    imageId: 'project-1',
    category: 'Branding'
  },
  {
    id: 2,
    title: 'InnovateX Conference',
    description: 'A sleek and modern poster design for a tech event.',
    longDescription: 'Designed a high-impact poster for InnovateX\'s tech conference, focusing on bold typography and a futuristic aesthetic to attract attendees.',
    client: 'InnovateX',
    imageId: 'project-2',
    category: 'Posters'
  },
  {
    id: 3,
    title: 'Bloom Cosmetics',
    description: 'Elegant flyer for a natural cosmetics line.',
    longDescription: 'Created a beautiful promotional flyer for Bloom Cosmetics, using delicate botanical illustrations and clean layouts to reflect the brand\'s natural ethos.',
    client: 'Bloom Cosmetics',
    imageId: 'project-3',
    category: 'Branding'
  },
  {
    id: 4,
    title: 'Digital Illustration Series',
    description: 'Surreal digital art pieces exploring modern African themes.',
    longDescription: 'A series of high-fidelity digital illustrations blending traditional African motifs with futuristic cyberpunk aesthetics.',
    client: 'Private Collector',
    imageId: 'project-4',
    category: 'Illustrations'
  },
  {
    id: 5,
    title: 'GoFresh Juice Packaging',
    description: 'Vibrant and engaging packaging for a juice brand.',
    longDescription: 'Developed packaging mockups for GoFresh. The designs are colorful and energetic, designed to pop on store shelves.',
    client: 'GoFresh',
    imageId: 'project-5',
    category: 'Branding'
  },
  {
    id: 6,
    title: 'Social Pulse Media Kit',
    description: 'Strategic social media assets for high-growth brands.',
    longDescription: 'Created a comprehensive set of social media templates and graphics designed for high engagement across Instagram, Twitter, and LinkedIn.',
    client: 'Social Pulse Agency',
    imageId: 'project-6',
    category: 'Social Media'
  },
];

export const services: Service[] = [
  {
    id: 'logo-design',
    title: 'Logo Design',
    description: 'Crafting iconic and timeless logos that define your brand identity.',
    iconName: 'Brush'
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    description: 'Complete visual systems including typography, color palettes, and guidelines.',
    iconName: 'Layers'
  },
  {
    id: 'poster-design',
    title: 'Poster Design',
    description: 'Bold and eye-catching posters for events, products, and marketing.',
    iconName: 'BookOpen'
  },
  {
    id: 'flyer-design',
    title: 'Flyer Design',
    description: 'Creative promotional materials that grab attention and drive results.',
    iconName: 'Palette'
  },
  {
    id: 'social-media',
    title: 'Social Design',
    description: 'Dynamic assets optimized for engagement across all digital platforms.',
    iconName: 'BarChart'
  },
  {
    id: 'packaging',
    title: 'Packaging Design',
    description: 'Innovative packaging solutions that make your product stand out.',
    iconName: 'Package'
  },
  {
    id: 'business-cards',
    title: 'Business Cards',
    description: 'Premium stationery that leaves a lasting professional impression.',
    iconName: 'CreditCard'
  },
  {
    id: 'illustrations',
    title: 'Digital Art',
    description: 'Bespoke artwork and illustrations for digital and print media.',
    iconName: 'PenTool'
  }
];

export const pricingPackages: PricingPackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '15,000',
    description: 'Perfect for small startups and side projects.',
    features: [
      '1 Primary Logo Design',
      'Basic Color Palette',
      'Typography Selection',
      '2 Social Media Templates',
      '3 Revision Rounds'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '45,000',
    description: 'Ideal for established businesses looking for a refresh.',
    features: [
      'Full Brand Identity System',
      'Primary & Secondary Logos',
      'Comprehensive Brand Guidelines',
      '5 Social Media Templates',
      'Stationery (Business Cards, etc.)',
      'Unlimited Revisions'
    ],
    isPopular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '85,000',
    description: 'The ultimate design experience for market leaders.',
    features: [
      'Complete Agency Experience',
      'Strategic Brand Consulting',
      'Custom Illustration Library',
      'Packaging Design (Up to 3 items)',
      'Digital & Print Marketing Suite',
      'Priority Support & Fast Track'
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Jane Doe',
    company: 'Aura Coffee Co.',
    quote: "Reigny Graphics transformed our vision into a stunning brand identity. The attention to detail and creative insight was exceptional.",
  },
  {
    id: 2,
    name: 'John Smith',
    company: 'InnovateX',
    quote: 'The poster design perfectly captures our company\'s innovative spirit. Visibility has increased significantly since the launch.',
  },
  {
    id: 3,
    name: 'Emily White',
    company: 'Bloom Cosmetics',
    quote: 'Working with Reinhard was a dream. The design aligns seamlessly with our brand values and our customers absolutely love it.',
  },
];

export const featuredProjects = projects.slice(0, 6);
export const blogPosts: any[] = [];

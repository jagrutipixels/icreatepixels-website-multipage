export interface PageData {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  h2s: string[];
  category?: 'Production' | 'Marketing';
  popupMessage?: string;
  popupStats?: string;
}

export const servicesData: PageData[] = [
  {
    slug: 'video-production-company-navi-mumbai',
    seoTitle: 'Video Production Company in Navi Mumbai | Corporate & Commercial Films',
    metaDescription: 'Professional video production company in Navi Mumbai specializing in corporate videos, brand films, product videos, commercials and social media content.',
    h1: 'Video Production Company in Navi Mumbai',
    h2s: ['Corporate Video Production', 'Commercial Video Production', 'Product Videography', 'Brand Film Production', 'Social Media Video Production', 'Our Production Process', 'Video Production FAQs'],
    category: 'Production',
    popupStats: '12+ Films Delivered Last Month',
    popupMessage: 'Currently accepting 2 more video production projects this month. Fast-track your brand\'s cinematic journey.'
  },
  {
    slug: 'production-house-navi-mumbai',
    seoTitle: 'Best Production House in Navi Mumbai | iCreatePixels',
    metaDescription: 'Looking for a production house in Navi Mumbai? We create commercials, corporate films, product videos and branded content for businesses.',
    h1: 'Production House in Navi Mumbai',
    h2s: ['Commercial Film Production', 'Corporate Films', 'Product Shoot Services', 'Podcast Production', 'Drone Videography', 'Why Choose iCreatePixels'],
    category: 'Production',
    popupStats: 'Top Rated Production House',
    popupMessage: 'We helped 5 brands launch successful ad campaigns last quarter. Ready to be the next? Book a free consultation.'
  },
  {
    slug: 'product-photography-navi-mumbai',
    seoTitle: 'Product Photography in Navi Mumbai | Ecommerce & Commercial Shoots',
    metaDescription: 'Professional product photography services in Navi Mumbai for ecommerce, Amazon, D2C brands, restaurants and businesses.',
    h1: 'Product Photography in Navi Mumbai',
    h2s: ['Ecommerce Product Photography', 'Amazon Product Photography', 'Catalogue Photography', 'Creative Product Photography', 'Food Photography', 'Product Photography Pricing'],
    category: 'Production',
    popupStats: '500+ Products Photographed',
    popupMessage: 'High-converting imagery for your catalog. We have 3 studio slots available this week for express delivery.'
  },
  {
    slug: 'product-videography-navi-mumbai',
    seoTitle: 'Product Videography Services in Navi Mumbai | iCreatePixels',
    metaDescription: 'Expert product videography services in Navi Mumbai for e-commerce, D2C brands, and social media reels.',
    h1: 'Product Videography Services in Navi Mumbai',
    h2s: ['Ecommerce Product Videos', 'Social Media Product Videos', 'Product Demo Videos', 'Brand Story Videos'],
    category: 'Production',
    popupStats: '300% Higher Conversions',
    popupMessage: 'Brands using our product videos see a massive lift in sales. Let\'s make your products irresistible.'
  },
  {
    slug: 'podcast-production-navi-mumbai',
    seoTitle: 'Podcast Production Studio in Navi Mumbai | iCreatePixels',
    metaDescription: 'End-to-end podcast production studio in Navi Mumbai featuring multi-camera setups, professional audio, and distribution.',
    h1: 'Podcast Production Services in Navi Mumbai',
    h2s: ['Podcast Recording', 'Podcast Editing', 'Multi Camera Podcasts', 'Podcast Distribution'],
    category: 'Production',
    popupStats: '1M+ Podcast Streams',
    popupMessage: 'We just launched 2 new hit podcasts. Secure your studio time and let\'s amplify your voice.'
  },
  {
    slug: 'social-media-marketing-navi-mumbai',
    seoTitle: 'Social Media Marketing Agency in Navi Mumbai | iCreatePixels',
    metaDescription: 'Grow your digital footprint with the leading social media marketing agency in Navi Mumbai. Organic strategies, paid campaigns, and engaging reel production.',
    h1: 'Social Media Marketing Agency in Navi Mumbai',
    h2s: ['Instagram Marketing', 'Content Creation', 'Reel Production', 'Social Media Management', 'Paid Campaigns'],
    category: 'Marketing',
    popupStats: '50k+ Audience Growth',
    popupMessage: 'We scaled 3 brands massively last month. We have bandwidth for 2 more dedicated social media clients.'
  },
  {
    slug: 'seo-agency-navi-mumbai',
    seoTitle: 'SEO Agency in Navi Mumbai | Local SEO Services | iCreatePixels',
    metaDescription: 'Dominate Google rankings with highly-effective technical and local SEO strategies in Navi Mumbai.',
    h1: 'SEO Agency in Navi Mumbai',
    h2s: ['Local SEO', 'Technical SEO', 'Google Business Profile Optimization', 'Content Marketing', 'SEO Reporting'],
    category: 'Marketing',
    popupStats: '#1 Google Rankings Achieved',
    popupMessage: 'We helped 4 local businesses hit page one this month. Want similar traffic? Let\'s audit your site.'
  },
  {
    slug: 'website-development-company-navi-mumbai',
    seoTitle: 'Website Development Company in Navi Mumbai | Custom Web Apps',
    metaDescription: 'Premium website development company in Navi Mumbai. We build lightning-fast React, Next.js and custom e-commerce experiences optimized for conversions.',
    h1: 'Website Development Company in Navi Mumbai',
    h2s: ['Business Websites', 'Ecommerce Websites', 'Landing Pages', 'SEO Optimized Websites'],
    category: 'Marketing',
    popupStats: '6 Websites Delivered Last Month',
    popupMessage: 'We are currently taking on 3 more web projects. If you need a high-converting site, let\'s talk!'
  }
];

export const locationsData: PageData[] = [
  {
    slug: 'production-house-vashi',
    seoTitle: 'Production House in Vashi | iCreatePixels',
    metaDescription: 'Best production house in Vashi delivering cinematic video campaigns, photography, and social growth.',
    h1: 'Production House in Vashi',
    h2s: ['Video Production', 'Product Photography', 'Corporate Films', 'SEO Services'],
    category: 'Production',
    popupStats: 'Vashi\'s Top Production Hub',
    popupMessage: 'We are actively shooting in Vashi this week. Need a quick turnaround on your project? Connect with us.'
  },
  {
    slug: 'production-house-nerul',
    seoTitle: 'Production House in Nerul | iCreatePixels',
    metaDescription: 'Top-rated creative production house in Nerul. We specialize in digital marketing and professional video shoots.',
    h1: 'Production House in Nerul',
    h2s: ['Video Production', 'Product Photography', 'Corporate Films', 'SEO Services'],
    category: 'Production',
    popupStats: 'Nerul\'s Trusted Creatives',
    popupMessage: 'Looking for high-end production in Nerul? We have special local business packages available.'
  },
  {
    slug: 'production-house-belapur',
    seoTitle: 'Production House in CBD Belapur | iCreatePixels',
    metaDescription: 'CBD Belapur\'s premium video production and growth marketing agency.',
    h1: 'Production House in CBD Belapur',
    h2s: ['Video Production', 'Product Photography', 'Corporate Films', 'SEO Services'],
    category: 'Production',
    popupStats: 'CBD Belapur Corporate Films',
    popupMessage: 'Elevate your corporate brand in CBD Belapur. Book a consultation for premium corporate film production.'
  },
  {
    slug: 'production-house-kharghar',
    seoTitle: 'Production House in Kharghar | iCreatePixels',
    metaDescription: 'Leading production house in Kharghar. We build high-conversion digital assets.',
    h1: 'Production House in Kharghar',
    h2s: ['Video Production', 'Product Photography', 'Corporate Films', 'SEO Services'],
    category: 'Production',
    popupStats: 'Kharghar Video Shoots',
    popupMessage: 'Shooting a campaign in Kharghar? Let us handle the end-to-end production with our specialized team.'
  },
  {
    slug: 'production-house-panvel',
    seoTitle: 'Production House in Panvel | iCreatePixels',
    metaDescription: 'Your partner for scalable branding and film production in Panvel.',
    h1: 'Production House in Panvel',
    h2s: ['Video Production', 'Product Photography', 'Corporate Films', 'SEO Services'],
    category: 'Production',
    popupStats: 'Panvel Production Services',
    popupMessage: 'We bring cinematic quality to Panvel businesses. Ready to scale your visual presence?'
  }
];

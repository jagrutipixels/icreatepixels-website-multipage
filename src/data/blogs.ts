export interface BlogPost {
  title: string;
  slug: string;
  category: string;
}

export const blogCategories = ['Production', 'Photography', 'Marketing', 'SEO', 'Websites'];

export const initialBlogs: BlogPost[] = [
  { title: 'Best Production House in Navi Mumbai', slug: 'best-production-house-navi-mumbai', category: 'Production' },
  { title: 'Video Production Cost in Navi Mumbai', slug: 'video-production-cost-navi-mumbai', category: 'Production' },
  { title: 'Corporate Video Production Cost Guide', slug: 'corporate-video-production-cost-guide', category: 'Production' },
  { title: 'Product Photography Cost in Navi Mumbai', slug: 'product-photography-cost-navi-mumbai', category: 'Photography' },
  { title: 'Commercial Video Production Explained', slug: 'commercial-video-production-explained', category: 'Production' },
  { title: 'How Businesses Use Brand Films', slug: 'how-businesses-use-brand-films', category: 'Production' },
  { title: 'Drone Videography Guide', slug: 'drone-videography-guide', category: 'Production' },
  { title: 'Podcast Production Cost in Mumbai', slug: 'podcast-production-cost-mumbai', category: 'Production' },
  { title: 'Social Media Marketing For Real Estate', slug: 'social-media-marketing-for-real-estate', category: 'Marketing' },
  { title: 'SEO For Local Businesses', slug: 'seo-for-local-businesses', category: 'SEO' },
  { title: 'Website Development Cost in Navi Mumbai', slug: 'website-development-cost-navi-mumbai', category: 'Websites' },
  { title: 'Google Business Profile Optimization Guide', slug: 'google-business-profile-optimization-guide', category: 'SEO' },
  { title: 'Ecommerce Product Photography Guide', slug: 'ecommerce-product-photography-guide', category: 'Photography' },
  { title: 'Why Restaurants Need Reels', slug: 'why-restaurants-need-reels', category: 'Marketing' },
  { title: 'Video Marketing Trends 2026', slug: 'video-marketing-trends-2026', category: 'Marketing' },
  { title: 'Local SEO Guide For Navi Mumbai Businesses', slug: 'local-seo-guide-navi-mumbai-businesses', category: 'SEO' },
  { title: 'How To Rank On Google Maps', slug: 'how-to-rank-on-google-maps', category: 'SEO' },
  { title: 'Corporate Film Production Checklist', slug: 'corporate-film-production-checklist', category: 'Production' },
  { title: 'Choosing The Right Production Company', slug: 'choosing-the-right-production-company', category: 'Production' },
  { title: 'Instagram Content Strategy For Brands', slug: 'instagram-content-strategy-for-brands', category: 'Marketing' }
];

import { SEO } from '../components/SEO';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { initialBlogs, blogCategories } from '../data/blogs';
import { useState } from 'react';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredBlogs = activeCategory === 'All' 
    ? initialBlogs 
    : initialBlogs.filter(blog => blog.category === activeCategory);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "iCreatePixels Blog",
    "description": "Expert insights on production, photography, marketing, SEO, and website development in Navi Mumbai.",
    "publisher": {
      "@type": "Organization",
      "name": "iCreatePixels"
    }
  };

  const getServiceLink = (category: string) => {
    switch (category) {
      case 'Production': return '/video-production-company-navi-mumbai';
      case 'Photography': return '/product-photography-navi-mumbai';
      case 'Marketing': return '/social-media-marketing-navi-mumbai';
      case 'SEO': return '/seo-agency-navi-mumbai';
      case 'Websites': return '/website-development-company-navi-mumbai';
      default: return '/';
    }
  };

  // Random images for dynamic rendering of dummy data
  const getImageUrl = (index: number, cat: string) => {
    const defaultImg = "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80";
    if (cat === 'Production') return "https://images.unsplash.com/photo-1590159624536-e0ce114251ba?w=800&q=80";
    if (cat === 'Photography') return "https://images.unsplash.com/photo-1527015697200-85f2f4ce237c?w=800&q=80";
    if (cat === 'Marketing') return "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80";
    if (cat === 'SEO') return "https://images.unsplash.com/photo-1572177812156-58036aae439c?w=800&q=80";
    if (cat === 'Websites') return "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80";
    return defaultImg;
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-accent selection:text-black">
      <SEO 
        title="Insights & Strategies | iCreatePixels Blog" 
        description="Actionable strategies on video production, SEO, product photography and digital marketing by Navi Mumbai's premier growth agency."
        schema={[articleSchema]}
      />

      <section className="relative pt-40 pb-24 px-6 lg:px-12 border-b border-white/5 bg-black overflow-hidden">
         <div className="max-w-7xl mx-auto relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
               <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tighter mb-8 text-white drop-shadow-2xl">Intelligence Hub</h1>
               <p className="text-xl text-white/70 max-w-2xl mx-auto font-medium leading-relaxed">
                  Deep-dive strategies on creative production, content marketing, and scalable SEO architectures.
               </p>
            </motion.div>
         </div>
      </section>

      <section className="py-12 border-b border-white/5 bg-[#0a0a0a] sticky top-20 z-40">
         <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
            <div className="flex items-center gap-4 min-w-max">
               <button 
                  onClick={() => setActiveCategory('All')}
                  className={`px-6 py-2 border text-sm font-bold uppercase tracking-wider transition-colors ${activeCategory === 'All' ? 'border-accent bg-accent text-black' : 'border-white/20 text-white/60 hover:text-white'}`}
               >
                  All Articles
               </button>
               {blogCategories.map(cat => (
                  <button 
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={`px-6 py-2 border text-sm font-bold uppercase tracking-wider transition-colors ${activeCategory === cat ? 'border-accent bg-accent text-black' : 'border-white/20 text-white/60 hover:text-white'}`}
                  >
                     {cat}
                  </button>
               ))}
            </div>
         </div>
      </section>

      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {filteredBlogs.map((post, idx) => (
              <motion.article 
                 key={post.slug} 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, delay: (idx % 6) * 0.1 }}
                 className="group flex flex-col h-full"
              >
                  <Link to={`/blog/${post.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-[#111] mb-6">
                    <img 
                      src={getImageUrl(idx, post.category)} 
                      alt={post.title} 
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  </Link>

                  <div className="flex-grow flex flex-col justify-between">
                     <div>
                        <div className="flex items-center gap-4 mb-4">
                           <Link to={getServiceLink(post.category)} className="text-xs font-bold uppercase tracking-wider text-accent drop-shadow-md hover:underline decoration-accent">
                              {post.category}
                           </Link>
                           <span className="text-xs text-white/40 font-mono">5 MIN READ</span>
                        </div>
                        
                        <Link to={`/blog/${post.slug}`} className="block mb-6">
                           <h3 className="text-2xl font-display font-bold leading-snug group-hover:text-accent transition-colors">
                              {post.title}
                           </h3>
                        </Link>
                     </div>

                     {/* Internal Linking Structure Requirement */}
                     <div className="mt-8 flex items-center justify-between pt-6 border-t border-white/10">
                        <Link to={getServiceLink(post.category)} className="text-[10px] font-bold text-white/50 hover:text-white uppercase tracking-widest">
                           Service
                        </Link>
                        <Link to="/portfolio" className="text-[10px] font-bold text-white/50 hover:text-white uppercase tracking-widest">
                           Case Study
                        </Link>
                        <Link to="/contact" className="text-[10px] font-bold text-white/50 hover:text-white uppercase tracking-widest">
                           Contact
                        </Link>
                     </div>
                  </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

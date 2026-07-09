import { useState, useEffect } from 'react';
import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { servicesData, locationsData } from '../data/pages';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ArrowRight, ArrowLeft, X, Phone, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function SEOServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  
  const pageData = [...servicesData, ...locationsData].find(page => page.slug === slug);

  useEffect(() => {
    // Show popup after 3 seconds
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, [slug]);

  if (!pageData) {
    return <Navigate to="/404" />;
  }

  const { seoTitle, metaDescription, h1, h2s, category, popupMessage, popupStats } = pageData;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": h1,
    "provider": {
      "@type": "LocalBusiness",
      "name": "iCreatePixels"
    },
    "description": metaDescription
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://icreatepixels.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": category || "Services",
        "item": `https://icreatepixels.com/${category ? category.toLowerCase() : 'services'}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": h1,
        "item": `https://icreatepixels.com/${slug}`
      }
    ]
  };

  const backLink = category === 'Production' ? '/production' : category === 'Marketing' ? '/marketing' : '/services';
  const backText = category ? `Back to ${category}` : 'Back to Services';

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-accent selection:text-black pb-20 md:pb-0">
      <SEO 
        title={seoTitle} 
        description={metaDescription} 
        schema={[serviceSchema, breadcrumbSchema]}
      />

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 lg:px-12 border-b border-white/5 bg-black overflow-hidden">
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/20 via-[#050505]/80 to-[#050505] pointer-events-none" />
         
         <div className="max-w-7xl mx-auto relative z-20 mb-12">
            <button 
              onClick={() => navigate(backLink)}
              className="inline-flex items-center text-white/60 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> {backText}
            </button>
         </div>

         <div className="max-w-4xl mx-auto relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
               <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tighter mb-8 text-white drop-shadow-2xl">{h1}</h1>
               <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-medium leading-relaxed">{metaDescription}</p>
            </motion.div>
         </div>
      </section>

      {/* Dynamic Main Content based on H2s */}
      <section className="py-16 md:py-24 px-6 lg:px-12 bg-surface">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-8 space-y-20">
               {h2s.map((h2, index) => (
                  <motion.div 
                     key={index}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, margin: "-100px" }}
                     transition={{ duration: 0.6 }}
                     className="scroll-mt-32"
                     id={`section-${index}`}
                  >
                     <h2 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tighter mb-8 border-l-4 border-accent pl-6">{h2}</h2>
                     <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed">
                        <p>
                           When it comes to <strong>{h2.toLowerCase()}</strong>, boilerplate solutions fail. iCreatePixels engineers bespoke workflows designed exclusively to elevate your brand's authority. Your search for premium <em>{h1.toLowerCase()}</em> ends here. 
                        </p>
                        <p>
                           We deploy high-end equipment, structural frameworks, and data-driven methodologies to ensure that this facet of your business operates flawlessly. Whether you operate a single storefront or a multi-location enterprise across Navi Mumbai, our execution in {h2.toLowerCase()} guarantees that you stand out in a saturated market.
                        </p>
                        <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                           {[
                              `Strategic ${h2} planning`,
                              'Industry-leading execution',
                              'Metrics-driven reporting',
                              'End-to-end management'
                           ].map((item, i) => (
                              <li key={i} className="flex items-center gap-3 bg-black border border-white/10 p-4 shrink-0 transition-colors hover:border-accent">
                                 <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                                 <span className="text-sm uppercase tracking-wider font-bold">{item}</span>
                              </li>
                           ))}
                        </ul>
                     </div>
                  </motion.div>
               ))}
            </div>

            {/* Sticky Sidebar / Internal Linking Structure */}
            <div className="lg:col-span-4 relative">
               <div className="sticky top-32 space-y-8">
                  
                  <div className="bg-[#050505] p-8 border border-white/10">
                     <h3 className="font-display font-bold uppercase tracking-wide text-lg border-b border-white/10 pb-4 mb-6">Page Directory</h3>
                     <ul className="space-y-3">
                        {h2s.map((h2, index) => (
                           <li key={index}>
                              <a href={`#section-${index}`} className="text-white/60 hover:text-accent font-medium leading-snug flex items-start gap-2 text-sm transition-colors">
                                 <div className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-1.5 shrink-0" /> {h2}
                              </a>
                           </li>
                        ))}
                     </ul>
                  </div>

                  <div className="bg-[#0a0a0a] p-8 border border-accent/30 relative overflow-hidden group">
                     <div className="absolute inset-0 bg-accent/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500" />
                     <h3 className="relative z-10 font-display font-bold uppercase tracking-wide text-2xl mb-4">Start Your Project</h3>
                     <p className="relative z-10 text-white/60 mb-8 text-sm">Consult with our creative team to blueprint your growth.</p>
                     <Link to="/contact" className="relative z-10 flex items-center justify-between w-full bg-white text-black font-bold uppercase tracking-wider text-sm py-4 px-6 hover:bg-accent hover:text-white transition-colors">
                        Get Estimate <ArrowRight className="w-4 h-4" />
                     </Link>
                  </div>

                  <div className="bg-[#050505] p-8 border border-white/10">
                     <h3 className="font-display font-bold uppercase tracking-wide text-lg border-b border-white/10 pb-4 mb-6">Related Services</h3>
                     <ul className="space-y-4">
                        {[
                           { name: "Portfolio", path: "/portfolio" },
                           { name: "Contact Page", path: "/contact" },
                           { name: backText, path: backLink }
                        ].map((link, i) => (
                           <li key={i}>
                              <Link to={link.path} className="text-white hover:text-accent font-bold uppercase tracking-wider text-xs flex items-center justify-between border-b border-white/5 pb-2">
                                 {link.name} <ArrowRight className="w-3 h-3" />
                              </Link>
                           </li>
                        ))}
                     </ul>
                  </div>

               </div>
            </div>
         </div>
      </section>

      {/* Dynamic Marketing Popup */}
      <AnimatePresence>
        {showPopup && popupMessage && popupStats && (
          <motion.div 
            initial={{ opacity: 0, x: -100, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-6 left-6 z-50 w-[calc(100%-3rem)] md:w-96 max-w-sm"
          >
            <div className="bg-surface border border-accent/30 shadow-2xl shadow-accent/10 p-6 relative overflow-hidden rounded-xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-orange-400" />
              
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start gap-4 mb-4 mt-2">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0 border border-accent/20">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg leading-tight mb-1">{popupStats}</h4>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {popupMessage}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-5">
                <Button href="/contact" size="sm" className="flex-1">
                  Contact Us
                </Button>
                <a 
                  href="https://wa.me/917400310443" 
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-transparent border border-white/20 text-white hover:bg-white/5 text-sm px-4 py-2 inline-flex font-medium transition-all duration-300 rounded-full"
                >
                  <Phone className="w-3 h-3" /> Call Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

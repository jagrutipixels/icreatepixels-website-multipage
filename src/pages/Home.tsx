import { SEO } from '../components/SEO';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Play, ArrowRight, Video, Camera, Mic, Megaphone, Globe, LayoutTemplate, Plus, Minus, Star, MapPin, Zap, Navigation, Crosshair, Instagram, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "iCreatePixels",
    "image": "https://raw.githubusercontent.com/jagrutipixels/pixels/2a4100de1fb6b50a220f0ca500322b2a91316285/logo_white.png",
    "@id": "",
    "url": "https://icreatepixels.in",
    "telephone": "+917400310443",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Sector 17, Vashi",
      "addressLocality": "Navi Mumbai",
      "postalCode": "400703",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 19.07283,
      "longitude": 72.99697
    },
    "priceRange": "$$$"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What services does your production house in Navi Mumbai offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "iCreatePixels offers end-to-end creative solutions including corporate video production, commercial films, product photography, podcast production, and comprehensive digital marketing services such as SEO and social media marketing."
        }
      },
      {
         "@type": "Question",
         "name": "Do you provide video production services across all of Navi Mumbai?",
         "acceptedAnswer": {
           "@type": "Answer",
           "text": "Yes, we serve the entirety of Navi Mumbai including Vashi, Nerul, CBD Belapur, Kharghar, and Panvel. We also handle projects across the wider Mumbai Metropolitan Region."
         }
       }
    ]
  };

  return (
    <div ref={containerRef} className="bg-[#050505] text-foreground selection:bg-accent selection:text-white pb-0 font-sans leading-relaxed">
      <SEO 
        title="Production House Navi Mumbai | Video & Marketing Agency" 
        description="Top Production House in Navi Mumbai offering video production, product photography, social media, SEO, and website development services."
        keywords="Production House Navi Mumbai, Video Production Navi Mumbai, Creative Agency, Product Photography, SEO services Vashi"
        schema={[localBusinessSchema, faqSchema]}
      />
      
      {/* Avant-Garde Hero */}
      <section className="relative h-[110vh] min-h-[800px] w-full flex flex-col justify-end pb-24 px-6 lg:px-12 overflow-hidden bg-black border-b border-white/10">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/d/1TCVkWWbY0Q84TvCbmcwHoNYaQ39khlqL"
            alt="Hero Background"
            className="w-full h-full object-cover filter contrast-125 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-10" />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto w-full">
           <div className="inline-flex items-center gap-3 px-4 py-2 border border-white/20 bg-white/5 backdrop-blur-md mb-8">
              <span className="w-2 h-2 bg-accent animate-pulse" />
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-white/80">Operating in Navi Mumbai & Global Markets</span>
           </div>
           
           <h1 className="text-[12vw] md:text-[8vw] lg:text-[5.5rem] font-display font-black leading-[0.9] tracking-tighter text-white uppercase drop-shadow-2xl">
              Navi Mumbai's Creative Production House & <span className="text-transparent text-stroke-white">Growth Agency</span>
           </h1>
           
           <div className="mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
              <p className="text-lg md:text-xl text-white/70 max-w-2xl font-medium leading-relaxed border-l-2 border-accent pl-6">
                We are not just a production company. We are a hybrid growth engine. From cinematic video production and commercial product photography to high-ranking SEO architectures, we construct ecosystems that make your brand impossible to ignore.
              </p>
              
              <Link to="/contact" className="group relative flex items-center justify-center w-40 h-40 rounded-full border border-white/20 bg-black/50 backdrop-blur-sm hover:bg-white hover:text-black transition-all duration-500 overflow-hidden shrink-0">
                 <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out mix-blend-difference" />
                 <span className="relative z-10 font-bold uppercase tracking-widest text-sm text-center">Initiate<br/>Project</span>
              </Link>
           </div>
        </div>
      </section>

      {/* 40-Second TL;DR / At a Glance Section */}
      <section className="py-20 bg-accent text-black border-y border-white/10">
         <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row gap-12 items-start md:items-center justify-between mb-16">
               <div className="max-w-2xl">
                  <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter mb-4">How We Scale Your Brand</h2>
                  <p className="text-black/80 font-medium text-lg leading-relaxed">
                     We stop the scroll, capture attention, and convert clicks into revenue. We fuse premium visual production with aggressive digital marketing to make your business the premium choice in your market.
                  </p>
               </div>
               <Link to="/portfolio" className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-black transition-colors border border-black group">
                  <Play className="w-4 h-4 group-hover:scale-110 transition-transform" /> Watch Showreel
               </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-black/5 border border-black/10 p-8 hover:bg-black hover:text-white transition-colors group">
                  <Video className="w-10 h-10 mb-6 text-black group-hover:text-accent transition-colors" />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-wide mb-3">1. Produce</h3>
                  <p className="opacity-80 leading-relaxed text-sm">
                     Cinematic corporate films, high-end product photography, and viral social media reels that establish instant market authority.
                  </p>
               </div>
               <div className="bg-black/5 border border-black/10 p-8 hover:bg-black hover:text-white transition-colors group">
                  <LayoutTemplate className="w-10 h-10 mb-6 text-black group-hover:text-accent transition-colors" />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-wide mb-3">2. Develop</h3>
                  <p className="opacity-80 leading-relaxed text-sm">
                     Lightning-fast, highly-converting custom websites and e-commerce stores designed to turn your traffic into tangible revenue.
                  </p>
               </div>
               <div className="bg-black/5 border border-black/10 p-8 hover:bg-black hover:text-white transition-colors group">
                  <Globe className="w-10 h-10 mb-6 text-black group-hover:text-accent transition-colors" />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-wide mb-3">3. Dominate</h3>
                  <p className="opacity-80 leading-relaxed text-sm">
                     Aggressive Local SEO in Navi Mumbai and data-driven Social Media Management to ensure you rank #1 where it matters most.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Our Capabilities - Clean & Scannable */}
      <section className="py-16 md:py-24 bg-[#050505]">
         <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter mb-16 text-center">Core Capabilities</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <Link to="/video-production-company-navi-mumbai" className="group bg-[#0a0a0a] border border-white/10 p-8 hover:border-accent hover:bg-accent/5 transition-colors">
                  <Video className="w-8 h-8 text-accent mb-6" />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-3 group-hover:text-accent transition-colors">Video Production</h3>
                  <p className="text-white/60 mb-6 text-sm leading-relaxed">Cinematic corporate films, TV commercials, and brand documentaries engineered for high retention and conversion.</p>
                  <span className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 group-hover:text-accent transition-colors">Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
               </Link>

               <Link to="/product-photography-navi-mumbai" className="group bg-[#0a0a0a] border border-white/10 p-8 hover:border-accent hover:bg-accent/5 transition-colors">
                  <Camera className="w-8 h-8 text-white mb-6 group-hover:text-accent transition-colors" />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-3 group-hover:text-accent transition-colors">Product Photography</h3>
                  <p className="text-white/60 mb-6 text-sm leading-relaxed">High-resolution e-commerce catalogue and creative lifestyle imagery designed to maximize marketplace CTR.</p>
                  <span className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 group-hover:text-accent transition-colors">Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
               </Link>

               <Link to="/podcast-production-navi-mumbai" className="group bg-[#0a0a0a] border border-white/10 p-8 hover:border-accent hover:bg-accent/5 transition-colors">
                  <Mic className="w-8 h-8 text-white mb-6 group-hover:text-accent transition-colors" />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-3 group-hover:text-accent transition-colors">Podcast Production</h3>
                  <p className="text-white/60 mb-6 text-sm leading-relaxed">End-to-end multi-camera podcast recording, editing, and distribution from our premium Navi Mumbai studio.</p>
                  <span className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 group-hover:text-accent transition-colors">Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
               </Link>

               <Link to="/social-media-marketing-navi-mumbai" className="group bg-[#0a0a0a] border border-white/10 p-8 hover:border-accent hover:bg-accent/5 transition-colors lg:col-span-2">
                  <Megaphone className="w-8 h-8 text-accent mb-6" />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-3 group-hover:text-accent transition-colors">Social Media Marketing</h3>
                  <p className="text-white/60 mb-6 text-sm leading-relaxed max-w-2xl">We engineer viral architectures. From high-retention Instagram reels to aggressive Meta ad campaigns, we manage and rapidly scale your digital footprint.</p>
                  <span className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 group-hover:text-accent transition-colors">Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
               </Link>

               <Link to="/seo-agency-navi-mumbai" className="group bg-[#0a0a0a] border border-white/10 p-8 hover:border-accent hover:bg-accent/5 transition-colors">
                  <Globe className="w-8 h-8 text-white mb-6 group-hover:text-accent transition-colors" />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-3 group-hover:text-accent transition-colors">SEO Strategies</h3>
                  <p className="text-white/60 mb-6 text-sm leading-relaxed">Technical & Local SEO optimization to dominate Navi Mumbai search rankings.</p>
                  <span className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 group-hover:text-accent transition-colors">Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
               </Link>
            </div>
         </div>
      </section>

      {/* Featured Projects Portfolio */}
      <section className="py-16 md:py-24 bg-[#0a0a0a] border-y border-white/5">
         <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-16 text-center">Our Featured Projects</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  { title: 'Bhadipa Viral Content', cat: 'Video Production', location: 'Navi Mumbai', img: 'https://img.youtube.com/vi/mtdVqpPFJkk/maxresdefault.jpg', link: 'https://www.youtube.com/watch?v=mtdVqpPFJkk&list=RDmtdVqpPFJkk&start_radio=1' },
                  { title: 'Puppycuddles Experience', cat: 'Social Media Management', location: 'Mumbai', img: 'https://raw.githubusercontent.com/jagrutipixels/Icreatepixels-Portfolio/5923419598a5eeff86d46dff83f1f2be50c378cd/ChatGPT%20Image%20Apr%209%2C%202026%2C%2006_19_56%20PM.png', link: 'https://www.instagram.com/puppycuddles_mumbai/?hl=en' },
                  { title: 'Savoir Studio', cat: 'E-commerce Website', location: 'Global', img: 'https://raw.githubusercontent.com/jagrutipixels/pixels/9acf4bd49cf1580f8e8d0cb4e4c49acf84e93880/savoir.jpg', link: 'https://www.ssbykmw.com/' },
                  { title: 'Bharat Realty Showcase', cat: 'Real Estate Production', location: 'Navi Mumbai', img: 'https://raw.githubusercontent.com/jagrutipixels/Icreatepixels-Portfolio/3b8c4278cf6ecbc618fe5eef54170856797cd9ae/ChatGPT%20Image%20Apr%209%2C%202026%2C%2006_21_20%20PM.png', link: '#' },
                  { title: 'Tech EV Launch', cat: 'Website & Launch', location: 'India', img: 'https://raw.githubusercontent.com/jagrutipixels/pixels/d83e7276207c5022b98a652205fd257d5e6d0449/tech.jpg', link: 'https://candid-pegasus-1f86d2.netlify.app/#/' },
                  { title: 'DBN D2C Brand', cat: 'Brand Website', location: 'India', img: 'https://raw.githubusercontent.com/jagrutipixels/pixels/2b0e06602bed3b04510ba467b5e0b5ab7e2d0bb1/dbn.jpg', link: 'https://icretepixels.vercel.app/' }
               ].map((work, i) => (
                  <a href={work.link} target={work.link !== '#' ? "_blank" : "_self"} rel="noreferrer" key={i} className="group relative overflow-hidden bg-black aspect-[4/5] md:aspect-square flex flex-col justify-end p-6 border border-white/10 hover:border-accent transition-colors block">
                     <img src={work.img} alt={work.title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 group-hover:scale-110 transition-all duration-700 grayscale" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                     <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <p className="text-accent text-xs font-mono font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><MapPin className="w-3 h-3"/> {work.location}</p>
                        <h3 className="text-2xl font-display font-bold uppercase tracking-tighter text-white mb-2">{work.title}</h3>
                        <p className="text-white/60 text-sm">{work.cat}</p>
                     </div>
                  </a>
               ))}
            </div>
         </div>
      </section>

      {/* Why Businesses Choose Us & Industries */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-12">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
               <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-8 max-w-md">Why Brands Trust <span className="text-accent">iCreatePixels</span></h2>
               <div className="space-y-6 text-white/70 text-base leading-relaxed">
                  <p>
                     We do not operate as order-takers. We act as strategic consultants. When you hire iCreatePixels, you secure an integrated ecosystem of cinematographers, SEO engineers, and growth hackers. 
                  </p>
                  <ul className="space-y-4 pt-4">
                     <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"/> <strong>Unified Strategy:</strong> No dealing with fragmented vendors.</li>
                     <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"/> <strong>Cinematic Quality:</strong> Global standards for regional execution.</li>
                     <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"/> <strong>Data-Driven Growth:</strong> Every pixel serves a business metric.</li>
                  </ul>
                  
                  <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10 mt-8">
                     <div>
                        <h4 className="font-display font-bold text-3xl text-white mb-1"><span className="text-accent">10+</span></h4>
                        <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest">In-House Experts</p>
                     </div>
                     <div>
                        <h4 className="font-display font-bold text-3xl text-white mb-1"><span className="text-accent">Multi</span></h4>
                        <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Discipline Studio</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-[#0a0a0a] p-6 md:p-10 border border-white/5 relative">
               <h2 className="text-2xl font-display font-bold uppercase tracking-tight mb-6">Industries We Dominate</h2>
               
               <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-8">
                  {['Real Estate', 'Healthcare', 'E-Commerce', 'Corporate B2B', 'Hospitality', 'Tech Startups'].map((industry, i) => (
                     <li key={i} className="flex items-center gap-3 text-sm font-medium text-white/80 py-2 border-b border-white/5">
                        <span className="text-accent font-mono text-xs">0{i+1}</span> {industry}
                     </li>
                  ))}
               </ul>

               <div className="bg-black p-6 border border-white/10">
                  <h3 className="font-bold uppercase tracking-widest text-[10px] mb-3 text-white/50">Location Footprint</h3>
                  <p className="text-accent font-bold text-sm leading-relaxed">
                     <Link to="/production-house-vashi" className="hover:text-white transition-colors">Vashi</Link> • <Link to="/production-house-nerul" className="hover:text-white transition-colors">Nerul</Link> • <Link to="/production-house-belapur" className="hover:text-white transition-colors">CBD Belapur</Link> • <Link to="/production-house-kharghar" className="hover:text-white transition-colors">Kharghar</Link> • <Link to="/production-house-panvel" className="hover:text-white transition-colors">Panvel</Link>
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-black border-y border-white/5 overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-accent mb-4">Client Validation</h2>
            <h3 className="text-center text-4xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-16">The Market Speaks</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                  { name: "Rahul S.", role: "Founder, TechNova", quote: "iCreatePixels entirely revamped our brand's perception. Their corporate film made us look like a Fortune 500 company, and their SEO work brought us massive B2B leads from Navi Mumbai." },
                  { name: "Priya M.", role: "Dir. of Mrkt., Aer Luxe", quote: "The real estate drone videography and lifestyle videos they produced for our Kharghar project was breathtaking. Highest quality production house we have worked with." },
                  { name: "Vikram D.", role: "CEO, Brew Coffee Co.", quote: "Their product photography completely transformed our D2C website. The attention to lighting and detail is insane. E-commerce sales jumped immediately after updating the visuals." }
               ].map((test, i) => (
                  <div key={i} className="bg-[#050505] p-8 border border-white/10 hover:border-accent/50 transition-colors">
                     <div className="flex gap-1 mb-6">
                        {[1,2,3,4,5].map((star) => <Star key={star} className="w-4 h-4 fill-accent text-accent" />)}
                     </div>
                     <p className="text-white/80 text-lg leading-relaxed mb-8 italic">"{test.quote}"</p>
                     <div>
                        <p className="font-bold text-white uppercase tracking-wider">{test.name}</p>
                        <p className="text-white/40 text-sm font-mono mt-1">{test.role}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-6 lg:px-12">
         <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-6">Frequently Asked Questions</h2>
            <p className="text-white/50 text-lg">Clarity over chaos. Here is what you need to know.</p>
         </div>

         <div className="space-y-4">
            {[
               { q: "What services does your production house in Navi Mumbai offer?", a: "We offer end-to-end creative solutions. This includes corporate video production, commercial films, e-commerce product photography, podcast production, robust SEO services, modern website development, and data-driven social media marketing." },
               { q: "Do you only serve clients in Navi Mumbai?", a: "While our core operations and high-end studio facilities are firmly rooted in Navi Mumbai (covering Vashi, Nerul, Belapur, Kharghar, and Panvel), we routinely execute projects for global clients and national brands across India." },
               { q: "How much does video production cost?", a: "Production costs are inherently customized. A simple social media reel package differs vastly from a 3-day cinematic commercial shoot with actors and locations. We provide clear, itemized quotes after understanding your specific creative brief and scale requirements." },
               { q: "Can you help our local business rank on Google?", a: "Absolutely. Our specialized Local SEO strategies are designed specifically to rank businesses on Google Maps and search results across Navi Mumbai. We optimize your business profile, build citations, and generate targeted area-based content." },
               { q: "Do you build custom websites or use templates?", a: "We despise generic templates. We build custom-coded, high-performance web applications using modern frameworks like React and Next.js, ensuring your site is blazing fast, highly secure, and visually unique to your brand." },
               { q: "Do you handle product photography for Amazon/Flipkart?", a: "Yes. We operate a highly controlled studio setup producing pristine white-background product photography that strictly meets all E-commerce marketplace guidelines, alongside highly stylized lifestyle imagery." },
               { q: "What is your podcast production process?", a: "We handle the entire pipeline: sophisticated multi-camera video recording, crystal-clear professional audio recording, post-production editing, color grading, and final asset delivery optimized for YouTube, Spotify, and social shorts." },
               { q: "How long does a typical project take?", a: "A professional photoshoot may be delivered in 5-7 days. A comprehensive corporate film generally requires 3-5 weeks from pre-production to final cut. Complex website builds take roughly 4-8 weeks depending on features." }
            ].map((faq, i) => (
               <div key={i} className="border border-white/10 bg-[#0a0a0a] overflow-hidden transition-all duration-300">
                  <button 
                     onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                     className="w-full text-left p-6 md:p-8 flex justify-between items-center bg-black hover:bg-white/5 transition-colors focus:outline-none"
                  >
                     <span className="font-display font-medium text-lg md:text-xl pr-8 text-white">{faq.q}</span>
                     {activeFaq === i ? <Minus className="w-5 h-5 text-accent shrink-0" /> : <Plus className="w-5 h-5 text-white/50 shrink-0" />}
                  </button>
                  <AnimatePresence>
                     {activeFaq === i && (
                        <motion.div 
                           initial={{ height: 0, opacity: 0 }}
                           animate={{ height: "auto", opacity: 1 }}
                           exit={{ height: 0, opacity: 0 }}
                           transition={{ duration: 0.3 }}
                        >
                           <div className="p-6 md:p-8 pt-0 text-white/60 text-lg leading-relaxed bg-black border-t border-white/5">
                              {faq.a}
                           </div>
                        </motion.div>
                     )}
                  </AnimatePresence>
               </div>
            ))}
         </div>
      </section>

      {/* Instagram Integration */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-12 border-t border-white/10">
         <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
               <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] mb-8">
                  <Instagram className="w-8 h-8 text-white" />
               </div>
               <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-6">
                  Follow Our Journey
               </h2>
               <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-8">
                  Get a behind-the-scenes look at our production process, recent shoots, and daily inspiration on our Instagram. Join the community.
               </p>
               <a 
                  href="https://www.instagram.com/icreatepixels/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-black font-bold uppercase tracking-wider text-sm py-4 px-8 hover:bg-accent hover:text-white transition-colors duration-300"
               >
                  @icreatepixels <ExternalLink className="w-4 h-4" />
               </a>
            </div>
            
            <div className="w-full md:w-1/2 relative group">
               <div className="absolute inset-0 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
               <div className="relative block bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 transition-transform duration-500 group-hover:-translate-y-2">
                  <a 
                     href="https://www.instagram.com/icreatepixels/" 
                     target="_blank" 
                     rel="noreferrer"
                     className="flex items-center gap-4 mb-6 p-2 hover:opacity-80 transition-opacity"
                  >
                     <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-[2px]">
                        <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                           <img 
                              src="https://raw.githubusercontent.com/jagrutipixels/pixels/2a4100de1fb6b50a220f0ca500322b2a91316285/logo_white.png" 
                              alt="iCreatePixels Logo" 
                              className="w-8 h-8 object-contain"
                           />
                        </div>
                     </div>
                     <div>
                        <h3 className="font-bold text-white tracking-wide">icreatepixels</h3>
                        <p className="text-white/50 text-sm">Navi Mumbai</p>
                     </div>
                     <div className="ml-auto">
                        <span className="bg-gradient-to-tr from-[#f09433] to-[#bc1888] text-white text-xs font-bold px-5 py-2 rounded-full shadow-lg">Follow</span>
                     </div>
                  </a>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <a href="https://www.instagram.com/p/DWOc1TiCMGh/" target="_blank" rel="noreferrer" className="aspect-[4/5] bg-white/5 rounded-lg overflow-hidden relative group/post">
                        <div className="absolute top-2 right-2 z-20">
                           <Video className="w-5 h-5 text-white drop-shadow-md" />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/post:opacity-100 bg-black/60 transition-opacity z-10">
                           <Play className="w-12 h-12 text-white fill-white" />
                        </div>
                        <img src={`${import.meta.env.BASE_URL}instagram/1.jpg`} alt="Recent Reel" className="w-full h-full object-cover group-hover/post:scale-105 transition-transform duration-500" />
                     </a>
                     <a href="https://www.instagram.com/p/DVGmRPTiO1r/" target="_blank" rel="noreferrer" className="aspect-[4/5] bg-white/5 rounded-lg overflow-hidden relative group/post">
                        <div className="absolute top-2 right-2 z-20">
                           <Video className="w-5 h-5 text-white drop-shadow-md" />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/post:opacity-100 bg-black/60 transition-opacity z-10">
                           <Play className="w-12 h-12 text-white fill-white" />
                        </div>
                        <img src={`${import.meta.env.BASE_URL}instagram/2.jpg`} alt="Production Set" className="w-full h-full object-cover group-hover/post:scale-105 transition-transform duration-500" />
                     </a>
                     <a href="https://www.instagram.com/p/DVs9fzIk2YP/" target="_blank" rel="noreferrer" className="aspect-[4/5] bg-white/5 rounded-lg overflow-hidden relative group/post">
                        <div className="absolute top-2 right-2 z-20">
                           <Video className="w-5 h-5 text-white drop-shadow-md" />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/post:opacity-100 bg-black/60 transition-opacity z-10">
                           <Play className="w-12 h-12 text-white fill-white" />
                        </div>
                        <img src={`${import.meta.env.BASE_URL}instagram/3.jpg`} alt="Creative Content" className="w-full h-full object-cover group-hover/post:scale-105 transition-transform duration-500" />
                     </a>
                     <a href="https://www.instagram.com/p/DYyP_3UzASx/" target="_blank" rel="noreferrer" className="aspect-[4/5] bg-white/5 rounded-lg overflow-hidden relative group/post">
                        <div className="absolute top-2 right-2 z-20">
                           <Video className="w-5 h-5 text-white drop-shadow-md" />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/post:opacity-100 bg-black/60 transition-opacity z-10">
                           <Play className="w-12 h-12 text-white fill-white" />
                        </div>
                        <img src={`${import.meta.env.BASE_URL}instagram/4.jpg`} alt="Workspace" className="w-full h-full object-cover group-hover/post:scale-105 transition-transform duration-500" />
                     </a>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Brutal Alert / CTA Footer Matrix */}
      <section className="relative h-screen bg-accent flex flex-col items-center justify-center overflow-hidden border-t-[20px] border-black">
        <div className="absolute inset-0 flex flex-col justify-center opacity-10 pointer-events-none overflow-hidden mix-blend-multiply">
           {[...Array(6)].map((_, i) => (
              <h2 key={i} className={`text-[15vw] font-display font-black uppercase tracking-tighter whitespace-nowrap leading-none ${i % 2 === 0 ? '-translate-x-[10%]' : 'translate-x-[10%]'}`}>
                 NAVI MUMBAI NAVI MUMBAI NAVI MUMBAI
              </h2>
           ))}
        </div>
        
        <div className="relative z-10 text-center w-full max-w-5xl px-4 group">
          <p className="font-mono font-bold text-black text-lg md:text-2xl uppercase tracking-widest mb-8 text-stroke-white opacity-80">Stop doing basic shit.</p>
          <Link to="/contact" className="block w-full hover:-translate-y-4 transition-transform duration-500">
            <h2 className="text-[15vw] lg:text-[10rem] leading-[0.8] font-display font-black uppercase tracking-tighter text-black hover:text-white transition-colors duration-300 drop-shadow-2xl">
               INITIATE
            </h2>
            <h2 className="text-[15vw] lg:text-[10rem] leading-[0.8] font-display font-black uppercase tracking-tighter text-transparent text-stroke-white hover:text-black transition-colors duration-300 drop-shadow-2xl">
               CONTACT.
            </h2>
          </Link>
        </div>
        
        <div className="absolute bottom-6 md:bottom-12 flex justify-between w-full px-4 md:px-12 z-20">
           <div className="bg-black text-white px-4 py-2 font-mono text-xs uppercase tracking-widest flex items-center gap-2"><Zap className="w-3 h-3 text-accent" /> Sys.Status: Online</div>
           <div className="bg-black text-white px-4 py-2 font-mono text-xs uppercase tracking-widest flex items-center gap-2"><Crosshair className="w-3 h-3 text-accent" /> Loc: Navi Mumbai</div>
        </div>
      </section>

    </div>
  );
}

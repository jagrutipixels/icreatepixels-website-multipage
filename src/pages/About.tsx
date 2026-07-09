import { SEO } from '../components/SEO';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About iCreatePixels",
    "description": "Learn about iCreatePixels, a Navi Mumbai based production house and growth agency helping brands scale through content, marketing and digital experiences.",
    "publisher": {
      "@type": "Organization",
      "name": "iCreatePixels"
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-accent selection:text-black">
      <SEO 
        title="About iCreatePixels | Creative Production House in Navi Mumbai" 
        description="Learn about iCreatePixels, a Navi Mumbai based production house and growth agency helping brands scale through content, marketing and digital experiences."
        schema={[aboutSchema]}
      />

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 lg:px-12 border-b border-white/5 bg-black overflow-hidden h-[70vh] flex flex-col justify-center min-h-[500px]">
         <div className="absolute inset-0 z-0 opacity-30">
           <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80"
              alt="iCreatePixels Team"
              className="w-full h-full object-cover filter grayscale contrast-125 mix-blend-screen"
            />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]/30 z-10" />
         </div>
         
         <div className="max-w-4xl mx-auto relative z-10 text-center mt-12">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
               <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tighter mb-8 text-white drop-shadow-2xl">About iCreatePixels</h1>
               <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-medium leading-relaxed">
                  We are a Navi Mumbai based production house and growth agency helping brands scale through content, marketing, and digital experiences.
               </p>
            </motion.div>
         </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 px-6 lg:px-12 bg-surface">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-8 space-y-24">
               
               {/* Our Story */}
               <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
               >
                  <h2 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tighter mb-8 border-l-4 border-accent pl-6">Our Story</h2>
                  <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed">
                     <p>
                        iCreatePixels began with a singular vision: to destroy the disconnect between creative asset production and actual business growth. We saw a landscape heavily saturated with traditional "videographers" who couldn't market, and "marketing agencies" who outsourced all creative work resulting in disjointed, ineffective campaigns. 
                     </p>
                     <p>
                        We built a hybrid engine right here in Navi Mumbai to solve this. At iCreatePixels, we are an integrated creative production house. The team that strategizes your high-ranking SEO architecture sits next to the cinematographers shooting your corporate film. This unified approach ensures that every pixel we create is purpose-built to capture attention, build authority, and ultimately, drive revenue.
                     </p>
                  </div>
               </motion.div>

               {/* Meet The Founder */}
               <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
               >
                  <h2 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tighter mb-8 border-l-4 border-accent pl-6">Meet The Founder</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                     <div className="md:col-span-1 bg-black p-2 border border-white/10 rounded-xl overflow-hidden aspect-[3/4]">
                        <img 
                           src="https://lh3.googleusercontent.com/d/11J133AtfmyuuDzgIgZ_FasN8V2hv6W84" 
                           alt="Abhishek Gujar - Founder of iCreatePixels" 
                           className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 rounded-lg"
                        />
                     </div>
                     <div className="md:col-span-2 prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed">
                        <p className="text-2xl font-display font-bold text-white mb-2">Abhishek Gujar</p>
                        <p className="font-mono text-accent text-sm uppercase tracking-widest mb-6">Founder & Creative Director</p>
                        <p>
                           With over 4 years of rigorous industry experience, Abhishek is a multi-disciplinary creator specializing in Video Editing, Content Strategy, Production, and Drone Cinematography.
                        </p>
                        <p>
                           He has worked behind the scenes on major creative campaigns for <strong>Bhadipa</strong>, <strong>Gulbadan Talkies</strong>, and <strong>Karn Marketing Warfare</strong>, bringing a unique blend of cinematic storytelling and viral marketing intuition. He founded iCreatePixels to bring premium, Netflix-quality production and data-driven marketing to thriving businesses in Navi Mumbai and beyond.
                        </p>
                     </div>
                  </div>
               </motion.div>

               {/* Our Mission */}
               <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
               >
                  <h2 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tighter mb-8 border-l-4 border-accent pl-6">Our Mission</h2>
                  <div className="bg-black p-10 border border-white/10 relative overflow-hidden">
                     <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 blur-3xl rounded-full" />
                     <p className="text-2xl md:text-3xl font-display font-bold leading-relaxed text-white relative z-10">
                        To architect digital ecosystems that position our clients as the undisputed, premium leaders in their respective markets.
                     </p>
                  </div>
               </motion.div>

               {/* Industries We Work With */}
               <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
               >
                  <h2 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tighter mb-8 border-l-4 border-accent pl-6">Industries We Work With</h2>
                  <p className="text-lg text-white/70 mb-8">Our strategies are highly adaptable, but our core execution has driven massive success across these vertical markets:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     {['Real Estate Developers', 'Healthcare & Medical Clinics', 'E-Commerce & D2C Brands', 'Corporate B2B Enterprises', 'Hospitality & Restaurants', 'Tech & SaaS Startups'].map((industry, i) => (
                        <div key={i} className="flex items-center gap-3 bg-black border border-white/5 p-4 shrink-0 transition-colors hover:border-accent group">
                           <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                           <span className="text-base uppercase tracking-wider font-bold group-hover:text-white text-white/80 transition-colors">{industry}</span>
                        </div>
                     ))}
                  </div>
               </motion.div>

               {/* Our Process */}
               <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
               >
                  <h2 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tighter mb-8 border-l-4 border-accent pl-6">Our Process</h2>
                  <div className="space-y-6">
                     {[
                        { title: "Discovery & Blueprinting", desc: "We audit your market, competitors, and current footprint to build a strategic attack plan." },
                        { title: "Pre-Production & Logic", desc: "Scripting, SEO keyword mapping, UI/UX wireframing, and casting." },
                        { title: "Execution & Production", desc: "Principal photography, React code deployment, and intensive media generation." },
                        { title: "Optimization & Growth", desc: "Post-production, technical SEO deployment, and performance scaling." }
                     ].map((step, idx) => (
                        <div key={idx} className="flex gap-6 items-start">
                           <div className="font-mono text-accent font-bold text-xl mt-1">0{idx + 1}</div>
                           <div>
                              <h3 className="font-display font-bold text-2xl text-white mb-2 uppercase tracking-wide">{step.title}</h3>
                              <p className="text-white/60 text-lg leading-relaxed">{step.desc}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </motion.div>

            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 relative">
               <div className="sticky top-32 space-y-8">
                  <div className="bg-[#0a0a0a] p-8 border border-white/10 relative overflow-hidden group">
                     <h3 className="relative z-10 font-display font-bold uppercase tracking-wide text-2xl mb-4">Ready to Scale?</h3>
                     <p className="relative z-10 text-white/60 mb-8 text-sm">Partner with the fastest-growing agency in Navi Mumbai.</p>
                     <Link to="/contact" className="relative z-10 flex items-center justify-between w-full bg-accent text-black font-bold uppercase tracking-wider text-sm py-4 px-6 hover:bg-white transition-colors">
                        Get In Touch <ArrowRight className="w-4 h-4" />
                     </Link>
                  </div>
               </div>
            </div>

         </div>
      </section>
    </div>
  );
}

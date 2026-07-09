import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight, Share2, Search, Code } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';

export default function MarketingHub() {
  const services = [
    {
      title: "Social Media Marketing",
      desc: "Data-driven organic and paid social media campaigns that build community and drive sales.",
      icon: <Share2 className="w-12 h-12 text-accent mb-6" />,
      link: "/social-media-marketing-navi-mumbai"
    },
    {
      title: "SEO Services",
      desc: "Dominate Google search results in Navi Mumbai and beyond with our technical and content SEO strategies.",
      icon: <Search className="w-12 h-12 text-accent mb-6" />,
      link: "/seo-agency-navi-mumbai"
    },
    {
      title: "Website Development",
      desc: "Lightning-fast, highly-converting premium websites built with modern frameworks tailored to your business goals.",
      icon: <Code className="w-12 h-12 text-accent mb-6" />,
      link: "/website-development-company-navi-mumbai"
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-accent selection:text-black">
      <SEO 
        title="Marketing Services | iCreatePixels" 
        description="Explore our marketing solutions including social media marketing, SEO services, and custom website development." 
      />

      <section className="pt-40 pb-20 px-6 lg:px-12 border-b border-white/5 bg-black">
         <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
               <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tighter mb-8 text-white drop-shadow-2xl">
                 Marketing <br/><span className="text-transparent text-stroke-white opacity-80">Services</span>
               </h1>
               <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-medium leading-relaxed">
                 Data-driven marketing and digital experiences built for exponential growth.
               </p>
            </motion.div>
         </div>
      </section>

      <section className="py-16 md:py-24 px-6 lg:px-12 bg-surface">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-black border border-white/10 p-8 md:p-12 group hover:border-accent/50 transition-colors flex flex-col h-full"
              >
                 {service.icon}
                 <h2 className="text-2xl font-display font-bold uppercase tracking-tight mb-4">{service.title}</h2>
                 <p className="text-white/70 mb-8 flex-grow">{service.desc}</p>
                 <Button href={service.link} variant="outline" className="w-fit">
                    Know More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                 </Button>
              </motion.div>
            ))}
         </div>
      </section>
    </div>
  );
}

import { SEO } from '../components/SEO';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { Video, Camera, Mic, Megaphone, Search, Code, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: "video-production",
      icon: <Video className="w-10 h-10" />,
      title: "Video Production",
      desc: "Commercial films, corporate videos, and cinematic brand stories that captivate your audience.",
      benefits: ["High-retention editing", "Netflix-approved cinema cameras", "Color grading & sound design"],
      deliverables: ["Commercial Films", "Corporate Videos", "Social Media Reels", "Drone Shoots"],
      slug: "/video-production-company-navi-mumbai"
    },
    {
      id: "product-photography",
      icon: <Camera className="w-10 h-10" />,
      title: "Product Photography",
      desc: "High-end product photography designed to increase conversion rates for E-commerce & D2C brands.",
      benefits: ["Advanced studio lighting", "Prop styling", "High-resolution retouching"],
      deliverables: ["Amazon Listings", "E-commerce Photography", "Creative Product Shoots", "Catalog Photography"],
      slug: "/product-photography-navi-mumbai"
    },
    {
      id: "podcast-production",
      icon: <Mic className="w-10 h-10" />,
      title: "Podcast Production",
      desc: "Professional studio setup, recording, and editing for audio and video podcasts.",
      benefits: ["Broadcast quality audio", "Multi-cam video setup", "Seamless post-production"],
      deliverables: ["Podcast Recording", "Full Editing", "Distribution Strategy", "Studio Setup Consultation"],
      slug: "/podcast-production-navi-mumbai"
    },
    {
      id: "social-media",
      icon: <Megaphone className="w-10 h-10" />,
      title: "Social Media Marketing",
      desc: "Data-driven organic and paid social media campaigns that build community and drive sales.",
      benefits: ["Viral-optimized scripts", "Trend analysis", "Consistent posting schedule"],
      deliverables: ["Instagram Management", "Content Creation", "Campaign Strategy", "Reels Production"],
      slug: "/social-media-marketing-navi-mumbai"
    },
    {
      id: "seo-services",
      icon: <Search className="w-10 h-10" />,
      title: "SEO Services",
      desc: "Dominate Google search results in Navi Mumbai and beyond with our technical and content SEO strategies.",
      benefits: ["Keyword gap analysis", "Backlink building", "Speed optimization"],
      deliverables: ["Local SEO", "Technical SEO", "On-Page SEO", "Content Strategy"],
      slug: "/seo-agency-navi-mumbai"
    },
    {
      id: "web-development",
      icon: <Code className="w-10 h-10" />,
      title: "Website Development",
      desc: "Lightning-fast, highly-converting premium websites built with modern frameworks.",
      benefits: ["Mobile-first design", "Core Web Vitals optimized", "Custom UI/UX animation"],
      deliverables: ["Business Websites", "Landing Pages", "Corporate Websites", "SEO Optimized Web Apps"],
      slug: "/website-development-company-navi-mumbai"
    }
  ];

  return (
    <div className="pt-24 md:pt-32">
      <SEO 
        title="Our Services - Production & digital Marketing" 
        description="Explore our specialized services: Video Production, Photography, Podcast Setup, Local SEO, and Website Development in Navi Mumbai."
      />

      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Our <span className="text-gradient">Services</span></h1>
            <p className="text-xl text-muted">A full-stack creative and growth pipeline under one roof.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-32">
          {services.map((service, idx) => (
            <AnimatedSection key={service.id} direction={idx % 2 === 0 ? "right" : "left"}>
              <div id={service.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}>
                
                <div className="w-full lg:w-1/2">
                  <div className="aspect-video w-full rounded-2xl glass p-2 overflow-hidden relative group">
                    <img 
                      src={idx === 0 ? 'https://img.youtube.com/vi/UYhxcfgainM/maxresdefault.jpg' : idx === 1 ? 'https://img.youtube.com/vi/mtdVqpPFJkk/maxresdefault.jpg' : idx===2 ? 'https://raw.githubusercontent.com/jagrutipixels/Icreatepixels-Portfolio/5923419598a5eeff86d46dff83f1f2be50c378cd/ChatGPT%20Image%20Apr%209%2C%202026%2C%2006_19_56%20PM.png' : idx===3 ? 'https://raw.githubusercontent.com/jagrutipixels/pixels/d83e7276207c5022b98a652205fd257d5e6d0449/tech.jpg' : idx===4 ? 'https://raw.githubusercontent.com/jagrutipixels/pixels/9acf4bd49cf1580f8e8d0cb4e4c49acf84e93880/savoir.jpg' : 'https://raw.githubusercontent.com/jagrutipixels/pixels/2b0e06602bed3b04510ba467b5e0b5ab7e2d0bb1/dbn.jpg'}
                      alt={service.title}
                      className="w-full h-full object-cover rounded-xl filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="w-full lg:w-1/2">
                  <div className="text-accent mb-6">{service.icon}</div>
                  <h2 className="text-4xl font-display font-bold mb-4">{service.title}</h2>
                  <p className="text-lg text-muted mb-8 leading-relaxed">{service.desc}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h4 className="font-bold text-white mb-4 text-lg border-b border-white/10 pb-2">Benefits</h4>
                      <ul className="space-y-3">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-2 text-muted text-sm">
                            <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-4 text-lg border-b border-white/10 pb-2">Deliverables</h4>
                      <ul className="space-y-3">
                        {service.deliverables.map((del, i) => (
                          <li key={i} className="flex items-start gap-2 text-muted text-sm border border-white/5 bg-white/5 rounded-md px-3 py-1">
                            {del}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Button href={service.slug}>Explore {service.title}</Button>
                </div>

              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-surface border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <AnimatedSection>
                <h2 className="text-4xl font-display font-bold mb-16">The iCreatePixels Process</h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { step: '01', title: 'Discovery & Audit', desc: 'Understanding your brand goals and analyzing the market.' },
                    { step: '02', title: 'Creative Strategy', desc: 'Crafting the blueprint for production or growth campaigns.' },
                    { step: '03', title: 'Execution', desc: 'Shooting, editing, coding, and deploying with precision.' },
                    { step: '04', title: 'Optimization', desc: 'Measuring data, iterating, and scaling the results.' }
                ].map((item, idx) => (
                    <AnimatedSection key={idx} delay={idx * 0.1}>
                        <div className="glass p-8 rounded-2xl h-full relative overflow-hidden group">
                            <div className="text-7xl font-display font-black text-white/5 absolute -right-2 -bottom-4 group-hover:-translate-y-2 transition-transform duration-500">
                                {item.step}
                            </div>
                            <h3 className="text-xl font-bold mb-4 relative z-10">{item.title}</h3>
                            <p className="text-muted text-sm relative z-10">{item.desc}</p>
                        </div>
                    </AnimatedSection>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
}

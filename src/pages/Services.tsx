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
      deliverables: ["Commercial Films", "Corporate Videos", "Social Media Reels", "Drone Shoots"]
    },
    {
      id: "product-photography",
      icon: <Camera className="w-10 h-10" />,
      title: "Product Photography",
      desc: "High-end product photography designed to increase conversion rates for E-commerce & D2C brands.",
      benefits: ["Advanced studio lighting", "Prop styling", "High-resolution retouching"],
      deliverables: ["Amazon Listings", "E-commerce Photography", "Creative Product Shoots", "Catalog Photography"]
    },
    {
      id: "podcast-production",
      icon: <Mic className="w-10 h-10" />,
      title: "Podcast Production",
      desc: "Professional studio setup, recording, and editing for audio and video podcasts.",
      benefits: ["Broadcast quality audio", "Multi-cam video setup", "Seamless post-production"],
      deliverables: ["Podcast Recording", "Full Editing", "Distribution Strategy", "Studio Setup Consultation"]
    },
    {
      id: "social-media",
      icon: <Megaphone className="w-10 h-10" />,
      title: "Social Media Marketing",
      desc: "Data-driven organic and paid social media campaigns that build community and drive sales.",
      benefits: ["Viral-optimized scripts", "Trend analysis", "Consistent posting schedule"],
      deliverables: ["Instagram Management", "Content Creation", "Campaign Strategy", "Reels Production"]
    },
    {
      id: "seo-services",
      icon: <Search className="w-10 h-10" />,
      title: "SEO Services",
      desc: "Dominate Google search results in Navi Mumbai and beyond with our technical and content SEO strategies.",
      benefits: ["Keyword gap analysis", "Backlink building", "Speed optimization"],
      deliverables: ["Local SEO", "Technical SEO", "On-Page SEO", "Content Strategy"]
    },
    {
      id: "web-development",
      icon: <Code className="w-10 h-10" />,
      title: "Website Development",
      desc: "Lightning-fast, highly-converting premium websites built with modern frameworks.",
      benefits: ["Mobile-first design", "Core Web Vitals optimized", "Custom UI/UX animation"],
      deliverables: ["Business Websites", "Landing Pages", "Corporate Websites", "SEO Optimized Web Apps"]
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
                      src={`https://images.unsplash.com/photo-${idx === 0 ? '1601506521937-0121a7fc2a6b' : idx === 1 ? '1527015697200-85f2f4ce237c' : idx===2 ? '1589903308904-1010c2294adc' : idx===3 ? '1611162617213-7d7a39e9b1d7' : idx===4 ? '1551288049-bebda4e38f71' : '1498050108023-c5249f4df085'}?w=800&q=80`}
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

                  <Button href={`/contact?service=${encodeURIComponent(service.title)}`}>Inquire About {service.title}</Button>
                </div>

              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-surface border-t border-white/5">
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

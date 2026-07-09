import { SEO } from '../components/SEO';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { Play, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Video Production', 'Websites', 'Social Media Reels'];

  const projects = [
    { 
      id: 1, 
      title: 'Bhadipa Viral Content', 
      category: 'Video Production', 
      type: 'Viral Content',
      image: 'https://img.youtube.com/vi/mtdVqpPFJkk/maxresdefault.jpg',
      description: 'A cinematic showcase of viral video content.',
      link: 'https://www.youtube.com/watch?v=mtdVqpPFJkk&list=RDmtdVqpPFJkk&start_radio=1'
    },
    { 
      id: 2, 
      title: 'Puppycuddles Experience', 
      category: 'Social Media Reels', 
      type: 'Social Media Management',
      image: 'https://raw.githubusercontent.com/jagrutipixels/Icreatepixels-Portfolio/5923419598a5eeff86d46dff83f1f2be50c378cd/ChatGPT%20Image%20Apr%209%2C%202026%2C%2006_19_56%20PM.png',
      description: 'Engaging social media campaigns that generated organic viral reach.',
      link: 'https://www.instagram.com/puppycuddles_mumbai/?hl=en'
    },
    { 
      id: 3, 
      title: 'Savoir Studio', 
      category: 'Websites', 
      type: 'E-Commerce Website',
      image: 'https://raw.githubusercontent.com/jagrutipixels/pixels/9acf4bd49cf1580f8e8d0cb4e4c49acf84e93880/savoir.jpg',
      description: 'A premium e-commerce website for a lifestyle brand.',
      link: 'https://www.ssbykmw.com/'
    },
    { 
      id: 4, 
      title: 'Bharat Realty Showcase', 
      category: 'Video Production', 
      type: 'Real Estate Production',
      image: 'https://raw.githubusercontent.com/jagrutipixels/Icreatepixels-Portfolio/3b8c4278cf6ecbc618fe5eef54170856797cd9ae/ChatGPT%20Image%20Apr%209%2C%202026%2C%2006_21_20%20PM.png',
      description: 'A cinematic showcase of luxury living, utilizing FPV drones and motion control rigs.',
      link: '#'
    },
    { 
      id: 5, 
      title: 'Tech EV Launch', 
      category: 'Websites', 
      type: 'Website & Launch',
      image: 'https://raw.githubusercontent.com/jagrutipixels/pixels/d83e7276207c5022b98a652205fd257d5e6d0449/tech.jpg',
      description: 'A premium Next.js website integrating interactive exploration for EV tech launch.',
      link: 'https://candid-pegasus-1f86d2.netlify.app/#/'
    },
    { 
      id: 6, 
      title: 'DBN D2C Brand', 
      category: 'Websites', 
      type: 'Brand Website',
      image: 'https://raw.githubusercontent.com/jagrutipixels/pixels/2b0e06602bed3b04510ba467b5e0b5ab7e2d0bb1/dbn.jpg',
      description: 'Highlighting brand story and e-commerce for a direct-to-consumer brand.',
      link: 'https://icretepixels.vercel.app/'
    }
  ];

  const reelProjects = [
    {
      name: 'Bhadipa',
      reels: [
        'https://www.instagram.com/reel/DByayE5IpYK/',
        'https://www.instagram.com/reel/DAI7O25Ikex/',
        'https://www.instagram.com/reel/DA8jmcQKPwt/',
        'https://www.instagram.com/reel/DEVEU_jIKLz/',
        'https://www.instagram.com/reel/DCT1mE5Ic14/',
        'https://www.instagram.com/reel/DAqSXP1IfbO/'
      ]
    },
    {
      name: 'Bni Inesh',
      reels: [
        'https://www.instagram.com/reel/DW1Nmz1jvTV/',
        'https://www.instagram.com/reel/DW0XwczjZYr/',
        'https://www.instagram.com/reel/DW0XN86jUbA/',
        'https://www.instagram.com/reel/DW0VWcICV0R/',
        'https://www.instagram.com/reel/DW0UvHPgKzq/',
        'https://www.instagram.com/reel/DW0UEvDCNIj/'
      ]
    },
    {
      name: 'Nanu Paya',
      reels: [
        'https://www.instagram.com/p/DaXlPj5N83C/',
        'https://www.instagram.com/p/DaPw_5xtPdS/',
        'https://www.instagram.com/p/DacpAGvNIGm/',
        'https://www.instagram.com/p/Dah7Z2vt5wR/',
        'https://www.instagram.com/p/Daki2wNJzlk/'
      ]
    },
    {
      name: 'Vishay Khol',
      reels: [
        'https://www.instagram.com/reel/DC1YbpoT1jk/',
        'https://www.instagram.com/reel/DByZdvDI_Kh/',
        'https://www.instagram.com/reel/DCb1P0oIlV0/',
        'https://www.instagram.com/bhadipavishaykhol/reel/DCZHX5UIN4B/',
        'https://www.instagram.com/reel/DBeBwOXozjG/',
        'https://www.instagram.com/reel/DAWBkP3o7J-/',
        'https://www.instagram.com/reel/C_YO8aQPs26/'
      ]
    },
    {
      name: 'Puppycuddles',
      reels: [
        'https://www.instagram.com/reel/DGpWE0woIx9/',
        'https://www.instagram.com/reel/DGDkMraIUrB/',
        'https://www.instagram.com/reel/DF7EtB4yMsN/',
        'https://www.instagram.com/reel/DFpk5zNoV4J/',
        'https://www.instagram.com/reel/DF0KcbuoII0/',
        'https://www.instagram.com/reel/DF2iu1kSn3p/',
        'https://www.instagram.com/reel/DF9kk8Zoi93/',
        'https://www.instagram.com/reel/DGVkl6MIuZQ/',
        'https://www.instagram.com/reel/DGufse2IZEI/'
      ]
    },
    {
      name: 'Savoir Studio Official',
      reels: [
        'https://www.instagram.com/reel/DWjJ6sPCGND/',
        'https://www.instagram.com/reel/DVs9fzIk2YP/',
        'https://www.instagram.com/reel/DUGG14YiFlL/',
        'https://www.instagram.com/reel/DT2o0x2k7Kh/',
        'https://www.instagram.com/reel/DTuq0J6iIV5/',
        'https://www.instagram.com/reel/DWoR5cluKYw/'
      ]
    },
    {
      name: 'Luze Brow Clinic',
      reels: [
        'https://www.instagram.com/p/DO05ib3k4wq/',
        'https://www.instagram.com/p/DPNzdsXj8aH/',
        'https://www.instagram.com/p/DP-c1_HCDJv/',
        'https://www.instagram.com/p/DPERB_ViOwc/',
        'https://www.instagram.com/p/DSsG950EwCF/',
        'https://www.instagram.com/p/DRWQ-ljCJ-A/'
      ]
    }
  ];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const showReels = activeCategory === 'All' || activeCategory === 'Social Media Reels';

  return (
    <div className="pt-24 md:pt-32">
      <SEO 
        title="Portfolio - Our Best Work" 
        description="View our premium showcase of cinematic commercial videos, product photography, and high-performance websites for Navi Mumbai brands."
      />

      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Our <span className="text-gradient">Showcase</span></h1>
            <p className="text-xl text-muted">A curated selection of our finest creative and technical executions.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection delay={0.2} className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category 
                  ? 'bg-accent text-white shadow-lg shadow-accent/20' 
                  : 'glass text-muted hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </AnimatedSection>

          {/* Main Grid for Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20">
            {filteredProjects.map((project, idx) => (
              <AnimatedSection key={project.id} delay={idx * 0.1}>
                <a href={project.link} target={project.link !== '#' ? "_blank" : "_self"} rel="noreferrer" className="group cursor-pointer block">
                  <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video glass p-2">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover rounded-xl filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 rounded-full bg-accent/90 backdrop-blur flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform duration-500">
                        <Play className="w-6 h-6 ml-1" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold font-display">{project.title}</h3>
                      <span className="text-xs font-bold uppercase tracking-wider text-accent px-3 py-1 bg-accent/10 rounded-full">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-white/80 font-medium text-sm mb-3">{project.type}</p>
                    <p className="text-muted leading-relaxed">{project.description}</p>
                  </div>
                </a>
              </AnimatedSection>
            ))}
          </div>

          {/* Instagram Reels Section */}
          {showReels && (
            <div className="pt-10 border-t border-white/10">
              <AnimatedSection>
                <div className="mb-16 text-center">
                  <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter mb-4">Short-Form Content</h2>
                  <p className="text-muted max-w-2xl mx-auto">High-converting social media reels and viral content strategies delivered for premium brands.</p>
                </div>
              </AnimatedSection>

              <div className="space-y-24">
                {reelProjects.map((project, projectIdx) => (
                  <AnimatedSection key={projectIdx} delay={projectIdx * 0.1}>
                    <div className="mb-8 flex items-center gap-4">
                      <h3 className="text-3xl font-display font-bold">{project.name}</h3>
                      <div className="h-px bg-white/10 flex-grow"></div>
                    </div>
                    
                    {/* Horizontal scroll for all screen sizes */}
                    <div className="flex overflow-x-auto pb-8 -mx-6 px-6 lg:mx-0 lg:px-0 gap-6 snap-x snap-mandatory hide-scrollbar-mobile custom-scrollbar">
                      {project.reels.map((url, reelIdx) => {
                        // Extract standard base URL for embedding
                        const baseUrl = url.split('?')[0].replace(/\/$/, '');
                        const embedUrl = `${baseUrl}/embed/`;
                        
                        return (
                          <div key={reelIdx} className="w-[85vw] sm:w-[300px] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start flex flex-col gap-3">
                            <div className="w-full bg-surface rounded-2xl overflow-hidden glass p-1 shadow-xl">
                              <iframe 
                                src={embedUrl}
                                width="100%" 
                                height="480" 
                                frameBorder="0" 
                                scrolling="no" 
                                loading="lazy"
                                className="w-full rounded-xl bg-black"
                                title={`${project.name} Reel ${reelIdx + 1}`}
                              ></iframe>
                            </div>
                            <a 
                              href={url} 
                              target="_blank" 
                              rel="noreferrer"
                              className="text-sm text-accent hover:text-white transition-colors flex items-center justify-center gap-2"
                            >
                              View on Instagram <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}
          
          <AnimatedSection className="mt-24 text-center glass p-8 md:p-12 rounded-3xl">
             <h3 className="text-3xl font-display font-bold mb-4">Have a project in mind?</h3>
             <p className="text-muted mb-8 max-w-2xl mx-auto">Download our complete credential deck to see extended case studies, ROI metrics, and our full production capabilities.</p>
             <Button variant="outline">Download Portfolio (PDF)</Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}

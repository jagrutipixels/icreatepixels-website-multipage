import { SEO } from '../components/SEO';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { Play } from 'lucide-react';
import { useState } from 'react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Real Estate', 'Healthcare', 'Corporate', 'E-Commerce'];

  const projects = [
    { 
      id: 1, 
      title: 'Aer Luxe Retreat', 
      category: 'Real Estate', 
      type: 'Commercial Video & Drone Shoot',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      description: 'A cinematic showcase of luxury living, utilizing FPV drones and motion control rigs.'
    },
    { 
      id: 2, 
      title: 'Dr. Mehta Clinic', 
      category: 'Healthcare', 
      type: 'Brand Story & Patient Testimonials',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
      description: 'Humanizing healthcare through emotional patient stories and state-of-the-art facility tours.'
    },
    { 
      id: 3, 
      title: 'TechNova Corporate', 
      category: 'Corporate', 
      type: 'Company Overview Film',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      description: 'Highlighting company culture and agile methodology for recruitment and investor relations.'
    },
    { 
      id: 4, 
      title: 'Brew Coffee Co.', 
      category: 'E-Commerce', 
      type: 'Product Photography & Social Ads',
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
      description: 'High-contrast product shoots that increased ROAS by 3x on Instagram campaigns.'
    },
    { 
      id: 5, 
      title: 'Skyline Developers', 
      category: 'Real Estate', 
      type: 'Website Dev & 3D Walkthroughs',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      description: 'A premium Next.js website integrating WebGL for interactive property exploration.'
    },
    { 
      id: 6, 
      title: 'Glow Cosmetics', 
      category: 'E-Commerce', 
      type: 'Reels Production',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54c28?w=800&q=80',
      description: 'Engaging, fast-paced beauty tutorials that generated organic viral reach.'
    }
  ];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {filteredProjects.map((project, idx) => (
              <AnimatedSection key={project.id} delay={idx * 0.1}>
                <div className="group cursor-pointer">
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
                </div>
              </AnimatedSection>
            ))}
          </div>
          
          <AnimatedSection className="mt-24 text-center glass p-12 rounded-3xl">
             <h3 className="text-3xl font-display font-bold mb-4">Have a project in mind?</h3>
             <p className="text-muted mb-8 max-w-2xl mx-auto">Download our complete credential deck to see extended case studies, ROI metrics, and our full production capabilities.</p>
             <Button variant="outline">Download Portfolio (PDF)</Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}

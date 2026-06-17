import { Link } from 'react-router-dom';
import { Instagram, Youtube, Linkedin, Mail, MapPin, Phone, Play } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
             <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 text-white fill-current ml-0.5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                iCreate<span className="text-accent">Pixels</span>
              </span>
            </Link>
            <p className="text-muted leading-relaxed">
              Navi Mumbai's premium creative production house & growth agency. We combine cinematic storytelling with digital growth strategies to scale your brand.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center glass-hover text-muted hover:text-white">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center glass-hover text-muted hover:text-white">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center glass-hover text-muted hover:text-white">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 font-display">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-muted hover:text-accent transition-colors">Video Production</Link></li>
              <li><Link to="/services" className="text-muted hover:text-accent transition-colors">Product Photography</Link></li>
              <li><Link to="/services" className="text-muted hover:text-accent transition-colors">Podcast Production</Link></li>
              <li><Link to="/services" className="text-muted hover:text-accent transition-colors">Social Media Marketing</Link></li>
              <li><Link to="/services" className="text-muted hover:text-accent transition-colors">SEO Services</Link></li>
              <li><Link to="/services" className="text-muted hover:text-accent transition-colors">Website Development</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 font-display">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-muted hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/portfolio" className="text-muted hover:text-accent transition-colors">Our Portfolio</Link></li>
              <li><Link to="/blog" className="text-muted hover:text-accent transition-colors">Insights & Blog</Link></li>
              <li><Link to="/contact" className="text-muted hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 font-display">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-1" />
                <span>Vashi, Navi Mumbai,<br/>Maharashtra 400703</span>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:+919876543210" className="hover:text-accent transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:hello@icreatepixels.com" className="hover:text-accent transition-colors">hello@icreatepixels.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} iCreatePixels. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

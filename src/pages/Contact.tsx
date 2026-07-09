import { SEO } from '../components/SEO';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import React, { useEffect, useState } from 'react';

export default function Contact() {
  const location = useLocation();
  const [selectedService, setSelectedService] = useState('');
  const [result, setResult] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const service = params.get('service');
    if (service) {
      setSelectedService(service);
    }
  }, [location]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult('Sending...');

    const formData = new FormData(event.currentTarget);

    formData.append('access_key', '4697695a-87d9-4156-87cb-55969daff703');
    formData.append('subject', 'New Project Inquiry from icreatepixels');
    formData.append('botcheck', 'false');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          "Accept": "application/json",
        },
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult('Form submitted successfully! We will reply to you soon.');
        event.currentTarget.reset();
        setSelectedService('');
      } else {
        console.error('Error', data);
        setResult(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form', error);
      setResult('Failed to send request. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 md:pt-32">
      <SEO 
        title="Contact Us - iCreatePixels Navi Mumbai" 
        description="Ready to scale your brand? Contact Navi Mumbai's leading creative production house and digital marketing agency for a free consultation."
      />

      <section className="py-20 text-center border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Let's <span className="text-gradient">Talk</span></h1>
            <p className="text-xl text-muted">Fill out the form below or reach us directly. Let's create something remarkable.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <AnimatedSection direction="right">
              <div className="glass p-8 md:p-12 rounded-3xl">
                <h3 className="text-3xl font-display font-bold mb-8">Project Inquiry</h3>
                <form className="space-y-6" onSubmit={onSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-muted">Your Name</label>
                       <input type="text" name="name" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-muted">Business/Brand Name</label>
                       <input type="text" name="business" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="Acme Corp" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-muted">Email Address</label>
                       <input type="email" name="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-muted">Phone Number</label>
                       <input type="tel" name="phone" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="+91 98765 43210" />
                    </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-medium text-muted">Service Required</label>
                     <select 
                        name="service"
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        required
                     >
                        <option value="">Select a service...</option>
                        <option value="Video Production">Video Production</option>
                        <option value="Product Photography">Product Photography</option>
                        <option value="Podcast Production">Podcast Production</option>
                        <option value="Social Media Marketing">Social Media Marketing</option>
                        <option value="SEO Services">SEO Services</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Other">Other / Multiple</option>
                     </select>
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-medium text-muted">Project Details & Budget Range</label>
                     <textarea 
                        name="message"
                        rows={4} 
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none" 
                        placeholder="Tell us about your goals..."
                     ></textarea>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
                  </Button>
                  
                  {result && (
                    <div className={`mt-4 text-center p-3 rounded-xl border ${result.includes('successfully') ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-accent/10 text-accent border-accent/20'}`}>
                      {result}
                    </div>
                  )}
                </form>
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection direction="left" className="space-y-12">
               <div className="glass p-8 rounded-3xl">
                 <h3 className="text-2xl font-display font-bold mb-6">Contact Information</h3>
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center shrink-0">
                         <MapPin className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">Studio Location</h4>
                        <p className="text-muted">Sector 17, Vashi<br/>Navi Mumbai, Maharashtra 400703</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center shrink-0">
                         <Phone className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">Phone / WhatsApp</h4>
                        <p className="text-muted">+91 74003 10443</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center shrink-0">
                         <Mail className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">Email</h4>
                        <p className="text-muted">abhishek@icreatepixels.in</p>
                      </div>
                    </div>
                 </div>
               </div>

               <div className="relative h-64 rounded-3xl overflow-hidden glass p-2">
                 {/* Mock Google Map - just an aesthetic visual for the prompt requirements, an actual map iframe would go here */}
                 <div className="absolute inset-2 rounded-2xl bg-surface overflow-hidden flex items-center justify-center text-muted">
                    <div className="w-full h-full bg-white/5 flex items-center justify-center opacity-30 grayscale" />
                    <div className="absolute flex flex-col items-center">
                       <MapPin className="w-8 h-8 text-accent mb-2 drop-shadow-lg" />
                       <span className="font-bold text-white bg-background/80 px-3 py-1 rounded-full text-sm">iCreatePixels Studio</span>
                    </div>
                 </div>
               </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}

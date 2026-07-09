import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isDismissed || location.pathname !== '/') {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [isDismissed, location.pathname]);

  if (location.pathname !== '/') {
    return null;
  }

  return (
    <AnimatePresence>
      {isVisible && !isDismissed && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="fixed bottom-6 left-6 z-50 max-w-sm w-[calc(100%-3rem)] md:w-auto"
        >
          <div className="bg-[#111] border border-white/10 p-5 shadow-2xl relative">
            <button 
              onClick={() => setIsDismissed(true)}
              className="absolute top-3 right-3 text-white/40 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="pr-6">
              <h4 className="text-white font-display font-bold uppercase tracking-wide mb-1">Ready to Scale?</h4>
              <p className="text-white/60 text-xs mb-4">
                Partner with Navi Mumbai's leading creative production & growth agency.
              </p>
              <Link 
                to="/contact"
                onClick={() => setIsVisible(false)}
                className="inline-flex items-center gap-2 bg-accent text-black px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                Get Started <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

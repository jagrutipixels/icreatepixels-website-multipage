/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Suspense, lazy } from 'react';
import { Layout } from './components/layout/Layout';

// Pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Contact = lazy(() => import('./pages/Contact'));

// Hub Pages
const ProductionHub = lazy(() => import('./pages/ProductionHub'));
const MarketingHub = lazy(() => import('./pages/MarketingHub'));

// Dynamic SEO Page
const SEOServicePage = lazy(() => import('./pages/SEOServicePage'));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<Navigate to="/about-us" replace />} />
              <Route path="about-us" element={<About />} />
              
              {/* The old services page route (if still needed independently) */}
              <Route path="services" element={<Services />} />
              
              {/* Hub Pages */}
              <Route path="production" element={<ProductionHub />} />
              <Route path="marketing" element={<MarketingHub />} />
              
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="contact" element={<Contact />} />
              
              {/* Dynamic SEO Route handles /production-house-navi-mumbai, /seo-agency-navi-mumbai, etc. */}
              <Route path=":slug" element={<SEOServicePage />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </HelmetProvider>
  );
}


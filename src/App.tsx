/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';

// Hub Pages
import ProductionHub from './pages/ProductionHub';
import MarketingHub from './pages/MarketingHub';

// Dynamic SEO Page
import SEOServicePage from './pages/SEOServicePage';

export default function App() {
  return (
    <HelmetProvider>
      <Router basename={import.meta.env.PROD ? '/new' : '/'}>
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
      </Router>
    </HelmetProvider>
  );
}


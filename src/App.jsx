import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProductsIndex from './pages/ProductsIndex';
import ProductDetail from './pages/ProductDetail';
import DemoShowcase from './pages/DemoShowcase';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Blog from './pages/Blog';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Main Home Page Route */}
          <Route path="/" element={<Home />} />
          
          {/* Products Routes */}
          <Route path="/products" element={<ProductsIndex />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          
          {/* Demo Showcase (See It In Action) */}
          <Route path="/demo" element={<DemoShowcase />} />
          
          {/* Pricing Route */}
          <Route path="/pricing" element={<Pricing />} />
          
          {/* About Route */}
          <Route path="/about" element={<About />} />
          
          {/* Contact & Demo Scheduling Form Route */}
          <Route path="/contact" element={<Contact />} />
          
          {/* Privacy & Technical Architecture Disclaimers */}
          <Route path="/privacy" element={<Privacy />} />
          
          {/* Blog Landing Route */}
          <Route path="/blog" element={<Blog />} />
          
          {/* Fallback Route (404 Handler) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Fixed Capsule Navbar */}
      <Navbar />

      {/* Main Page Canvas */}
      <main className="flex-grow pt-24 md:pt-28">
        {children}
      </main>

      {/* Full Bleed Watermarked Footer */}
      <Footer />
    </div>
  );
}

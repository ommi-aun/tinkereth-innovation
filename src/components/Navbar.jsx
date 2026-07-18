import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import Button from './Button';

export default function Navbar({ id }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const content = siteContent.navbar;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav when changing routes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header 
      id={id || "app-header"}
      className={`fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 flex justify-center transition-all duration-300 ${scrolled ? 'backdrop-blur-xs' : ''}`}
    >
      {/* Floating Pill Nav Container */}
      <nav 
        className={`w-full max-w-5xl bg-[#202126] border border-white/5 rounded-full px-4 md:px-6 py-2.5 flex items-center justify-between shadow-xl transition-all duration-300 ${scrolled ? 'bg-[#1b1c21]/95 py-2 shadow-2xl' : ''}`}
      >
        {/* Left Side: Brand Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-2 group shrink-0"
        >
          {/* White Circular Badge logo */}
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-lg text-[#FF463D] transition-transform duration-300 group-hover:scale-105 select-none font-sans">
            T
          </div>
          {/* Wordmark with accent dot */}
          <span className="text-white font-sans font-extrabold text-lg md:text-xl tracking-tight leading-none">
            TinkerEth<span className="text-[#FF463D]">.</span>
          </span>
        </Link>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {content.links.map((link) => {
            const isActive = location.pathname === link.path || 
                             (link.path === "/products" && location.pathname.startsWith("/products"));
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-200 ${isActive ? 'text-white bg-white/10' : 'text-[#9A9CA6] hover:text-white'}`}
              >
                {link.name}
                {link.name === "Products" && (
                  <ChevronDown className="w-3 h-3 inline-block ml-1 opacity-60" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Side: CTA & Mobile Toggle */}
        <div className="flex items-center gap-2">
          {/* Desktop CTA */}
          <Button 
            variant="onDark" 
            to="/contact?interest=consultation"
            className="hidden sm:inline-flex !py-2 !px-4.5 !text-xs !font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
          >
            {content.cta}
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 md:hidden text-[#9A9CA6] hover:text-white hover:bg-white/5 rounded-full transition-all focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer (Pill Overlay style) */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 z-40 bg-[#202126] border border-white/5 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200 md:hidden">
          <div className="flex flex-col gap-2">
            {content.links.map((link) => {
              const isActive = location.pathname === link.path || 
                               (link.path === "/products" && location.pathname.startsWith("/products"));
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${isActive ? 'text-white bg-white/10' : 'text-[#9A9CA6] hover:text-white hover:bg-white/5'}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          
          <div className="pt-4 border-t border-white/5 flex flex-col gap-2">
            <Button 
              variant="onDark" 
              to="/contact?interest=consultation"
              className="w-full !py-2.5 !text-xs !font-bold"
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              {content.cta}
            </Button>
            <Button 
              variant="ghost" 
              to="/demo"
              className="w-full text-[#9A9CA6] hover:text-white hover:bg-white/5 !py-2.5 text-xs"
            >
              See It In Action
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

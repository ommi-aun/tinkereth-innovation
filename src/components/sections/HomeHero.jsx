import React from 'react';
import { Shield, ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import Tag from '../Tag';
import Button from '../Button';
import '../../css/HomeHero.css';

export default function HomeHero() {
  const content = siteContent;

  return (
    <section id="hero-section" className="home-hero-section">
      {/* Decorative background grids */}
      <div className="home-hero-grid-overlay bg-dot-grid" />
      <div className="home-hero-glow" />

      {/* Decorative Left Vector Background (Framing the hero as in the image) */}
      <div className="home-hero-bg-container-left">
        <svg viewBox="0 0 350 800" className="hero-vector-svg">
          {/* Top segment connection lines */}
          <line x1="50" y1="120" x2="160" y2="160" className="hero-vector-line" />
          <line x1="160" y1="160" x2="240" y2="100" className="hero-vector-line" />
          <line x1="50" y1="120" x2="135" y2="320" className="hero-vector-line" />
          <line x1="160" y1="160" x2="135" y2="320" className="hero-vector-line" />
          
          {/* Mid segment connection lines */}
          <line x1="135" y1="320" x2="70" y2="440" className="hero-vector-line" />
          <line x1="70" y1="440" x2="160" y2="580" className="hero-vector-line" />
          
          {/* Bottom segment connection lines */}
          <line x1="160" y1="580" x2="110" y2="660" className="hero-vector-line" />
          <line x1="110" y1="660" x2="150" y2="780" className="hero-vector-line" />
          <line x1="160" y1="580" x2="230" y2="720" className="hero-vector-line" />
          <line x1="230" y1="720" x2="150" y2="780" className="hero-vector-line" />
          
          {/* Background dots (gray) */}
          <circle cx="50" cy="120" r="3.5" className="hero-node-dot-gray" />
          <circle cx="160" cy="160" r="3.5" className="hero-node-dot-gray" />
          <circle cx="240" cy="100" r="3.5" className="hero-node-dot-gray" />
          <circle cx="70" cy="440" r="3.5" className="hero-node-dot-gray" />
          <circle cx="160" cy="580" r="3.5" className="hero-node-dot-gray" />
          <circle cx="110" cy="660" r="3.5" className="hero-node-dot-gray" />
          <circle cx="230" cy="720" r="3.5" className="hero-node-dot-gray" />
          
          {/* Active indicator nodes (red accents) */}
          <circle cx="135" cy="320" r="5" className="hero-node-dot-active" />
          <circle cx="150" cy="780" r="5" className="hero-node-dot-active" />
        </svg>

        {/* Decorative left translucent column/bar chart */}
        <div className="hero-bg-bar-chart-left">
          <div className="hero-bg-bar" style={{ height: '70px' }} />
          <div className="hero-bg-bar" style={{ height: '110px' }} />
          <div className="hero-bg-bar" style={{ height: '55px' }} />
        </div>
      </div>

      {/* Decorative Right Vector Background (Framing the hero as in the image) */}
      <div className="home-hero-bg-container-right">
        <svg viewBox="0 0 350 800" className="hero-vector-svg">
          {/* Top segment connection lines */}
          <line x1="300" y1="100" x2="190" y2="160" className="hero-vector-line" />
          <line x1="190" y1="160" x2="120" y2="110" className="hero-vector-line" />
          <line x1="190" y1="160" x2="240" y2="340" className="hero-vector-line" />
          
          {/* Mid segment connection lines */}
          <line x1="240" y1="340" x2="310" y2="460" className="hero-vector-line" />
          <line x1="310" y1="460" x2="210" y2="580" className="hero-vector-line" />
          
          {/* Bottom segment connection lines */}
          <line x1="210" y1="580" x2="260" y2="680" className="hero-vector-line" />
          <line x1="260" y1="680" x2="140" y2="740" className="hero-vector-line" />

          {/* Background dots (gray) */}
          <circle cx="300" cy="100" r="3.5" className="hero-node-dot-gray" />
          <circle cx="190" cy="160" r="3.5" className="hero-node-dot-gray" />
          <circle cx="120" cy="110" r="3.5" className="hero-node-dot-gray" />
          <circle cx="310" cy="460" r="3.5" className="hero-node-dot-gray" />
          <circle cx="210" cy="580" r="3.5" className="hero-node-dot-gray" />
          <circle cx="260" cy="680" r="3.5" className="hero-node-dot-gray" />
          <circle cx="140" cy="740" r="3.5" className="hero-node-dot-gray" />

          {/* Active indicator nodes (red accents) */}
          <circle cx="240" cy="340" r="5" className="hero-node-dot-active" />
        </svg>

        {/* Decorative right translucent column/bar chart */}
        <div className="hero-bg-bar-chart-right">
          <div className="hero-bg-bar" style={{ height: '40px' }} />
          <div className="hero-bg-bar" style={{ height: '60px' }} />
          <div className="hero-bg-bar" style={{ height: '85px' }} />
          <div className="hero-bg-bar" style={{ height: '120px' }} />
        </div>
      </div>

      <div className="home-hero-container">
        
        <div className="home-hero-tag-wrapper animate-in fade-in slide-in-from-top-4 duration-500">
          <Tag variant="success" showDot>
            {content.hero.eyebrow}
          </Tag>
        </div>

        <h1 className="home-hero-heading">
          Automate the busywork.<br />
          <span className="home-hero-heading-accent">Understand your data.</span><br />
          Never lose a customer to silence.
        </h1>

        <p className="home-hero-description">
          {content.hero.subheadline}
        </p>

        <div className="home-hero-actions">
          <Button 
            variant="accent" 
            to="/contact?interest=demo"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            {content.hero.primaryCta}
          </Button>
          <Button 
            variant="secondary" 
            to="/demo"
            icon={<ArrowUpRight className="w-4 h-4" />}
          >
            {content.hero.secondaryCta}
          </Button>
        </div>

        <p className="home-hero-trust">
          <Shield className="w-3.5 h-3.5 text-[#FF463D]" />
          {content.hero.trustMicrocopy}
        </p>

      </div>
    </section>
  );
}

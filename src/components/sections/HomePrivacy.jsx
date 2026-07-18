import React from 'react';
import { Shield, Cpu, Layers, RefreshCw, ArrowUpRight } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import Button from '../Button';
import '../../css/HomePrivacy.css';

export default function HomePrivacy() {
  const content = siteContent;

  const privacyPillarIcons = [
    <Cpu className="w-6 h-6 text-[#FF463D]" />,
    <Layers className="w-6 h-6 text-[#FF463D]" />,
    <RefreshCw className="w-6 h-6 text-[#FF463D]" />
  ];

  return (
    <section id="privacy-section" className="home-privacy-section">
      <div className="home-privacy-overlay bg-dot-grid" />
      
      <div className="home-privacy-container">
        
        <div className="home-privacy-header">
          <SectionEyebrow>{content.privacyPromise.eyebrow}</SectionEyebrow>
          <h2 className="home-privacy-title">
            We never store your data.<br />
            <span className="home-privacy-title-span">That's not a policy — it's how we built the product.</span>
          </h2>
          <p className="home-privacy-desc">
            {content.privacyPromise.body}
          </p>
        </div>

        {/* Pillars Column cards */}
        <div className="home-privacy-pillars-grid">
          {content.privacyPromise.pillars.map((pillar, idx) => (
            <div 
              key={pillar.title}
              className="home-privacy-pillar-card"
            >
              <div className="home-privacy-pillar-icon-container">
                {privacyPillarIcons[idx] || <Shield className="w-5 h-5 text-[#FF463D]" />}
              </div>
              <h3 className="home-privacy-pillar-title">
                {pillar.title}
              </h3>
              <p className="home-privacy-pillar-desc">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="home-privacy-footer">
          <p className="home-privacy-footer-text">
            {content.privacyPromise.closing}
          </p>
          <Button 
            variant="ghost" 
            to="/privacy"
            className="text-white hover:text-[#FF463D] hover:bg-white/5 !text-xs"
            icon={<ArrowUpRight className="w-3.5 h-3.5 text-[#FF463D]" />}
          >
            Read Our Architecture Disclaimers
          </Button>
        </div>

      </div>
    </section>
  );
}

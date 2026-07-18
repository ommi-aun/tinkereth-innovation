import React from 'react';
import { PhoneCall } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import Button from './Button';

export default function FinalCTA({ id, title, body, ctaText }) {
  const content = siteContent.finalCtaBand;

  return (
    <section 
      id={id || "final-cta-section"}
      className="py-20 md:py-24 bg-[#121316] text-white relative overflow-hidden flex flex-col items-center justify-center text-center px-6"
    >
      {/* Subtle overlay elements for high production quality */}
      <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />
      <div className="absolute -left-1/4 -top-1/4 w-[50%] h-[50%] rounded-full bg-[#FF463D]/5 blur-[120px] pointer-events-none" />
      <div className="absolute -right-1/4 -bottom-1/4 w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <h2 
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight"
          style={{ color: '#FF463D' }}
        >
          {title || content.heading}
        </h2>
        <p className="text-[#9A9CA6] text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          {body || content.body}
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button 
            variant="onDark" 
            to="/contact?interest=consultation"
            icon={<PhoneCall className="w-4 h-4" />}
            iconPosition="left"
          >
            {ctaText || content.cta}
          </Button>
          <Button 
            variant="ghost" 
            to="/pricing"
            className="text-white hover:text-[#FF463D] hover:bg-white/5"
          >
            View Early Access Pricing
          </Button>
        </div>
      </div>
    </section>
  );
}

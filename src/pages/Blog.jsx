import React from 'react';
import { BookOpen, Sparkles, ArrowRight, Rss } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import SectionEyebrow from '../components/SectionEyebrow';
import Button from '../components/Button';
import FinalCTA from '../components/FinalCTA';

export default function Blog() {
  const content = siteContent.blog;

  return (
    <div id="blog-page" className="animate-in fade-in duration-300">
      
      {/* Page Header */}
      <section className="py-16 md:py-24 bg-[#F7F8FB] border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <SectionEyebrow>{content.eyebrow}</SectionEyebrow>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0A0A0A] mt-4 mb-4 leading-tight">
            Ideas on automation, data, and<br />
            <span className="text-[#484B5F]">running a leaner business.</span>
          </h1>
          <p className="text-sm md:text-base text-[#61647C] leading-relaxed max-w-2xl">
            {content.subheading}
          </p>
        </div>
      </section>

      {/* Empty State Showcase */}
      <section className="py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-6 text-center flex flex-col items-center gap-6">
          
          <div className="w-16 h-16 rounded-full bg-[#FF463D]/10 flex items-center justify-center text-[#FF463D] shadow-sm animate-pulse">
            <BookOpen className="w-8 h-8" />
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-extrabold text-[#0A0A0A] tracking-tight">
              {content.emptyState.heading}
            </h2>
            <p className="text-sm md:text-base text-[#61647C] leading-relaxed">
              {content.emptyState.body}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Button 
              variant="accent" 
              onClick={() => {
                const footerForm = document.querySelector('form');
                if (footerForm) {
                  footerForm.scrollIntoView({ behavior: 'smooth' });
                  // Focus the email input if possible
                  const emailInput = footerForm.querySelector('input');
                  if (emailInput) {
                    setTimeout(() => emailInput.focus(), 800);
                  }
                }
              }}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Subscribe to Newsletter
            </Button>
            <Button 
              variant="secondary" 
              to="/contact?interest=early-access"
            >
              Join Early Access Instead
            </Button>
          </div>

          {/* Suggested future launch topics listed visually to enrich content value */}
          <div className="bg-[#F7F8FB] border border-[#E5E5E5] rounded-3xl p-6 md:p-8 w-full text-left mt-12">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FF463D] mb-4 flex items-center gap-1.5">
              <Rss className="w-4 h-4" />
              <span>Upcoming Editorial Logs</span>
            </h3>
            
            <ul className="text-xs text-[#61647C] flex flex-col gap-3">
              <li className="flex gap-3 py-2 border-b border-[#E5E5E5]/50">
                <span className="font-mono text-[#FF463D] font-bold">01</span>
                <span>Why we built TinkerEth with zero data retention from day one</span>
              </li>
              <li className="flex gap-3 py-2 border-b border-[#E5E5E5]/50">
                <span className="font-mono text-[#FF463D] font-bold">02</span>
                <span>What your missed inbound calls are actually costing your clinic</span>
              </li>
              <li className="flex gap-3 py-2 border-b border-[#E5E5E5]/50">
                <span className="font-mono text-[#FF463D] font-bold">03</span>
                <span>How to read your business spreadsheet logs without hiring data analysts</span>
              </li>
              <li className="flex gap-3 py-2">
                <span className="font-mono text-[#FF463D] font-bold">04</span>
                <span>WhatsApp broadcasts: where to begin without overwhelming client lists</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Final Reusable CTA */}
      <FinalCTA id="blog-final-cta" />

    </div>
  );
}

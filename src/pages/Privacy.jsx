import React from 'react';
import { Shield, Lock, FileText, CheckCircle } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import SectionEyebrow from '../components/SectionEyebrow';
import Card from '../components/Card';
import FinalCTA from '../components/FinalCTA';

export default function Privacy() {
  const content = siteContent.privacyPolicy;

  const icons = [
    <Lock className="w-5 h-5 text-[#FF463D]" />,
    <FileText className="w-5 h-5 text-[#FF463D]" />,
    <Shield className="w-5 h-5 text-[#FF463D]" />,
    <CheckCircle className="w-5 h-5 text-[#FF463D]" />
  ];

  return (
    <div id="privacy-page" className="animate-in fade-in duration-300">
      
      {/* Page Header */}
      <section className="py-16 md:py-24 bg-[#F7F8FB] border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <SectionEyebrow>Security Architecture</SectionEyebrow>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0A0A0A] mt-4 mb-4 leading-tight">
            {content.heading}
          </h1>
          <p className="text-xs md:text-sm font-bold uppercase tracking-wider text-[#FF463D]">
            {content.subheading}
          </p>
        </div>
      </section>

      {/* Pillars Breakdown */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-12">
          
          <div className="text-left border-l-4 border-[#FF463D] pl-6 py-1">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#0A0A0A] tracking-tight mb-2">
              Our Core Commitment
            </h2>
            <p className="text-sm md:text-base text-[#61647C] leading-relaxed">
              {content.introduction}
            </p>
          </div>

          {/* Grid of data handling per product */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-4">
            {content.pillars.map((pillar, idx) => (
              <div 
                key={pillar.title}
                className="bg-[#F7F8FB] border border-[#E5E5E5] rounded-3xl p-6 flex flex-col gap-4 text-left hover:border-gray-300 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center text-[#FF463D]">
                  {icons[idx] || icons[0]}
                </div>
                <h3 className="font-extrabold text-[#0A0A0A] text-base md:text-lg">
                  {pillar.title}
                </h3>
                <p className="text-xs md:text-sm text-[#61647C] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Why This Matters Panel */}
          <div className="bg-[#121316] text-white rounded-3xl p-8 md:p-10 relative overflow-hidden mt-6">
            <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-4 text-left">
              <h3 className="font-extrabold text-white text-lg md:text-xl tracking-tight">
                Why we built it this way
              </h3>
              <p className="text-xs md:text-sm text-[#9A9CA6] leading-relaxed">
                {content.whyThisMatters}
              </p>
            </div>
          </div>

          {/* Todo List notices */}
          <div className="border border-[#E5E5E5] rounded-2xl p-6 bg-yellow-50/50 flex flex-col gap-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wide text-yellow-800">Compliance & Regulatory Notice:</h4>
            {content.todoList.map((todo, idx) => (
              <p key={idx} className="text-xs text-yellow-900 leading-relaxed font-semibold">
                {todo}
              </p>
            ))}
          </div>

          <div className="text-center pt-8 border-t border-gray-100">
            <p className="text-xs md:text-sm text-[#61647C] leading-relaxed">
              {content.contactLine}
            </p>
          </div>

        </div>
      </section>

      {/* Final Reusable CTA */}
      <FinalCTA id="privacy-final-cta" />

    </div>
  );
}

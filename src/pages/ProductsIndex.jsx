import React from 'react';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import SectionEyebrow from '../components/SectionEyebrow';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import FinalCTA from '../components/FinalCTA';

export default function ProductsIndex() {
  const content = siteContent;

  return (
    <div id="products-index-page" className="animate-in fade-in duration-300">
      
      {/* Page Header */}
      <section className="py-16 md:py-24 border-b border-gray-100 bg-[#F7F8FB]">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <SectionEyebrow>Our Platform</SectionEyebrow>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0A0A0A] mt-4 mb-4 leading-tight">
            Four products. One promise:<br />
            <span className="text-[#484B5F]">your data stays yours.</span>
          </h1>
          <p className="text-sm md:text-base text-[#61647C] leading-relaxed max-w-2xl">
            Use one, or use all four — every product is built on the same zero-retention foundation. Choose the tools you need to automate your daily work.
          </p>
        </div>
      </section>

      {/* Grid of Product Cards */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-16">
            {content.products.map((product) => (
              <div key={product.id} className="h-full">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Quick FAQ / In-between Consultation note */}
          <div className="bg-[#F7F8FB] border border-[#E5E5E5] rounded-3xl p-8 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex gap-4 items-start text-left">
              <div className="w-10 h-10 rounded-full bg-[#FF463D]/10 flex items-center justify-center shrink-0">
                <HelpCircle className="w-5 h-5 text-[#FF463D]" />
              </div>
              <div>
                <h3 className="font-bold text-[#0A0A0A] text-base mb-1">
                  Not sure where to start?
                </h3>
                <p className="text-xs text-[#61647C] leading-relaxed">
                  We can analyze your spreadsheets, call logs, and customer flows to recommend what will save you the most hours. No sales scripts, just technical guidance.
                </p>
              </div>
            </div>

            <Button 
              variant="primary" 
              to="/contact?interest=consultation"
              className="!py-2.5 !px-5 shrink-0 text-xs"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Book a Free Consultation
            </Button>
          </div>

        </div>
      </section>

      {/* See It In Action Quick Section */}
      <section className="py-16 md:py-20 border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-[#0A0A0A] mb-3">
            Want to see these tools running in real-time?
          </h2>
          <p className="text-xs md:text-sm text-[#61647C] leading-relaxed mb-6">
            We have captured brief video guides detailing our Voice Agents and Business Automations. See how rules and voice scripts execute end-to-end.
          </p>
          <Button 
            variant="secondary" 
            to="/demo"
            icon={<ArrowRight className="w-4 h-4" />}
            className="text-xs !py-2.5"
          >
            Watch Demo Showcases
          </Button>
        </div>
      </section>

      {/* Final Reusable CTA */}
      <FinalCTA id="products-index-final-cta" />

    </div>
  );
}

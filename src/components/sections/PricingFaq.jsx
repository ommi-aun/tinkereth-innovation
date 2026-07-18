import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import '../../css/PricingFaq.css';

export default function PricingFaq() {
  const content = siteContent.pricing;
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section className="pricing-faq-section">
      <div className="pricing-faq-container">
        
        <div className="pricing-faq-header">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="pricing-faq-title">
            Pricing Questions
          </h2>
        </div>

        <div className="pricing-faq-list">
          {content.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx}
                className="pricing-faq-item"
              >
                {/* Collapsible Trigger */}
                <button
                  onClick={() => toggleFaq(idx)}
                  className="pricing-faq-trigger"
                >
                  <span>{faq.question}</span>
                  <span className="pricing-faq-icon-wrapper">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {/* Collapsible Panel */}
                {isOpen && (
                  <div className="pricing-faq-panel animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

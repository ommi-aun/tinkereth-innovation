import React from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import Card from '../Card';
import Tag from '../Tag';
import Button from '../Button';
import '../../css/PricingCards.css';

export default function PricingCards() {
  const content = siteContent.pricing;

  return (
    <section className="pricing-cards-section">
      <div className="pricing-cards-grid">
        
        {/* Founding Partner Program Card (Off-black featured visual) */}
        <div className="pricing-cards-col-featured">
          <Card featured className="h-full">
            <div className="pricing-cards-card-inner">
              <div>
                <div className="pricing-cards-tag-row">
                  <Tag variant="accent" showDot>Exclusive Program</Tag>
                </div>
                
                <h2 className="pricing-cards-card-title pricing-cards-card-title-white">
                  {content.foundingPartner.title}
                </h2>
                
                <p className="pricing-cards-card-desc pricing-cards-card-desc-muted">
                  {content.foundingPartner.body}
                </p>

                <ul className="pricing-cards-list pricing-cards-list-muted">
                  {content.foundingPartner.perks.map((perk, idx) => (
                    <li key={idx} className="pricing-cards-list-item">
                      <Check className="w-4 h-4 text-[#FF463D] pricing-cards-icon-shrink" />
                      <span className="leading-relaxed">{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pricing-cards-footer-divider pricing-cards-divider-white">
                <Button 
                  variant="onDark" 
                  to="/contact?interest=early-access"
                  className="w-full text-xs font-bold"
                >
                  {content.foundingPartner.cta}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Scoping Expectations Card (Light Lavender white visual) */}
        <div className="pricing-cards-col-regular">
          <Card className="h-full">
            <div className="pricing-cards-card-inner">
              <div>
                <div className="pricing-cards-tag-row">
                  <Tag variant="neutral">scoping factors</Tag>
                </div>
                
                <h2 className="pricing-cards-card-title pricing-cards-card-title-dark">
                  {content.whatToExpect.title}
                </h2>
                
                <p className="pricing-cards-card-desc pricing-cards-card-desc-body">
                  {content.whatToExpect.body}
                </p>

                <ul className="pricing-cards-list pricing-cards-list-dark">
                  {content.whatToExpect.factors.map((factor, idx) => (
                    <li key={idx} className="pricing-cards-list-item">
                      <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-gray-500 font-mono text-[10px] font-bold">
                        {idx + 1}
                      </div>
                      <span className="leading-relaxed">{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pricing-cards-footer-divider pricing-cards-divider-dark">
                <Button 
                  variant="primary" 
                  to="/contact?interest=consultation"
                  className="w-full text-xs"
                >
                  {content.whatToExpect.cta}
                </Button>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </section>
  );
}

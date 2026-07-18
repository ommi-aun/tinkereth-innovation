import React from 'react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import '../../css/PricingHeader.css';

export default function PricingHeader() {
  const content = siteContent.pricing;

  return (
    <section className="pricing-header-section">
      <div className="pricing-header-container">
        <SectionEyebrow>{content.eyebrow}</SectionEyebrow>
        <h1 className="pricing-header-title">
          Custom pricing, built around your business — <span className="pricing-header-title-accent">not a one-size plan.</span>
        </h1>
        <p className="pricing-header-description">
          {content.subheading}
        </p>
      </div>
    </section>
  );
}

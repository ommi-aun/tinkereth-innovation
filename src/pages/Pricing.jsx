import React from 'react';
import PricingHeader from '../components/sections/PricingHeader';
import PricingCards from '../components/sections/PricingCards';
import PricingTrustPoints from '../components/sections/PricingTrustPoints';
import PricingFaq from '../components/sections/PricingFaq';
import FinalCTA from '../components/FinalCTA';

export default function Pricing() {
  return (
    <div id="pricing-page" className="animate-in fade-in duration-300">
      
      {/* Page Header */}
      <PricingHeader />

      {/* Main Pricing Block */}
      <PricingCards />

      {/* Transparent Program Trust Points */}
      <PricingTrustPoints />

      {/* Accordion FAQ Section */}
      <PricingFaq />

      {/* Final Reusable CTA */}
      <FinalCTA id="pricing-final-cta" />

    </div>
  );
}

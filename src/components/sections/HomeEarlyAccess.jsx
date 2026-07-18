import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import Button from '../Button';
import '../../css/HomeEarlyAccess.css';

export default function HomeEarlyAccess() {
  const content = siteContent;

  return (
    <section id="early-access-section" className="home-early-access-section">
      <div className="home-early-access-container">
        
        <div className="home-early-access-eyebrow-wrapper">
          <SectionEyebrow>{content.earlyAccess.eyebrow}</SectionEyebrow>
        </div>

        <h2 className="home-early-access-heading">
          {content.earlyAccess.heading}
        </h2>

        <p className="home-early-access-body">
          {content.earlyAccess.body}
        </p>

        <div className="home-early-access-actions">
          <Button 
            variant="accent" 
            to="/pricing"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            {content.earlyAccess.cta}
          </Button>
          <Button 
            variant="ghost" 
            to="/about"
            className="home-early-access-link-accent"
          >
            Read Why We Built TinkerEth
          </Button>
        </div>

      </div>
    </section>
  );
}

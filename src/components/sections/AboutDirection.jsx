import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import Button from '../Button';
import '../../css/AboutDirection.css';

export default function AboutDirection() {
  const content = siteContent.about;

  return (
    <section className="about-direction-section">
      <div className="about-direction-container">
        <SectionEyebrow>Where We're Headed</SectionEyebrow>
        <p className="about-direction-body">
          {content.direction.body}
        </p>
        <Button 
          variant="accent" 
          to="/contact?interest=early-access"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          {content.direction.cta}
        </Button>
      </div>
    </section>
  );
}

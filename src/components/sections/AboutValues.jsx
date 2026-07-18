import React from 'react';
import { Compass, Eye, ShieldAlert } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import '../../css/AboutValues.css';

export default function AboutValues() {
  const content = siteContent.about;

  const beliefIcons = [
    <Eye className="w-5 h-5 text-[#FF463D]" />,
    <Compass className="w-5 h-5 text-[#FF463D]" />,
    <ShieldAlert className="w-5 h-5 text-[#FF463D]" />
  ];

  return (
    <section className="about-values-section">
      <div className="about-values-container">
        
        <div className="about-values-header">
          <SectionEyebrow>Values</SectionEyebrow>
          <h2 className="about-values-title">
            Three things we won't compromise on.
          </h2>
        </div>

        <div className="about-values-grid">
          {content.beliefs.list.map((belief, idx) => {
            // Extract Title and Text from "Title. Body text"
            const dotIndex = belief.indexOf('.');
            const title = belief.substring(0, dotIndex);
            const desc = belief.substring(dotIndex + 1);

            return (
              <div 
                key={idx}
                className="about-values-card"
              >
                <div className="about-values-icon-wrapper">
                  {beliefIcons[idx] || beliefIcons[0]}
                </div>
                <h3 className="about-values-card-title">
                  {title}
                </h3>
                <p className="about-values-card-desc">
                  {desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

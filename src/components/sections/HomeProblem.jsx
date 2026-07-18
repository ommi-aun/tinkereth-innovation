import React from 'react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import '../../css/HomeProblem.css';

export default function HomeProblem() {
  const content = siteContent;

  return (
    <section id="problem-section" className="home-problem-section">
      <div className="home-problem-grid">
        
        <div className="home-problem-header">
          <SectionEyebrow>{content.problem.eyebrow}</SectionEyebrow>
          <h2 className="home-problem-heading">
            {content.problem.heading}
          </h2>
        </div>

        <div className="home-problem-body-container">
          <p className="home-problem-body-text">
            {content.problem.body}
          </p>
          
          {/* Visual Callout inside problem section */}
          <div className="home-problem-quote-callout">
            <p className="home-problem-quote-text">
              "Growing businesses don't lack effort — they lack systems that work quietly in the background, so the team can focus on the business instead of the busywork."
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

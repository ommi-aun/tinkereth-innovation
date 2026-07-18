import React from 'react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import Tag from '../Tag';
import '../../css/HomeWhoItsFor.css';

export default function HomeWhoItsFor() {
  const content = siteContent;

  return (
    <section id="who-its-for-section" className="home-who-its-for-section">
      <div className="home-who-its-for-grid">
        
        <div className="home-who-its-for-header">
          <SectionEyebrow>{content.whoItsFor.eyebrow}</SectionEyebrow>
          <h2 className="home-who-its-for-heading">
            {content.whoItsFor.heading}
          </h2>
          <p className="home-who-its-for-body">
            {content.whoItsFor.body}
          </p>
        </div>

        <div className="home-who-its-for-tags-container">
          {content.whoItsFor.tags.map((tag) => (
            <Tag key={tag} variant="neutral">
              {tag}
            </Tag>
          ))}
          
          {/* Soft decorative tag to show open-mindedness */}
          <Tag variant="accent" showDot>
            Your Custom Industry
          </Tag>
        </div>

      </div>
    </section>
  );
}

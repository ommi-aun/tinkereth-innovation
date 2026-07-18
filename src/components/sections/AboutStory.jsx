import React from 'react';
import { Sparkles } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import '../../css/AboutStory.css';

export default function AboutStory() {
  const content = siteContent.about;

  return (
    <section className="about-story-section">
      <div className="about-story-grid">
        
        {/* Who We Are Left text */}
        <div className="about-story-content">
          <h2 className="about-story-heading">
            Honest Solutions. Pre-launch Transparency.
          </h2>
          <p className="about-story-paragraph">
            TinkerEth is an early-stage B2B SaaS company building tools that help growing businesses automate their workflows, talk to customers smarter, and finally understand their own data — all without compromising on privacy.
          </p>
          <p className="about-story-paragraph">
            We are pre-launch. We don't have corporate logos or manufactured case studies to show you yet, and we'd rather tell you that plainly than pretend otherwise.
          </p>
        </div>

        {/* Founder Story Right card */}
        <div className="about-story-card-container">
          <div className="about-story-founder-card">
            <div className="about-story-card-glow" />
            <div className="about-story-card-icon-wrapper">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="about-story-card-title">
              {content.ourStory.title}
            </h3>
            <p className="about-story-card-desc">
              TinkerEth's founder story detailing our development background, target inspiration, and our exact roadmap goals is currently being finalized.
            </p>
            
            <div className="about-story-badge">
              <span className="about-story-badge-dot" />
              <span>COMING SOON</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

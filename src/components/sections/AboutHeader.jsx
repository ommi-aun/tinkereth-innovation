import React from 'react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import '../../css/AboutHeader.css';

export default function AboutHeader() {
  const content = siteContent.about;

  return (
    <section className="about-header-section">
      <div className="about-header-container">
        <SectionEyebrow>{content.eyebrow}</SectionEyebrow>
        <h1 className="about-header-title">
          We're TinkerEth. We're early, and<br />
          <span className="about-header-title-accent">we're building in the open.</span>
        </h1>
        <p className="about-header-description">
          TinkerEth helps growing businesses automate their workflows, communicate smarter, and turn raw data into decisions — without ever storing client records.
        </p>
      </div>
    </section>
  );
}

import React from 'react';
import AboutHeader from '../components/sections/AboutHeader';
import AboutStory from '../components/sections/AboutStory';
import AboutValues from '../components/sections/AboutValues';
import AboutDirection from '../components/sections/AboutDirection';
import FinalCTA from '../components/FinalCTA';

export default function About() {
  return (
    <div id="about-page" className="animate-in fade-in duration-300">
      
      {/* Page Header */}
      <AboutHeader />

      {/* Who We Are & Founder Story */}
      <AboutStory />

      {/* Corporate Beliefs Block */}
      <AboutValues />

      {/* Operational Outlook / Next Steps */}
      <AboutDirection />

      {/* Reusable Final CTA */}
      <FinalCTA id="about-final-cta" />

    </div>
  );
}

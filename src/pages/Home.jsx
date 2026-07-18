import React from 'react';
import HomeHero from '../components/sections/HomeHero';
import HomeProblem from '../components/sections/HomeProblem';
import HomeProducts from '../components/sections/HomeProducts';
import HomePrivacy from '../components/sections/HomePrivacy';
import HomeWhoItsFor from '../components/sections/HomeWhoItsFor';
import HomeEarlyAccess from '../components/sections/HomeEarlyAccess';
import FinalCTA from '../components/FinalCTA';

export default function Home() {
  return (
    <div id="home-page" className="animate-in fade-in duration-300">
      
      {/* 1. Hero Section */}
      <HomeHero />

      {/* 2. Problem Section */}
      <HomeProblem />

      {/* 3. Products Grid Section */}
      <HomeProducts />

      {/* 4. Privacy Promise Section (Trust Pillar) */}
      <HomePrivacy />

      {/* 5. Who It's For Section */}
      <HomeWhoItsFor />

      {/* 6. Early Access / Open-Transparency Section */}
      <HomeEarlyAccess />

      {/* 7. Reusable Dark CTA Section */}
      <FinalCTA id="home-final-cta" />

    </div>
  );
}

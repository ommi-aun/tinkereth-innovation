import React, { useState } from 'react';
import { Play, Sparkles, Check, ArrowRight, X, PhoneCall } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import SectionEyebrow from '../components/SectionEyebrow';
import Button from '../components/Button';
import Card from '../components/Card';
import Tag from '../components/Tag';
import FinalCTA from '../components/FinalCTA';

export default function DemoShowcase() {
  const content = siteContent.demo;
  const [selectedDemo, setSelectedDemo] = useState(null);

  const handlePlayClick = (id) => {
    setSelectedDemo(id);
  };

  return (
    <div id="demo-showcase-page" className="animate-in fade-in duration-300">
      
      {/* Page Header */}
      <section className="py-16 md:py-24 bg-[#F7F8FB] border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <SectionEyebrow>{content.eyebrow}</SectionEyebrow>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0A0A0A] mt-4 mb-4 leading-tight">
            {content.heading}
          </h1>
          <p className="text-sm md:text-base text-[#61647C] leading-relaxed max-w-2xl">
            {content.body} Here you can watch quick overviews of our system capabilities executing core transactions.
          </p>
        </div>
      </section>

      {/* Video Showcases */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 flex flex-col gap-16">
          
          {content.videos.map((video, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={video.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
              >
                {/* Visual Video Thumbnail Block */}
                <div className={`lg:col-span-7 ${isEven ? '' : 'lg:order-2'}`}>
                  <div 
                    onClick={() => handlePlayClick(video.id)}
                    className="group relative rounded-3xl overflow-hidden cursor-pointer border border-[#E5E5E5] bg-gray-950 aspect-video shadow-md transition-all hover:shadow-lg active:scale-[0.99]"
                  >
                    {/* Background mock thumbnail image */}
                    <img 
                      src={video.placeholderImg} 
                      alt={video.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Play button overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-[#FFFFFF]/90 group-hover:bg-[#FF463D]/95 text-[#121316] group-hover:text-white flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 shadow-xl">
                        <Play className="w-6 h-6 fill-current translate-x-0.5" />
                      </div>
                    </div>

                    {/* Left overlay badge */}
                    <div className="absolute bottom-4 left-4 bg-[#202126] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-mono">
                      0:59 mins
                    </div>
                  </div>
                </div>

                {/* Description and CTA info */}
                <div className={`lg:col-span-5 flex flex-col gap-4 ${isEven ? '' : 'lg:order-1 text-left'}`}>
                  <Tag variant="success" showDot>
                    Operational Demo
                  </Tag>
                  <h3 className="text-2xl font-extrabold text-[#0A0A0A] tracking-tight">
                    {video.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#61647C] leading-relaxed">
                    {video.desc}
                  </p>
                  
                  <div className="pt-4 border-t border-dashed border-gray-200">
                    <Button 
                      variant="primary" 
                      onClick={() => handlePlayClick(video.id)}
                      icon={<ArrowRight className="w-4 h-4" />}
                      className="text-xs !py-2.5"
                    >
                      Watch the Demo Video
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* Interactive Modal to handle play simulation */}
      {selectedDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div 
            className="bg-white rounded-3xl p-8 max-w-lg w-full border border-gray-100 shadow-2xl relative flex flex-col gap-6 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedDemo(null)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            <div className="w-12 h-12 rounded-full bg-[#FF463D]/10 flex items-center justify-center text-[#FF463D]">
              <Sparkles className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#0A0A0A] tracking-tight mb-2">
                Request a Custom Live Demo
              </h3>
              <p className="text-sm text-[#61647C] leading-relaxed">
                TinkerEth is currently onboarding Founding Partners in Early Access. Instead of pre-recorded generic loops, we prefer to spend 15 minutes presenting these tools <span className="font-semibold text-[#0A0A0A]">live, using your own spreadsheets or custom call scripts</span> in our isolated sandbox.
              </p>
            </div>

            <div className="bg-[#F7F8FB] border border-[#E5E5E5] p-4 rounded-2xl flex flex-col gap-2.5">
              <h4 className="text-xs font-bold uppercase text-gray-900 tracking-wider">What We'll Prepare:</h4>
              <ul className="text-xs text-[#61647C] flex flex-col gap-2">
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#FF463D] shrink-0" />
                  <span>Your custom spreadsheet loaded into a secure visual dashboard.</span>
                </li>
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#FF463D] shrink-0" />
                  <span>A working test phone number mimicking your client scripts.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <Button 
                variant="accent" 
                to={`/contact?interest=demo&ref=${selectedDemo}`}
                className="w-full text-xs"
                icon={<PhoneCall className="w-4 h-4" />}
                iconPosition="left"
              >
                Schedule Live Session
              </Button>
              <button 
                onClick={() => setSelectedDemo(null)}
                className="w-full text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors py-3 cursor-pointer"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mid-level Closing Card section */}
      <section className="py-16 md:py-20 bg-[#F7F8FB] border-t border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-extrabold text-[#0A0A0A] tracking-tight mb-3">
            Want to see it running on your own data or use case?
          </h2>
          <p className="text-sm text-[#61647C] leading-relaxed mb-6">
            We will pre-configure a sandbox with your spreadsheets or scripting workflows absolutely free of charge, with no contractual pressure.
          </p>
          <Button 
            variant="primary" 
            to="/contact?interest=demo"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Request Sandbox Preparation
          </Button>
        </div>
      </section>

      {/* Final Reusable CTA */}
      <FinalCTA id="demo-final-cta" />

    </div>
  );
}

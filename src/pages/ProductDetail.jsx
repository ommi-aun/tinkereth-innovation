import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldAlert, Cpu, HelpCircle, Sparkles, Check, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import SectionEyebrow from '../components/SectionEyebrow';
import Button from '../components/Button';
import Tag from '../components/Tag';
import Card from '../components/Card';
import FinalCTA from '../components/FinalCTA';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = siteContent.products.find(p => p.slug === slug);

  // Fallback if product not found
  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const isVoiceAgent = product.id === 'voice-agent';
  const isDataIntelligence = product.id === 'data-intelligence';

  return (
    <div id={`product-detail-${product.id}`} className="animate-in fade-in duration-300">
      
      {/* 1. Header Hero Panel */}
      <section className="py-12 md:py-20 border-b border-gray-100 bg-gradient-to-b from-[#F7F8FB] to-[#FFFFFF]">
        <div className="max-w-5xl mx-auto px-6">
          
          {/* Back Nav */}
          <Link 
            to="/products"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#61647C] hover:text-[#0A0A0A] mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Products</span>
          </Link>

          {/* Product Profile Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <SectionEyebrow>Product Profile</SectionEyebrow>
                {product.badge && (
                  <Tag variant="accent" showDot>{product.badge}</Tag>
                )}
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0A0A0A] leading-tight">
                {product.name}
              </h1>
              <p className="text-sm md:text-base font-bold uppercase tracking-wide text-[#FF463D]">
                {product.tagline}
              </p>
              <p className="text-sm md:text-base text-[#61647C] leading-relaxed max-w-2xl">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-4 mt-4">
                <Button 
                  variant="accent" 
                  to={`/contact?interest=demo&product=${product.slug}`}
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Book a Demo
                </Button>
                <Button 
                  variant="secondary" 
                  to="/demo"
                >
                  See It In Action
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#F7F8FB] border border-[#E5E5E5] rounded-3xl p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-[#0A0A0A]">
                <Cpu className="w-5 h-5 text-[#FF463D]" />
                <h3 className="font-bold text-sm">Deployment Details</h3>
              </div>
              
              <ul className="text-xs text-[#61647C] flex flex-col gap-2.5">
                <li className="flex justify-between py-1 border-b border-[#E5E5E5]/50">
                  <span className="font-medium">Data Storage:</span>
                  <span className="font-bold text-[#FF463D]">Zero Retention</span>
                </li>
                <li className="flex justify-between py-1 border-b border-[#E5E5E5]/50">
                  <span className="font-medium">Setup Duration:</span>
                  <span className="font-bold text-[#0A0A0A]">1–3 Business Days</span>
                </li>
                <li className="flex justify-between py-1">
                  <span className="font-medium">Configuration:</span>
                  <span className="font-bold text-[#0A0A0A]">Full-Service Sandbox</span>
                </li>
              </ul>

              <div className="bg-[#DFF5E6] text-[#1F8A4C] p-3.5 rounded-2xl flex gap-2.5 items-start mt-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed font-semibold">
                  Early Access pilot spaces are currently active. Setup involves no infrastructure code from your side.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Capabilities Section (Modular Card Layout) */}
      <section className="py-20 md:py-28 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16 flex flex-col items-center">
            <SectionEyebrow>Capabilities</SectionEyebrow>
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#0A0A0A] mt-4 tracking-tight max-w-xl">
              Engineered to carry out real work.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {product.capabilities.map((capability, idx) => {
              // Extract header and body if text is structured like "Title — Body text"
              const parts = capability.split(' — ');
              const title = parts[0];
              const desc = parts[1];

              return (
                <div 
                  key={idx}
                  className="bg-[#F7F8FB] border border-[#E5E5E5] p-6 md:p-8 rounded-3xl flex flex-col gap-3 hover:border-gray-300 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-mono font-bold text-xs text-[#FF463D] border border-[#E5E5E5]">
                    {idx + 1}
                  </div>
                  <h3 className="font-bold text-lg text-[#0A0A0A] tracking-tight">
                    {title}
                  </h3>
                  {desc && (
                    <p className="text-sm text-[#61647C] leading-relaxed">
                      {desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. Deep-Dive Use Cases Section */}
      <section className="py-20 md:py-28 bg-[#F7F8FB] border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          
          <div className="text-center mb-16 flex flex-col items-center">
            <SectionEyebrow>Applications</SectionEyebrow>
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#0A0A0A] mt-4 tracking-tight">
              Where this fits in your operations.
            </h2>
          </div>

          {/* Special Detailed Layout for AI Voice Calling Agent */}
          {isVoiceAgent && product.useCasesDetailed && (
            <div className="flex flex-col gap-6 max-w-4xl mx-auto">
              {product.useCasesDetailed.map((uc, idx) => (
                <div 
                  key={idx}
                  className="bg-white border border-[#E5E5E5] p-6 md:p-8 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start hover:shadow-xs transition-shadow"
                >
                  <div className="md:col-span-4">
                    <h3 className="font-bold text-lg text-[#0A0A0A] tracking-tight flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FF463D]" />
                      {uc.title}
                    </h3>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-sm text-[#61647C] leading-relaxed">
                      {uc.desc}
                    </p>
                  </div>
                  <div className="md:col-span-3 bg-[#DFF5E6]/60 text-[#1F8A4C] px-4 py-2.5 rounded-2xl text-xs font-bold self-start mt-1">
                    <span className="block uppercase text-[10px] tracking-wider opacity-75 font-semibold mb-1">Key Outcome:</span>
                    {uc.outcome}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Special Detailed Layout for Data Intelligence & Visualization */}
          {isDataIntelligence && product.industryTable && (
            <div className="overflow-x-auto border border-[#E5E5E5] rounded-3xl bg-white shadow-xs max-w-4xl mx-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#121316] text-white text-xs font-bold uppercase tracking-wider font-mono">
                    <th className="py-4 px-6">Industry Segment</th>
                    <th className="py-4 px-6">Your Input File</th>
                    <th className="py-4 px-6">Insights Revealed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {product.industryTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8FB] transition-colors">
                      <td className="py-4 px-6 font-bold text-[#0A0A0A]">
                        {row.business}
                      </td>
                      <td className="py-4 px-6 text-[#61647C] font-mono text-xs">
                        <span className="inline-flex items-center gap-1.5 bg-[#D9E6FB] text-[#2F5496] px-2.5 py-1 rounded-full font-semibold">
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                          {row.data}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-[#61647C] leading-relaxed">
                        {row.revealed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Standard list fallback if simple use cases */}
          {!isVoiceAgent && !isDataIntelligence && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {product.useCases.map((uc, idx) => (
                <div 
                  key={idx}
                  className="bg-white border border-[#E5E5E5] p-6 rounded-2xl flex items-center gap-4"
                >
                  <div className="w-6 h-6 rounded-full bg-[#FF463D]/10 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#FF463D]" />
                  </div>
                  <span className="text-sm font-bold text-[#484B5F]">
                    {uc}
                  </span>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 4. Extra Rich Sections for AI Voice Calling Agent */}
      {isVoiceAgent && (
        <>
          {/* Tone Selector Grid */}
          <section className="py-20 md:py-28 border-b border-gray-100 bg-white">
            <div className="max-w-5xl mx-auto px-6">
              
              <div className="text-center mb-16 flex flex-col items-center">
                <SectionEyebrow>Vocal Profiles</SectionEyebrow>
                <h2 className="text-2xl md:text-4xl font-extrabold text-[#0A0A0A] mt-4 tracking-tight">
                  Choose your agent's exact tone.
                </h2>
                <p className="text-sm text-[#61647C] leading-relaxed max-w-xl mt-2">
                  Select a communication tone to align perfectly with your industry standards and target customers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {product.toneTable?.map((toneRow) => (
                  <div 
                    key={toneRow.tone}
                    className="border border-[#E5E5E5] bg-[#F7F8FB] rounded-2xl p-6 flex flex-col gap-4 hover:border-[#FF463D] transition-colors"
                  >
                    <span className="inline-flex self-start bg-[#121316] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full font-mono">
                      {toneRow.tone}
                    </span>
                    <div>
                      <h4 className="text-xs font-semibold text-[#61647C] uppercase tracking-wide mb-1">Acoustic Style:</h4>
                      <p className="text-sm font-bold text-[#0A0A0A]">{toneRow.sound}</p>
                    </div>
                    <div className="mt-auto pt-4 border-t border-dashed border-[#E5E5E5]">
                      <h4 className="text-xs font-semibold text-[#61647C] uppercase tracking-wide mb-1">Best Uses:</h4>
                      <p className="text-xs text-[#61647C] leading-relaxed">{toneRow.bestFor}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Multi-lingual spotlight */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16 max-w-4xl mx-auto pt-12 border-t border-gray-100">
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#FF463D] font-mono">┌ Core Feature ┐</span>
                  <h3 className="font-bold text-xl text-[#0A0A0A]">Multi-language, by default</h3>
                  <p className="text-sm text-[#61647C] leading-relaxed">
                    Our voice agent is pre-trained to handle conversations fluidly in <span className="font-semibold text-[#0A0A0A]">Hindi, English, and regional languages</span>. Crucially, the system can switch languages mid-call if the client transitions between dialects, ensuring no communication drops.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#FF463D] font-mono">┌ Handoff Protocols ┐</span>
                  <h3 className="font-bold text-xl text-[#0A0A0A]">Smart human handoff</h3>
                  <p className="text-sm text-[#61647C] leading-relaxed">
                    {product.smartHandoff}
                  </p>
                </div>
              </div>

            </div>
          </section>
        </>
      )}

      {/* 5. Extra Rich Sections for Data Intelligence */}
      {isDataIntelligence && (
        <section className="py-20 md:py-28 border-b border-gray-100 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-4xl mx-auto">
              
              <div className="lg:col-span-5 flex flex-col gap-4">
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#FF463D] font-mono">┌ Compatibility ┐</span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0A0A0A] leading-tight tracking-tight">
                  Compatible with all standard data exports.
                </h2>
                <p className="text-sm text-[#61647C] leading-relaxed">
                  You don't need a live database server or a technical analyst team. Simply drag and drop standard file sheets from your existing software.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                {product.worksWith?.map((format) => (
                  <div 
                    key={format}
                    className="bg-[#F7F8FB] border border-[#E5E5E5] px-4 py-3 rounded-2xl flex items-center gap-2.5 text-xs font-semibold text-[#484B5F]"
                  >
                    <Check className="w-4 h-4 text-[#FF463D]" />
                    <span>{format}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </section>
      )}

      {/* 6. How It Works (Numbered steps 01, 02, 03) */}
      <section className="py-20 md:py-28 bg-[#FFFFFF] border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          
          <div className="text-center mb-16 flex flex-col items-center">
            <SectionEyebrow>Implementation</SectionEyebrow>
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#0A0A0A] mt-4 tracking-tight max-w-xl">
              From sandbox setup to go-live.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            {/* Horizontal connection line on desktops */}
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-dashed bg-gray-200 z-0" />

            {product.howItWorks.map((step, idx) => (
              <div 
                key={idx}
                className="flex flex-col items-center md:items-start text-center md:text-left gap-4 relative z-10"
              >
                {/* Process Step Circle */}
                <div className="w-14 h-14 rounded-full bg-[#121316] text-white flex items-center justify-center font-mono font-bold text-lg border-4 border-white shadow-md">
                  0{idx + 1}
                </div>
                <div className="flex flex-col gap-1.5 px-2 md:px-0">
                  <h4 className="font-bold text-sm text-[#0A0A0A]">
                    Step {idx + 1}
                  </h4>
                  <p className="text-xs text-[#61647C] leading-relaxed">
                    {step}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Zero Retention Warning Block */}
      <section className="py-12 bg-[#F7F8FB] border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row gap-6 items-center justify-between">
          <div className="flex gap-4 items-start text-left">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-[#FF463D]" />
            </div>
            <div>
              <h3 className="font-bold text-[#0A0A0A] text-sm mb-1">
                Zero Data Storage Infrastructure
              </h3>
              <p className="text-xs text-[#61647C] leading-relaxed max-w-xl">
                This is built directly into our product architecture. TinkerEth never hosts databases of your processed data or conversations. Real-time encryption pipelines ensure nothing is stored on server shutdown.
              </p>
            </div>
          </div>
          <Button 
            variant="secondary" 
            to="/privacy"
            className="text-xs shrink-0"
          >
            Review Security Setup
          </Button>
        </div>
      </section>

      {/* 8. Reusable CTA Band */}
      <FinalCTA 
        id="product-detail-final-cta"
        title={`Want to deploy our ${product.name}?`}
        body="Let's book a pilot meeting to configure your sandbox requirements on our pre-launch Founding Partner terms."
        ctaText="Book a Demo Call"
      />

    </div>
  );
}

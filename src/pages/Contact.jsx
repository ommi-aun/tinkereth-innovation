import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Check, Calendar, PlayCircle, Phone, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import SectionEyebrow from '../components/SectionEyebrow';
import Button from '../components/Button';
import Card from '../components/Card';
import Tag from '../components/Tag';

export default function Contact() {
  const content = siteContent.contact;
  const location = useLocation();

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    products: [],
    manualTask: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Read query parameters to auto-fill form properties
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const interest = params.get('interest');
    const product = params.get('product');

    let initialProducts = [];
    if (product) {
      if (product === 'whatsapp-api-integration') initialProducts.push('WhatsApp Integration');
      if (product === 'business-automation-suite') initialProducts.push('Automation Suite');
      if (product === 'ai-voice-calling-agent') initialProducts.push('Voice Agent');
      if (product === 'data-intelligence-visualization') initialProducts.push('Data Intelligence');
    } else if (interest === 'early-access') {
      initialProducts.push('Not sure yet');
    }

    if (initialProducts.length > 0) {
      setFormData((prev) => ({ ...prev, products: initialProducts }));
    }
  }, [location.search]);

  const handleCheckboxChange = (productName) => {
    setFormData((prev) => {
      const alreadyChecked = prev.products.includes(productName);
      if (alreadyChecked) {
        return { ...prev, products: prev.products.filter(p => p !== productName) };
      } else {
        return { ...prev, products: [...prev.products, productName] };
      }
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted with values:', formData);
    setIsSubmitted(true);
  };

  // Option Icons for left panel
  const optionIcons = [
    <Calendar className="w-5 h-5 text-[#FF463D]" />,
    <PlayCircle className="w-5 h-5 text-[#FF463D]" />,
    <Mail className="w-5 h-5 text-[#FF463D]" />
  ];

  return (
    <div id="contact-page" className="animate-in fade-in duration-300">
      
      {/* Page Header */}
      <section className="py-16 md:py-24 bg-[#F7F8FB] border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <SectionEyebrow>{content.eyebrow}</SectionEyebrow>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0A0A0A] mt-4 mb-4 leading-tight">
            {content.heading}
          </h1>
          <p className="text-sm md:text-base text-[#61647C] leading-relaxed max-w-2xl">
            {content.subheading}
          </p>
        </div>
      </section>

      {/* Main Form & Contact Card split */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Sidebar Left: Contact Info blocks */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#0A0A0A] tracking-tight">
              Other ways to reach us
            </h2>

            <div className="flex flex-col gap-4">
              {content.options.map((option, idx) => (
                <div 
                  key={option.title}
                  className="bg-[#F7F8FB] border border-[#E5E5E5] rounded-2xl p-5 flex flex-col gap-3 text-left hover:border-gray-300 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#FF463D]/10 flex items-center justify-center shrink-0">
                      {optionIcons[idx] || <Phone className="w-4 h-4 text-[#FF463D]" />}
                    </div>
                    <h3 className="font-bold text-[#0A0A0A] text-sm md:text-base leading-none">
                      {option.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#61647C] leading-relaxed">
                    {option.desc}
                  </p>

                  {option.value ? (
                    <span className="text-xs font-mono font-bold text-[#FF463D] select-all">
                      {option.value}
                    </span>
                  ) : (
                    <button 
                      onClick={() => {
                        const formElem = document.getElementById('contact-form-anchor');
                        if (formElem) {
                          formElem.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0A0A0A] hover:text-[#FF463D] transition-colors self-start cursor-pointer"
                    >
                      <span>Fill out request below</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Container Right (Dual Layer nesting pattern) */}
          <div id="contact-form-anchor" className="lg:col-span-7 w-full">
            <div className="bg-[#F7F8FB] border border-[#E5E5E5] rounded-3xl p-5 md:p-6 shadow-xs">
              <div className="bg-white rounded-2xl p-6 md:p-8 flex flex-col gap-6">
                
                {isSubmitted ? (
                  /* Thank you state */
                  <div className="text-center py-10 flex flex-col items-center gap-4 animate-in zoom-in-95 duration-200">
                    <div className="w-14 h-14 rounded-full bg-[#DFF5E6] text-[#1F8A4C] flex items-center justify-center shadow-md">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
                        Proposal Request Logged
                      </h3>
                      <p className="text-sm text-[#61647C] leading-relaxed max-w-sm mx-auto">
                        We have recorded your manual bottleneck queries. One of our lead engineers will analyze your products and contact you at <span className="font-bold text-gray-900">{formData.email}</span> within 24 hours.
                      </p>
                    </div>

                    <div className="border border-gray-100 bg-gray-50 rounded-2xl p-4 w-full text-left text-xs text-[#61647C] flex flex-col gap-2 mt-4">
                      <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[10px]">Your Queries:</h4>
                      <p><span className="font-medium">Company:</span> {formData.company}</p>
                      <p><span className="font-medium">Selected:</span> {formData.products.join(', ') || 'General Interest'}</p>
                      <p className="italic bg-white p-2 rounded-lg border border-gray-150 mt-1">"{formData.manualTask}"</p>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-bold text-[#FF463D] hover:text-[#e03d34] transition-colors cursor-pointer mt-4"
                    >
                      Fill another request
                    </button>
                  </div>
                ) : (
                  /* Standard form inputs */
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    
                    <div className="flex gap-2 items-center text-left pb-4 border-b border-gray-100 mb-2">
                      <Sparkles className="w-5 h-5 text-[#FF463D]" />
                      <h3 className="font-bold text-base text-[#0A0A0A]">Send us a workspace request</h3>
                    </div>

                    {/* Inputs split row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5 text-left">
                        <label className="text-xs font-bold text-[#484B5F] uppercase tracking-wide">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="input-field"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 text-left">
                        <label className="text-xs font-bold text-[#484B5F] uppercase tracking-wide">Business Email</label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="name@company.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold text-[#484B5F] uppercase tracking-wide">Company Name</label>
                      <input
                        type="text"
                        name="company"
                        required
                        placeholder="Your Company Name"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="input-field"
                      />
                    </div>

                    {/* Checkbox product parameters multi-select */}
                    <div className="flex flex-col gap-2.5 text-left">
                      <label className="text-xs font-bold text-[#484B5F] uppercase tracking-wide">Which product(s) are you interested in?</label>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5">
                        {['WhatsApp Integration', 'Automation Suite', 'Voice Agent', 'Data Intelligence', 'Not sure yet'].map((pName) => {
                          const isChecked = formData.products.includes(pName);
                          return (
                            <label 
                              key={pName}
                              onClick={() => handleCheckboxChange(pName)}
                              className={`flex items-center gap-3 px-4 py-3 rounded-2xl border text-xs font-semibold cursor-pointer transition-all select-none ${isChecked ? 'bg-orange-50/50 border-[#FF463D] text-[#0A0A0A]' : 'bg-[#F7F8FB] border-[#E5E5E5] text-[#61647C] hover:bg-[#F2F3F7]'}`}
                            >
                              <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${isChecked ? 'border-[#FF463D] bg-[#FF463D]' : 'border-[#CCCCCC] bg-white'}`}>
                                {isChecked && <Check className="w-3 h-3 text-white stroke-[4]" />}
                              </div>
                              <span>{pName}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold text-[#484B5F] uppercase tracking-wide">What is the biggest manual task slowing you down?</label>
                      <textarea
                        name="manualTask"
                        required
                        rows={3}
                        placeholder="e.g., We spend 10 hours a week calling lead drop-offs by hand, or manually copying Excel logs to make charts..."
                        value={formData.manualTask}
                        onChange={handleInputChange}
                        className="input-field resize-none"
                      />
                    </div>

                    <Button 
                      type="submit"
                      variant="accent"
                      className="w-full mt-2 font-bold py-3.5"
                    >
                      Talk to Our Team
                    </Button>

                    <p className="text-[11px] text-[#61647C] leading-relaxed text-center mt-2 opacity-80">
                      {content.formPrivacy}
                    </p>

                  </form>
                )}

              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

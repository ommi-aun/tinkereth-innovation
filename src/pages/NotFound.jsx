import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import Button from '../components/Button';
import SectionEyebrow from '../components/SectionEyebrow';

export default function NotFound() {
  return (
    <div id="not-found-page" className="py-24 md:py-36 text-center animate-in fade-in duration-300">
      <div className="max-w-md mx-auto px-6 flex flex-col items-center gap-6">
        
        <div className="w-16 h-16 rounded-full bg-orange-50 text-[#FF463D] flex items-center justify-center font-mono font-extrabold text-2xl border border-orange-100 shadow-sm animate-bounce">
          404
        </div>

        <div className="flex flex-col gap-2">
          <SectionEyebrow>Page Not Found</SectionEyebrow>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#0A0A0A] tracking-tight mt-2">
            This route does not exist.
          </h1>
          <p className="text-xs md:text-sm text-[#61647C] leading-relaxed">
            The path you followed may have moved or been typed incorrectly. TinkerEth's platform relies strictly on our 8-page canonical architecture.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-2">
          <Button 
            variant="primary" 
            to="/"
            icon={<Home className="w-4 h-4" />}
            iconPosition="left"
            className="text-xs"
          >
            Back to Home
          </Button>
          <Button 
            variant="secondary" 
            to="/products"
            className="text-xs"
          >
            View Products
          </Button>
        </div>

      </div>
    </div>
  );
}

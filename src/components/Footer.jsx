import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Check, ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export default function Footer({ id }) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const content = siteContent.footer;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      console.log('Newsletter signup email submitted:', email);
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000); // Reset state after 5 seconds
    }
  };

  return (
    <footer 
      id={id || "app-footer"}
      className="bg-[#121316] text-[#9A9CA6] pt-16 pb-8 border-t border-white/5 bg-watermark relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Top Segment: Brand, Navigation, Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 group select-none">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-lg text-[#FF463D] transition-transform duration-300 group-hover:scale-105">
                T
              </div>
              <span className="text-white font-sans font-extrabold text-lg tracking-tight">
                TinkerEth<span className="text-[#FF463D]">.</span>
              </span>
            </Link>
            <p className="text-sm text-[#9A9CA6] leading-relaxed max-w-xs">
              {content.tagline}
            </p>
            <p className="text-xs text-[#61647C] font-mono mt-2">
              tinkereth.innovations@gmail.com
            </p>
          </div>

          {/* Links Columns */}
          {content.columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.path}
                      className="hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#FF463D]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Col */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Stay Updated
            </h4>
            <p className="text-sm text-[#9A9CA6] leading-relaxed">
              Subscribe to get notified when we launch new privacy-first tools and insights.
            </p>

            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="Business email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubscribed}
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-5 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF463D] focus:ring-1 focus:ring-[#FF463D] disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isSubscribed}
                className={`absolute right-1.5 top-1.5 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${isSubscribed ? 'bg-[#1F8A4C]' : 'bg-[#FF463D] hover:bg-[#e03d34]'} text-white disabled:pointer-events-none`}
                aria-label="Subscribe"
              >
                {isSubscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            {isSubscribed && (
              <p className="text-xs text-[#1F8A4C] font-semibold mt-1 animate-fade-in flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> You're on the list! Thank you.
              </p>
            )}
          </div>

        </div>

        {/* Bottom Segment: Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p className="text-[#61647C]">
            {content.copyright} Built secure with Zero Data Retention.
          </p>

          <div className="flex gap-6">
            {content.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="hover:text-white transition-colors duration-200"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}

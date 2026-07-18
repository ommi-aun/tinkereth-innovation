import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from './Card';
import Tag from './Tag';

export default function ProductCard({ id, product }) {
  const isFeatured = product.featured || false;

  return (
    <Card 
      id={id || `product-card-${product.id}`} 
      featured={isFeatured}
      className="h-full"
    >
      <div className="flex flex-col h-full justify-between">
        {/* Top Content */}
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-4">
            {product.badge && (
              <Tag variant={isFeatured ? "accent" : "success"} showDot>
                {product.badge}
              </Tag>
            )}
            {!product.badge && isFeatured && (
              <Tag variant="neutral">
                <Sparkles className="w-3.5 h-3.5" /> Featured
              </Tag>
            )}
            {product.isComingSoon && (
              <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold select-none font-sans tracking-wide border ${
                isFeatured 
                  ? "bg-[#FF463D]/15 text-[#FF463D] border-[#FF463D]/30" 
                  : "bg-[#FFEBEA] text-[#FF463D] border-[#FF463D]/10"
              }`}>
                <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#FF463D] animate-pulse" />
                <span>Coming Soon</span>
              </span>
            )}
          </div>

          <h3 className={`text-xl md:text-2xl font-bold mb-2 tracking-tight ${isFeatured ? 'text-white' : 'text-[#0A0A0A]'}`}>
            {product.name}
          </h3>
          
          <p className={`text-sm font-semibold mb-4 tracking-wide uppercase ${isFeatured ? 'text-[#FF463D]' : 'text-[#484B5F]'}`}>
            {product.tagline}
          </p>

          <p className={`text-sm leading-relaxed mb-6 ${isFeatured ? 'text-[#9A9CA6]' : 'text-[#61647C]'}`}>
            {product.description}
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="mt-auto pt-4 border-t border-dashed border-gray-200/50">
          <Link 
            to={`/products/${product.slug}`}
            className={`inline-flex items-center text-sm font-semibold gap-1.5 transition-all duration-200 hover:gap-2.5 ${isFeatured ? 'text-white hover:text-[#FF463D]' : 'text-[#0A0A0A] hover:text-[#FF463D]'}`}
          >
            <span>Learn about this product</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </Card>
  );
}

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import SectionEyebrow from '../SectionEyebrow';
import ProductCard from '../ProductCard';
import Button from '../Button';
import '../../css/HomeProducts.css';

export default function HomeProducts() {
  const content = siteContent;

  return (
    <section id="products-section" className="home-products-section">
      <div className="home-products-container">
        
        <div className="home-products-header">
          <SectionEyebrow>{content.products[0]?.slug ? "Our Platform" : "Products"}</SectionEyebrow>
          <h2 className="home-products-title">
            Four ways TinkerEth takes work off your plate.
          </h2>
        </div>

        {/* Bento-style product grid */}
        <div className="home-products-grid">
          {content.products.map((product) => (
            <div key={product.id} className="home-products-grid-item">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="home-products-footer-action">
          <Button 
            variant="secondary" 
            to="/products"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Explore Products Catalog
          </Button>
        </div>

      </div>
    </section>
  );
}

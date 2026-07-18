import React from 'react';
import { DollarSign, RefreshCw, FileText } from 'lucide-react';
import '../../css/PricingTrustPoints.css';

export default function PricingTrustPoints() {
  return (
    <section className="pricing-trust-points-section">
      <div className="pricing-trust-points-grid">
        <div className="pricing-trust-points-item">
          <div className="pricing-trust-points-icon-wrapper">
            <DollarSign className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="pricing-trust-points-item-title">No setup fee</h4>
            <p className="pricing-trust-points-item-desc">
              Founding Partners pay zero integration or startup fees. We design the scripts and integrations entirely free of cost.
            </p>
          </div>
        </div>
        <div className="pricing-trust-points-item">
          <div className="pricing-trust-points-icon-wrapper">
            <RefreshCw className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="pricing-trust-points-item-title">Flexible agreements</h4>
            <p className="pricing-trust-points-item-desc">
              We're early-stage, so we believe in building mutual trust first. Our agreements have simple monthly checkpoints.
            </p>
          </div>
        </div>
        <div className="pricing-trust-points-item">
          <div className="pricing-trust-points-icon-wrapper">
            <FileText className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="pricing-trust-points-item-title">Guaranteed pricing caps</h4>
            <p className="pricing-trust-points-item-desc">
              Even as TinkerEth grows and deploys public standard tiers, our Founding Partners remain locked into their discounted early rates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

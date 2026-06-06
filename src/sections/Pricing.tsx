import React, { useState } from 'react';

export const Pricing = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="c3-pricing-section z-10">
      <svg width="0" height="0" className="absolute pointer-events-none">
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" stitchTiles="stitch" />
          <feComponentTransfer><feFuncA type="linear" slope="0.075" /></feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="overlay" />
        </filter>
      </svg>

      <div className="c3-watermark-container">
        <div className="c3-watermark-main">
          <span className="c3-watermark-line-1">Your email.</span>
          <span className="c3-watermark-line-2">Revitalized</span>
        </div>
      </div>

      <div className="c3-toggle-wrap">
        <span className="text-sm text-white/70 font-medium">Yearly</span>
        <button 
          className={`c3-toggle ${yearly ? 'active' : ''}`} 
          onClick={() => setYearly(!yearly)}
        >
          <div className="c3-toggle-knob" />
        </button>
      </div>

      <div className="c3-grid">
        {/* Free Plan */}
        <div className="c3-card">
          <div className="c3-tier-small">Free</div>
          <div className="c3-tier-large">Free</div>
          <div className="c3-desc">For creators taking their first steps with Forma.</div>
          <ul className="c3-list">
            <li><CheckIcon /> Up to 3 projects in the cloud</li>
            <li><CheckIcon /> Image export up to 1080p</li>
            <li><CheckIcon /> Basic editing tools</li>
            <li><CheckIcon /> Free templates and icons</li>
            <li><CheckIcon /> Access via web and mobile app</li>
          </ul>
          <button className="c3-btn">Choose Plan</button>
        </div>

        {/* Standard Plan */}
        <div className="c3-card">
          <div className="c3-tier-small">Standard</div>
          <div className="c3-tier-large">{yearly ? '$99,99/y' : '$9,99/m'}</div>
          <div className="c3-desc">For freelancers and small teams who need more freedom and flexibility.</div>
          <ul className="c3-list">
            <li><CheckIcon /> Up to 50 projects in the cloud</li>
            <li><CheckIcon /> Export up to 4K</li>
            <li><CheckIcon /> Advanced editing toolkit</li>
            <li><CheckIcon /> Team collaboration (up to 5 members)</li>
            <li><CheckIcon /> Access to premium template library</li>
          </ul>
          <button className="c3-btn">Choose Plan</button>
        </div>

        {/* Pro Plan */}
        <div className="c3-card c3-card-pro">
          <div className="c3-tier-small text-white/80">Pro</div>
          <div className="c3-tier-large text-[#00d2ff]">{yearly ? '$199,99/y' : '$19,99/m'}</div>
          <div className="c3-desc text-white/60">For studios, agencies, and professional creators working with brands.</div>
          <ul className="c3-list">
            <li><CheckIcon color="#00d2ff" /> Unlimited projects</li>
            <li><CheckIcon color="#00d2ff" /> Export up to 8K + animations</li>
            <li><CheckIcon color="#00d2ff" /> AI-powered content generation tools</li>
            <li><CheckIcon color="#00d2ff" /> Unlimited team members</li>
            <li><CheckIcon color="#00d2ff" /> Brand customization</li>
          </ul>
          <button className="c3-btn" style={{ background: '#00d2ff', color: '#000' }}>Choose Plan</button>
        </div>
      </div>
    </section>
  );
};

const CheckIcon = ({ color = "#fff" }: { color?: string }) => (
  <div className="c3-check">
    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.5 5.5L4.5 8.5L10.5 1.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

import React from 'react';
import { motion } from 'motion/react';
import { SectionEyebrow } from '../components/Shared';

export const FeatureTriage = () => {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <SectionEyebrow label="Triage" tag="AI-native" />
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]">
            Clear your inbox <br /> in a single pass.
          </h2>
          <p className="mt-6 text-white/60 text-base leading-[1.6] max-w-md">
            Aura reads every message, understands intent, and routes the noise away from the signal. Focus on what moves your day forward — the rest handles itself.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">Auto-categorize</span>
            <span className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">Snooze for later</span>
            <span className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">Silent newsletters</span>
            <span className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">One-tap unsubscribe</span>
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <div className="liquid-glass rounded-2xl p-5">
            <div className="text-xs font-medium text-white/50 mb-4 px-1">Today · 42 messages triaged</div>
            <div className="space-y-3">
              <TriageCard title="Priority" count={4} color="#ffffff">
                <div>Sophia Chen — Q3 review</div>
                <div>David Lim — contract signoff</div>
              </TriageCard>
              <TriageCard title="Follow-up" count={7} color="#e5e5e5">
                <div>Marcus — design review</div>
                <div>Figma — comment thread</div>
              </TriageCard>
              <TriageCard title="Updates" count={18} color="#a3a3a3">
                <div>Vercel — deploy ready</div>
                <div>GitHub — PR #482 merged</div>
              </TriageCard>
              <TriageCard title="Archived" count={13} color="#525252">
                <div>Stripe payout · Newsletter · Receipts</div>
              </TriageCard>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

const TriageCard = ({ title, count, color, children }: any) => (
  <div className="liquid-glass rounded-lg p-3">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <span className="text-sm font-semibold text-white/90">{title}</span>
      </div>
      <span className="text-xs font-medium text-white/40">{count}</span>
    </div>
    <div className="text-xs text-white/60 space-y-1 pl-4">
      {children}
    </div>
  </div>
);

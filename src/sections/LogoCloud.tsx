import React from 'react';
import { motion } from 'motion/react';

export const LogoCloud = () => {
  const logos = ['Linear', 'Vercel', 'Figma', 'Stripe', 'Ramp', 'Notion', 'Loom', 'Arc'];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-20">
      <div className="text-center text-xs uppercase tracking-widest text-white/40 mb-10">
        Trusted by the world's most thoughtful teams
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
        {logos.map((logo, i) => (
          <motion.div
            key={logo}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="flex items-center justify-center"
          >
            <span className="text-sm font-semibold tracking-tight text-white/50 hover:text-white transition-colors cursor-pointer">
              {logo}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

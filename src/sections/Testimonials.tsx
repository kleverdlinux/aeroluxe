import React from 'react';
import { motion } from 'motion/react';

export const Testimonials = () => {
  const quotes = [
    {
      text: "Aura gave our leadership team four hours of their week back. It reads like email from the future.",
      name: "Parker Wilf",
      role: "Group Product Manager",
      company: "MERCURY"
    },
    {
      text: "The command palette alone has changed how I process messages. I can't imagine going back to a traditional client.",
      name: "Andrew von Rosenbach",
      role: "Senior Engineering Program Manager",
      company: "COHERE"
    },
    {
      text: "Triage that actually understands context. Our team stopped dreading Monday morning inboxes.",
      name: "Mathies Christensen",
      role: "Engineering Manager",
      company: "LUNAR"
    }
  ];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28 border-t border-white/10">
      <div className="grid md:grid-cols-3 gap-6">
        {quotes.map((quote, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="liquid-glass rounded-2xl p-6 flex flex-col"
          >
            <blockquote className="text-sm text-white/80 leading-[1.6] flex-1">
              "{quote.text}"
            </blockquote>
            <figcaption className="mt-6 pt-5 border-t border-white/10">
              <div className="text-sm font-semibold text-white">{quote.name}</div>
              <div className="text-xs text-white/50">{quote.role}</div>
              <div className="text-xs text-white font-semibold tracking-wide mt-1">{quote.company}</div>
            </figcaption>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { Menu } from 'lucide-react';
import { LogoMark, AppleButton } from '../components/Shared';

export const Navbar = () => {
  const links = ['Solutions', 'Pricing', 'Blog', 'Documentation', 'Careers'];

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between relative z-10"
    >
      <div className="flex items-center">
        <LogoMark />
      </div>

      <div className="hidden md:flex items-center gap-8">
        {links.map((link, i) => (
          <motion.a 
            key={link}
            href={`#${link.toLowerCase()}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 + i * 0.05 }}
            className="text-white/70 text-sm font-medium hover:text-white transition-colors"
          >
            {link}
          </motion.a>
        ))}
      </div>

      <div className="flex items-center">
        <div className="hidden md:block">
          <AppleButton label="Download Aura" />
        </div>
        <button className="md:hidden w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
          <Menu className="w-4 h-4 text-white" />
        </button>
      </div>
    </motion.nav>
  );
};

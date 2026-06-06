import React from 'react';
import { motion } from 'motion/react';
import { AppleLogo } from '../components/Shared';
import { Search } from 'lucide-react';

export const MacMenuBar = () => {
  const items = ['File', 'Edit', 'View', 'Go', 'Window', 'Help'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.9 }}
      className="w-full h-10 bg-black/40 backdrop-blur-md border-t border-b border-white/10 relative z-10"
    >
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between text-xs font-medium">
        <div className="flex items-center gap-4">
          <AppleLogo className="w-3.5 h-3.5 text-white" />
          <span className="font-bold text-white">Aura</span>
          {items.map((item, index) => (
            <span 
              key={item} 
              className={`text-white/80 hover:text-white cursor-pointer ${index > 2 ? 'hidden sm:inline' : ''} ${index > 3 ? 'sm:hidden md:inline' : ''}`}
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 text-white/80">
          <Search className="w-3.5 h-3.5" />
          <span>Wed May 6 1:09 PM</span>
        </div>
      </div>
    </motion.div>
  );
};

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export const Historia = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  const textVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98]
      }
    })
  };

  const words = "El tiempo es tu activo más valioso.".split(" ");

  return (
    <section ref={containerRef} id="historia" className="py-32 bg-[#0a0a0a] text-white relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[140%] -top-[20%] opacity-40 z-0 pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2000&auto=format&fit=crop" 
          alt="Jet interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-8 relative z-10 flex items-center min-h-[60vh]">
        <div className="max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-sm font-semibold text-gray-400 tracking-widest uppercase mb-6"
          >
            Nuestra Historia
          </motion.h2>

          {/* Reveal text word by word */}
          <h3 className="text-5xl md:text-7xl font-light tracking-tighter mb-10 leading-[1.1] overflow-hidden flex flex-wrap gap-x-4">
            {words.map((word, i) => (
              <motion.span
                custom={i}
                variants={textVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                key={i}
                className={i > 2 ? "text-gray-400" : "text-white"}
              >
                {word}
              </motion.span>
            ))}
          </h3>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg text-gray-300 leading-relaxed mb-10 font-light"
          >
            Nacimos de una simple verdad: en las altas esferas, el lujo no es solo confort, es control total sobre tu tiempo. AeroLuxe fue fundada por veteranos de la aviación comercial que entendieron que la verdadera exclusividad significa volar exactamente cuando, donde y como tú decidas.
          </motion.p>

          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="px-8 py-4 rounded-full border border-white/20 hover:bg-white hover:text-black transition-colors duration-500 font-medium"
          >
            Conoce nuestra flota
          </motion.button>
        </div>
      </div>
    </section>
  );
};

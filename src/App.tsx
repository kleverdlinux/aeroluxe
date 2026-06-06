import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Comenzar } from './sections/Comenzar';
import { Historia } from './sections/Historia';
import { Tarifas } from './sections/Tarifas';
import { Beneficios } from './sections/Beneficios';
import { FAQ } from './sections/FAQ';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax effect for video: moves down slightly as we scroll down
  const videoY = useTransform(scrollY, [0, 1000], ['0%', '25%']);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroY = useTransform(scrollY, [0, 500], [0, 100]);

  const navLinks = [
    { name: 'Comenzar', href: '#comenzar' },
    { name: 'Historia', href: '#historia' },
    { name: 'Tarifas', href: '#tarifas' },
    { name: 'Beneficios', href: '#beneficios' },
    { name: 'Preguntas', href: '#faq' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-[#202A36] selection:text-white">
      <div className="relative h-screen overflow-hidden bg-black">
        {/* Parallax Video Background */}
        <motion.div 
          style={{ y: videoY }}
          className="absolute inset-0 w-full h-[125%] -top-[12.5%] z-0"
        >
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.65) sepia(0.3) hue-rotate(190deg) saturate(1.4)" }}
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4"
          />
          {/* Midnight Blue overlay */}
          <div className="absolute inset-0 bg-[#0a1930] mix-blend-multiply opacity-60" />
          {/* Bottom gradient fade into next section */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent" />
        </motion.div>

        <div className="relative z-20 h-full flex flex-col">
          {/* Navigation Bar */}
          <nav className="max-w-7xl mx-auto w-full px-8 py-6 flex items-center justify-between">
            <div className="text-2xl font-semibold text-white tracking-tight drop-shadow-lg">
              AeroLuxe
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-white/90 font-medium hover:text-white transition-colors drop-shadow-md">
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none drop-shadow-md">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu Dropdown */}
          {isMenuOpen && (
            <div className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-6 z-50 md:hidden flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-900 font-medium hover:text-gray-700 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}

          {/* Hero Content */}
          <motion.main 
            style={{ opacity: heroOpacity, y: heroY }}
            className="flex-1 flex items-center justify-center -mt-40 md:-mt-80 px-6"
          >
            <div className="text-center">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-sm font-semibold text-gray-300 tracking-[0.2em] mb-4 uppercase drop-shadow-sm"
              >
                JETS PRIVADOS
              </motion.p>
              <div className="flex flex-col items-center">
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-6xl md:text-7xl lg:text-8xl font-normal text-white/40 leading-none tracking-tighter drop-shadow-md"
                >
                  Premium.
                </motion.h1>
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter text-white -mt-3 md:-mt-4 relative z-10 drop-shadow-lg"
                >
                  Accesible.
                </motion.h1>
              </div>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="text-lg md:text-xl text-gray-200 mt-6 mb-8 max-w-2xl mx-auto drop-shadow-md font-light"
              >
                Tu dedicación merece reconocimiento.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="flex items-center justify-center gap-4"
              >
                <a href="#comenzar" className="px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium hover:bg-white hover:text-black transition-all duration-300">
                  Descubrir
                </a>
                <a href="#tarifas" className="px-6 py-2.5 rounded-full text-white bg-[#202A36] hover:bg-[#2c3948] transition-all duration-300 shadow-[0_0_20px_rgba(32,42,54,0.5)] font-medium">
                  Reservar
                </a>
              </motion.div>
            </div>
          </motion.main>
        </div>
      </div>

      <Comenzar />
      <Historia />
      <Tarifas />
      <Beneficios />
      <FAQ />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} AeroLuxe. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

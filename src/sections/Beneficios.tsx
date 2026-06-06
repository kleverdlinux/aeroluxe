import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Shield, Clock, Utensils, Globe } from 'lucide-react';

export const Beneficios = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const iconRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section ref={containerRef} id="beneficios" className="py-32 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="text-sm font-semibold text-gray-500 tracking-widest uppercase mb-3">Beneficios</h2>
          <h3 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">Redefiniendo el estándar.</h3>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-6 auto-rows-[280px]">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -8 }}
            className="md:col-span-2 bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group hover:shadow-xl transition-shadow duration-500"
          >
            <motion.div 
              style={{ rotate: iconRotate }}
              className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-700 ease-out"
            >
              <Globe className="w-56 h-56 text-gray-900" />
            </motion.div>
            <div className="relative z-10 h-full flex flex-col justify-end">
              <div className="w-14 h-14 bg-gray-900 text-white rounded-full flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                <Globe className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-medium text-gray-900 mb-2">Alcance Global</h4>
              <p className="text-gray-500 max-w-sm leading-relaxed font-light">Acceso a más de 5,000 aeropuertos en todo el mundo, aterrizando más cerca de tu destino final.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="bg-[#202A36] text-white rounded-3xl p-10 shadow-lg relative overflow-hidden group hover:shadow-[0_20px_40px_rgba(32,42,54,0.3)] transition-shadow duration-500"
          >
            <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Shield className="w-48 h-48 text-white" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end">
              <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-medium mb-2">Privacidad</h4>
              <p className="text-gray-400 text-sm leading-relaxed font-light">Discreción absoluta y seguridad garantizada en cada trayecto.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative group hover:shadow-xl transition-shadow duration-500 overflow-hidden"
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-5 group-hover:scale-150 transition-all duration-700 pointer-events-none">
              <Utensils className="w-48 h-48 text-gray-900" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end">
              <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                <Utensils className="w-6 h-6 text-gray-800" />
              </div>
              <h4 className="text-2xl font-medium text-gray-900 mb-2">Catering 5 Estrellas</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-light">Menús personalizados preparados por chefs de renombre internacional.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -8 }}
            className="md:col-span-2 bg-gradient-to-br from-gray-100 to-white border border-gray-100 rounded-3xl p-10 relative overflow-hidden group hover:shadow-xl transition-shadow duration-500"
          >
             <div className="h-full flex flex-col justify-end relative z-10">
              <div className="w-14 h-14 bg-white shadow-sm rounded-full flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                <Clock className="w-6 h-6 text-gray-800" />
              </div>
              <h4 className="text-2xl font-medium text-gray-900 mb-2">Disponibilidad 24/7</h4>
              <p className="text-gray-500 max-w-md leading-relaxed font-light">Tu jet listo en 2 horas. Asistencia de conserjería personal a cualquier hora, cualquier día.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

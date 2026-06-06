import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar, PlaneTakeoff } from 'lucide-react';

export const Comenzar = () => {
  const steps = [
    {
      icon: <MapPin className="w-6 h-6 text-gray-800" />,
      title: "Solicita tu Ruta",
      desc: "Indica tu origen, destino y horarios preferidos. Nuestro sistema calcula instantáneamente la mejor aeronave."
    },
    {
      icon: <Calendar className="w-6 h-6 text-gray-800" />,
      title: "Confirma Detalles",
      desc: "Selecciona catering a medida, transporte terrestre VIP y cualquier solicitud especial para tu viaje."
    },
    {
      icon: <PlaneTakeoff className="w-6 h-6 text-gray-800" />,
      title: "Despegue en 2 Horas",
      desc: "Llega a nuestra terminal privada 15 minutos antes. Sin filas, sin esperas. Directo al avión."
    }
  ];

  return (
    <section id="comenzar" className="py-32 bg-gray-50 relative z-20">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-sm font-semibold text-gray-500 tracking-widest uppercase mb-3">Comenzar</h2>
          <h3 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">Tu vuelo, a un toque de distancia.</h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Base invisible line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[1px] bg-gray-200 -translate-y-1/2 z-0" />
          
          {/* Animated drawing line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
            className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-gray-800 -translate-y-1/2 z-0 origin-left"
          />

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.3 + 0.5, duration: 0.7, ease: "easeOut" }}
              className="relative z-10 bg-white border border-gray-100 p-10 rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gray-900 group-hover:text-white transition-all duration-500">
                {React.cloneElement(step.icon as React.ReactElement, { className: "w-7 h-7 group-hover:text-white transition-colors" })}
              </div>
              <h4 className="text-xl font-medium text-gray-900 mb-4">{step.title}</h4>
              <p className="text-gray-500 leading-relaxed font-light">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

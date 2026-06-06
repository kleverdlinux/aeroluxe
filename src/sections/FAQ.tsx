import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

export const FAQ = () => {
  const faqs = [
    {
      q: "¿Con cuánta anticipación debo reservar un vuelo?",
      a: "Para miembros Elite, garantizamos disponibilidad con solo 24 horas de aviso. Para charters estándar, recomendamos al menos 72 horas para asegurar la aeronave ideal, aunque a menudo podemos preparar un vuelo en tan solo 2 horas para emergencias."
    },
    {
      q: "¿Puedo llevar mascotas a bordo?",
      a: "Absolutamente. Tus mascotas son bienvenidas en la cabina con nosotros. Solo requerimos la documentación de salud estándar y que nos avises con anticipación para preparar las comodidades necesarias para ellos."
    },
    {
      q: "¿Cómo calculan las tarifas de los vuelos?",
      a: "Nuestras tarifas son transparentes, basadas en la categoría de la aeronave, el tiempo de vuelo estimado y los costos de aterrizaje/posicionamiento. No hay cargos ocultos. Los miembros de nuestros programas disfrutan de tarifas fijas por hora."
    },
    {
      q: "¿Qué sucede si mis planes cambian a última hora?",
      a: "Entendemos que la flexibilidad es clave. Los cambios de horario el mismo día generalmente se acomodan sin problema, sujetos a regulaciones de descanso de la tripulación. Nuestra conserjería manejará cualquier ajuste necesario."
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-gray-500 tracking-widest uppercase mb-3">Preguntas Frecuentes</h2>
          <h3 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">Claridad en cada detalle.</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button 
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-medium text-gray-900 pr-8">{faq.q}</span>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-gray-100' : 'bg-white'}`}>
                    {isOpen ? <Minus className="w-4 h-4 text-gray-600" /> : <Plus className="w-4 h-4 text-gray-600" />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6"
                    >
                      <div className="pb-5 text-gray-500 text-sm leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

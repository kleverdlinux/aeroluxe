import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export const Tarifas = () => {
  const tiers = [
    {
      name: "Charter a Medida",
      price: "Bajo demanda",
      desc: "Perfecto para viajes esporádicos con total flexibilidad.",
      features: ["Selección de aeronave", "Catering estándar", "Terminal VIP", "Soporte 24/7"],
      buttonText: "Cotizar Vuelo",
      highlighted: false
    },
    {
      name: "Membresía Elite",
      price: "$15,000",
      period: "/ mes",
      desc: "Para viajeros frecuentes que exigen disponibilidad garantizada.",
      features: ["Tarifas fijas por hora", "Garantía de jet en 24h", "Upgrade de categoría", "Concierge personal", "Catering premium"],
      buttonText: "Únete a Elite",
      highlighted: true
    },
    {
      name: "Corporativo",
      price: "Personalizado",
      desc: "Soluciones de movilidad integral para ejecutivos y equipos.",
      features: ["Múltiples usuarios", "Reportes de carbono", "Facturación consolidada", "Asesor de cuenta dedicado"],
      buttonText: "Contactar Ventas",
      highlighted: false
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2 + 0.3,
        duration: 0.8,
        ease: "easeOut"
      }
    })
  };

  return (
    <section id="tarifas" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm font-semibold text-gray-500 tracking-widest uppercase mb-3">Tarifas</h2>
          <h3 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">Acceso a tu medida.</h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -15 }}
              className={`rounded-3xl p-10 transition-shadow duration-500 ${
                tier.highlighted 
                  ? 'bg-[#202A36] text-white shadow-2xl scale-105 relative z-10 hover:shadow-[0_20px_40px_rgba(32,42,54,0.3)]' 
                  : 'bg-white text-gray-900 border border-gray-100 shadow-sm hover:shadow-xl'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-300 text-gray-900 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                  Más Popular
                </div>
              )}
              <h4 className={`text-xl font-medium mb-3 ${tier.highlighted ? 'text-gray-300' : 'text-gray-500'}`}>{tier.name}</h4>
              <div className="mb-6">
                <span className="text-4xl font-light tracking-tighter">{tier.price}</span>
                {tier.period && <span className={`text-sm ml-1 ${tier.highlighted ? 'text-gray-400' : 'text-gray-500'}`}>{tier.period}</span>}
              </div>
              <p className={`text-sm mb-8 leading-relaxed ${tier.highlighted ? 'text-gray-400' : 'text-gray-500'}`}>{tier.desc}</p>
              
              <ul className="space-y-4 mb-10">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${tier.highlighted ? 'text-gray-400' : 'text-gray-900'}`} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3.5 rounded-full font-medium transition-colors ${
                tier.highlighted
                  ? 'bg-white text-[#202A36] hover:bg-gray-200'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}>
                {tier.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

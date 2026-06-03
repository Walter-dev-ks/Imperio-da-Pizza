import React from 'react';
import { motion } from 'framer-motion';
import { Star, Camera, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "@gastronomia_sp",
    platform: "Instagram",
    text: "A massa é um absurdo de leve. Dá pra sentir o tempo de fermentação em cada mordida. Experiência 10/10.",
    delay: 0
  },
  {
    id: 2,
    name: "Marco Aurélio",
    platform: "Google Local Guide",
    text: "Chegou em casa tão quente que parecia ter acabado de sair do forno a lenha aqui na sala. Parabéns pela logística.",
    delay: 0.2
  },
  {
    id: 3,
    name: "@pizzalover_br",
    platform: "Instagram",
    text: "O molho de tomate San Marzano faz toda a diferença. É o sabor da Itália sem sair de casa.",
    delay: 0.4
  }
];

const SocialProof = () => {
  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-[var(--color-laranja-fogo)]/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="px-6 max-w-7xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl md:text-5xl text-center text-white mb-20"
        >
          O que dizem nossos Epicureus
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: review.delay }}
              whileHover={{ y: -10 }}
              className="bg-[#121212] border border-white/5 p-8 rounded-2xl relative group"
            >
              <Quote className="absolute top-6 right-6 text-white/5 w-12 h-12 rotate-180 group-hover:text-[var(--color-laranja-fogo)]/10 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center border border-white/10">
                  {review.platform === "Instagram" ? <Camera size={20} className="text-gray-400" /> : <Star size={20} className="text-gray-400" />}
                </div>
                <div>
                  <p className="font-sans font-semibold text-white">{review.name}</p>
                  <p className="font-sans text-xs text-[var(--color-laranja-fogo)] uppercase tracking-wider">{review.platform}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[var(--color-laranja-fogo)] text-[var(--color-laranja-fogo)]" />
                ))}
              </div>
              
              <p className="font-sans text-gray-400 italic leading-relaxed text-lg">
                "{review.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;

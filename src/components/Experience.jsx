import React from 'react';
import { motion } from 'framer-motion';
import { Timer, Leaf, Flame } from 'lucide-react';

const experiences = [
  {
    id: 1,
    icon: <Timer size={40} className="text-[var(--color-laranja-fogo)]" />,
    title: "Massa (Fermentação 48h)",
    description: "Leveza inigualável através de um processo de maturação lenta que desenvolve aromas e texturas únicas."
  },
  {
    id: 2,
    icon: <Leaf size={40} className="text-[var(--color-laranja-fogo)]" />,
    title: "Molho (San Marzano)",
    description: "Tomates colhidos no auge da maturação, proporcionando o equilíbrio perfeito entre doçura e acidez."
  },
  {
    id: 3,
    icon: <Flame size={40} className="text-[var(--color-laranja-fogo)]" />,
    title: "Forno (Lenha)",
    description: "O calor ancestral da madeira cria a borda 'cornicione' perfeitamente aerada e o aroma defumado clássico."
  }
];

const Experience = () => {
  return (
    <section className="py-20 md:py-32 px-6 max-w-7xl mx-auto overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl text-white mb-6">A Experiência Império das Pizzas</h2>
        <div className="w-24 h-1 bg-[var(--color-laranja-fogo)] mx-auto rounded-full"></div>
      </motion.div>

      <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 md:gap-8 scroll-hide pb-8 snap-x snap-mandatory px-4 md:px-0 -mx-4 md:mx-0">
        {experiences.map((exp, index) => (
          <motion.div 
            key={exp.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="min-w-[85vw] md:min-w-0 snap-center p-8 bg-[var(--color-preto-fosco)] border border-white/5 rounded-2xl group hover:bg-[#1a1a1a] transition-colors duration-500 flex flex-col items-center text-center shadow-lg"
          >
            <div className="w-20 h-20 rounded-full bg-[var(--color-laranja-fogo)]/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              {exp.icon}
            </div>
            <h3 className="font-display text-2xl font-semibold text-white mb-4">{exp.title}</h3>
            <p className="font-sans text-gray-400 leading-relaxed">
              {exp.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

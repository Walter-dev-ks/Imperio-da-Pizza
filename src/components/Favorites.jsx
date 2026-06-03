import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const pizzas = [
  {
    id: 1,
    name: "Moda do Cheff",
    description: "\"Nossa assinatura suprema: Filé mignon, frango desfiado, calabresa ralada e bacon crocante em perfeita harmonia.\"",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=2080&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Cinco Queijos",
    description: "\"O creme dos deuses: Blend perfeito de mussarela, parmesão curado, gorgonzola, cheddar cremoso e legítimo catupiry.\"",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Margherita Clássica",
    description: "\"Uma ode à simplicidade: Nossa deliciosa mussarela com tomates frescos em rodelas e folhas de manjericão aromático.\"",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Dois Amores",
    description: "\"O gran finale perfeito: Autêntico chocolate preto e branco fundidos com cerejas frescas e leve toque de creme de leite.\"",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1935&auto=format&fit=crop"
  }
];

const Favorites = () => {
  return (
    <section className="py-20 md:py-32 bg-[var(--color-preto-fosco)] relative">
      <div className="px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">As Favoritas da Casa</h2>
            <p className="font-sans text-gray-400 text-lg">Uma seleção curada para paladares exigentes.</p>
          </div>
          <a 
            href="https://wa.me/5547992123717" 
            target="_blank" rel="noreferrer"
            className="group font-sans font-semibold text-[var(--color-laranja-fogo)] flex items-center gap-2 hover:text-white transition-colors duration-300"
          >
            Ir para o Cardápio Completo
            <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {pizzas.map((pizza, index) => (
            <motion.div 
              key={pizza.id}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-2xl mb-6 relative shadow-2xl">
                <img 
                  src={pizza.image} 
                  alt={pizza.name} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-3 rounded-full font-sans font-medium tracking-wide">
                    Explorar Sabor
                  </span>
                </div>
              </div>
              <h4 className="font-display text-3xl text-white mb-3">{pizza.name}</h4>
              <p className="font-sans text-gray-400 italic text-lg leading-relaxed">{pizza.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Favorites;

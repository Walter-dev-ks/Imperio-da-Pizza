import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShoppingCart, MessageCircle } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop"
          alt="Pizza no forno a lenha"
          className="w-full h-full object-cover brightness-[0.3] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-grafite)]/40 to-[var(--color-grafite)]"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mt-12">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg"
        >
          A verdadeira pizza artesanal,<br className="hidden md:block"/> direto ao seu sofá.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="font-sans text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto drop-shadow-md"
        >
          Massa de fermentação natural, ingredientes selecionados e o calor do forno a lenha.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <a 
            href="https://imperiodaspizza.alfalabs.com.br/inicio"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto bg-[var(--color-laranja-fogo)] text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-sans font-semibold flex items-center justify-center gap-3 shadow-[0_15px_40px_-10px_rgba(230,81,0,0.5)] hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <ShoppingCart size={24} />
            <span className="text-[16px] md:text-[18px]">Acessar Cardápio</span>
          </a>
          
          <a 
            href="https://wa.me/5547992123717?text=Olá,%20gostaria%20de%20fazer%20um%20pedido!"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 md:px-10 py-4 md:py-5 rounded-full font-sans font-semibold flex items-center justify-center gap-3 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <MessageCircle size={24} />
            <span className="text-[16px] md:text-[18px]">WhatsApp</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-400 text-sm font-sans tracking-widest uppercase">Descubra</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-laranja-fogo)] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;

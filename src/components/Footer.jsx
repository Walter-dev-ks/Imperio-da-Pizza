import React from 'react';
import { MapPin, Camera, Share2, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[#050505] pt-20 pb-24 md:pb-12 border-t border-white/5">
      <div className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <h3 className="font-display text-2xl text-white mb-6">IMPÉRIO DAS PIZZAS</h3>
          <p className="font-sans text-gray-400 mb-8 leading-relaxed">
            Artesanal por definição. Premium por escolha. Sabor por paixão.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-laranja-fogo)] hover:text-white text-gray-400 transition-colors">
              <Camera size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-laranja-fogo)] hover:text-white text-gray-400 transition-colors">
              <Share2 size={20} />
            </a>
          </div>
        </div>

        <div>
          <h5 className="font-sans text-[var(--color-laranja-fogo)] mb-6 uppercase tracking-widest text-sm font-semibold">Navegação</h5>
          <ul className="space-y-4 font-sans text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Menu</a></li>
            <li><a href="#" className="hover:text-white transition-colors">A Experiência</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-sans text-[var(--color-laranja-fogo)] mb-6 uppercase tracking-widest text-sm font-semibold">Horários</h5>
          <ul className="space-y-4 font-sans text-gray-400">
            <li>Terça a Quinta: 18:00 — 23:00</li>
            <li>Sexta e Sábado: 18:00 — 00:00</li>
            <li>Domingo: 18:00 — 23:00</li>
            <li>
              <a href="#" className="flex items-center gap-2 text-[var(--color-laranja-fogo)] mt-6 hover:text-white transition-colors">
                <MapPin size={18} /> Ver no Mapa
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-sans text-[var(--color-laranja-fogo)] mb-6 uppercase tracking-widest text-sm font-semibold">Newsletter</h5>
          <p className="font-sans text-gray-400 mb-4">Assine para receber convites para eventos exclusivos.</p>
          <div className="flex flex-col gap-3">
            <input 
              type="email" 
              placeholder="Seu e-mail" 
              className="bg-white/5 border border-white/10 rounded-lg p-3 font-sans text-white focus:outline-none focus:border-[var(--color-laranja-fogo)] transition-colors"
            />
            <button className="bg-white text-black font-semibold rounded-lg p-3 hover:bg-gray-200 transition-colors">
              Inscrever-se
            </button>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-white/5 text-center text-gray-600 font-sans text-sm">
        © 2026 Artisan Pizzeria. Crafted for the Cine-Epicurean.
      </div>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 w-full z-50 md:hidden p-4 bg-gradient-to-t from-black via-black/90 to-transparent pb-6 flex gap-3">
        <a 
          href="https://imperiodaspizza.alfalabs.com.br/inicio"
          target="_blank" rel="noreferrer"
          className="flex-1 bg-[var(--color-laranja-fogo)] text-white h-[52px] rounded-xl font-sans font-semibold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(230,81,0,0.4)] active:scale-[0.98] transition-transform"
        >
          Cardápio
        </a>
        <a 
          href="https://wa.me/5547992123717?text=Olá,%20gostaria%20de%20fazer%20um%20pedido!"
          target="_blank" rel="noreferrer"
          className="w-[52px] h-[52px] shrink-0 bg-[#25D366] text-white rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.4)] active:scale-[0.98] transition-transform"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;

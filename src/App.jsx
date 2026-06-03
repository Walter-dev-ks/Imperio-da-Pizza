import React from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Favorites from './components/Favorites';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import FloatingIngredients from './components/FloatingIngredients';

function App() {
  return (
    <div className="relative w-full min-h-screen bg-[var(--color-grafite)] selection:bg-[var(--color-laranja-fogo)] selection:text-white">
      <FloatingIngredients />
      
      <main className="relative z-10">
        <Hero />
        <Experience />
        <Favorites />
        <SocialProof />
      </main>

      <Footer />
    </div>
  );
}

export default App;

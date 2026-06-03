import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FloatingIngredients = () => {
  const { scrollY } = useScroll();
  const [windowHeight, setWindowHeight] = useState(1000);

  useEffect(() => {
    setWindowHeight(window.innerHeight);
  }, []);

  // Use dynamic ranges based on scroll
  const y1 = useTransform(scrollY, [0, windowHeight * 2], [0, -200]);
  const y2 = useTransform(scrollY, [0, windowHeight * 3], [0, -400]);
  const y3 = useTransform(scrollY, [0, windowHeight * 4], [0, -300]);
  const rotate1 = useTransform(scrollY, [0, windowHeight * 2], [0, 45]);
  const rotate2 = useTransform(scrollY, [0, windowHeight * 3], [0, -60]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden hidden md:block">
      {/* Basil Leaf 1 */}
      <motion.img
        style={{ y: y1, rotate: rotate1 }}
        src="https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=2070&auto=format&fit=crop"
        alt=""
        className="absolute top-[20%] left-[5%] w-24 h-24 object-cover rounded-full opacity-10 mix-blend-screen blur-[2px]"
      />
      
      {/* Tomato slice */}
      <motion.img
        style={{ y: y2, rotate: rotate2 }}
        src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=1964&auto=format&fit=crop"
        alt=""
        className="absolute top-[50%] right-[5%] w-32 h-32 object-cover rounded-full opacity-[0.07] mix-blend-screen blur-[3px]"
      />

      {/* Dust/Flour particles */}
      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[20%] left-[15%] w-64 h-64 bg-white opacity-[0.02] rounded-full blur-[60px]"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute top-[60%] right-[20%] w-96 h-96 bg-[var(--color-laranja-fogo)] opacity-[0.03] rounded-full blur-[80px]"
      />
    </div>
  );
};

export default FloatingIngredients;

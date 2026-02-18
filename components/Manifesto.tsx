import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Phrase: React.FC<{ children: React.ReactNode; opacity: any }> = ({ children, opacity }) => {
  return (
    <motion.span style={{ opacity }} className="mr-3 transition-colors duration-500">
      {children}
    </motion.span>
  );
};

export const Manifesto: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.5"]
  });

  const words = [
    "Education", "isn't", "just", "a", "classroom.",
    "It's", "a", "journey.",
    "It", "happens", "when", "you", "step", "out",
    "of", "your", "comfort", "zone",
    "and", "into", "the", "unknown."
  ];

  // Create opacity transforms for each word based on scroll progress
  // We spread the opacity transition across the scroll range
  const step = 1 / words.length;
  
  return (
    <section ref={containerRef} className="min-h-[150vh] relative bg-[#050505] flex items-start justify-center py-40">
      <div className="sticky top-40 max-w-4xl px-6 md:px-12 text-center">
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-normal leading-tight text-white flex flex-wrap justify-center">
          {words.map((word, i) => {
            const start = i * step;
            const end = start + step;
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
            
            return (
              <Phrase key={i} opacity={opacity}>
                {word}
              </Phrase>
            );
          })}
        </h2>
        
        <motion.div 
            style={{ opacity: useTransform(scrollYProgress, [0.9, 1], [0, 1]) }}
            className="mt-16"
        >
             <p className="text-secondary text-lg md:text-xl font-light">
                At Odyssey, we curate experiences that challenge your intellect and expand your horizons.
            </p>
        </motion.div>
      </div>
    </section>
  );
};
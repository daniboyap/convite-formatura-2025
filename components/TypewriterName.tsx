import React from 'react';
import { motion } from 'framer-motion';

interface TypewriterNameProps {
  text: string;
}

export const TypewriterName: React.FC<TypewriterNameProps> = ({ text }) => {
  // Split text into characters for individual animation
  const characters = text.split("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08, // Speed of typing
        delayChildren: 1.5, // Wait for card to appear
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h2
      className="text-4xl md:text-5xl font-handwriting text-gold-400 leading-normal text-center my-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      aria-label={`Convite para ${text}`}
    >
      {characters.map((char, index) => (
        <motion.span key={`${char}-${index}`} variants={childVariants}>
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.h2>
  );
};
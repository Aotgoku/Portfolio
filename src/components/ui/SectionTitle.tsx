'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';

interface SectionTitleProps {
  children: React.ReactNode;
  color?: 'cyan' | 'yellow' | 'pink' | 'white';
  className?: string;
}

const colorStyles = {
  cyan: 'bg-neo-cyan',
  yellow: 'bg-neo-yellow',
  pink: 'bg-neo-pink text-neo-white',
  white: 'bg-neo-white',
};

export default function SectionTitle({
  children,
  color = 'cyan',
  className,
}: SectionTitleProps) {
  return (
    <motion.h2
      className={clsx(
        'inline-block border-4 border-neo-black px-6 py-3 text-2xl md:text-3xl font-bold uppercase',
        colorStyles[color],
        className
      )}
      style={{
        boxShadow: '6px 6px 0px 0px #000000',
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.h2>
  );
}

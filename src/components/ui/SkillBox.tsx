'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';
import { LucideIcon } from 'lucide-react';

interface SkillBoxProps {
  icon: LucideIcon;
  name: string;
  iconBgColor?: string;
  className?: string;
  index?: number;
}

export default function SkillBox({
  icon: Icon,
  name,
  iconBgColor = 'bg-neo-white',
  className,
  index = 0,
}: SkillBoxProps) {
  return (
    <motion.div
      className={clsx(
        'flex items-center w-full border-4 border-neo-black bg-neo-white transition-all duration-200 cursor-default overflow-hidden',
        className
      )}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{
        x: 4,
        backgroundColor: '#FFD600',
      }}
    >
      <div
        className={clsx(
          'flex items-center justify-center p-4 border-r-4 border-neo-black',
          iconBgColor
        )}
      >
        <Icon className="w-6 h-6 text-neo-black" strokeWidth={2.5} />
      </div>
      <span className="flex-1 px-4 py-3 font-bold uppercase text-neo-black tracking-wide">
        {name}
      </span>
    </motion.div>
  );
}

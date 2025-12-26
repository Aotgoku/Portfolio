'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';
import BrutalistButton from './BrutalistButton';
import clsx from 'clsx';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  ribbonText?: string;
  ribbonColor?: 'cyan' | 'yellow' | 'pink';
  index?: number;
}

const ribbonColors = {
  cyan: 'bg-neo-cyan text-neo-black',
  yellow: 'bg-neo-yellow text-neo-black',
  pink: 'bg-neo-pink text-neo-white',
};

export default function ProjectCard({
  title,
  description,
  image,
  tags,
  liveUrl,
  githubUrl,
  ribbonText = 'Featured',
  ribbonColor = 'cyan',
  index = 0,
}: ProjectCardProps) {
  return (
    <motion.div
      className="relative bg-neo-white border-4 border-neo-black overflow-visible"
      style={{
        boxShadow: '8px 8px 0px 0px #000000',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{
        y: -4,
        x: -4,
        boxShadow: '12px 12px 0px 0px #000000',
      }}
    >
      {/* Ribbon */}
      {ribbonText && (
        <div
          className={clsx(
            'absolute -left-3 top-4 z-10 border-4 border-neo-black px-4 py-2 font-bold uppercase text-sm',
            ribbonColors[ribbonColor]
          )}
          style={{
            transform: 'rotate(-5deg)',
            boxShadow: '4px 4px 0px 0px #000000',
          }}
        >
          {ribbonText}
        </div>
      )}

      {/* Image */}
      <div className="relative w-full aspect-video border-b-4 border-neo-black overflow-hidden bg-neo-grid">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold uppercase text-neo-black mb-3 tracking-tight">
          {title}
        </h3>
        <p className="text-neo-black text-sm mb-4 leading-relaxed">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center border-2 border-neo-black px-3 py-1 text-xs font-bold uppercase bg-neo-white"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
              <BrutalistButton variant="primary" size="sm" fullWidth>
                <ExternalLink className="w-4 h-4 mr-2 inline" />
                Live
              </BrutalistButton>
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
              <BrutalistButton variant="secondary" size="sm" fullWidth>
                <Github className="w-4 h-4 mr-2 inline" />
                Code
              </BrutalistButton>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

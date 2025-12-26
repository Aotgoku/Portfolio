'use client';

import { motion } from 'framer-motion';
import { BrutalistButton } from '@/components/ui';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto w-full">
        {/* Hello Banner */}
        <motion.div
          className="inline-block bg-neo-yellow border-4 border-neo-black px-4 py-2 mb-8"
          style={{ boxShadow: '4px 4px 0px 0px #000000' }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-bold uppercase text-neo-black">
            Hello 👋 My name is
          </span>
        </motion.div>

        {/* Name Display */}
        <div className="mb-8">
          {/* First Name - White Background */}
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-neo-black bg-neo-white border-4 border-neo-black px-4 py-2"
              style={{ boxShadow: '8px 8px 0px 0px #000000' }}
            >
              DHRUV
            </h1>
          </motion.div>

          {/* Last Name - Black Background with Pink Accent */}
          <motion.div
            className="relative mt-2 ml-4 sm:ml-8 md:ml-16 inline-block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="relative">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-neo-white bg-neo-black px-6 py-3 border-4 border-neo-black">
                JAIN
              </h1>
              {/* Pink Accent Bar */}
              <div className="absolute -bottom-2 left-0 right-0 h-3 bg-neo-pink border-4 border-neo-black" />
            </div>
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.div
          className="max-w-2xl mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="text-lg md:text-xl text-neo-black leading-relaxed">
            I'm a fullstack developer who builds software without the fluff. My
            goal is simple: fast, clear{' '}
            <span className="inline-block bg-neo-black text-neo-white px-2 py-1 font-bold uppercase">
              SOLUTIONS THAT LOOK GOOD, AND GET THE JOB DONE!
            </span>
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <a href="#projects">
            <BrutalistButton variant="primary" size="lg">
              View Work
            </BrutalistButton>
          </a>
          <a href="#contact">
            <BrutalistButton variant="secondary" size="lg">
              Contact
            </BrutalistButton>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <motion.div
            className="w-8 h-12 border-4 border-neo-black bg-neo-white flex items-start justify-center pt-2"
            style={{ boxShadow: '4px 4px 0px 0px #000000' }}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-2 h-3 bg-neo-black" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

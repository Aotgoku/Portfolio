'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, MessageCircle, Heart } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com/in/dhruvjain', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/dhruvjain', label: 'Twitter' },
  { icon: Github, href: 'https://github.com/dhruvjain', label: 'GitHub' },
  { icon: MessageCircle, href: 'https://wa.me/1234567890', label: 'WhatsApp' },
];

const footerLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neo-black text-neo-white py-16 px-4 sm:px-6 lg:px-8 border-t-4 border-neo-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <Link href="/" className="inline-block mb-4">
              <div
                className="border-4 border-neo-white bg-neo-black px-4 py-2 font-bold text-xl tracking-tight"
                style={{ boxShadow: '4px 4px 0px 0px #FFFFFF' }}
              >
                <span className="text-neo-white">DJ</span>
                <span className="text-neo-pink">/</span>
                <span className="text-neo-white">DEV</span>
              </div>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Building robust, scalable software solutions. Fullstack development
              with a focus on clean code and great user experiences.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3
              className="inline-block bg-neo-yellow text-neo-black border-4 border-neo-white px-4 py-2 font-bold uppercase mb-6"
              style={{ boxShadow: '4px 4px 0px 0px #FFFFFF' }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-medium uppercase hover:text-neo-cyan transition-colors"
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium uppercase hover:text-neo-cyan transition-colors"
                >
                  → Resume
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3
              className="inline-block bg-neo-cyan text-neo-black border-4 border-neo-white px-4 py-2 font-bold uppercase mb-6"
              style={{ boxShadow: '4px 4px 0px 0px #FFFFFF' }}
            >
              Connect
            </h3>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <motion.div
                    className="border-4 border-neo-white bg-neo-black p-3"
                    style={{ boxShadow: '4px 4px 0px 0px #FFFFFF' }}
                    whileHover={{
                      x: -2,
                      y: -2,
                      boxShadow: '6px 6px 0px 0px #FFFFFF',
                      backgroundColor: '#00D9FF',
                    }}
                  >
                    <social.icon
                      className="w-5 h-5 text-neo-white hover:text-neo-black"
                      strokeWidth={2.5}
                    />
                  </motion.div>
                </a>
              ))}
            </div>
            <p className="text-gray-300">
              <a
                href="mailto:hello@dhruvjain.dev"
                className="hover:text-neo-cyan transition-colors"
              >
                hello@dhruvjain.dev
              </a>
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t-4 border-neo-white mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-300 text-sm">
              © {currentYear} Dhruv Jain. All rights reserved.
            </p>
            <p className="text-gray-300 text-sm flex items-center gap-2">
              Made with{' '}
              <Heart className="w-4 h-4 text-neo-pink fill-current" /> and lots of{' '}
              <span className="font-mono bg-neo-white text-neo-black px-2 py-0.5 text-xs">
                {'<code/>'}
              </span>
            </p>
          </div>
        </div>

        {/* Brutalist Footer Accent */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex gap-2">
            {['cyan', 'yellow', 'pink', 'cyan', 'yellow', 'pink'].map(
              (color, index) => (
                <motion.div
                  key={index}
                  className={`w-8 h-8 border-3 border-neo-white ${
                    color === 'cyan'
                      ? 'bg-neo-cyan'
                      : color === 'yellow'
                      ? 'bg-neo-yellow'
                      : 'bg-neo-pink'
                  }`}
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: index * 0.1,
                  }}
                />
              )
            )}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

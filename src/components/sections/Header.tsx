'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Twitter, MessageCircle, Menu, X } from 'lucide-react';
import Link from 'next/link';
import clsx from 'clsx';

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com/in/dhruvjain', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/dhruvjain', label: 'Twitter' },
  { icon: Github, href: 'https://github.com/dhruvjain', label: 'GitHub' },
  { icon: MessageCircle, href: 'https://wa.me/1234567890', label: 'WhatsApp' },
];

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-neo-white border-b-4 border-neo-black shadow-brutalist-sm'
          : 'bg-transparent'
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="group">
            <motion.div
              className="border-4 border-neo-black bg-neo-white px-4 py-2 font-bold text-xl tracking-tight"
              style={{ boxShadow: '4px 4px 0px 0px #000000' }}
              whileHover={{
                x: -2,
                y: -2,
                boxShadow: '6px 6px 0px 0px #000000',
              }}
            >
              <span className="text-neo-black">DJ</span>
              <span className="text-neo-pink">/</span>
              <span className="text-neo-black">DEV</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-bold uppercase text-neo-black hover:text-neo-pink transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <motion.div
                  className="border-4 border-neo-black bg-neo-white p-2"
                  style={{ boxShadow: '4px 4px 0px 0px #000000' }}
                  whileHover={{
                    x: -2,
                    y: -2,
                    boxShadow: '6px 6px 0px 0px #000000',
                    backgroundColor: '#00D9FF',
                  }}
                >
                  <social.icon className="w-5 h-5 text-neo-black" strokeWidth={2.5} />
                </motion.div>
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden border-4 border-neo-black bg-neo-white p-2"
            style={{ boxShadow: '4px 4px 0px 0px #000000' }}
            whileHover={{ x: -2, y: -2 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-neo-black" />
            ) : (
              <Menu className="w-6 h-6 text-neo-black" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-neo-white border-b-4 border-neo-black"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-bold uppercase text-neo-black text-lg border-4 border-neo-black p-3 text-center hover:bg-neo-cyan transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex justify-center gap-3 pt-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="border-4 border-neo-black bg-neo-white p-2"
                    style={{ boxShadow: '4px 4px 0px 0px #000000' }}
                  >
                    <social.icon className="w-5 h-5 text-neo-black" strokeWidth={2.5} />
                  </a>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

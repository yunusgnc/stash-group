'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import Reveal from '@/components/Reveal';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Detect scroll to shrink header and strengthen styles
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Portal mount flag
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50">
      {/* Navigation (single row, blurred translucent background) */}
      <nav
        className={`${
          isScrolled ? 'bg-white/90 shadow-md' : 'bg-white/70 shadow-sm'
        } backdrop-blur-md transition-all duration-300 border-b border-white/30`}
      >
        <div className="container mx-auto px-4">
          <Reveal className="flex items-center justify-between">
            {/* Animated height container */}
            <motion.div
              className="flex items-center justify-between w-full"
              initial={false}
              animate={{ height: isScrolled ? 64 : 80 }}
              transition={{ duration: 0.2 }}
              style={{ height: isScrolled ? 64 : 80 }}
            >
            {/* Logo */}
              <Link href="/" className="group relative text-2xl font-extrabold tracking-tight text-primary">
                <span className="inline-flex items-center gap-2">
                  <span className="bg-gradient-to-r from-secondary to-secondary/70 bg-clip-text text-transparent">
                    STAS GROUP
                  </span>
                  <span className="text-primary/60 text-base md:text-lg">
                    D.O.O
                  </span>
                  <span className="ml-1 inline-block size-2 rounded-full bg-secondary shadow-[0_0_0_4px_rgba(244,191,85,0.25)] group-hover:shadow-[0_0_0_6px_rgba(244,191,85,0.35)] transition-shadow" />
                </span>
                <span className="pointer-events-none absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-gradient-to-r from-secondary via-secondary/70 to-secondary/0 transition-transform duration-300 group-hover:scale-x-100" />
              </Link>

            {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-6">
              <Link href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Home
              </Link>
              <Link href="#projects" className="text-primary hover:text-secondary transition-colors font-medium">
                Projects
              </Link>
              <Link href="#services" className="text-primary hover:text-secondary transition-colors font-medium">
                Services
              </Link>
              <Link href="#about" className="text-primary hover:text-secondary transition-colors font-medium">
                About
              </Link>
              <Link href="#contact" className="text-primary hover:text-secondary transition-colors font-medium">
                Contact
              </Link>
              <Button className="bg-secondary hover:bg-secondary/90 text-primary font-semibold" asChild>
                <a href="#contact">GET A QUOTE</a>
              </Button>
                <div className="ml-2 hidden lg:flex items-center gap-3 text-primary/70">
                  <Link href="#" aria-label="Facebook" className="hover:text-secondary transition-colors">
                    <Facebook className="h-4 w-4" />
                  </Link>
                  <Link href="#" aria-label="Twitter" className="hover:text-secondary transition-colors">
                    <Twitter className="h-4 w-4" />
                  </Link>
                  <Link href="https://www.instagram.com/stasgroup.doo" target="_blank" aria-label="Instagram" className="hover:text-secondary transition-colors">
                    <Instagram className="h-4 w-4" />
                  </Link>
                  <Link href="#" aria-label="LinkedIn" className="hover:text-secondary transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </Link>
                </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
            </motion.div>
          </Reveal>

          {/* Mobile Menu (rendered in portal to avoid stacking issues) */}
          {mounted &&
            createPortal(
              <AnimatePresence initial={false}>
                {mobileMenuOpen && (
                  <>
                    {/* Backdrop */}
                    <motion.div
                      key="mobile-backdrop"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm md:hidden"
                      onClick={() => setMobileMenuOpen(false)}
                    />
                    {/* Slide-in Panel */}
                    <motion.div
                      key="mobile-panel"
                      initial={{ x: '100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '100%' }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="fixed inset-y-0 right-0 z-[90] w-80 max-w-[85%] bg-white md:hidden shadow-xl flex flex-col"
                      role="menu"
                      aria-label="Mobile navigation"
                    >
                      <div className="flex items-center justify-between px-5 py-4 border-b">
                    <Link href="/" className="text-xl font-bold text-secondary" onClick={() => setMobileMenuOpen(false)}>
                      STAS GROUP D.O.O
                        </Link>
                        <button
                          className="p-2"
                          aria-label="Close mobile menu"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <X className="h-6 w-6" />
                        </button>
                      </div>
                      <nav className="flex-1 overflow-y-auto px-5 py-6">
                        <ul className="space-y-4">
                          <li>
                            <Link href="#" className="block text-lg text-primary hover:text-secondary font-medium" onClick={() => setMobileMenuOpen(false)}>
                              Home
                            </Link>
                          </li>
                          <li>
                            <Link href="#projects" className="block text-lg text-primary hover:text-secondary font-medium" onClick={() => setMobileMenuOpen(false)}>
                              Projects
                            </Link>
                          </li>
                          <li>
                            <Link href="#services" className="block text-lg text-primary hover:text-secondary font-medium" onClick={() => setMobileMenuOpen(false)}>
                              Services
                            </Link>
                          </li>
                          <li>
                            <Link href="#about" className="block text-lg text-primary hover:text-secondary font-medium" onClick={() => setMobileMenuOpen(false)}>
                              About
                            </Link>
                          </li>
                          <li>
                            <Link href="#contact" className="block text-lg text-primary hover:text-secondary font-medium" onClick={() => setMobileMenuOpen(false)}>
                              Contact
                            </Link>
                          </li>
                        </ul>
                        <div className="pt-6">
                          <Button className="bg-secondary hover:bg-secondary/90 text-primary font-semibold w-full" asChild>
                            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>GET A QUOTE</a>
                          </Button>
                        </div>
                      </nav>
                      <div className="px-5 py-4 border-t">
                        <div className="flex items-center gap-4 text-primary">
                          <Link href="#" aria-label="Facebook" onClick={() => setMobileMenuOpen(false)}>
                            <Facebook className="h-5 w-5" />
                          </Link>
                          <Link href="#" aria-label="Twitter" onClick={() => setMobileMenuOpen(false)}>
                            <Twitter className="h-5 w-5" />
                          </Link>
                          <Link href="https://www.instagram.com/stasgroup.doo" target="_blank" aria-label="Instagram" onClick={() => setMobileMenuOpen(false)}>
                            <Instagram className="h-5 w-5" />
                          </Link>
                          <Link href="#" aria-label="LinkedIn" onClick={() => setMobileMenuOpen(false)}>
                            <Linkedin className="h-5 w-5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>,
              document.body
            )}
        </div>
      </nav>
    </header>
  );
}

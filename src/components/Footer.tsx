import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <Reveal>
            <h3 className="text-xl font-bold mb-6">Build with STAS GROUP D.O.O</h3>
            <p className="text-white/80 leading-relaxed mb-6">
              With a young, dynamic, and experienced team, we deliver success in every project. Join us to build excellence together.
            </p>
            <p className="text-white/80">
              Monday - Saturday 8:00 - 17:30,
              <br />
              Sunday - CLOSED
            </p>
          </Reveal>

          {/* Services */}
          <Reveal delayMs={100}>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-white/80 hover:text-secondary transition-colors">
                  Project Management
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/80 hover:text-secondary transition-colors">
                  Turnkey Construction
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/80 hover:text-secondary transition-colors">
                  Engineering & Consulting
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/80 hover:text-secondary transition-colors">
                  Architectural & Structural Design
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/80 hover:text-secondary transition-colors">
                  Material Supply & Logistics
                </Link>
              </li>
            </ul>
          </Reveal>

          {/* Bosnia Office */}
          <Reveal delayMs={200}>
            <h3 className="text-xl font-bold mb-6">Bosnia and Herzegovina Office</h3>
            <p className="text-white/80 mb-4">
              Ablagijin Street 24, Stari Grad
              <br />
              Sarajevo
            </p>
            <ul className="space-y-2 text-white/80">
              <li>(+387) 60 320 51 70</li>
              <li>(+387) 62 469-674</li>
              <li>stasgroup.bih@gmail.com</li>
              <li>suleymandogan.civileng@gmail.com</li>
            </ul>
          </Reveal>

          {/* Locations */}
          <Reveal delayMs={300}>
            <h3 className="text-xl font-bold mb-6">Our Locations</h3>
            <ul className="space-y-3 text-white/80">
              <li>Turkey</li>
              <li>Bosnia and Herzegovina</li>
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <Reveal className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              Copyright © 2025 STAS GROUP D.O.O
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="text-secondary hover:text-secondary/80 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-secondary hover:text-secondary/80 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="https://www.instagram.com/stasgroup.doo" target="_blank" className="text-secondary hover:text-secondary/80 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-secondary hover:text-secondary/80 transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/siteData';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" onClick={() => setMenuOpen(false)}>
          <span className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm font-inter transition-transform duration-200 group-hover:scale-110">
            A
          </span>
          <span className="text-fg font-bold text-lg font-inter tracking-tight">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {siteConfig.navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium font-inter transition-all duration-200
                  ${isActive ? 'text-primary' : 'text-muted hover:text-fg hover:bg-surface'}`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href={siteConfig.ctaHref}
            className="px-5 py-2 rounded-xl bg-primary text-white text-sm font-semibold font-inter transition-all duration-200 hover:bg-primary-dark hover:shadow-glow hover:scale-105 active:scale-95"
          >
            {siteConfig.ctaLabel}
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-surface transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 bg-fg transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block w-5 h-0.5 bg-fg transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-5 h-0.5 bg-fg transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-64 border-t border-border' : 'max-h-0'}`}
      >
        <nav className="flex flex-col px-6 py-4 gap-1">
          {siteConfig.navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium font-inter transition-colors duration-200 ${
                  isActive
                    ? 'text-primary bg-primary/5'
                    : 'text-muted hover:text-fg hover:bg-surface'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href={siteConfig.ctaHref}
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-4 py-3 rounded-xl bg-primary text-white text-sm font-semibold font-inter text-center transition-all duration-200 hover:bg-primary-dark"
          >
            {siteConfig.ctaLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}

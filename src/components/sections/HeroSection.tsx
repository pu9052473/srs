import React from 'react';
import Link from 'next/link';
import { hero } from '@/data/siteData';

export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Radial glow top-center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center gap-8">
        {/* Badge */}
        <span className="animate-slide-down inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium font-inter">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          {hero.badge}
        </span>

        {/* Headline */}
        <div className="flex flex-col gap-2">
          <h1
            className="text-5xl md:text-7xl font-bold font-inter text-fg leading-[1.08] tracking-tight animate-slide-up"
            style={{ animationDelay: '0.1s' }}
          >
            {hero.headline}
          </h1>
          <h1
            className="text-5xl md:text-7xl font-bold font-inter text-primary leading-[1.08] tracking-tight animate-slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            {hero.headlineAccent}
          </h1>
        </div>

        {/* Subtext */}
        <p
          className="text-muted font-ibm text-lg md:text-xl max-w-2xl leading-relaxed animate-fade-in"
          style={{ animationDelay: '0.35s' }}
        >
          {hero.subtext}
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 animate-fade-in"
          style={{ animationDelay: '0.5s' }}
        >
          <Link
            href={hero.primaryCta.href}
            className="px-8 py-4 rounded-xl bg-primary text-white text-base font-semibold font-inter transition-all duration-200 hover:bg-primary-dark hover:shadow-glow hover:scale-105 active:scale-95"
          >
            {hero.primaryCta.label}
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className="px-8 py-4 rounded-xl border border-border text-fg text-base font-medium font-inter transition-all duration-200 hover:border-primary/50 hover:bg-surface hover:scale-105 active:scale-95"
          >
            {hero.secondaryCta.label} →
          </Link>
        </div>

        {/* Trust indicator */}
        <div
          className="flex flex-col sm:flex-row items-center gap-3 animate-fade-in-slow"
          style={{ animationDelay: '0.65s' }}
        >
          {/* Avatar stack */}
          <div className="flex -space-x-2">
            {['bg-violet-500', 'bg-blue-500', 'bg-emerald-500', 'bg-orange-400'].map((color, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full ${color} border-2 border-bg flex items-center justify-center text-white text-xs font-bold`}
              >
                {['S', 'M', 'P', 'D'][i]}
              </div>
            ))}
          </div>
          <p className="text-muted text-sm font-ibm">
            Trusted by <span className="text-fg font-medium">80+ companies</span> worldwide
          </p>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center pt-1">
            <div className="w-1 h-2 rounded-full bg-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}

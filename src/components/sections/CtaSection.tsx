import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/data/siteData';

export default function CtaSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-2xl bg-surface border border-primary/20 overflow-hidden p-12 md:p-16 text-center flex flex-col items-center gap-8">
          {/* Background glow blob */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[300px] rounded-full bg-primary/10 blur-[80px]" />
          </div>

          {/* Grid texture */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)`,
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative flex flex-col items-center gap-4">
            <span className="text-primary text-sm font-semibold font-inter tracking-widest uppercase">
              Ready to Start?
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-inter text-fg leading-tight max-w-2xl">
              Let&apos;s Build Something <span className="text-primary">Remarkable</span> Together
            </h2>
            <p className="text-muted font-ibm text-lg max-w-xl mt-2">
              Tell us about your project and we&apos;ll get back to you within one business day.
            </p>
          </div>

          <div className="relative flex flex-col sm:flex-row items-center gap-4">
            <Link
              href={siteConfig.ctaHref}
              className="px-8 py-4 rounded-xl bg-primary text-white text-base font-semibold font-inter transition-all duration-200 hover:bg-primary-dark hover:shadow-glow hover:scale-105 active:scale-95"
            >
              {siteConfig.ctaLabel} →
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 rounded-xl border border-border text-fg text-base font-medium font-inter transition-all duration-200 hover:border-primary/50 hover:bg-surface hover:scale-105 active:scale-95"
            >
              View Services
            </Link>
          </div>

          {/* Trust note */}
          <p className="relative text-muted-dark text-xs font-ibm">
            No commitment required · Response within 24 hours · Free consultation
          </p>
        </div>
      </div>
    </section>
  );
}

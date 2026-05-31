'use client';

import React, { useEffect, useState } from 'react';
import ServicesGrid from '@/components/sections/ServicesGrid';
import CtaSection from '@/components/sections/CtaSection';
import SectionHeading from '@/components/ui/SectionHeading';
import SkeletonCard from '@/components/ui/SkeletonCard';
import { services } from '@/data/siteData';

export default function ServicesPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulated data fetch delay
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-20 pb-14 border-b border-border overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] rounded-full bg-primary/8 blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-6">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Services That"
            titleAccent="Deliver Results"
            subtitle="From concept to production — we bring deep expertise across the entire product development lifecycle."
          />
        </div>
      </section>

      {/* Services Grid with Skeleton Loading */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          {/* Filter chips (decorative) */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Core', 'Design', 'DevOps', 'Mobile', 'Data', 'Security'].map((tag) => (
              <span
                key={tag}
                className={`px-4 py-1.5 rounded-full text-sm font-medium font-inter cursor-default transition-all duration-200 ${
                  tag === 'All'
                    ? 'bg-primary text-white'
                    : 'border border-border text-muted hover:border-primary/40 hover:text-fg'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Skeleton OR real grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkeletonCard count={6} />
            </div>
          ) : (
            <ServicesGrid services={services} />
          )}

          {/* Loading state indicator */}
          {isLoading && (
            <p className="text-center text-muted-dark text-sm font-ibm animate-pulse">
              Loading services…
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <CtaSection />
    </>
  );
}

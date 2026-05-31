import React from 'react';
import { stats } from '@/data/siteData';

export default function StatsSection() {
  return (
    <section className="py-20 border-y border-border bg-surface/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center gap-2 animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-end gap-0.5">
                <span className="text-4xl md:text-5xl font-bold font-inter text-fg">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="text-2xl md:text-3xl font-bold font-inter text-primary mb-1">
                    {stat.suffix}
                  </span>
                )}
              </div>
              <p className="text-muted text-sm font-ibm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

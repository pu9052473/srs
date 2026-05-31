import React from 'react';
import { testimonials } from '@/data/siteData';
import SectionHeading from '@/components/ui/SectionHeading';

export default function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-14">
        <SectionHeading
          eyebrow="Social Proof"
          title="Loved by"
          titleAccent="Teams Worldwide"
          subtitle="Don't just take our word for it — here's what our clients say about working with us."
        />

        {/* Horizontal scrolling row */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-6 px-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className="shrink-0 w-80 md:w-96 bg-surface border border-border rounded-card p-6 flex flex-col gap-5 snap-start
                transition-all duration-300 hover:border-primary/40 hover:shadow-glow-sm hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Quote marks */}
              <div className="text-primary text-4xl font-inter leading-none select-none">"</div>

              {/* Quote text */}
              <p className="text-muted font-ibm text-sm leading-relaxed flex-1">{t.quote}</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center text-white text-sm font-bold font-inter shrink-0`}
                >
                  {t.avatarInitial}
                </div>
                <div>
                  <p className="text-fg text-sm font-semibold font-inter">{t.name}</p>
                  <p className="text-muted-dark text-xs font-ibm">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

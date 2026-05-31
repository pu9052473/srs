'use client';

import React, { useEffect, useState } from 'react';
import ContactForm from '@/components/sections/ContactForm';
import SectionHeading from '@/components/ui/SectionHeading';
import SkeletonList from '@/components/ui/SkeletonList';
import { contactInfo } from '@/data/siteData';

type InfoItem = {
  label: string;
  value: string;
  href?: string;
  icon: React.ReactNode;
};

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
    />
  </svg>
);

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
    />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />
  </svg>
);

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const infoItems: InfoItem[] = [
    {
      label: 'Email Us',
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      icon: <MailIcon />,
    },
    {
      label: 'Call Us',
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/\D/g, '')}`,
      icon: <PhoneIcon />,
    },
    {
      label: 'Our Office',
      value: contactInfo.address,
      icon: <MapPinIcon />,
    },
    {
      label: 'Business Hours',
      value: contactInfo.hours,
      icon: <ClockIcon />,
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-20 pb-14 border-b border-border overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] rounded-full bg-primary/8 blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-6">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Start a"
            titleAccent="Conversation"
            subtitle="Have a project in mind? We'd love to hear about it. Send us a message and we'll respond within one business day."
          />
        </div>
      </section>

      {/* Two-column layout */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT — Contact Form */}
          <div className="bg-surface border border-border rounded-card p-8 md:p-10 animate-slide-up">
            <h2 className="text-fg text-xl font-semibold font-inter mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* RIGHT — Contact Info with Skeleton */}
          <div className="flex flex-col gap-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div>
              <h2 className="text-fg text-xl font-semibold font-inter mb-2">Contact Information</h2>
              <p className="text-muted text-sm font-ibm">
                Prefer to reach out directly? Here&apos;s how to find us.
              </p>
            </div>

            {isLoading ? (
              <SkeletonList rows={4} />
            ) : (
              <div className="flex flex-col gap-4 animate-scale-in">
                {infoItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 bg-surface border border-border rounded-card p-5 transition-all duration-200 hover:border-primary/40 hover:shadow-glow-sm group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 transition-all duration-200 group-hover:bg-primary/20">
                      {item.icon}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-muted text-xs font-medium font-inter uppercase tracking-wider">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-fg text-sm font-ibm hover:text-primary transition-colors duration-200"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-fg text-sm font-ibm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Map placeholder */}
            <div className="rounded-card overflow-hidden border border-border bg-surface-2 h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPinIcon />
                <p className="text-muted text-xs font-ibm mt-2">340 Pine St, San Francisco</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

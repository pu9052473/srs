import React from 'react';
import type { Service } from '@/data/siteData';
import ServiceCard from './ServiceCard';

interface ServicesGridProps {
  services: Service[];
}

export default function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service, i) => (
        <ServiceCard key={service.id} service={service} animationDelay={i * 0.08} />
      ))}
    </div>
  );
}

import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="text-primary text-sm font-semibold font-inter tracking-widest uppercase animate-fade-in">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold font-inter text-fg animate-slide-up leading-tight">
        {title} {titleAccent && <span className="text-primary">{titleAccent}</span>}
      </h2>
      {subtitle && (
        <p className="text-muted font-ibm text-base md:text-lg max-w-2xl animate-fade-in-slow">
          {subtitle}
        </p>
      )}
    </div>
  );
}

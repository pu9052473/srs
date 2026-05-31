import React from 'react';

type BadgeVariant = 'primary' | 'surface' | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'bg-primary/10 text-primary border border-primary/30',
  surface: 'bg-surface-2 text-muted border border-border',
  outline: 'border border-border text-muted',
};

export default function Badge({ children, variant = 'primary', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-inter tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

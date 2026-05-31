import React from 'react';

interface SkeletonListProps {
  rows?: number;
}

export default function SkeletonList({ rows = 3 }: SkeletonListProps) {
  return (
    <div className="flex flex-col gap-4 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-start gap-4 bg-surface border border-border rounded-card p-5"
        >
          {/* Icon block */}
          <div className="w-10 h-10 rounded-lg bg-surface-2 shrink-0" />
          {/* Text lines */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="w-1/3 h-4 rounded bg-surface-2" />
            <div className="w-2/3 h-3 rounded bg-surface-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

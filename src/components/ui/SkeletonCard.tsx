import React from 'react';

interface SkeletonCardProps {
  count?: number;
}

function SkeletonCardItem() {
  return (
    <div className="bg-surface border border-border rounded-card p-6 flex flex-col gap-4 animate-pulse">
      {/* Icon placeholder */}
      <div className="w-12 h-12 rounded-xl bg-surface-2" />

      {/* Tag + Title */}
      <div className="flex flex-col gap-2">
        <div className="w-16 h-4 rounded-full bg-surface-2" />
        <div className="w-3/4 h-6 rounded-lg bg-surface-2" />
      </div>

      {/* Description lines */}
      <div className="flex flex-col gap-2">
        <div className="w-full h-3 rounded bg-surface-2" />
        <div className="w-5/6 h-3 rounded bg-surface-2" />
        <div className="w-4/6 h-3 rounded bg-surface-2" />
      </div>

      {/* Feature pills */}
      <div className="flex flex-wrap gap-2 pt-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-20 h-5 rounded-full bg-surface-2" />
        ))}
      </div>
    </div>
  );
}

export default function SkeletonCard({ count = 6 }: SkeletonCardProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCardItem key={i} />
      ))}
    </>
  );
}

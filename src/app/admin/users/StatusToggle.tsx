'use client';

import React, { useTransition } from 'react';
import { toggleUserActiveAction } from '@/lib/actions/users';

interface StatusToggleProps {
  userId: string;
  isActive: boolean;
  isSelf: boolean;
}

export default function StatusToggle({ userId, isActive, isSelf }: StatusToggleProps) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    if (isSelf) return;

    if (confirm(`Are you sure you want to ${isActive ? 'disable' : 'enable'} this user?`)) {
      startTransition(async () => {
        const result = await toggleUserActiveAction(userId, !isActive);
        if (!result.success) {
          alert(result.message);
        }
      });
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isSelf || isPending}
      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none cursor-pointer ${
        isActive
          ? 'text-amber-700 bg-amber-50 hover:bg-amber-100 hover:text-amber-800 border border-amber-100'
          : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-800 border border-emerald-100'
      }`}
    >
      {isPending ? (
        <span className="flex items-center gap-1.5">
          <svg
            className="animate-spin h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Updating...
        </span>
      ) : isActive ? (
        'Disable'
      ) : (
        'Enable'
      )}
    </button>
  );
}

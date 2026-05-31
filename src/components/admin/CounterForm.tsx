'use client';

import React, { useTransition } from 'react';
import { useFormState } from 'react-dom';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import type { CounterActionState } from '@/lib/actions/counters';

interface CounterFormProps {
  mode: 'create' | 'edit';
  initialData?: {
    counterNo: string;
  };
  action: (prevState: CounterActionState, formData: FormData) => Promise<CounterActionState>;
}

const initialState: CounterActionState = {
  errors: {},
  message: null,
  success: false,
};

export default function CounterForm({ mode, initialData, action }: CounterFormProps) {
  const [state, formAction] = useFormState(action, initialState);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      await formAction(formData);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {state?.message && !state.success && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 flex gap-2 animate-slide-down">
          <svg
            className="w-5 h-5 flex-shrink-0 text-red-500 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>{state.message}</span>
        </div>
      )}

      {/* Counter Number Input */}
      <div className="space-y-2">
        <label
          htmlFor="counterNo"
          className="text-xs font-semibold text-fg tracking-wider uppercase"
        >
          Counter Number
        </label>
        <input
          id="counterNo"
          name="counterNo"
          type="text"
          required
          placeholder="e.g., Counter-01, Express-A"
          defaultValue={initialData?.counterNo || ''}
          disabled={isPending}
          className="w-full px-4 py-3 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
        />
        {state?.errors?.counterNo && (
          <p className="text-xs text-red-500 font-medium animate-slide-down">
            {state.errors.counterNo[0]}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4 border-t border-border/80">
        <Link
          href="/admin/counters"
          className="px-6 py-3 rounded-xl border border-border text-muted font-semibold hover:bg-surface-2 hover:text-fg active:scale-95 transition-all text-sm flex items-center justify-center flex-1 text-center"
        >
          Cancel
        </Link>
        <Button type="submit" disabled={isPending} variant="primary" className="flex-1">
          {isPending ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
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
              Saving...
            </span>
          ) : (
            'Save Counter'
          )}
        </Button>
      </div>
    </form>
  );
}

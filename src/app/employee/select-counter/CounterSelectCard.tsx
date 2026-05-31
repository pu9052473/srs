'use client';

import React, { useTransition } from 'react';
import { useFormState } from 'react-dom';
import Button from '@/components/ui/Button';
import { assignCounterAction } from '@/lib/actions/assignments';

interface CounterSelectCardProps {
  counterId: string;
  counterNo: string;
}

const initialState = {
  message: null as string | null,
  success: false,
};

export default function CounterSelectCard({ counterId, counterNo }: CounterSelectCardProps) {
  const [state, formAction] = useFormState(assignCounterAction, initialState);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      await formAction(formData);
    });
  };

  return (
    <div className="bg-surface border border-border/80 shadow-card hover:shadow-glow rounded-card p-6 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1">
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center border border-primary/10">
            <svg
              className="w-5 h-5 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
              />
            </svg>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
            Available
          </span>
        </div>

        <div>
          <h3 className="text-lg font-bold text-fg font-ibm">{counterNo}</h3>
          <p className="text-xs text-muted mt-1">Ready for point-of-sale checkout operations.</p>
        </div>

        {state?.message && !state.success && (
          <p className="text-xs text-red-500 font-medium bg-red-50 p-2.5 rounded-lg border border-red-100 animate-slide-down">
            {state.message}
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-6">
        <input type="hidden" name="counterId" value={counterId} />
        <Button
          type="submit"
          disabled={isPending}
          variant="primary"
          className="w-full font-semibold"
        >
          {isPending ? (
            <span className="flex items-center gap-1.5 justify-center">
              <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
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
              Selecting...
            </span>
          ) : (
            'Select Counter'
          )}
        </Button>
      </form>
    </div>
  );
}

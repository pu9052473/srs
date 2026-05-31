'use client';

import React, { useTransition } from 'react';
import { useFormState } from 'react-dom';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import type { ItemActionState } from '@/lib/actions/items';

interface ItemFormProps {
  mode: 'create' | 'edit';
  initialData?: {
    name: string;
    price: string;
    availableQuantity: number;
  };
  action: (prevState: ItemActionState, formData: FormData) => Promise<ItemActionState>;
}

const initialState: ItemActionState = {
  errors: {},
  message: null,
  success: false,
};

export default function ItemForm({ mode, initialData, action }: ItemFormProps) {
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

      {/* Item Name Input */}
      <div className="space-y-2">
        <label htmlFor="name" className="text-xs font-semibold text-fg tracking-wider uppercase">
          Product Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="e.g., Whole Wheat Bread, Organic Milk"
          defaultValue={initialData?.name || ''}
          disabled={isPending}
          className="w-full px-4 py-3 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
        />
        {state?.errors?.name && (
          <p className="text-xs text-red-500 font-medium animate-slide-down">
            {state.errors.name[0]}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Price Input */}
        <div className="space-y-2">
          <label htmlFor="price" className="text-xs font-semibold text-fg tracking-wider uppercase">
            Price (₹)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0.01"
            required
            placeholder="0.00"
            defaultValue={initialData?.price || ''}
            disabled={isPending}
            className="w-full px-4 py-3 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
          />
          {state?.errors?.price && (
            <p className="text-xs text-red-500 font-medium animate-slide-down">
              {state.errors.price[0]}
            </p>
          )}
        </div>

        {/* Quantity Input */}
        <div className="space-y-2">
          <label
            htmlFor="availableQuantity"
            className="text-xs font-semibold text-fg tracking-wider uppercase"
          >
            Available Quantity
          </label>
          <input
            id="availableQuantity"
            name="availableQuantity"
            type="number"
            min="0"
            required
            placeholder="0"
            defaultValue={initialData !== undefined ? initialData.availableQuantity : ''}
            disabled={isPending}
            className="w-full px-4 py-3 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
          />
          {state?.errors?.availableQuantity && (
            <p className="text-xs text-red-500 font-medium animate-slide-down">
              {state.errors.availableQuantity[0]}
            </p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4 border-t border-border/80">
        <Link
          href="/admin/inventory"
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
            'Save Product'
          )}
        </Button>
      </div>
    </form>
  );
}

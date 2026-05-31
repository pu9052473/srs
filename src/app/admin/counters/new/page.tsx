import React from 'react';
import Link from 'next/link';
import CounterForm from '@/components/admin/CounterForm';
import { createCounterAction } from '@/lib/actions/counters';

export default function NewCounterPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex text-xs font-semibold text-muted uppercase tracking-wider gap-2">
        <Link href="/admin/counters" className="hover:text-fg transition-colors">
          Counters
        </Link>
        <span>/</span>
        <span className="text-fg font-bold">New Counter</span>
      </nav>

      {/* Form Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card p-8">
        <div className="mb-6 pb-4 border-b border-border/80">
          <h1 className="text-xl font-bold text-fg font-ibm">Register New Counter</h1>
          <p className="text-xs text-muted">
            Register a new retail checkout counter in the system.
          </p>
        </div>

        <CounterForm mode="create" action={createCounterAction} />
      </div>
    </div>
  );
}

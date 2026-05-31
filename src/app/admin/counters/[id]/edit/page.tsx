import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CounterForm from '@/components/admin/CounterForm';
import { getCounterById } from '@/services/counters';
import { updateCounterAction } from '@/lib/actions/counters';

interface PageProps {
  params: {
    id: string;
  };
}

export default async function EditCounterPage({ params }: PageProps) {
  const counter = await getCounterById(params.id);

  if (!counter) {
    notFound();
  }

  const boundUpdateAction = updateCounterAction.bind(null, counter.id);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex text-xs font-semibold text-muted uppercase tracking-wider gap-2">
        <Link href="/admin/counters" className="hover:text-fg transition-colors">
          Counters
        </Link>
        <span>/</span>
        <span className="text-fg font-bold">Edit Counter</span>
      </nav>

      {/* Form Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card p-8">
        <div className="mb-6 pb-4 border-b border-border/80">
          <h1 className="text-xl font-bold text-fg font-ibm">Edit Counter Details</h1>
          <p className="text-xs text-muted">
            Update name or identification number for counter {counter.counterNo}.
          </p>
        </div>

        <CounterForm
          mode="edit"
          initialData={{
            counterNo: counter.counterNo,
          }}
          action={boundUpdateAction}
        />
      </div>
    </div>
  );
}

import React from 'react';
import { redirect } from 'next/navigation';
import { requireEmployee } from '@/services/auth';
import { getActiveAssignment, getAvailableCounters } from '@/services/assignments';
import CounterSelectCard from './CounterSelectCard';

export default async function SelectCounterPage() {
  const employee = await requireEmployee();

  // Guard: if already assigned, redirect to dashboard
  const activeAssignment = await getActiveAssignment(employee.id);
  if (activeAssignment) {
    redirect('/employee');
  }

  const availableCounters = await getAvailableCounters();

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-fg tracking-tight font-ibm">
          Select Checkout Counter
        </h1>
        <p className="text-sm text-muted max-w-lg mx-auto">
          Choose an active, unoccupied counter from the list below to register your operator
          session.
        </p>
      </div>

      {availableCounters.length === 0 ? (
        <div className="bg-surface border border-amber-100 rounded-card p-10 text-center space-y-4 shadow-sm max-w-lg mx-auto">
          <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mx-auto border border-amber-100">
            <svg
              className="w-6 h-6 text-amber-500"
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
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-fg">No Available Counters</h3>
            <p className="text-xs text-muted">
              All retail counters are currently occupied or deactivated. Please contact your system
              administrator to release or activate counters.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {availableCounters.map((counter) => (
            <CounterSelectCard
              key={counter.id}
              counterId={counter.id}
              counterNo={counter.counterNo}
            />
          ))}
        </div>
      )}
    </div>
  );
}

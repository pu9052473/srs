import React from 'react';
import Link from 'next/link';
import { getCountersWithStatus } from '@/services/counters';
import CounterToggle from './CounterToggle';

export default async function CountersPage() {
  const countersList = await getCountersWithStatus();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-fg font-ibm">Counter Management</h1>
          <p className="text-sm text-muted">
            Register, activate, and monitor retail checkout counters.
          </p>
        </div>
        <Link
          href="/admin/counters/new"
          className="px-5 py-2.5 bg-primary text-white font-semibold text-sm rounded-xl hover:bg-primary-dark hover:shadow-glow active:scale-95 transition-all flex items-center gap-2 select-none"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Counter
        </Link>
      </div>

      {/* Counters Table Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-2/50 border-b border-border/80 text-[10px] font-bold text-fg uppercase tracking-wider">
                <th className="px-6 py-4">Counter Number</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Active Employee</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 text-sm">
              {countersList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-muted">
                    No counters registered. Click &quot;Add Counter&quot; to get started.
                  </td>
                </tr>
              ) : (
                countersList.map((counter) => {
                  let status = 'Deactivated';
                  let statusColor = 'bg-red-50 text-red-700 border-red-100';

                  if (counter.isActive) {
                    if (counter.employeeName) {
                      status = 'Occupied';
                      statusColor = 'bg-blue-50 text-blue-700 border-blue-100';
                    } else {
                      status = 'Available';
                      statusColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                    }
                  }

                  return (
                    <tr key={counter.id} className="hover:bg-surface-2/20 transition-colors">
                      <td className="px-6 py-4 font-bold text-fg text-base">{counter.counterNo}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusColor}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {counter.employeeName ? (
                          <div>
                            <p className="font-semibold text-fg">{counter.employeeName}</p>
                            <p className="text-xs text-muted font-medium">
                              {counter.employeeEmail}
                            </p>
                          </div>
                        ) : (
                          <span className="text-muted-dark italic">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end items-center gap-3">
                          <Link
                            href={`/admin/counters/${counter.id}/edit`}
                            className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                          >
                            Edit
                          </Link>

                          <CounterToggle counterId={counter.id} isActive={counter.isActive} />
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

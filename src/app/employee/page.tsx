import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireEmployee } from '@/services/auth';
import { getActiveAssignment } from '@/services/assignments';
import { releaseCounterAction } from '@/lib/actions/assignments';
import Button from '@/components/ui/Button';

export default async function EmployeeDashboard() {
  const employee = await requireEmployee();

  // Guard: if no active assignment, redirect to counter selection
  const assignment = await getActiveAssignment(employee.id);
  if (!assignment) {
    redirect('/employee/select-counter');
  }

  // Format the assigned timestamp
  const assignedAtFormatted = new Date(assignment.assignedAt).toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold text-fg font-ibm">Checkout Operations</h1>
          <p className="text-sm text-muted">
            Manage customers, scan items, and generate checkout invoices.
          </p>
        </div>

        <form action={releaseCounterAction}>
          <Button
            type="submit"
            variant="secondary"
            className="px-4 py-2 border-red-200 text-red-600 hover:bg-red-50 font-semibold"
          >
            Release Counter
          </Button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Session & Counter details */}
        <div className="space-y-6 lg:col-span-1">
          <div className="bg-surface border border-border/80 shadow-sm rounded-card p-6 space-y-4">
            <h3 className="text-xs font-bold text-fg uppercase tracking-wider">
              Operator Session Details
            </h3>

            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100/80 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted font-medium">Counter</span>
                <span className="text-sm font-bold text-emerald-800">
                  {assignment.counter.counterNo}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted font-medium">Status</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active Session
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted font-medium">Logged In At</span>
                <span className="text-xs font-semibold text-emerald-800">
                  {assignedAtFormatted}
                </span>
              </div>
            </div>

            <div className="text-xs text-muted leading-relaxed">
              You are currently registered as the active operator at{' '}
              <strong>{assignment.counter.counterNo}</strong>. Ensure you release this counter at
              the end of your shift so other employees can occupy it.
            </div>
          </div>
        </div>

        {/* Right Side: Billing Actions Panel */}
        <div className="lg:col-span-2">
          <div className="bg-surface border border-border/80 shadow-card rounded-card p-10 text-center flex flex-col items-center justify-center min-h-[350px] space-y-6">
            <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center border border-primary/10 shadow-glow-sm">
              <svg
                className="w-8 h-8 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div className="space-y-2 max-w-sm">
              <h2 className="text-xl font-bold text-fg font-ibm">Point of Sale Terminal</h2>
              <p className="text-xs text-muted leading-relaxed">
                Start checking out customers. Scan items from the catalog inventory, apply flat
                discounts, and print invoices.
              </p>
            </div>
            <Link
              href="/employee/billing/new"
              className="inline-flex px-6 py-3 bg-primary text-white font-semibold text-sm rounded-xl hover:bg-primary-dark hover:shadow-glow active:scale-95 transition-all cursor-pointer"
            >
              Start New checkout Bill
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

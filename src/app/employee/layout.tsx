import React from 'react';
import { requireEmployee } from '@/services/auth';
import { getActiveAssignment } from '@/services/assignments';
import { logoutAction } from '@/lib/auth/actions';

export default async function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const employee = await requireEmployee();
  const assignment = await getActiveAssignment(employee.id);

  return (
    <div className="min-h-screen bg-bg flex flex-col font-inter">
      {/* Top Header */}
      <header className="bg-surface border-b border-border/80 sticky top-0 z-30 px-6 py-4 flex justify-between items-center shadow-sm print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shadow-glow">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <div>
            <span className="font-bold text-fg font-ibm text-lg">Smart Retail</span>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded-full font-semibold ml-2 uppercase tracking-wide">
              Operator
            </span>
          </div>
        </div>

        {/* Counter Info & Logout */}
        <div className="flex items-center gap-6">
          {assignment ? (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-800 font-semibold shadow-glow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              Active Counter: {assignment.counter.counterNo}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-100 rounded-xl text-xs text-amber-800 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              No Counter Selected
            </div>
          )}

          <div className="flex items-center gap-4 border-l border-border/80 pl-6">
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-fg">{employee.name}</p>
              <p className="text-[10px] text-muted font-medium">{employee.email}</p>
            </div>

            <form action={logoutAction}>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700 active:scale-95 border border-red-100 rounded-lg transition-all cursor-pointer"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Workspace Panel */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 flex flex-col justify-start">
        {children}
      </main>
    </div>
  );
}

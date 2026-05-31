import React from 'react';
import { requireAdmin } from '@/services/auth';
import { logoutAction } from '@/lib/auth/actions';
import SidebarNav from '@/components/admin/SidebarNav';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Server-side firewall: throws redirect to login if not ADMIN
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen bg-bg flex flex-col font-inter">
      {/* Top Header */}
      <header className="bg-surface border-b border-border/80 sticky top-0 z-30 px-6 py-4 flex justify-between items-center shadow-sm">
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
            <span className="text-[10px] bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-semibold ml-2 uppercase tracking-wide">
              Admin Portal
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-fg">{admin.name}</p>
            <p className="text-[10px] text-muted font-medium">{admin.email}</p>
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
      </header>

      {/* Workspace Panel */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-primary text-white border-b md:border-b-0 md:border-r border-white/5 p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-bold text-white uppercase tracking-wider mb-3">
                Core Navigation
              </p>
              <SidebarNav />
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 text-[10px] text-white/40 font-medium hidden md:block">
            Smart Retail System v1.0.0
          </div>
        </aside>

        {/* Content Panel */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

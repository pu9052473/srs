import React from 'react';
import Link from 'next/link';
import UserForm from '@/components/admin/UserForm';
import { createUserAction } from '@/lib/actions/users';

export default function NewUserPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex text-xs font-semibold text-muted uppercase tracking-wider gap-2">
        <Link href="/admin/users" className="hover:text-fg transition-colors">
          Users
        </Link>
        <span>/</span>
        <span className="text-fg font-bold">New Employee</span>
      </nav>

      {/* Form Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card p-8">
        <div className="mb-6 pb-4 border-b border-border/80">
          <h1 className="text-xl font-bold text-fg font-ibm">Add New Employee</h1>
          <p className="text-xs text-muted">Create a new administrator or employee account.</p>
        </div>

        <UserForm mode="create" action={createUserAction} />
      </div>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import UserForm from '@/components/admin/UserForm';
import { getUserById } from '@/services/users';
import { updateUserAction } from '@/lib/actions/users';

interface PageProps {
  params: {
    id: string;
  };
}

export default async function EditUserPage({ params }: PageProps) {
  const user = await getUserById(params.id);

  if (!user) {
    notFound();
  }

  const boundUpdateAction = updateUserAction.bind(null, user.id);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex text-xs font-semibold text-muted uppercase tracking-wider gap-2">
        <Link href="/admin/users" className="hover:text-fg transition-colors">
          Users
        </Link>
        <span>/</span>
        <span className="text-fg font-bold">Edit Employee</span>
      </nav>

      {/* Form Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card p-8">
        <div className="mb-6 pb-4 border-b border-border/80">
          <h1 className="text-xl font-bold text-fg font-ibm">Edit Employee Profile</h1>
          <p className="text-xs text-muted">Update name, email, or system role for {user.name}.</p>
        </div>

        <UserForm
          mode="edit"
          initialData={{
            name: user.name,
            email: user.email,
            role: user.role,
          }}
          action={boundUpdateAction}
        />
      </div>
    </div>
  );
}

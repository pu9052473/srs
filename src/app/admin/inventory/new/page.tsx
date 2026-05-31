import React from 'react';
import Link from 'next/link';
import ItemForm from '@/components/admin/ItemForm';
import { createItemAction } from '@/lib/actions/items';

export default function NewItemPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex text-xs font-semibold text-muted uppercase tracking-wider gap-2">
        <Link href="/admin/inventory" className="hover:text-fg transition-colors">
          Inventory
        </Link>
        <span>/</span>
        <span className="text-fg font-bold">New Item</span>
      </nav>

      {/* Form Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card p-8">
        <div className="mb-6 pb-4 border-b border-border/80">
          <h1 className="text-xl font-bold text-fg font-ibm">Add New Product</h1>
          <p className="text-xs text-muted">Create a new item in the inventory catalog.</p>
        </div>

        <ItemForm mode="create" action={createItemAction} />
      </div>
    </div>
  );
}

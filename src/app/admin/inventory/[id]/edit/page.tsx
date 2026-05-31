import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ItemForm from '@/components/admin/ItemForm';
import { getItemById } from '@/services/items';
import { updateItemAction } from '@/lib/actions/items';

interface PageProps {
  params: {
    id: string;
  };
}

export default async function EditItemPage({ params }: PageProps) {
  const item = await getItemById(params.id);

  if (!item) {
    notFound();
  }

  const boundUpdateAction = updateItemAction.bind(null, item.id);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex text-xs font-semibold text-muted uppercase tracking-wider gap-2">
        <Link href="/admin/inventory" className="hover:text-fg transition-colors">
          Inventory
        </Link>
        <span>/</span>
        <span className="text-fg font-bold">Edit Item</span>
      </nav>

      {/* Form Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card p-8">
        <div className="mb-6 pb-4 border-b border-border/80">
          <h1 className="text-xl font-bold text-fg font-ibm">Edit Product Details</h1>
          <p className="text-xs text-muted">
            Update pricing, name, or available stock levels for {item.name}.
          </p>
        </div>

        <ItemForm
          mode="edit"
          initialData={{
            name: item.name,
            price: item.price,
            availableQuantity: item.availableQuantity,
          }}
          action={boundUpdateAction}
        />
      </div>
    </div>
  );
}

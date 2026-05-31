import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireEmployee } from '@/services/auth';
import { getActiveAssignment } from '@/services/assignments';
import { getAllInventoryItems } from '@/services/items';
import BillCreator from '@/components/employee/BillCreator';

export default async function NewBillPage() {
  const employee = await requireEmployee();

  const assignment = await getActiveAssignment(employee.id);
  if (!assignment) {
    redirect('/employee/select-counter');
  }

  const inventoryItems = await getAllInventoryItems();

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex text-xs font-semibold text-muted uppercase tracking-wider gap-2">
        <Link href="/employee" className="hover:text-fg transition-colors">
          Workspace
        </Link>
        <span>/</span>
        <span className="text-fg font-bold">New Checkout Bill</span>
      </nav>

      <BillCreator inventoryItems={inventoryItems} counterNo={assignment.counter.counterNo} />
    </div>
  );
}

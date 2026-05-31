'use client';

import React from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface FilterOption {
  id: string;
  name?: string;
  counterNo?: string;
}

interface ReportFiltersProps {
  counters: FilterOption[];
  employees: FilterOption[];
  items: FilterOption[];
  transactions: {
    billNo: string;
    createdAt: Date;
    grandTotal: string;
    counterNo: string;
    employeeName: string;
  }[];
}

export default function ReportFilters({
  counters,
  employees,
  items,
  transactions,
}: ReportFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateFilter = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleClearFilters = () => {
    router.push(pathname);
  };

  const handleExportCSV = () => {
    if (transactions.length === 0) return;

    const headers = ['Bill Number', 'Counter', 'Cashier', 'Date', 'Time', 'Total (₹)'];

    const rows = transactions.map((t) => {
      const d = new Date(t.createdAt);
      const dateStr = d.toLocaleDateString();
      const timeStr = d.toLocaleTimeString();
      return [
        t.billNo,
        t.counterNo,
        t.employeeName,
        dateStr,
        timeStr,
        parseFloat(t.grandTotal).toFixed(2),
      ];
    });

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.map((val) => `"${val}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sales_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-surface border border-border/80 shadow-sm rounded-card p-6 space-y-4">
      <div className="flex justify-between items-center pb-3 border-b border-border/60">
        <h3 className="text-xs font-bold text-fg uppercase tracking-wider">Filter Daily Reports</h3>
        <div className="flex gap-4">
          {searchParams.toString() && (
            <button
              onClick={handleClearFilters}
              className="text-xs text-muted hover:text-fg font-medium transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          )}
          <button
            onClick={handleExportCSV}
            disabled={transactions.length === 0}
            className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {/* Start Date */}
        <div className="space-y-1">
          <label
            htmlFor="startDate"
            className="text-[10px] font-bold text-muted uppercase tracking-wider"
          >
            Start Date
          </label>
          <input
            id="startDate"
            type="date"
            value={searchParams.get('startDate') || ''}
            onChange={(e) => updateFilter('startDate', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border bg-surface-2/30 text-fg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          />
        </div>

        {/* End Date */}
        <div className="space-y-1">
          <label
            htmlFor="endDate"
            className="text-[10px] font-bold text-muted uppercase tracking-wider"
          >
            End Date
          </label>
          <input
            id="endDate"
            type="date"
            value={searchParams.get('endDate') || ''}
            onChange={(e) => updateFilter('endDate', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border bg-surface-2/30 text-fg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          />
        </div>

        {/* Counter select */}
        <div className="space-y-1">
          <label
            htmlFor="counter"
            className="text-[10px] font-bold text-muted uppercase tracking-wider"
          >
            Counter
          </label>
          <select
            id="counter"
            value={searchParams.get('counterId') || ''}
            onChange={(e) => updateFilter('counterId', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border bg-surface-2/30 text-fg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          >
            <option value="">All Counters</option>
            {counters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.counterNo}
              </option>
            ))}
          </select>
        </div>

        {/* Cashier select */}
        <div className="space-y-1">
          <label
            htmlFor="cashier"
            className="text-[10px] font-bold text-muted uppercase tracking-wider"
          >
            Cashier
          </label>
          <select
            id="cashier"
            value={searchParams.get('employeeId') || ''}
            onChange={(e) => updateFilter('employeeId', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border bg-surface-2/30 text-fg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          >
            <option value="">All Cashiers</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>
        </div>

        {/* Item select */}
        <div className="space-y-1">
          <label
            htmlFor="item"
            className="text-[10px] font-bold text-muted uppercase tracking-wider"
          >
            Scanned Item
          </label>
          <select
            id="item"
            value={searchParams.get('itemId') || ''}
            onChange={(e) => updateFilter('itemId', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border bg-surface-2/30 text-fg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          >
            <option value="">All Items</option>
            {items.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

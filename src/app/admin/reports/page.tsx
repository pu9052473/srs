import React from 'react';
import Link from 'next/link';
import { requireAdmin } from '@/services/auth';
import { getReportMetrics, getFilterOptions } from '@/services/reports';
import ReportFilters from '@/components/admin/ReportFilters';

interface PageProps {
  searchParams: {
    startDate?: string;
    endDate?: string;
    counterId?: string;
    employeeId?: string;
    itemId?: string;
    page?: string;
  };
}

export default async function ReportsDashboard({ searchParams }: PageProps) {
  await requireAdmin();

  const page = parseInt(searchParams.page || '1', 10);
  const filters = {
    startDate: searchParams.startDate,
    endDate: searchParams.endDate,
    counterId: searchParams.counterId,
    employeeId: searchParams.employeeId,
    itemId: searchParams.itemId,
    page,
    limit: 10,
  };

  const [metrics, options] = await Promise.all([getReportMetrics(filters), getFilterOptions()]);

  const { summary, counterStats, employeeStats, topItems, transactions } = metrics;
  const { pagination } = transactions;

  const getPageUrl = (targetPage: number) => {
    const params = new URLSearchParams();
    if (filters.startDate) params.set('startDate', filters.startDate);
    if (filters.endDate) params.set('endDate', filters.endDate);
    if (filters.counterId) params.set('counterId', filters.counterId);
    if (filters.employeeId) params.set('employeeId', filters.employeeId);
    if (filters.itemId) params.set('itemId', filters.itemId);
    params.set('page', targetPage.toString());
    return `/admin/reports?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-fg font-ibm">Daily Reports & Analytics</h1>
        <p className="text-sm text-muted">
          Analyze sales performance, operator summaries, and transaction records.
        </p>
      </div>

      {/* Filter panel */}
      <ReportFilters
        counters={options.counters}
        employees={options.employees}
        items={options.items}
        transactions={transactions.data}
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface border border-border/80 shadow-card rounded-card p-6 flex flex-col justify-between space-y-4">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider">
            Total Revenue
          </span>
          <div className="space-y-1">
            <span className="text-3xl font-extrabold text-primary font-ibm">
              ₹{summary.totalSales.toFixed(2)}
            </span>
            <p className="text-[10px] text-muted font-medium">After applying checkout discounts</p>
          </div>
        </div>

        <div className="bg-surface border border-border/80 shadow-card rounded-card p-6 flex flex-col justify-between space-y-4">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider">
            Invoices Processed
          </span>
          <div className="space-y-1">
            <span className="text-3xl font-extrabold text-fg font-ibm">{summary.totalBills}</span>
            <p className="text-[10px] text-muted font-medium">Successful point of sale checkouts</p>
          </div>
        </div>

        <div className="bg-surface border border-border/80 shadow-card rounded-card p-6 flex flex-col justify-between space-y-4">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider">
            Discounts Awarded
          </span>
          <div className="space-y-1">
            <span className="text-3xl font-extrabold text-fg font-ibm">
              ₹{summary.totalDiscounts.toFixed(2)}
            </span>
            <p className="text-[10px] text-muted font-medium">
              Promotional client discount amounts
            </p>
          </div>
        </div>
      </div>

      {/* Breakdowns Grids */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Selling Items */}
        <div className="lg:col-span-1 bg-surface border border-border/80 shadow-sm rounded-card p-6 space-y-4">
          <h3 className="text-xs font-bold text-fg uppercase tracking-wider">Top Selling Items</h3>
          {topItems.length === 0 ? (
            <p className="text-xs text-muted text-center py-6">No sales recorded</p>
          ) : (
            <div className="divide-y divide-border/60">
              {topItems.map((item, idx) => (
                <div key={item.itemId} className="flex justify-between items-center py-3">
                  <div className="space-y-0.5 max-w-[160px]">
                    <p className="text-xs font-bold truncate text-fg">
                      {idx + 1}. {item.name}
                    </p>
                    <p className="text-[10px] text-muted">
                      Price: ₹{parseFloat(item.price).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-fg">{item.quantitySold} sold</p>
                    <p className="text-[10px] text-primary font-medium">
                      ₹{item.totalRevenue.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Counter performance */}
        <div className="lg:col-span-1 bg-surface border border-border/80 shadow-sm rounded-card p-6 space-y-4">
          <h3 className="text-xs font-bold text-fg uppercase tracking-wider">
            Counter Revenue Shares
          </h3>
          {counterStats.length === 0 ? (
            <p className="text-xs text-muted text-center py-6">No active sessions</p>
          ) : (
            <div className="divide-y divide-border/60">
              {counterStats.map((c) => (
                <div key={c.counterId} className="flex justify-between items-center py-3">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-fg">{c.counterNo}</p>
                    <p className="text-[10px] text-muted">Register Terminals</p>
                  </div>
                  <span className="text-xs font-ibm font-extrabold text-fg">
                    ₹{c.revenue.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cashier performance */}
        <div className="lg:col-span-1 bg-surface border border-border/80 shadow-sm rounded-card p-6 space-y-4">
          <h3 className="text-xs font-bold text-fg uppercase tracking-wider">Operator Revenue</h3>
          {employeeStats.length === 0 ? (
            <p className="text-xs text-muted text-center py-6">No cashier shifts</p>
          ) : (
            <div className="divide-y divide-border/60">
              {employeeStats.map((emp) => (
                <div key={emp.employeeId} className="flex justify-between items-center py-3">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-fg">{emp.name}</p>
                    <p className="text-[10px] text-muted">Cashier Member</p>
                  </div>
                  <span className="text-xs font-ibm font-extrabold text-fg">
                    ₹{emp.revenue.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Transaction log table */}
      <div className="bg-surface border border-border/80 shadow-sm rounded-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border/80">
          <h3 className="text-xs font-bold text-fg uppercase tracking-wider">
            Checkout Transaction Log
          </h3>
        </div>

        {transactions.data.length === 0 ? (
          <div className="p-8 text-center text-xs text-muted">No checkout invoices found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-surface-2/30 text-muted font-bold border-b border-border/80 uppercase tracking-wider">
                  <th className="px-6 py-3">Bill Number</th>
                  <th className="px-6 py-3">Counter</th>
                  <th className="px-6 py-3">Operator</th>
                  <th className="px-6 py-3">Checkout Time</th>
                  <th className="px-6 py-3 text-right">Invoice Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-fg">
                {transactions.data.map((tx) => {
                  const dateObj = new Date(tx.createdAt);
                  const formattedDate = dateObj.toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });
                  const formattedTime = dateObj.toLocaleTimeString(undefined, {
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr key={tx.id} className="hover:bg-surface-2/20 transition-colors">
                      <td className="px-6 py-4 font-bold text-primary">
                        <Link href={`/employee/billing/${tx.id}`} className="hover:underline">
                          {tx.billNo}
                        </Link>
                      </td>
                      <td className="px-6 py-4 font-semibold">{tx.counterNo}</td>
                      <td className="px-6 py-4 font-semibold font-ibm text-primary/80">
                        {tx.employeeName}
                      </td>
                      <td className="px-6 py-4 text-muted">
                        {formattedDate} {formattedTime}
                      </td>
                      <td className="px-6 py-4 text-right font-ibm font-extrabold">
                        ₹{parseFloat(tx.grandTotal).toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination controls */}
        {pagination.totalPages > 1 && (
          <div className="px-6 py-4 bg-surface-2/10 border-t border-border/80 flex justify-between items-center">
            <span className="text-xs text-muted font-medium">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <div className="flex gap-2">
              <Link
                href={getPageUrl(pagination.page - 1)}
                className={`px-3 py-1.5 border border-border rounded-lg text-xs font-semibold hover:bg-surface transition-colors ${
                  pagination.page === 1 ? 'pointer-events-none opacity-50' : ''
                }`}
              >
                Previous
              </Link>
              <Link
                href={getPageUrl(pagination.page + 1)}
                className={`px-3 py-1.5 border border-border rounded-lg text-xs font-semibold hover:bg-surface transition-colors ${
                  pagination.page === pagination.totalPages ? 'pointer-events-none opacity-50' : ''
                }`}
              >
                Next
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

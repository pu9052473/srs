import React from 'react';
import Link from 'next/link';
import { getPaginatedItems } from '@/services/items';

interface PageProps {
  searchParams: {
    search?: string;
    filter?: 'all' | 'out-of-stock' | 'low-stock' | 'in-stock';
    page?: string;
  };
}

export default async function InventoryPage({ searchParams }: PageProps) {
  const search = searchParams.search || '';
  const filter = searchParams.filter || 'all';
  const page = parseInt(searchParams.page || '1', 10);
  const limit = 10;

  const {
    items: itemsList,
    totalCount,
    totalPages,
  } = await getPaginatedItems({
    search,
    filter,
    page,
    limit,
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-fg font-ibm">Inventory Management</h1>
          <p className="text-sm text-muted">
            Manage product prices, stock levels, and store catalogs.
          </p>
        </div>
        <Link
          href="/admin/inventory/new"
          className="px-5 py-2.5 bg-primary text-white font-semibold text-sm rounded-xl hover:bg-primary-dark hover:shadow-glow active:scale-95 transition-all flex items-center gap-2 select-none"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Item
        </Link>
      </div>

      {/* Search & Filter Card */}
      <div className="bg-surface border border-border/80 shadow-sm rounded-card p-6">
        <form method="GET" action="/admin/inventory" className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-1">
            <label
              htmlFor="search"
              className="text-[10px] font-bold text-muted uppercase tracking-wider"
            >
              Search Item
            </label>
            <div className="relative">
              <input
                id="search"
                name="search"
                type="text"
                defaultValue={search}
                placeholder="Search by item name..."
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          <div className="w-full md:w-56 space-y-1">
            <label
              htmlFor="filter"
              className="text-[10px] font-bold text-muted uppercase tracking-wider"
            >
              Stock Status
            </label>
            <select
              id="filter"
              name="filter"
              defaultValue={filter}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="all">All Items</option>
              <option value="in-stock">In Stock (&gt; 10)</option>
              <option value="low-stock">Low Stock (1 - 10)</option>
              <option value="out-of-stock">Out of Stock (0)</option>
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-primary/10 text-primary font-semibold text-sm rounded-xl hover:bg-primary hover:text-white transition-all active:scale-95 cursor-pointer"
            >
              Filter
            </button>
            {(search || filter !== 'all') && (
              <Link
                href="/admin/inventory"
                className="px-5 py-2.5 border border-border text-muted font-semibold text-sm rounded-xl hover:bg-surface-2 hover:text-fg transition-all active:scale-95 text-center flex items-center justify-center"
              >
                Reset
              </Link>
            )}
          </div>
        </form>
      </div>

      {/* Inventory Table Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-2/50 border-b border-border/80 text-[10px] font-bold text-fg uppercase tracking-wider">
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock Level</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 text-sm">
              {itemsList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-muted">
                    No items in inventory matching your filters.
                  </td>
                </tr>
              ) : (
                itemsList.map((item) => {
                  let stockBadge = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                  let stockText = `${item.availableQuantity} in stock`;

                  if (item.availableQuantity === 0) {
                    stockBadge = 'bg-red-50 text-red-700 border-red-100';
                    stockText = 'Out of Stock';
                  } else if (item.availableQuantity <= 10) {
                    stockBadge = 'bg-amber-50 text-amber-700 border-amber-100';
                    stockText = `Low Stock (${item.availableQuantity} left)`;
                  }

                  const priceFormatted = parseFloat(item.price).toLocaleString('en-IN', {
                    style: 'currency',
                    currency: 'INR',
                  });

                  return (
                    <tr key={item.id} className="hover:bg-surface-2/20 transition-colors">
                      <td className="px-6 py-4 font-bold text-fg text-base">{item.name}</td>
                      <td className="px-6 py-4 font-medium text-fg">{priceFormatted}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${stockBadge}`}
                        >
                          {stockText}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/admin/inventory/${item.id}/edit`}
                          className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="px-6 py-4 bg-surface-2/20 border-t border-border/80 flex items-center justify-between">
            <span className="text-xs text-muted font-medium">
              Showing page <strong>{page}</strong> of <strong>{totalPages}</strong> (Total:{' '}
              {totalCount} items)
            </span>
            <div className="flex items-center gap-2">
              <Link
                href={{
                  pathname: '/admin/inventory',
                  query: {
                    ...(search && { search }),
                    ...(filter !== 'all' && { filter }),
                    page: page - 1,
                  },
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border border-border select-none transition-all active:scale-95 ${
                  page <= 1
                    ? 'opacity-40 pointer-events-none text-muted bg-surface-2'
                    : 'text-fg bg-surface hover:bg-surface-2'
                }`}
              >
                Previous
              </Link>
              <Link
                href={{
                  pathname: '/admin/inventory',
                  query: {
                    ...(search && { search }),
                    ...(filter !== 'all' && { filter }),
                    page: page + 1,
                  },
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border border-border select-none transition-all active:scale-95 ${
                  page >= totalPages
                    ? 'opacity-40 pointer-events-none text-muted bg-surface-2'
                    : 'text-fg bg-surface hover:bg-surface-2'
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

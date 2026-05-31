import React from 'react';
import Link from 'next/link';
import { getPaginatedUsers } from '@/services/users';
import { getCurrentUser } from '@/services/auth';
import StatusToggle from './StatusToggle';

interface PageProps {
  searchParams: {
    search?: string;
    role?: 'ADMIN' | 'EMPLOYEE';
    page?: string;
  };
}

export default async function UsersPage({ searchParams }: PageProps) {
  const currentUser = await getCurrentUser();

  const search = searchParams.search || '';
  const role = searchParams.role || undefined;
  const page = parseInt(searchParams.page || '1', 10);
  const limit = 10;

  const { users, totalCount, totalPages } = await getPaginatedUsers({
    search,
    role,
    page,
    limit,
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-fg font-ibm">User Management</h1>
          <p className="text-sm text-muted">
            Manage system administrators and employee counter operators.
          </p>
        </div>
        <Link
          href="/admin/users/new"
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
          Add Employee
        </Link>
      </div>

      {/* Search & Filter Card */}
      <div className="bg-surface border border-border/80 shadow-sm rounded-card p-6">
        <form method="GET" action="/admin/users" className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-1">
            <label
              htmlFor="search"
              className="text-[10px] font-bold text-muted uppercase tracking-wider"
            >
              Search User
            </label>
            <div className="relative">
              <input
                id="search"
                name="search"
                type="text"
                defaultValue={search}
                placeholder="Search by name or email..."
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          <div className="w-full md:w-56 space-y-1">
            <label
              htmlFor="role"
              className="text-[10px] font-bold text-muted uppercase tracking-wider"
            >
              Filter by Role
            </label>
            <select
              id="role"
              name="role"
              defaultValue={role || ''}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="">All Roles</option>
              <option value="EMPLOYEE">Employee</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-primary/10 text-primary font-semibold text-sm rounded-xl hover:bg-primary hover:text-white transition-all active:scale-95 cursor-pointer"
            >
              Filter
            </button>
            {(search || role) && (
              <Link
                href="/admin/users"
                className="px-5 py-2.5 border border-border text-muted font-semibold text-sm rounded-xl hover:bg-surface-2 hover:text-fg transition-all active:scale-95 text-center flex items-center justify-center"
              >
                Reset
              </Link>
            )}
          </div>
        </form>
      </div>

      {/* Users Table Card */}
      <div className="bg-surface border border-border/80 shadow-card rounded-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-2/50 border-b border-border/80 text-[10px] font-bold text-fg uppercase tracking-wider">
                <th className="px-6 py-4">Name / Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Joined Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 text-sm">
              {users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-muted">
                    No users found matching your search.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const isSelf = user.id === currentUser?.id;
                  return (
                    <tr key={user.id} className="hover:bg-surface-2/20 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-fg">{user.name}</p>
                          <p className="text-xs text-muted font-medium">{user.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            user.role === 'ADMIN'
                              ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                              : 'bg-teal-50 text-teal-700 border border-teal-100'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            user.isActive
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                              : 'bg-red-50 text-red-700 border border-red-100'
                          }`}
                        >
                          {user.isActive ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-muted font-medium">
                        {new Date(user.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end items-center gap-3">
                          <Link
                            href={`/admin/users/${user.id}/edit`}
                            className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                          >
                            Edit
                          </Link>

                          <StatusToggle userId={user.id} isActive={user.isActive} isSelf={isSelf} />
                        </div>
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
              {totalCount} users)
            </span>
            <div className="flex items-center gap-2">
              <Link
                href={{
                  pathname: '/admin/users',
                  query: {
                    ...(search && { search }),
                    ...(role && { role }),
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
                  pathname: '/admin/users',
                  query: {
                    ...(search && { search }),
                    ...(role && { role }),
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

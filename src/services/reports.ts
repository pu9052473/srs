import { sql, eq, and, gte, lte, desc } from 'drizzle-orm';
import { db } from '@/db/db';
import { bills, billItems } from '@/db/schema/bills';
import { items } from '@/db/schema/items';
import { counters } from '@/db/schema/counters';
import { users } from '@/db/schema/users';

export interface ReportFilterParams {
  startDate?: string;
  endDate?: string;
  counterId?: string;
  employeeId?: string;
  itemId?: string;
  page?: number;
  limit?: number;
}

export async function getReportMetrics(filters: ReportFilterParams) {
  const whereClauses = [];

  if (filters.startDate) {
    whereClauses.push(gte(bills.createdAt, new Date(`${filters.startDate}T00:00:00.000Z`)));
  }
  if (filters.endDate) {
    whereClauses.push(lte(bills.createdAt, new Date(`${filters.endDate}T23:59:59.999Z`)));
  }
  if (filters.counterId) {
    whereClauses.push(eq(bills.counterId, filters.counterId));
  }
  if (filters.employeeId) {
    whereClauses.push(eq(bills.employeeId, filters.employeeId));
  }

  if (filters.itemId) {
    const matchingBillIdsSubquery = db
      .select({ billId: billItems.billId })
      .from(billItems)
      .where(eq(billItems.itemId, filters.itemId));

    whereClauses.push(sql`${bills.id} IN (${matchingBillIdsSubquery})`);
  }

  const baseWhere = and(...whereClauses);

  // 1. Overall stats (Sales, Bills, Discounts)
  const [stats] = await db
    .select({
      totalSales: sql<string>`COALESCE(SUM(${bills.grandTotal}), 0)`,
      totalBills: sql<number>`CAST(COUNT(${bills.id}) AS INTEGER)`,
      totalDiscounts: sql<string>`COALESCE(SUM(${bills.discount}), 0)`,
    })
    .from(bills)
    .where(baseWhere);

  // 2. Counter-wise Revenue
  const counterStats = await db
    .select({
      counterId: bills.counterId,
      counterNo: counters.counterNo,
      revenue: sql<string>`COALESCE(SUM(${bills.grandTotal}), 0)`,
    })
    .from(bills)
    .innerJoin(counters, eq(bills.counterId, counters.id))
    .where(baseWhere)
    .groupBy(bills.counterId, counters.counterNo);

  // 3. Employee-wise Revenue
  const employeeStats = await db
    .select({
      employeeId: bills.employeeId,
      name: users.name,
      revenue: sql<string>`COALESCE(SUM(${bills.grandTotal}), 0)`,
    })
    .from(bills)
    .innerJoin(users, eq(bills.employeeId, users.id))
    .where(baseWhere)
    .groupBy(bills.employeeId, users.name);

  // 4. Top Selling Items
  const topItemsWhereClauses = [];
  if (filters.startDate) {
    topItemsWhereClauses.push(gte(bills.createdAt, new Date(`${filters.startDate}T00:00:00.000Z`)));
  }
  if (filters.endDate) {
    topItemsWhereClauses.push(lte(bills.createdAt, new Date(`${filters.endDate}T23:59:59.999Z`)));
  }
  if (filters.counterId) {
    topItemsWhereClauses.push(eq(bills.counterId, filters.counterId));
  }
  if (filters.employeeId) {
    topItemsWhereClauses.push(eq(bills.employeeId, filters.employeeId));
  }
  if (filters.itemId) {
    topItemsWhereClauses.push(eq(billItems.itemId, filters.itemId));
  }

  const topItemsStats = await db
    .select({
      itemId: billItems.itemId,
      name: items.name,
      price: items.price,
      quantitySold: sql<number>`CAST(SUM(${billItems.quantity}) AS INTEGER)`,
      totalRevenue: sql<string>`COALESCE(SUM(${billItems.total}), 0)`,
    })
    .from(billItems)
    .innerJoin(items, eq(billItems.itemId, items.id))
    .innerJoin(bills, eq(billItems.billId, bills.id))
    .where(and(...topItemsWhereClauses))
    .groupBy(billItems.itemId, items.name, items.price)
    .orderBy(desc(sql`SUM(${billItems.quantity})`))
    .limit(5);

  // 5. Paginated Transaction Logs
  const page = filters.page || 1;
  const limit = filters.limit || 10;
  const offset = (page - 1) * limit;

  const [totalCountRow] = await db
    .select({ count: sql<number>`CAST(COUNT(${bills.id}) AS INTEGER)` })
    .from(bills)
    .where(baseWhere);
  const totalCount = totalCountRow?.count || 0;
  const totalPages = Math.ceil(totalCount / limit);

  const transactions = await db
    .select({
      id: bills.id,
      billNo: bills.billNo,
      createdAt: bills.createdAt,
      grandTotal: bills.grandTotal,
      counterNo: counters.counterNo,
      employeeName: users.name,
    })
    .from(bills)
    .innerJoin(counters, eq(bills.counterId, counters.id))
    .innerJoin(users, eq(bills.employeeId, users.id))
    .where(baseWhere)
    .orderBy(desc(bills.createdAt))
    .limit(limit)
    .offset(offset);

  return {
    summary: {
      totalSales: parseFloat(stats?.totalSales || '0'),
      totalBills: stats?.totalBills || 0,
      totalDiscounts: parseFloat(stats?.totalDiscounts || '0'),
    },
    counterStats: counterStats.map((row) => ({
      ...row,
      revenue: parseFloat(row.revenue),
    })),
    employeeStats: employeeStats.map((row) => ({
      ...row,
      revenue: parseFloat(row.revenue),
    })),
    topItems: topItemsStats.map((row) => ({
      ...row,
      quantitySold: row.quantitySold,
      totalRevenue: parseFloat(row.totalRevenue),
    })),
    transactions: {
      data: transactions,
      pagination: {
        totalCount,
        totalPages,
        page,
        limit,
      },
    },
  };
}

export async function getFilterOptions() {
  const activeCounters = await db
    .select({ id: counters.id, counterNo: counters.counterNo })
    .from(counters)
    .orderBy(counters.counterNo);

  const employees = await db
    .select({ id: users.id, name: users.name })
    .from(users)
    .where(eq(users.role, 'EMPLOYEE'))
    .orderBy(users.name);

  const catalogItems = await db
    .select({ id: items.id, name: items.name })
    .from(items)
    .orderBy(items.name);

  return {
    counters: activeCounters,
    employees,
    items: catalogItems,
  };
}

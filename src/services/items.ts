import { eq, and, ilike, count, gt, lte, desc } from 'drizzle-orm';
import { db } from '@/db/db';
import { items, type Item, type NewItem } from '@/db/schema/items';

interface GetItemsOptions {
  search?: string;
  filter?: 'all' | 'out-of-stock' | 'low-stock' | 'in-stock';
  page?: number;
  limit?: number;
}

export interface PaginatedItemsResult {
  items: Item[];
  totalCount: number;
  totalPages: number;
  page: number;
  limit: number;
}

export async function getPaginatedItems(
  options: GetItemsOptions = {}
): Promise<PaginatedItemsResult> {
  const page = options.page || 1;
  const limit = options.limit || 10;
  const offset = (page - 1) * limit;

  const conditions = [];

  if (options.search) {
    conditions.push(ilike(items.name, `%${options.search}%`));
  }

  if (options.filter && options.filter !== 'all') {
    if (options.filter === 'out-of-stock') {
      conditions.push(eq(items.availableQuantity, 0));
    } else if (options.filter === 'low-stock') {
      conditions.push(and(gt(items.availableQuantity, 0), lte(items.availableQuantity, 10)));
    } else if (options.filter === 'in-stock') {
      conditions.push(gt(items.availableQuantity, 10));
    }
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const [totalCountResult] = await db.select({ value: count() }).from(items).where(whereClause);

  const totalCount = totalCountResult?.value || 0;
  const totalPages = Math.ceil(totalCount / limit);

  const itemsList = await db
    .select()
    .from(items)
    .where(whereClause)
    .orderBy(desc(items.createdAt))
    .limit(limit)
    .offset(offset);

  return {
    items: itemsList,
    totalCount,
    totalPages,
    page,
    limit,
  };
}

export async function getItemById(id: string): Promise<Item | null> {
  const [item] = await db.select().from(items).where(eq(items.id, id)).limit(1);
  return item || null;
}

export async function createItem(data: NewItem): Promise<Item> {
  const [newItem] = await db.insert(items).values(data).returning();
  return newItem;
}

export async function updateItem(id: string, data: Partial<Omit<NewItem, 'id'>>): Promise<Item> {
  const [updated] = await db
    .update(items)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(items.id, id))
    .returning();

  if (!updated) {
    throw new Error('Item not found.');
  }

  return updated;
}

export async function getAllInventoryItems(): Promise<Item[]> {
  return await db.select().from(items).orderBy(items.name);
}

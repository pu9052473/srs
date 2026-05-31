import { pgTable, uuid, varchar, integer, timestamp } from 'drizzle-orm/pg-core';
import { items } from './items';

export const inventoryTransactions = pgTable('inventory_transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  itemId: uuid('item_id')
    .references(() => items.id)
    .notNull(),
  type: varchar('type', { length: 50 }).notNull(), // 'SALE', 'ADJUSTMENT', 'PURCHASE'
  quantity: integer('quantity').notNull(),
  referenceId: varchar('reference_id', { length: 255 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export type InventoryTransaction = typeof inventoryTransactions.$inferSelect;
export type NewInventoryTransaction = typeof inventoryTransactions.$inferInsert;

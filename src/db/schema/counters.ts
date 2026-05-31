import { pgTable, uuid, varchar, boolean, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { employeeCounterAssignments } from './employee_counter_assignments';

export const counters = pgTable('counters', {
  id: uuid('id').defaultRandom().primaryKey(),
  counterNo: varchar('counter_no', { length: 50 }).notNull().unique(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export const countersRelations = relations(counters, ({ many }) => ({
  assignments: many(employeeCounterAssignments),
}));

export type Counter = typeof counters.$inferSelect;
export type NewCounter = typeof counters.$inferInsert;

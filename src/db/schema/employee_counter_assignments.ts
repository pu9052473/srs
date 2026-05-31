import { pgTable, uuid, boolean, timestamp, uniqueIndex, index } from 'drizzle-orm/pg-core';
import { relations, sql } from 'drizzle-orm';
import { users } from './users';
import { counters } from './counters';

export const employeeCounterAssignments = pgTable(
  'employee_counter_assignments',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    employeeId: uuid('employee_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    counterId: uuid('counter_id')
      .notNull()
      .references(() => counters.id, { onDelete: 'cascade' }),
    assignedAt: timestamp('assigned_at', { withTimezone: true }).defaultNow().notNull(),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => {
    return {
      // Historical lookup indexes
      employeeIdIdx: index('employee_id_idx').on(table.employeeId),
      counterIdIdx: index('counter_id_idx').on(table.counterId),

      // Rule: Only one employee can occupy one counter at a time
      activeCounterAssignmentIdx: uniqueIndex('active_counter_assignment_idx')
        .on(table.counterId)
        .where(sql`is_active = true`),

      // Rule: One employee can only have one active counter assignment
      activeEmployeeAssignmentIdx: uniqueIndex('active_employee_assignment_idx')
        .on(table.employeeId)
        .where(sql`is_active = true`),
    };
  }
);

export const employeeCounterAssignmentsRelations = relations(
  employeeCounterAssignments,
  ({ one }) => ({
    employee: one(users, {
      fields: [employeeCounterAssignments.employeeId],
      references: [users.id],
    }),
    counter: one(counters, {
      fields: [employeeCounterAssignments.counterId],
      references: [counters.id],
    }),
  })
);

export type EmployeeCounterAssignment = typeof employeeCounterAssignments.$inferSelect;
export type NewEmployeeCounterAssignment = typeof employeeCounterAssignments.$inferInsert;

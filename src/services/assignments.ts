import { eq, and, isNull } from 'drizzle-orm';
import { db } from '@/db/db';
import {
  employeeCounterAssignments,
  type EmployeeCounterAssignment,
} from '@/db/schema/employee_counter_assignments';
import { counters, type Counter } from '@/db/schema/counters';

export async function getActiveAssignment(
  employeeId: string
): Promise<(EmployeeCounterAssignment & { counter: Counter }) | null> {
  const [result] = await db
    .select({
      assignment: employeeCounterAssignments,
      counter: counters,
    })
    .from(employeeCounterAssignments)
    .innerJoin(counters, eq(employeeCounterAssignments.counterId, counters.id))
    .where(
      and(
        eq(employeeCounterAssignments.employeeId, employeeId),
        eq(employeeCounterAssignments.isActive, true)
      )
    )
    .limit(1);

  if (!result) return null;
  return {
    ...result.assignment,
    counter: result.counter,
  };
}

export async function getAvailableCounters(): Promise<Counter[]> {
  const list = await db
    .select({
      counter: counters,
    })
    .from(counters)
    .leftJoin(
      employeeCounterAssignments,
      and(
        eq(employeeCounterAssignments.counterId, counters.id),
        eq(employeeCounterAssignments.isActive, true)
      )
    )
    .where(and(eq(counters.isActive, true), isNull(employeeCounterAssignments.id)))
    .orderBy(counters.counterNo);

  return list.map((item) => item.counter);
}

export async function assignCounter(employeeId: string, counterId: string): Promise<void> {
  await db.transaction(async (tx) => {
    // 1. Lock and retrieve counter details
    const [counter] = await tx
      .select()
      .from(counters)
      .where(eq(counters.id, counterId))
      .for('update');

    if (!counter) {
      throw new Error('Counter not found.');
    }
    if (!counter.isActive) {
      throw new Error('Counter is not active.');
    }

    // 2. Lock and verify counter occupancy
    const [occupied] = await tx
      .select()
      .from(employeeCounterAssignments)
      .where(
        and(
          eq(employeeCounterAssignments.counterId, counterId),
          eq(employeeCounterAssignments.isActive, true)
        )
      )
      .for('update');

    if (occupied) {
      throw new Error('Counter is already occupied by another employee.');
    }

    // 3. Lock and verify employee does not already have an assignment
    const [employeeActive] = await tx
      .select()
      .from(employeeCounterAssignments)
      .where(
        and(
          eq(employeeCounterAssignments.employeeId, employeeId),
          eq(employeeCounterAssignments.isActive, true)
        )
      )
      .for('update');

    if (employeeActive) {
      throw new Error('You already have an active counter assignment.');
    }

    // 4. Record new counter assignment
    await tx.insert(employeeCounterAssignments).values({
      employeeId,
      counterId,
      isActive: true,
    });
  });
}

export async function releaseCounter(employeeId: string): Promise<void> {
  await db
    .update(employeeCounterAssignments)
    .set({
      isActive: false,
      releasedAt: new Date(),
    })
    .where(
      and(
        eq(employeeCounterAssignments.employeeId, employeeId),
        eq(employeeCounterAssignments.isActive, true)
      )
    );
}

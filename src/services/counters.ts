import { eq, and, ne, desc } from 'drizzle-orm';
import { db } from '@/db/db';
import { counters, type Counter, type NewCounter } from '@/db/schema/counters';
import { employeeCounterAssignments } from '@/db/schema/employee_counter_assignments';
import { users } from '@/db/schema/users';

export interface CounterWithStatus {
  id: string;
  counterNo: string;
  isActive: boolean;
  employeeName: string | null;
  employeeEmail: string | null;
}

export async function getCountersWithStatus(): Promise<CounterWithStatus[]> {
  const list = await db
    .select({
      id: counters.id,
      counterNo: counters.counterNo,
      isActive: counters.isActive,
      employeeName: users.name,
      employeeEmail: users.email,
    })
    .from(counters)
    .leftJoin(
      employeeCounterAssignments,
      and(
        eq(employeeCounterAssignments.counterId, counters.id),
        eq(employeeCounterAssignments.isActive, true)
      )
    )
    .leftJoin(users, eq(employeeCounterAssignments.employeeId, users.id))
    .orderBy(counters.counterNo);

  return list;
}

export async function getCounterById(id: string): Promise<Counter | null> {
  const [counter] = await db.select().from(counters).where(eq(counters.id, id)).limit(1);

  return counter || null;
}

export async function createCounter(data: NewCounter): Promise<Counter> {
  // Check unique constraint
  const [existing] = await db
    .select()
    .from(counters)
    .where(eq(counters.counterNo, data.counterNo))
    .limit(1);

  if (existing) {
    throw new Error('Counter number already exists.');
  }

  const [newCounter] = await db.insert(counters).values(data).returning();
  return newCounter;
}

export async function updateCounter(
  id: string,
  data: Partial<Omit<NewCounter, 'id'>>
): Promise<Counter> {
  if (data.counterNo) {
    const [existing] = await db
      .select()
      .from(counters)
      .where(and(eq(counters.counterNo, data.counterNo), ne(counters.id, id)))
      .limit(1);

    if (existing) {
      throw new Error('Counter number already exists.');
    }
  }

  const [updated] = await db
    .update(counters)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(counters.id, id))
    .returning();

  if (!updated) {
    throw new Error('Counter not found.');
  }

  return updated;
}

export async function toggleCounterActive(id: string, isActive: boolean): Promise<Counter> {
  // If deactivating, release any active employee assignment at this counter
  if (!isActive) {
    await db
      .update(employeeCounterAssignments)
      .set({
        isActive: false,
        releasedAt: new Date(),
      })
      .where(
        and(
          eq(employeeCounterAssignments.counterId, id),
          eq(employeeCounterAssignments.isActive, true)
        )
      );
  }

  const [updated] = await db
    .update(counters)
    .set({
      isActive,
      updatedAt: new Date(),
    })
    .where(eq(counters.id, id))
    .returning();

  if (!updated) {
    throw new Error('Counter not found.');
  }

  return updated;
}

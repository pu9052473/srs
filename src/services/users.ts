import { eq, and, or, ilike, count, ne, desc } from 'drizzle-orm';
import { db } from '@/db/db';
import { users, type User, type NewUser } from '@/db/schema';
import { hashPassword } from './auth';

interface GetUsersOptions {
  search?: string;
  role?: 'ADMIN' | 'EMPLOYEE';
  page?: number;
  limit?: number;
}

export interface PaginatedUsersResult {
  users: Omit<User, 'password'>[];
  totalCount: number;
  totalPages: number;
  page: number;
  limit: number;
}

export async function getPaginatedUsers(
  options: GetUsersOptions = {}
): Promise<PaginatedUsersResult> {
  const page = options.page || 1;
  const limit = options.limit || 10;
  const offset = (page - 1) * limit;

  // Build filters
  const conditions = [];

  if (options.role) {
    conditions.push(eq(users.role, options.role));
  }

  if (options.search) {
    const searchPattern = `%${options.search}%`;
    conditions.push(or(ilike(users.name, searchPattern), ilike(users.email, searchPattern)));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  // Count total records matching criteria
  const [totalCountResult] = await db.select({ value: count() }).from(users).where(whereClause);

  const totalCount = totalCountResult?.value || 0;
  const totalPages = Math.ceil(totalCount / limit);

  // Fetch paginated records (excluding password for security)
  const usersList = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      isActive: users.isActive,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users)
    .where(whereClause)
    .orderBy(desc(users.createdAt))
    .limit(limit)
    .offset(offset);

  return {
    users: usersList,
    totalCount,
    totalPages,
    page,
    limit,
  };
}

export async function getUserById(id: string): Promise<User | null> {
  const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return user || null;
}

export async function createUser(data: NewUser): Promise<User> {
  // Check email uniqueness
  const [existingUser] = await db.select().from(users).where(eq(users.email, data.email)).limit(1);

  if (existingUser) {
    throw new Error('Email is already in use by another user.');
  }

  const hashedPassword = await hashPassword(data.password);

  const [newUser] = await db
    .insert(users)
    .values({
      ...data,
      password: hashedPassword,
    })
    .returning();

  return newUser;
}

export async function updateUser(
  id: string,
  data: Partial<Omit<NewUser, 'id' | 'password'>>
): Promise<User> {
  // Check email uniqueness if email is being updated
  if (data.email) {
    const [existingUser] = await db
      .select()
      .from(users)
      .where(and(eq(users.email, data.email), ne(users.id, id)))
      .limit(1);

    if (existingUser) {
      throw new Error('Email is already in use by another user.');
    }
  }

  const [updatedUser] = await db
    .update(users)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(users.id, id))
    .returning();

  if (!updatedUser) {
    throw new Error('User not found.');
  }

  return updatedUser;
}

export async function toggleUserActive(id: string, isActive: boolean): Promise<User> {
  const [updatedUser] = await db
    .update(users)
    .set({
      isActive,
      updatedAt: new Date(),
    })
    .where(eq(users.id, id))
    .returning();

  if (!updatedUser) {
    throw new Error('User not found.');
  }

  return updatedUser;
}

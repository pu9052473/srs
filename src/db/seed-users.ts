import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { db } from './db';
import { users } from './schema';
import { eq } from 'drizzle-orm';

async function main() {
  console.log('Seeding demo users...');

  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set in environment.');
    process.exit(1);
  }

  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  const employeePasswordHash = await bcrypt.hash('emp123', 10);

  // Check if admin already exists
  const [existingAdmin] = await db
    .select()
    .from(users)
    .where(eq(users.email, 'admin@retail.com'))
    .limit(1);

  if (!existingAdmin) {
    await db.insert(users).values({
      name: 'System Admin',
      email: 'admin@retail.com',
      password: adminPasswordHash,
      role: 'ADMIN',
    });
    console.log('Admin user seeded: admin@retail.com / admin123');
  } else {
    console.log('Admin user already exists.');
  }

  // Check if employee already exists
  const [existingEmployee] = await db
    .select()
    .from(users)
    .where(eq(users.email, 'emp@retail.com'))
    .limit(1);

  if (!existingEmployee) {
    await db.insert(users).values({
      name: 'John Employee',
      email: 'emp@retail.com',
      password: employeePasswordHash,
      role: 'EMPLOYEE',
    });
    console.log('Employee user seeded: emp@retail.com / emp123');
  } else {
    console.log('Employee user already exists.');
  }

  console.log('Seeding finished!');
  process.exit(0);
}

main().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});

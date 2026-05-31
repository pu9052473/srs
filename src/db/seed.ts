import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { db } from './db';
import { users } from './schema/users';
import { counters } from './schema/counters';
import { items } from './schema/items';
import { eq } from 'drizzle-orm';

async function main() {
  console.log('--- Starting Database Seeding ---');

  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set in environment.');
    process.exit(1);
  }

  // 1. Seed Users
  console.log('Seeding users...');
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  const employeePasswordHash = await bcrypt.hash('emp123', 10);
  const employee2PasswordHash = await bcrypt.hash('emp2_123', 10);

  const demoUsers = [
    {
      name: 'System Admin',
      email: 'admin@retail.com',
      password: adminPasswordHash,
      role: 'ADMIN' as const,
    },
    {
      name: 'John Employee',
      email: 'emp@retail.com',
      password: employeePasswordHash,
      role: 'EMPLOYEE' as const,
    },
    {
      name: 'Sarah Cashier',
      email: 'emp2@retail.com',
      password: employee2PasswordHash,
      role: 'EMPLOYEE' as const,
    },
  ];

  for (const demoUser of demoUsers) {
    const [existing] = await db
      .select()
      .from(users)
      .where(eq(users.email, demoUser.email))
      .limit(1);

    if (!existing) {
      await db.insert(users).values(demoUser);
      console.log(`User seeded: ${demoUser.email}`);
    } else {
      console.log(`User already exists: ${demoUser.email}`);
    }
  }

  // 2. Seed Counters
  console.log('\nSeeding counters...');
  const demoCounters = [
    { counterNo: 'Counter 1', isActive: true },
    { counterNo: 'Counter 2', isActive: true },
    { counterNo: 'Counter 3', isActive: true },
  ];

  for (const demoCounter of demoCounters) {
    const [existing] = await db
      .select()
      .from(counters)
      .where(eq(counters.counterNo, demoCounter.counterNo))
      .limit(1);

    if (!existing) {
      await db.insert(counters).values(demoCounter);
      console.log(`Counter seeded: ${demoCounter.counterNo}`);
    } else {
      console.log(`Counter already exists: ${demoCounter.counterNo}`);
    }
  }

  // 3. Seed Items
  console.log('\nSeeding catalog items...');
  const demoItems = [
    { name: 'Organic Milk 1L', price: '3.49', availableQuantity: 45 },
    { name: 'Wholewheat Bread 500g', price: '2.29', availableQuantity: 30 },
    { name: 'Red Apples 1kg', price: '4.99', availableQuantity: 50 },
    { name: 'Lavender Soap Bar', price: '1.89', availableQuantity: 75 },
    { name: 'Dark Chocolate 100g', price: '2.99', availableQuantity: 60 },
    { name: 'Cola Can 330ml', price: '1.25', availableQuantity: 120 },
    { name: 'Mineral Water 1.5L', price: '0.99', availableQuantity: 150 },
    { name: 'Potato Chips 150g', price: '2.49', availableQuantity: 40 },
  ];

  for (const demoItem of demoItems) {
    const [existing] = await db.select().from(items).where(eq(items.name, demoItem.name)).limit(1);

    if (!existing) {
      await db.insert(items).values(demoItem);
      console.log(`Item seeded: ${demoItem.name} ($${demoItem.price})`);
    } else {
      console.log(`Item already exists: ${demoItem.name}`);
    }
  }

  console.log('\n--- Seeding Completed Successfully ---');
  process.exit(0);
}

main().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});

import 'dotenv/config';
import { db } from './db';
import { items } from './schema/items';
import { users } from './schema/users';
import { counters } from './schema/counters';
import { bills } from './schema/bills';
import { createBill } from '../services/billing';
import { eq } from 'drizzle-orm';

async function testRollback() {
  console.log('--- Starting Inventory Transaction Rollback Test ---');

  let createdEmployeeId: string | null = null;
  let createdCounterId: string | null = null;

  // 1. Fetch or create test employee
  let [employee] = await db.select().from(users).where(eq(users.role, 'EMPLOYEE')).limit(1);

  if (!employee) {
    console.log('No employee found, creating a temporary operator...');
    const [newEmp] = await db
      .insert(users)
      .values({
        name: 'Temp Employee',
        email: `temp_emp_${Date.now()}@example.com`,
        password: 'dummy_hash_value',
        role: 'EMPLOYEE',
        isActive: true,
      })
      .returning();
    employee = newEmp;
    createdEmployeeId = newEmp.id;
  }

  // 2. Fetch or create test counter
  let [counter] = await db.select().from(counters).limit(1);

  if (!counter) {
    console.log('No counter found, creating a temporary checkout counter...');
    const [newCounter] = await db
      .insert(counters)
      .values({
        counterNo: `Temp-Counter-${Date.now()}`,
        isActive: true,
      })
      .returning();
    counter = newCounter;
    createdCounterId = newCounter.id;
  }

  // 3. Insert dummy test item
  const testItemName = `Test Item-${Date.now()}`;
  const [item] = await db
    .insert(items)
    .values({
      name: testItemName,
      price: '20.00',
      availableQuantity: 5,
    })
    .returning();

  console.log(`Created test item: "${item.name}" with starting stock: ${item.availableQuantity}`);

  // 4. Attempt creation of bill with excessive stock demand to force error
  console.log('Attempting to create bill with quantity 10 (exceeds stock of 5)...');
  let threwError = false;
  try {
    await createBill(
      employee.id,
      counter.id,
      [
        {
          itemId: item.id,
          quantity: 10,
        },
      ],
      0
    );
  } catch (error: any) {
    threwError = true;
    console.log(`Expected error caught successfully: "${error.message}"`);
  }

  // 5. Assert stock was NOT decremented (should still be 5)
  const [updatedItem] = await db.select().from(items).where(eq(items.id, item.id)).limit(1);

  console.log(`Ending stock of test item: ${updatedItem?.availableQuantity}`);

  // Clean up resources
  await db.delete(items).where(eq(items.id, item.id));
  console.log('Cleaned up test item.');

  if (createdEmployeeId) {
    await db.delete(users).where(eq(users.id, createdEmployeeId));
    console.log('Cleaned up temporary operator.');
  }

  if (createdCounterId) {
    await db.delete(counters).where(eq(counters.id, createdCounterId));
    console.log('Cleaned up temporary counter.');
  }

  if (!threwError) {
    console.error('FAIL: No error was thrown when checking out excessive stock!');
    process.exit(1);
  }

  if (updatedItem?.availableQuantity !== 5) {
    console.error(
      `FAIL: Stock was decremented to ${updatedItem?.availableQuantity} instead of remaining 5!`
    );
    process.exit(1);
  }

  console.log('SUCCESS: Entire transaction was rolled back. Starting stock preserved.');
  console.log('--- Rollback Test Completed Successfully ---');
}

testRollback()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

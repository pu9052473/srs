import { eq } from 'drizzle-orm';
import { db } from '@/db/db';
import { bills, billItems, type Bill, type BillItem } from '@/db/schema/bills';
import { items, type Item } from '@/db/schema/items';
import { counters, type Counter } from '@/db/schema/counters';
import { users, type User } from '@/db/schema/users';
import { inventoryTransactions } from '@/db/schema/inventory_transactions';

export interface CreateBillPayload {
  itemId: string;
  quantity: number;
}

export async function createBill(
  employeeId: string,
  counterId: string,
  itemsList: CreateBillPayload[],
  discount: number
): Promise<string> {
  if (itemsList.length === 0) {
    throw new Error('Cannot create an empty bill.');
  }

  return await db.transaction(async (tx) => {
    let subtotal = 0;
    const itemsToUpdate: { item: Item; quantity: number; total: number }[] = [];

    // 1. Lock and validate items
    for (const itemPayload of itemsList) {
      if (itemPayload.quantity <= 0) {
        throw new Error('Item quantity must be greater than zero.');
      }

      const [item] = await tx
        .select()
        .from(items)
        .where(eq(items.id, itemPayload.itemId))
        .for('update');

      if (!item) {
        throw new Error('Product not found in inventory.');
      }

      if (item.availableQuantity < itemPayload.quantity) {
        throw new Error(
          `Insufficient stock for "${item.name}". Available: ${item.availableQuantity}, Requested: ${itemPayload.quantity}`
        );
      }

      const priceNum = parseFloat(item.price);
      const total = priceNum * itemPayload.quantity;
      subtotal += total;

      itemsToUpdate.push({
        item,
        quantity: itemPayload.quantity,
        total,
      });
    }

    // 2. Validate discount and totals
    if (discount < 0) {
      throw new Error('Discount cannot be negative.');
    }

    if (discount > subtotal) {
      throw new Error('Discount cannot exceed the subtotal.');
    }

    const grandTotal = subtotal - discount;

    // Generate unique sequential-looking bill number
    const billNo = `BILL-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;

    // 3. Create the Bill
    const [newBill] = await tx
      .insert(bills)
      .values({
        billNo,
        counterId,
        employeeId,
        subtotal: subtotal.toFixed(2),
        discount: discount.toFixed(2),
        grandTotal: grandTotal.toFixed(2),
      })
      .returning();

    // 4. Save bill items & update stock levels & log transactions
    for (const entry of itemsToUpdate) {
      // Save item details in checkout history
      await tx.insert(billItems).values({
        billId: newBill.id,
        itemId: entry.item.id,
        quantity: entry.quantity,
        price: entry.item.price,
        total: entry.total.toFixed(2),
      });

      // Update remaining inventory quantity
      const newQty = entry.item.availableQuantity - entry.quantity;
      await tx
        .update(items)
        .set({
          availableQuantity: newQty,
          updatedAt: new Date(),
        })
        .where(eq(items.id, entry.item.id));

      // Record transaction movement log
      await tx.insert(inventoryTransactions).values({
        itemId: entry.item.id,
        type: 'SALE',
        quantity: -entry.quantity, // Negative for sale reductions
        referenceId: newBill.id,
      });
    }

    return newBill.id;
  });
}

export interface DetailedBill extends Bill {
  counter: Counter;
  employee: Omit<User, 'password'>;
  items: (BillItem & { item: Item })[];
}

export async function getBillById(id: string): Promise<DetailedBill | null> {
  const [billData] = await db
    .select({
      bill: bills,
      counter: counters,
      employee: {
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
        isActive: users.isActive,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      },
    })
    .from(bills)
    .innerJoin(counters, eq(bills.counterId, counters.id))
    .innerJoin(users, eq(bills.employeeId, users.id))
    .where(eq(bills.id, id))
    .limit(1);

  if (!billData) return null;

  const itemsList = await db
    .select({
      billItem: billItems,
      item: items,
    })
    .from(billItems)
    .innerJoin(items, eq(billItems.itemId, items.id))
    .where(eq(billItems.billId, id));

  return {
    ...billData.bill,
    counter: billData.counter,
    employee: billData.employee,
    items: itemsList.map((row) => ({
      ...row.billItem,
      item: row.item,
    })),
  };
}

'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { requireEmployee } from '@/services/auth';
import { getActiveAssignment } from '@/services/assignments';
import { createBill } from '@/services/billing';

const BillInputSchema = z.object({
  discount: z.coerce.number().nonnegative('Discount cannot be negative'),
  items: z
    .array(
      z.object({
        itemId: z.string().uuid('Invalid item reference'),
        quantity: z.coerce
          .number()
          .int('Quantity must be a whole number')
          .positive('Quantity must be greater than zero'),
      })
    )
    .min(1, 'Billing items list cannot be empty'),
});

export type BillActionState = {
  errors?: {
    discount?: string[];
    items?: string[];
  };
  message?: string | null;
  success?: boolean;
  billId?: string;
};

export async function createBillAction(
  _prevState: BillActionState,
  payload: { items: { itemId: string; quantity: number }[]; discount: number }
): Promise<BillActionState> {
  const employee = await requireEmployee();

  const activeAssignment = await getActiveAssignment(employee.id);
  if (!activeAssignment) {
    return {
      message: 'You must select a counter before scanning items.',
      success: false,
    };
  }

  const validated = BillInputSchema.safeParse(payload);
  if (!validated.success) {
    return {
      message: 'Validation failed.',
      errors: validated.error.flatten().fieldErrors as any,
      success: false,
    };
  }

  try {
    const billId = await createBill(
      employee.id,
      activeAssignment.counterId,
      validated.data.items,
      validated.data.discount
    );

    revalidatePath('/employee');
    revalidatePath('/admin/inventory');
    revalidatePath('/admin/counters');

    return {
      success: true,
      billId,
      message: 'Bill created successfully.',
    };
  } catch (error: any) {
    return {
      message: error.message || 'Failed to create bill.',
      success: false,
    };
  }
}

'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/services/auth';
import { createItem, updateItem } from '@/services/items';

const ItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Product name is required')
    .max(255, 'Product name must be at most 255 characters long'),
  price: z.coerce.number().positive('Price must be a positive number'),
  availableQuantity: z.coerce
    .number()
    .int('Quantity must be a whole number')
    .nonnegative('Quantity cannot be negative'),
});

export type ItemActionState = {
  errors?: {
    name?: string[];
    price?: string[];
    availableQuantity?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function createItemAction(
  _prevState: ItemActionState,
  formData: FormData
): Promise<ItemActionState> {
  await requireAdmin();

  const name = formData.get('name');
  const price = formData.get('price');
  const availableQuantity = formData.get('availableQuantity');

  const validatedFields = ItemSchema.safeParse({
    name,
    price,
    availableQuantity,
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  try {
    await createItem({
      name: validatedFields.data.name,
      price: validatedFields.data.price.toString(),
      availableQuantity: validatedFields.data.availableQuantity,
    });
    revalidatePath('/admin/inventory');
  } catch (error: any) {
    return {
      message: error.message || 'Failed to create product.',
      success: false,
    };
  }

  redirect('/admin/inventory');
}

export async function updateItemAction(
  id: string,
  _prevState: ItemActionState,
  formData: FormData
): Promise<ItemActionState> {
  await requireAdmin();

  const name = formData.get('name');
  const price = formData.get('price');
  const availableQuantity = formData.get('availableQuantity');

  const validatedFields = ItemSchema.safeParse({
    name,
    price,
    availableQuantity,
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  try {
    await updateItem(id, {
      name: validatedFields.data.name,
      price: validatedFields.data.price.toString(),
      availableQuantity: validatedFields.data.availableQuantity,
    });
    revalidatePath('/admin/inventory');
  } catch (error: any) {
    return {
      message: error.message || 'Failed to update product.',
      success: false,
    };
  }

  redirect('/admin/inventory');
}

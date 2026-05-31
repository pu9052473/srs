'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/services/auth';
import { createCounter, updateCounter, toggleCounterActive } from '@/services/counters';

const CounterSchema = z.object({
  counterNo: z
    .string()
    .trim()
    .min(1, 'Counter number is required')
    .max(50, 'Counter number must be at most 50 characters long'),
});

export type CounterActionState = {
  errors?: {
    counterNo?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function createCounterAction(
  _prevState: CounterActionState,
  formData: FormData
): Promise<CounterActionState> {
  await requireAdmin();

  const counterNo = formData.get('counterNo');

  const validatedFields = CounterSchema.safeParse({ counterNo });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  try {
    await createCounter({
      counterNo: validatedFields.data.counterNo,
    });
    revalidatePath('/admin/counters');
  } catch (error: any) {
    return {
      message: error.message || 'Failed to create counter.',
      success: false,
    };
  }

  redirect('/admin/counters');
}

export async function updateCounterAction(
  id: string,
  _prevState: CounterActionState,
  formData: FormData
): Promise<CounterActionState> {
  await requireAdmin();

  const counterNo = formData.get('counterNo');

  const validatedFields = CounterSchema.safeParse({ counterNo });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  try {
    await updateCounter(id, {
      counterNo: validatedFields.data.counterNo,
    });
    revalidatePath('/admin/counters');
  } catch (error: any) {
    return {
      message: error.message || 'Failed to update counter.',
      success: false,
    };
  }

  redirect('/admin/counters');
}

export async function toggleCounterActiveAction(
  id: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> {
  try {
    await requireAdmin();
    await toggleCounterActive(id, isActive);
    revalidatePath('/admin/counters');
    return {
      success: true,
      message: `Counter successfully ${isActive ? 'activated' : 'deactivated'}.`,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Failed to toggle counter status.',
    };
  }
}

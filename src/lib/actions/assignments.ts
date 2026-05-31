'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireEmployee } from '@/services/auth';
import { assignCounter, releaseCounter } from '@/services/assignments';

const SelectionSchema = z.object({
  counterId: z.string().uuid('Invalid counter format'),
});

export type AssignmentActionState = {
  errors?: {
    counterId?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function assignCounterAction(
  _prevState: AssignmentActionState,
  formData: FormData
): Promise<AssignmentActionState> {
  const employee = await requireEmployee();
  const counterId = formData.get('counterId');

  const validatedFields = SelectionSchema.safeParse({ counterId });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  try {
    await assignCounter(employee.id, validatedFields.data.counterId);
    revalidatePath('/employee');
  } catch (error: any) {
    return {
      message: error.message || 'Failed to select counter.',
      success: false,
    };
  }

  redirect('/employee');
}

export async function releaseCounterAction(): Promise<void> {
  const employee = await requireEmployee();

  try {
    await releaseCounter(employee.id);
    revalidatePath('/employee');
  } catch (error) {
    console.error('Failed to release counter:', error);
  }

  redirect('/employee/select-counter');
}

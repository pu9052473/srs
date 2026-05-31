'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/services/auth';
import { createUser, updateUser, toggleUserActive } from '@/services/users';

const CreateUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  role: z.enum(['ADMIN', 'EMPLOYEE']),
});

const EditUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long'),
  email: z.string().email('Invalid email address'),
  role: z.enum(['ADMIN', 'EMPLOYEE']),
});

export type UserActionState = {
  errors?: {
    name?: string[];
    email?: string[];
    password?: string[];
    role?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function createUserAction(
  _prevState: UserActionState,
  formData: FormData
): Promise<UserActionState> {
  // Ensure session is admin
  await requireAdmin();

  const name = formData.get('name');
  const email = formData.get('email');
  const password = formData.get('password');
  const role = formData.get('role');

  const validatedFields = CreateUserSchema.safeParse({
    name,
    email,
    password,
    role,
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  try {
    await createUser(validatedFields.data);
    revalidatePath('/admin/users');
  } catch (error: any) {
    return {
      message: error.message || 'Failed to create user.',
      success: false,
    };
  }

  redirect('/admin/users');
}

export async function updateUserAction(
  id: string,
  _prevState: UserActionState,
  formData: FormData
): Promise<UserActionState> {
  await requireAdmin();

  const name = formData.get('name');
  const email = formData.get('email');
  const role = formData.get('role');

  const validatedFields = EditUserSchema.safeParse({ name, email, role });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  try {
    await updateUser(id, validatedFields.data);
    revalidatePath('/admin/users');
  } catch (error: any) {
    return {
      message: error.message || 'Failed to update user.',
      success: false,
    };
  }

  redirect('/admin/users');
}

export async function toggleUserActiveAction(
  id: string,
  isActive: boolean
): Promise<{ success: boolean; message: string }> {
  try {
    const admin = await requireAdmin();

    // Prevent admin from disabling themselves
    if (admin.id === id) {
      return {
        success: false,
        message: 'You cannot disable your own administrator account.',
      };
    }

    await toggleUserActive(id, isActive);
    revalidatePath('/admin/users');
    return {
      success: true,
      message: `User successfully ${isActive ? 'enabled' : 'disabled'}.`,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Failed to toggle user status.',
    };
  }
}

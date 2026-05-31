'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { authenticate, getCurrentUser } from '@/services/auth';
import { releaseCounter } from '@/services/assignments';
import { createSession, deleteSession } from './session';

const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type ActionState = {
  errors?: {
    email?: string[];
    password?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function loginAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = formData.get('email');
  const password = formData.get('password');

  const validatedFields = LoginSchema.safeParse({ email, password });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
      success: false,
    };
  }

  try {
    const sessionUser = await authenticate(
      validatedFields.data.email,
      validatedFields.data.password
    );

    if (!sessionUser) {
      return {
        message: 'Invalid email or password.',
        success: false,
      };
    }

    await createSession(sessionUser);

    if (sessionUser.role === 'ADMIN') {
      redirect('/admin/reports');
    } else {
      redirect('/employee');
    }
  } catch (error) {
    // If it's a redirect error thrown by Next.js, we must rethrow it
    if (error instanceof Error && error.message && error.message.includes('NEXT_REDIRECT')) {
      throw error;
    }
    console.error('Authentication error:', error);
    return {
      message: 'An unexpected error occurred during login. Please try again.',
      success: false,
    };
  }
}

export async function logoutAction(): Promise<void> {
  try {
    const user = await getCurrentUser();
    if (user && user.role === 'EMPLOYEE') {
      await releaseCounter(user.id);
    }
  } catch (error) {
    console.error('Failed to release counter during logout:', error);
  }
  await deleteSession();
  redirect('/login');
}

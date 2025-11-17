import bcrypt from 'bcryptjs';
import { supabase } from './supabase';

const SALT_ROUNDS = 10;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function authenticateUser(payrollNumber: string, password: string) {
  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('payroll_number', payrollNumber)
    .eq('is_active', true)
    .maybeSingle();

  if (error || !user) {
    return { user: null, error: 'Invalid credentials' };
  }

  const isValidPassword = await verifyPassword(password, user.password_hash);

  if (!isValidPassword) {
    return { user: null, error: 'Invalid credentials' };
  }

  return { user: { ...user, password_hash: undefined }, error: null };
}

export interface SessionUser {
  id: string;
  payroll_number: string;
  full_name: string;
  email: string;
  category: 'MID_MANAGEMENT' | 'ADMINISTRATION' | 'SALES_EXECUTIVE';
  role: 'STAFF' | 'POWER_USER';
  is_active: boolean;
}

import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser } from '@/lib/auth';
import { createSession } from '@/lib/session';
import { logAudit, AuditActions, EntityTypes } from '@/lib/audit';

export async function POST(request: NextRequest) {
  try {
    const { payrollNumber, password } = await request.json();

    if (!payrollNumber || !password) {
      return NextResponse.json(
        { error: 'Payroll number and password are required' },
        { status: 400 }
      );
    }

    const { user, error } = await authenticateUser(payrollNumber, password);

    if (error || !user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    await createSession(user);

    await logAudit(
      user,
      AuditActions.LOGIN,
      EntityTypes.USER,
      user.id,
      `User ${user.full_name} logged in`
    );

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'An error occurred during login' },
      { status: 500 }
    );
  }
}

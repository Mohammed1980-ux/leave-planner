import { NextResponse } from 'next/server';
import { getSession, destroySession } from '@/lib/session';
import { logAudit, AuditActions, EntityTypes } from '@/lib/audit';

export async function POST() {
  try {
    const user = await getSession();

    if (user) {
      await logAudit(
        user,
        AuditActions.LOGOUT,
        EntityTypes.USER,
        user.id,
        `User ${user.full_name} logged out`
      );
    }

    await destroySession();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'An error occurred during logout' },
      { status: 500 }
    );
  }
}

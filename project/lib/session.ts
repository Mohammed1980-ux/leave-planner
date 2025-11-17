import { cookies } from 'next/headers';
import { SessionUser } from './auth';

const SESSION_COOKIE_NAME = 'leave_planner_session';
const SESSION_DURATION = 15 * 60 * 1000;

export async function createSession(user: SessionUser): Promise<string> {
  const sessionData = {
    user,
    expiresAt: Date.now() + SESSION_DURATION,
  };

  const sessionString = Buffer.from(JSON.stringify(sessionData)).toString('base64');

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, sessionString, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_DURATION / 1000,
    path: '/',
  });

  return sessionString;
}

export async function getSession(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);

    if (!sessionCookie?.value) {
      return null;
    }

    const sessionData = JSON.parse(
      Buffer.from(sessionCookie.value, 'base64').toString('utf-8')
    );

    if (!sessionData.user || !sessionData.expiresAt) {
      return null;
    }

    if (Date.now() > sessionData.expiresAt) {
      await destroySession();
      return null;
    }

    await refreshSession(sessionData.user);

    return sessionData.user;
  } catch (error) {
    return null;
  }
}

export async function refreshSession(user: SessionUser): Promise<void> {
  const sessionData = {
    user,
    expiresAt: Date.now() + SESSION_DURATION,
  };

  const sessionString = Buffer.from(JSON.stringify(sessionData)).toString('base64');

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, sessionString, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_DURATION / 1000,
    path: '/',
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function requireAuth(): Promise<SessionUser> {
  const user = await getSession();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

export async function requirePowerUser(): Promise<SessionUser> {
  const user = await requireAuth();
  if (user.role !== 'POWER_USER') {
    throw new Error('Forbidden');
  }
  return user;
}

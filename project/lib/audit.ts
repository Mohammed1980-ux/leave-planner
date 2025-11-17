import { supabase } from './supabase';
import { SessionUser } from './auth';

export async function logAudit(
  actor: SessionUser,
  actionType: string,
  entityType: string,
  entityId: string,
  description: string,
  metadata?: Record<string, any>
) {
  try {
    await supabase.from('audit_logs').insert({
      actor_id: actor.id,
      action_type: actionType,
      entity_type: entityType,
      entity_id: entityId,
      description,
      metadata: metadata || null,
    });
  } catch (error) {
    console.error('Failed to log audit:', error);
  }
}

export const AuditActions = {
  USER_CREATED: 'USER_CREATED',
  USER_UPDATED: 'USER_UPDATED',
  USER_DELETED: 'USER_DELETED',
  PASSWORD_RESET: 'PASSWORD_RESET',
  LEAVE_REQUESTED: 'LEAVE_REQUESTED',
  LEAVE_APPROVED: 'LEAVE_APPROVED',
  LEAVE_REJECTED: 'LEAVE_REJECTED',
  LEAVE_CANCELLED: 'LEAVE_CANCELLED',
  BALANCE_ADJUSTED: 'BALANCE_ADJUSTED',
  BLOCKED_PERIOD_CREATED: 'BLOCKED_PERIOD_CREATED',
  BLOCKED_PERIOD_UPDATED: 'BLOCKED_PERIOD_UPDATED',
  BLOCKED_PERIOD_DELETED: 'BLOCKED_PERIOD_DELETED',
  SETTINGS_UPDATED: 'SETTINGS_UPDATED',
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
} as const;

export const EntityTypes = {
  USER: 'USER',
  LEAVE_REQUEST: 'LEAVE_REQUEST',
  LEAVE_BALANCE: 'LEAVE_BALANCE',
  BLOCKED_PERIOD: 'BLOCKED_PERIOD',
  SYSTEM_SETTINGS: 'SYSTEM_SETTINGS',
} as const;

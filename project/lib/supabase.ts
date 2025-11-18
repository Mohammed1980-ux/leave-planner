import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          payroll_number: string;
          full_name: string;
          email: string;
          category: 'MID_MANAGEMENT' | 'ADMINISTRATION' | 'SALES_EXECUTIVE';
          role: 'STAFF' | 'POWER_USER';
          password_hash: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['users']['Insert']>;
      };
      leave_balances: {
        Row: {
          id: string;
          user_id: string;
          year: number;
          total_allowance_days: number;
          used_days: number;
          remaining_days: number;
          last_adjusted_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['leave_balances']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['leave_balances']['Insert']>;
      };
      leave_requests: {
        Row: {
          id: string;
          user_id: string;
          start_date: string;
          end_date: string;
          total_days: number;
          working_days: number;
          status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
          approver_id: string | null;
          rejection_reason: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['leave_requests']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['leave_requests']['Insert']>;
      };
      blocked_periods: {
        Row: {
          id: string;
          name: string;
          start_date: string;
          end_date: string;
          applies_from_year: number | null;
          applies_to_year: number | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['blocked_periods']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['blocked_periods']['Insert']>;
      };
      system_settings: {
        Row: {
          id: number;
          active_year: number;
          weekend_day_1: number;
          weekend_day_2: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['system_settings']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['system_settings']['Insert']>;
      };
      audit_logs: {
        Row: {
          id: string;
          actor_id: string;
          action_type: string;
          entity_type: string;
          entity_id: string;
          description: string;
          metadata: Record<string, any> | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['audit_logs']['Row'], 'id' | 'created_at'>;
        Update: never;
      };
    };
  };
};

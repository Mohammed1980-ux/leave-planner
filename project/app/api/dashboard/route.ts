import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/session';
import { supabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth();

    // Get system settings to determine active year
    const { data: settings } = await supabase
      .from('system_settings')
      .select('active_year')
      .single();

    const activeYear = settings?.active_year || new Date().getFullYear();

    // Get user's leave balance for the active year
    const { data: balance } = await supabase
      .from('leave_balances')
      .select('*')
      .eq('user_id', user.id)
      .eq('year', activeYear)
      .maybeSingle();

    // Get recent leave requests (last 5)
    const { data: recentRequests } = await supabase
      .from('leave_requests')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5);

    // Get stats for current year
    const { data: yearRequests } = await supabase
      .from('leave_requests')
      .select('status, working_days')
      .eq('user_id', user.id)
      .gte('start_date', `${activeYear}-01-01`)
      .lte('start_date', `${activeYear}-12-31`);

    const stats = {
      approved: yearRequests?.filter(r => r.status === 'APPROVED').reduce((sum, r) => sum + r.working_days, 0) || 0,
      pending: yearRequests?.filter(r => r.status === 'PENDING').length || 0,
      rejected: yearRequests?.filter(r => r.status === 'REJECTED').length || 0,
    };

    return NextResponse.json({
      balance: balance || {
        total_allowance_days: 0,
        used_days: 0,
        remaining_days: 0,
      },
      recentRequests: recentRequests || [],
      stats,
      activeYear,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json(
      { error: 'Failed to load dashboard data' },
      { status: 500 }
    );
  }
}

'use client';

import { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, addMonths, subMonths } from 'date-fns';
import { formatHijriShort } from '@/lib/hijri';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LeaveRequest {
  id: string;
  start_date: string;
  end_date: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
  users?: {
    full_name: string;
    category: string;
  };
}

interface BlockedPeriod {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
}

interface LeaveCalendarProps {
  year: number;
  weekendDays: number[];
  leaveRequests: LeaveRequest[];
  blockedPeriods: BlockedPeriod[];
  onDayClick?: (date: Date) => void;
}

export function LeaveCalendar({
  year,
  weekendDays,
  leaveRequests,
  blockedPeriods,
  onDayClick,
}: LeaveCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(year, 0, 1));

  useEffect(() => {
    setCurrentMonth(new Date(year, 0, 1));
  }, [year]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const firstDayOfWeek = monthStart.getDay();
  const emptyDays = Array(firstDayOfWeek).fill(null);

  const isDateInRange = (date: Date, start: string, end: string) => {
    const d = format(date, 'yyyy-MM-dd');
    return d >= start && d <= end;
  };

  const getDayStatus = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');

    for (const period of blockedPeriods) {
      if (isDateInRange(date, period.start_date, period.end_date)) {
        return 'blocked';
      }
    }

    const approved = leaveRequests.find(
      (req) => req.status === 'APPROVED' && isDateInRange(date, req.start_date, req.end_date)
    );
    if (approved) return 'approved';

    const pending = leaveRequests.find(
      (req) => req.status === 'PENDING' && isDateInRange(date, req.start_date, req.end_date)
    );
    if (pending) return 'pending';

    return 'none';
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          disabled={currentMonth.getFullYear() < year}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h3 className="text-lg font-semibold text-[hsl(var(--royal-blue))]">
          {format(currentMonth, 'MMMM yyyy')}
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          disabled={currentMonth.getFullYear() > year}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
            {day}
          </div>
        ))}

        {emptyDays.map((_, idx) => (
          <div key={`empty-${idx}`} className="aspect-square" />
        ))}

        {daysInMonth.map((day) => {
          const isWeekend = weekendDays.includes(day.getDay());
          const status = getDayStatus(day);
          const isCurrentMonth = isSameMonth(day, currentMonth);

          return (
            <button
              key={day.toISOString()}
              onClick={() => onDayClick?.(day)}
              disabled={!isCurrentMonth}
              className={cn(
                'aspect-square p-2 text-sm rounded-md transition-colors relative',
                'hover:bg-muted',
                {
                  'bg-muted/50 text-muted-foreground': isWeekend,
                  'bg-[hsl(var(--primary))] text-white': status === 'approved',
                  'border-2 border-[hsl(var(--primary))]': status === 'pending',
                  'bg-destructive/20 text-destructive': status === 'blocked',
                  'opacity-50': !isCurrentMonth,
                }
              )}
            >
              <div className="font-medium">{format(day, 'd')}</div>
              <div className="text-[10px] opacity-75">{formatHijriShort(day)}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[hsl(var(--primary))] rounded"></div>
          <span>Approved</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-[hsl(var(--primary))] rounded"></div>
          <span>Pending</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-destructive/20 rounded"></div>
          <span>Blocked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-muted/50 rounded"></div>
          <span>Weekend</span>
        </div>
      </div>
    </div>
  );
}

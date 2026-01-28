export interface CountdownData {
  next_check_in_type: 'morning' | 'evening';
  next_check_in_time: string;
  hours_remaining: number;
  minutes_remaining: number;
  is_overdue: boolean;
}

export function getNextCheckInCountdown(): CountdownData {
  const now = new Date();
  const currentHour = now.getHours();
  
  let nextCheckInTime: Date;
  let nextCheckInType: 'morning' | 'evening';
  
  if (currentHour < 6) {
    nextCheckInTime = new Date(now);
    nextCheckInTime.setHours(6, 0, 0, 0);
    nextCheckInType = 'morning';
  } else if (currentHour < 18) {
    nextCheckInTime = new Date(now);
    nextCheckInTime.setHours(18, 0, 0, 0);
    nextCheckInType = 'evening';
  } else if (currentHour < 23) {
    nextCheckInTime = new Date(now);
    nextCheckInTime.setDate(now.getDate() + 1);
    nextCheckInTime.setHours(6, 0, 0, 0);
    nextCheckInType = 'morning';
  } else {
    nextCheckInTime = new Date(now);
    nextCheckInTime.setDate(now.getDate() + 1);
    nextCheckInTime.setHours(6, 0, 0, 0);
    nextCheckInType = 'morning';
  }
  
  const timeDiff = nextCheckInTime.getTime() - now.getTime();
  const hoursRemaining = Math.floor(timeDiff / (1000 * 60 * 60));
  const minutesRemaining = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
  
  return {
    next_check_in_type: nextCheckInType,
    next_check_in_time: nextCheckInTime.toISOString(),
    hours_remaining: Math.max(0, hoursRemaining),
    minutes_remaining: Math.max(0, minutesRemaining),
    is_overdue: timeDiff < 0,
  };
}

export function formatCountdownTime(hours: number, minutes: number): string {
  if (hours === 0) {
    return `${minutes}m`;
  } else if (minutes === 0) {
    return `${hours}h`;
  } else {
    return `${hours}h ${minutes}m`;
  }
}

export function getCheckInWindowStatus(): {
  current_window: 'morning' | 'evening' | 'none';
  window_ends_in: string;
  is_in_window: boolean;
} {
  const now = new Date();
  const currentHour = now.getHours();
  
  if (currentHour >= 6 && currentHour < 12) {
    const windowEnd = new Date(now);
    windowEnd.setHours(12, 0, 0, 0);
    const timeLeft = windowEnd.getTime() - now.getTime();
    const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));
    const minutesLeft = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    
    return {
      current_window: 'morning',
      window_ends_in: formatCountdownTime(hoursLeft, minutesLeft),
      is_in_window: true,
    };
  } else if (currentHour >= 18 && currentHour < 23) {
    const windowEnd = new Date(now);
    windowEnd.setHours(23, 0, 0, 0);
    const timeLeft = windowEnd.getTime() - now.getTime();
    const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));
    const minutesLeft = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    
    return {
      current_window: 'evening',
      window_ends_in: formatCountdownTime(hoursLeft, minutesLeft),
      is_in_window: true,
    };
  } else {
    return {
      current_window: 'none',
      window_ends_in: '',
      is_in_window: false,
    };
  }
}
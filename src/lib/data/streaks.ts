import { getCheckInStatus, getTodayDate } from "./check-ins";

export interface StreakData {
  current_streak: number;
  longest_streak: number;
  last_check_in_date: string;
  total_check_ins: number;
}

const mockStreakData: Record<string, StreakData> = {};

export async function getStreakData(userId: string): Promise<StreakData> {
  if (!mockStreakData[userId]) {
    mockStreakData[userId] = {
      current_streak: 0,
      longest_streak: 0,
      last_check_in_date: '',
      total_check_ins: 0,
    };
  }

  return mockStreakData[userId];
}

export async function updateStreakData(userId: string): Promise<StreakData> {
  const today = getTodayDate();
  const checkInStatus = await getCheckInStatus(userId, today);
  
  let streakData = await getStreakData(userId);
  
  const completedToday = checkInStatus.morning_completed || checkInStatus.evening_completed;
  
  if (completedToday && streakData.last_check_in_date !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (streakData.last_check_in_date === yesterdayStr) {
      streakData.current_streak += 1;
    } else if (streakData.last_check_in_date === '') {
      streakData.current_streak = 1;
    } else {
      streakData.current_streak = 1;
    }
    
    if (streakData.current_streak > streakData.longest_streak) {
      streakData.longest_streak = streakData.current_streak;
    }
    
    streakData.last_check_in_date = today;
    streakData.total_check_ins += 1;
    
    mockStreakData[userId] = streakData;
  }
  
  return streakData;
}

export function calculateStreakFromHistory(checkInDates: string[]): number {
  if (checkInDates.length === 0) return 0;
  
  const sortedDates = checkInDates.sort((a, b) => b.localeCompare(a));
  
  let streak = 0;
  const today = new Date();
  
  for (let i = 0; i < sortedDates.length; i++) {
    const checkDate = new Date(sortedDates[i]);
    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - i);
    
    if (checkDate.toDateString() === expectedDate.toDateString()) {
      streak++;
    } else {
      break; 
    }
  }
  
  return streak;
}
import { db } from "@/lib/db";
import { habitLogs, habits, notes } from "@/lib/schema";
import { eq, desc, and, gte } from "drizzle-orm";
import { formatDate } from "@/lib/utils";

export async function getHabitStats(habitId: string) {
  const allLogs = await db.query.habitLogs.findMany({
    where: eq(habitLogs.habitId, habitId),
    orderBy: [desc(habitLogs.date)],
  });

  const habit = await db.query.habits.findFirst({
    where: eq(habits.id, habitId),
  });

  if (!habit) return null;

  // Calculate Streak
  let currentStreak = 0;
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const logDates = new Set(allLogs.map(l => l.date));
  
  let checkDate = today;
  // If not completed today, check if completed yesterday to continue streak
  if (!logDates.has(formatDate(today))) {
    checkDate = yesterday;
  }

  while (logDates.has(formatDate(checkDate))) {
    currentStreak++;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  // Last 30 days history with notes
  const history = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = formatDate(d);
    const log = allLogs.find(l => l.date === dateStr);
    return {
      date: dateStr,
      displayDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      completed: !!log,
    };
  });

  const habitNotes = await db.query.notes.findMany({
    where: eq(notes.habitId, habitId),
    orderBy: [desc(notes.createdAt)],
  });

  return {
    habit,
    currentStreak,
    totalCompletions: allLogs.length,
    last7Days: history.slice(0, 7).reverse().map(h => ({
      day: h.dayName,
      completed: h.completed ? 1 : 0,
      date: h.date
    })),
    history,
    notes: habitNotes,
  };
}

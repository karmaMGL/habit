import { db } from "@/lib/db";
import { habitLogs, habits, userStats, notes } from "@/lib/schema";
import { eq, and } from "drizzle-orm";
import { formatDate } from "@/lib/utils";

export async function getDashboardData() {
  const today = formatDate(new Date());

  // 1. Get all habits
  const allHabits = await db.query.habits.findMany();

  // 2. Get today's logs
  const todayLogs = await db.query.habitLogs.findMany({
    where: eq(habitLogs.date, today),
  });

  // 3. Get today's notes
  const todayNotes = await db.query.notes.findMany({
    where: eq(notes.date, today),
  });

  // 4. Get user stats
  const stats = await db.query.userStats.findFirst({
    where: eq(userStats.id, 1),
  });

  const completedIds = new Set(todayLogs.map(log => log.habitId));
  
  const habitsWithStatus = allHabits.map(habit => ({
    ...habit,
    isCompleted: completedIds.has(habit.id),
  }));

  return {
    habits: habitsWithStatus,
    notes: todayNotes,
    totalPoints: stats?.totalPoints || 0,
    completionCount: todayLogs.length,
    totalCount: allHabits.length,
  };
}

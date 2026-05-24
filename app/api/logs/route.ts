import { db } from "@/lib/db";
import { habitLogs, userStats } from "@/lib/schema";
import { NextResponse } from "next/server";
import { eq, sql, and } from "drizzle-orm";
import { formatDate } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const { habitId, date: targetDate } = await req.json();
    const today = formatDate(new Date());
    const date = targetDate || today;

    // Check if log already exists for this date
    const existing = await db.query.habitLogs.findFirst({
      where: and(eq(habitLogs.habitId, habitId), eq(habitLogs.date, date)),
    });

    if (existing) {
      // Toggle off: Delete log and decrement points
      await db.delete(habitLogs).where(eq(habitLogs.id, existing.id));
      await db.update(userStats)
        .set({ 
          totalPoints: sql`GREATEST(0, ${userStats.totalPoints} - 1)`,
          updatedAt: new Date()
        })
        .where(eq(userStats.id, 1));
      
      return NextResponse.json({ success: true, removed: true });
    }

    // Toggle on: Create log and increment points
    await db.insert(habitLogs).values({
      habitId,
      date,
    });

    const stats = await db.query.userStats.findFirst({
      where: eq(userStats.id, 1),
    });

    if (!stats) {
      await db.insert(userStats).values({ id: 1, totalPoints: 1 });
    } else {
      await db.update(userStats)
        .set({ 
          totalPoints: sql`${userStats.totalPoints} + 1`,
          updatedAt: new Date()
        })
        .where(eq(userStats.id, 1));
    }

    return NextResponse.json({ success: true, added: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to log habit check-in" }, { status: 500 });
  }
}

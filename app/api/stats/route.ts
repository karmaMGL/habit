import { db } from "@/lib/db";
import { habitLogs, userStats, habits } from "@/lib/schema";
import { NextResponse } from "next/server";
import { eq, count } from "drizzle-orm";

export async function GET() {
  try {
    const stats = await db.query.userStats.findFirst({
      where: eq(userStats.id, 1),
    });

    const totalHabits = await db.select({ value: count() }).from(habits);
    const totalLogs = await db.select({ value: count() }).from(habitLogs);

    return NextResponse.json({
      totalPoints: stats?.totalPoints || 0,
      habitsCount: totalHabits[0].value,
      logsCount: totalLogs[0].value,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}

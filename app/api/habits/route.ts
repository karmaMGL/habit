import { db } from "@/lib/db";
import { habits } from "@/lib/schema";
import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const allHabits = await db.query.habits.findMany({
      orderBy: [desc(habits.createdAt)],
    });
    return NextResponse.json(allHabits);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch habits" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newHabit = await db.insert(habits).values({
      name: body.name,
      emoji: body.emoji,
      color: body.color,
      categoryId: body.categoryId,
      reminderTime: body.reminderTime,
    }).returning();
    
    return NextResponse.json(newHabit[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create habit" }, { status: 500 });
  }
}

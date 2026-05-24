import { db } from "@/lib/db";
import { habits } from "@/lib/schema";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const habit = await db.query.habits.findFirst({
      where: eq(habits.id, id),
    });
    if (!habit) return NextResponse.json({ error: "Habit not found" }, { status: 404 });
    return NextResponse.json(habit);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch habit" }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updatedHabit = await db.update(habits)
      .set({
        name: body.name,
        emoji: body.emoji,
        color: body.color,
        categoryId: body.categoryId,
        reminderTime: body.reminderTime,
      })
      .where(eq(habits.id, id))
      .returning();
    
    return NextResponse.json(updatedHabit[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update habit" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await db.delete(habits).where(eq(habits.id, id));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete habit" }, { status: 500 });
  }
}

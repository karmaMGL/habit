import { db } from "@/lib/db";
import { notes } from "@/lib/schema";
import { NextResponse } from "next/server";
import { eq, ilike, desc, and } from "drizzle-orm";
import { formatDate } from "@/lib/utils";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const habitId = searchParams.get("habitId");
    const query = searchParams.get("q");

    if (habitId) {
      const habitNotes = await db.query.notes.findMany({
        where: eq(notes.habitId, habitId),
        orderBy: [desc(notes.date)],
      });
      return NextResponse.json(habitNotes);
    }

    if (query) {
      const searchResults = await db.query.notes.findMany({
        where: ilike(notes.content, `%${query}%`),
        orderBy: [desc(notes.date)],
      });
      return NextResponse.json(searchResults);
    }

    const allNotes = await db.query.notes.findMany({
      orderBy: [desc(notes.date)],
    });
    return NextResponse.json(allNotes);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const habitId = body.habitId;
    const content = body.content;
    const date = body.date || formatDate(new Date());

    // Check if a note already exists for this day
    const existing = await db.query.notes.findFirst({
      where: and(eq(notes.habitId, habitId), eq(notes.date, date)),
    });

    if (existing) {
      const updated = await db.update(notes)
        .set({ content, updatedAt: new Date() })
        .where(eq(notes.id, existing.id))
        .returning();
      return NextResponse.json(updated[0]);
    }

    const newNote = await db.insert(notes).values({
      habitId,
      date,
      content,
    }).returning();
    
    return NextResponse.json(newNote[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create note" }, { status: 500 });
  }
}

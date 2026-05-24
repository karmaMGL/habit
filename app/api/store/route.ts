import { db } from "@/lib/db";
import { storeItems } from "@/lib/schema";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const items = await db.query.storeItems.findMany({
      where: eq(storeItems.active, true),
    });
    return NextResponse.json(items);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch store items" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newItem = await db.insert(storeItems).values({
      name: body.name,
      description: body.description,
      emoji: body.emoji,
      cost: body.cost,
      quantity: body.quantity,
    }).returning();
    
    return NextResponse.json(newItem[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create store item" }, { status: 500 });
  }
}

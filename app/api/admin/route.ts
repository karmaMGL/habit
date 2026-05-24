import { db } from "@/lib/db";
import { habitLogs, userStats } from "@/lib/schema";
import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const { action, pin } = await req.json();

    if (pin !== process.env.ADMIN_PIN) {
      return NextResponse.json({ error: "Invalid PIN" }, { status: 401 });
    }

    if (action === "reset_logs") {
      await db.delete(habitLogs);
      await db.update(userStats).set({ totalPoints: 0, updatedAt: new Date() });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Admin action failed" }, { status: 500 });
  }
}

import { db } from "@/lib/db";
import { redemptions, userStats, storeItems } from "@/lib/schema";
import { NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const { storeItemId } = await req.json();

    // 1. Get store item and user stats
    const item = await db.query.storeItems.findFirst({
      where: eq(storeItems.id, storeItemId),
    });

    const stats = await db.query.userStats.findFirst({
      where: eq(userStats.id, 1),
    });

    if (!item || !stats) {
      return NextResponse.json({ error: "Item or user stats not found" }, { status: 404 });
    }

    if (stats.totalPoints < item.cost) {
      return NextResponse.json({ error: "Insufficient points" }, { status: 400 });
    }

    // 2. Perform redemption in transaction
    await db.transaction(async (tx) => {
      // Deduct points
      await tx.update(userStats)
        .set({ totalPoints: sql`${userStats.totalPoints} - ${item.cost}` })
        .where(eq(userStats.id, 1));

      // Record redemption
      await tx.insert(redemptions).values({
        storeItemId,
        pointsSpent: item.cost,
      });

      // Update quantity if not unlimited
      if (item.quantity !== null) {
        await tx.update(storeItems)
          .set({ quantity: sql`${storeItems.quantity} - 1` })
          .where(eq(storeItems.id, storeItemId));
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Redemption failed" }, { status: 500 });
  }
}

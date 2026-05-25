import { db } from "@/lib/db";
import { storeItems, userStats, redemptions } from "@/lib/schema";
import { eq, sql } from "drizzle-orm";
import { StoreItem } from "@/components/StoreItem";
import { AnimatedList } from "@/components/ui/AnimatedList";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export default async function StorePage() {
  const items = await db.query.storeItems.findMany({
    where: eq(storeItems.active, true),
  });

  const stats = await db.query.userStats.findFirst({
    where: eq(userStats.id, 1),
  });

  const userPoints = stats?.totalPoints || 0;

  async function handleRedeem(storeItemId: string) {
    "use server";
    const item = await db.query.storeItems.findFirst({
      where: eq(storeItems.id, storeItemId),
    });

    const stats = await db.query.userStats.findFirst({
      where: eq(userStats.id, 1),
    });

    if (!item || !stats || stats.totalPoints < item.cost) {
      return;
    }

    await db.transaction(async (tx) => {
      await tx.update(userStats)
        .set({ totalPoints: sql`${userStats.totalPoints} - ${item.cost}` })
        .where(eq(userStats.id, 1));

      await tx.insert(redemptions).values({
        storeItemId,
        pointsSpent: item.cost,
      });

      if (item.quantity !== null) {
        await tx.update(storeItems)
          .set({ quantity: sql`${storeItems.quantity} - 1` })
          .where(eq(storeItems.id, storeItemId));
      }
    });

    revalidatePath("/store");
    revalidatePath("/");
  }

  return (
    <div className="space-y-8 pb-12">
      <header className="flex items-end justify-between">
        <div>
          <p className="text-sage font-medium mb-1">Rewards</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            The Store.
          </h1>
        </div>
        <div className="bg-sand dark:bg-zinc-800 px-4 py-2 rounded-full border border-forest/5 dark:border-sand/5">
          <span className="text-foreground/40 text-xs uppercase tracking-widest font-bold block">Balance</span>
          <span className="font-bold text-foreground text-lg">{userPoints} pts</span>
        </div>
      </header>

      <section>
        {items.length > 0 ? (
          <AnimatedList className="grid grid-cols-2 gap-4">
            {items.map((item) => (
              <StoreItem
                key={item.id}
                id={item.id}
                name={item.name}
                description={item.description}
                emoji={item.emoji}
                cost={item.cost}
                userPoints={userPoints}
                onRedeem={handleRedeem}
              />
            ))}
          </AnimatedList>
        ) : (
          <div className="text-center py-20 bg-white/50 dark:bg-zinc-900/50 rounded-tactile border-2 border-dashed border-forest/5">
            <p className="text-foreground/30 font-medium">
              The store is currently empty.
            </p>
          </div>
        )}
      </section>

      <footer className="bg-sage/5 p-6 rounded-tactile border border-sage/10 text-center">
        <p className="text-sm text-foreground/60 italic">
          &quot;The reward for a work well done is the opportunity to do more.&quot;
        </p>
      </footer>
    </div>
  );
}

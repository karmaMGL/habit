import { db } from "@/lib/db";
import { habits } from "@/lib/schema";
import { desc } from "drizzle-orm";
import { TactileCard } from "@/components/ui/TactileCard";
import { AnimatedList } from "@/components/ui/AnimatedList";
import Link from "next/link";
import { Plus, ChevronRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HabitsPage() {
  const allHabits = await db.query.habits.findMany({
    orderBy: [desc(habits.createdAt)],
  });

  return (
    <div className="space-y-8 pb-12">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sage font-medium mb-1">Your Journey</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            All Habits.
          </h1>
        </div>
        <Link href="/habits/new">
          <div className="w-12 h-12 rounded-full bg-foreground text-background dark:bg-sand dark:text-forest flex items-center justify-center shadow-lg active:scale-95 transition-transform cursor-pointer">
            <Plus size={24} />
          </div>
        </Link>
      </header>

      <section>
        {allHabits.length > 0 ? (
          <AnimatedList>
            {allHabits.map((habit) => (
              <Link key={habit.id} href={`/habits/${habit.id}`}>
                <TactileCard className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner"
                      style={{ backgroundColor: `${habit.color}20` }}
                    >
                      {habit.emoji}
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-lg leading-tight">
                        {habit.name}
                      </h3>
                      <p className="text-xs text-foreground/40 font-medium uppercase tracking-widest mt-0.5">
                        View Details
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="text-foreground/20" size={20} />
                </TactileCard>
              </Link>
            ))}
          </AnimatedList>
        ) : (
          <div className="text-center py-20 bg-white/50 dark:bg-zinc-900/50 rounded-tactile border-2 border-dashed border-forest/5">
            <p className="text-foreground/30 font-medium">
              Start your flow by adding a new habit.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

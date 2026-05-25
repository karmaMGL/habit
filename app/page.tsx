import { getDashboardData } from "@/lib/actions";
import { HabitCard } from "@/components/HabitCard";
import { ProgressRing } from "@/components/ProgressRing";
import { AnimatedList } from "@/components/ui/AnimatedList";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { habitLogs, userStats } from "@/lib/schema";
import { eq, sql, and } from "drizzle-orm";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getDashboardData();

  async function handleCheckIn(habitId: string) {
    "use server";
    const today = formatDate(new Date());

    const existing = await db.query.habitLogs.findFirst({
      where: and(eq(habitLogs.habitId, habitId), eq(habitLogs.date, today)),
    });

    if (existing) {
      await db.delete(habitLogs).where(eq(habitLogs.id, existing.id));
      await db.update(userStats)
        .set({
          totalPoints: sql`GREATEST(0, ${userStats.totalPoints} - 1)`,
          updatedAt: new Date()
        })
        .where(eq(userStats.id, 1));
    } else {
      await db.insert(habitLogs).values({ habitId, date: today });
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
    }

    revalidatePath("/");
  }

  return (
    <div className="space-y-10 pb-12">
      {/* Header Section */}
      <header className="flex items-end justify-between">
        <div>
          <p className="text-sage font-medium mb-1">Welcome back</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Keep the flow.
          </h1>
        </div>
        <div className="bg-terracotta/10 px-4 py-2 rounded-full flex items-center gap-2 border border-terracotta/20">
          <span className="text-terracotta text-lg">🔥</span>
          <span className="font-bold text-terracotta">{data.totalPoints}</span>
        </div>
      </header>

      {/* Progress Section */}
      <section className="flex flex-col items-center justify-center py-6">
        <ProgressRing current={data.completionCount} total={data.totalCount} />
        <p className="mt-6 text-center text-foreground/60 max-w-[240px]">
          {data.totalCount === 0
            ? "No habits set for today. Start by adding one!"
            : data.completionCount === data.totalCount
              ? "Incredible! You've completed everything for today."
              : `You have ${data.totalCount - data.completionCount} habits left to complete today.`
          }
        </p>
      </section>

      {/* Today's Reflections */}
      <section className="space-y-4">
        <details className="group">
          <summary className="text-xl font-semibold text-foreground px-1 cursor-pointer flex items-center justify-between">
            Today&apos;s Notes
            <span className="text-sm font-normal text-foreground/40">▼</span>
          </summary>
          {data.notes.length > 0 ? (
            <div className="grid gap-3 pt-4">
              {data.notes.map((note) => (
                <div key={note.id} className="bg-sand/50 dark:bg-zinc-800/50 p-4 rounded-2xl border border-forest/5">
                  <p className="text-xs font-bold text-foreground/40 uppercase mb-1">
                    {data.habits.find(h => h.id === note.habitId)?.name || 'Habit'}
                  </p>
                  <p className="text-foreground">{note.content}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 border-2 border-dashed border-forest/10 rounded-tactile mt-4">
              <p className="text-foreground/40">No reflections for today yet.</p>
            </div>
          )}
        </details>
      </section>

      {/* Habit List */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground px-1">
          Today&apos;s Habits
        </h2>
        {data.habits.length > 0 ? (
          <AnimatedList>
            {data.habits
              .sort((a, b) => {
                if (a.isCompleted !== b.isCompleted) return a.isCompleted ? 1 : -1;
                if (a.reminderTime && b.reminderTime) return a.reminderTime.localeCompare(b.reminderTime);
                return 0;
              })
              .map((habit) => (
                <HabitCard
                  key={habit.id}
                  id={habit.id}
                  name={habit.name}
                  emoji={habit.emoji}
                  color={habit.color}
                  reminderTime={habit.reminderTime}
                  isCompleted={habit.isCompleted}
                  onCheckIn={handleCheckIn}
                />
              ))}
          </AnimatedList>
        ) : (
          <div className="text-center py-12 border-2 border-dashed border-forest/10 rounded-tactile">
            <p className="text-foreground/40">No habits yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}

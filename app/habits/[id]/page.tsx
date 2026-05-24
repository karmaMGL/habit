import { getHabitStats } from "@/lib/stats";
import { notFound } from "next/navigation";
import { TactileCard } from "@/components/ui/TactileCard";
import { DateTracker } from "@/components/DateTracker";
import { ChevronLeft, Flame, Award } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HabitDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const stats = await getHabitStats(id);

  if (!stats) notFound();

  const { habit, currentStreak, totalCompletions, history, notes } = stats;

  return (
    <div className="space-y-8 pb-12">
      <header className="flex items-center gap-4">
        <Link
          href="/habits"
          className="w-10 h-10 rounded-full bg-forest/5 dark:bg-sand/5 flex items-center justify-center text-forest dark:text-sand"
        >
          <ChevronLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Habit Details</h1>
      </header>

      <TactileCard className="relative overflow-hidden">
        <div className="flex items-center gap-4 mb-6 relative z-10">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-inner"
            style={{ backgroundColor: `${habit.color}20` }}
          >
            {habit.emoji}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{habit.name}</h2>
            <p className="text-foreground/40 font-medium">Daily commitment</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 relative z-10">
          <div className="bg-sand dark:bg-zinc-800/50 p-4 rounded-2xl border border-forest/5">
            <div className="flex items-center gap-2 text-terracotta mb-1">
              <Flame size={18} />
              <span className="text-xs uppercase tracking-widest font-bold">Streak</span>
            </div>
            <p className="text-2xl font-black text-foreground">{currentStreak} Days</p>
          </div>
          <div className="bg-sand dark:bg-zinc-800/50 p-4 rounded-2xl border border-forest/5">
            <div className="flex items-center gap-2 text-sage mb-1">
              <Award size={18} />
              <span className="text-xs uppercase tracking-widest font-bold">Total</span>
            </div>
            <p className="text-2xl font-black text-foreground">{totalCompletions}</p>
          </div>
        </div>

        <div
          className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full opacity-[0.05]"
          style={{ backgroundColor: habit.color }}
        />
      </TactileCard>

      <DateTracker habitId={habit.id} history={history} notes={notes} />
    </div>
  );
}

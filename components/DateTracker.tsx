"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { TactileCard } from "./ui/TactileCard";
import { motion } from "framer-motion";

interface DayRecord {
  date: string;
  completed: boolean;
  dayName?: string;
}

interface NoteRecord {
  date: string;
  content: string;
}

interface DateTrackerProps {
  habitId: string;
  history: DayRecord[];
  notes: NoteRecord[];
}

function NoteEditor({
  selectedDate,
  initialContent,
  onSave,
}: {
  selectedDate: string;
  initialContent: string;
  onSave: (content: string) => Promise<void>;
}) {
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);

  async function handleSaveNote(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      await onSave(content);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSaveNote} className="relative">
      <textarea
        placeholder={`Reflections for ${new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}...`}
        className="w-full bg-sand/50 dark:bg-zinc-800/50 border border-forest/10 dark:border-sand/10 rounded-2xl px-4 py-4 pr-12 text-foreground focus:outline-none focus:ring-2 focus:ring-sage/50 transition-all resize-none min-h-[120px] placeholder:text-foreground/20"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <motion.button
        type="submit"
        disabled={saving || (content === initialContent)}
        whileTap={{ scale: 0.85 }}
        className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-foreground text-background dark:bg-sand dark:text-forest flex items-center justify-center shadow-lg disabled:opacity-0 transition-all overflow-hidden"
      >
        <Send size={18} />
      </motion.button>
    </form>
  );
}

export function DateTracker({ habitId, history, notes }: DateTrackerProps) {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(history[0]?.date || "");
  const [loading, setLoading] = useState(false);

  const existingNote = notes.find(n => n.date === selectedDate);
  const isCompleted = history.find(h => h.date === selectedDate)?.completed;

  async function handleToggle() {
    if (loading || !selectedDate) return;
    setLoading(true);
    try {
      await fetch("/api/logs", {
        method: "POST",
        body: JSON.stringify({ habitId, date: selectedDate }),
        headers: { "Content-Type": "application/json" },
      });
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveNote(content: string) {
    await fetch("/api/notes", {
      method: "POST",
      body: JSON.stringify({ habitId, content, date: selectedDate }),
      headers: { "Content-Type": "application/json" },
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <TactileCard>
        <div className="grid grid-cols-7 gap-2">
          {history.slice(0, 28).reverse().map((day, i) => (
            <motion.button
              key={day.date}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.02, duration: 0.2 }}
              onClick={() => setSelectedDate(day.date)}
              whileHover={{ scale: 1.1, zIndex: 10 }}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "aspect-square rounded-lg flex flex-col items-center justify-center text-[10px] font-bold transition-all border-2",
                selectedDate === day.date
                  ? "border-terracotta scale-105 z-10 shadow-md"
                  : "border-transparent",
                day.completed
                  ? "bg-sage text-white"
                  : "bg-forest/5 dark:bg-sand/5 text-foreground/30"
              )}
            >
              <span className="opacity-50 text-[8px] uppercase">{day.dayName?.charAt(0) || ''}</span>
              {new Date(day.date).getDate()}
            </motion.button>
          ))}
        </div>
      </TactileCard>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-bold text-foreground uppercase tracking-widest text-xs">
            {selectedDate ? new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) : ''}
          </h3>
          <motion.button
            onClick={handleToggle}
            disabled={loading || !selectedDate}
            whileTap={{ scale: 0.9 }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all",
              isCompleted
                ? "bg-sage text-white shadow-md"
                : "bg-forest/10 dark:bg-sand/10 text-foreground/60"
            )}
          >
            {isCompleted ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            {isCompleted ? "Completed" : "Mark Done"}
          </motion.button>
        </div>

        {selectedDate && (
          <NoteEditor
            key={selectedDate}
            selectedDate={selectedDate}
            initialContent={existingNote?.content || ""}
            onSave={handleSaveNote}
          />
        )}
      </div>
    </div>
  );
}

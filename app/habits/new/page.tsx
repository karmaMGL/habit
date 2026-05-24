"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Save } from "lucide-react";
import Link from "next/link";
import { TactileCard } from "@/components/ui/TactileCard";
import { motion } from "framer-motion";

const COLORS = [
  { name: "Sage", value: "#8BA888" },
  { name: "Forest", value: "#2D4739" },
  { name: "Terracotta", value: "#D17B58" },
  { name: "Sand", value: "#DEDAC7" },
  { name: "Clay", value: "#A67B5B" },
  { name: "Sky", value: "#7DA0B1" },
];

const SUGGESTED_EMOJIS = ["🌱", "💧", "🧘", "📖", "🏃", "🍎", "☀️", "🌙", "🎨", "✍️", "🚶", "🛌"];

export default function NewHabitPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    emoji: "🌱",
    color: "#8BA888",
    reminderTime: "08:00",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/habits", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        router.push("/habits");
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 pb-12">
      <header className="flex items-center gap-4">
        <Link
          href="/habits"
          className="w-10 h-10 rounded-full bg-forest/5 dark:bg-sand/5 flex items-center justify-center text-forest dark:text-sand"
        >
          <ChevronLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-foreground">New Habit</h1>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <TactileCard className="space-y-6">
          <div className="space-y-2">
            <label className="tactile-label">
              Habit Name
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Morning Meditation"
              className="tactile-input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="tactile-label">
              Choose Emoji
            </label>
            <div className="space-y-4">
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Paste any emoji..."
                  className="flex-1 tactile-input"
                  value={formData.emoji}
                  onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
                />
                <motion.div
                  key={formData.emoji}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-10 h-10 rounded-xl bg-sage/20 flex items-center justify-center text-xl shadow-inner"
                >
                  {formData.emoji || "❓"}
                </motion.div>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {SUGGESTED_EMOJIS.map((emoji) => (
                  <motion.button
                    key={emoji}
                    type="button"
                    onClick={() => setFormData({ ...formData, emoji })}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`h-12 rounded-xl flex items-center justify-center text-xl transition-all ${formData.emoji === emoji
                      ? "bg-sage text-white scale-110 shadow-md"
                      : "bg-sand dark:bg-zinc-800/50 hover:bg-sage/10 text-foreground"
                      }`}
                  >
                    {emoji}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="tactile-label">
              Theme Color
            </label>
            <div className="grid grid-cols-6 gap-2">
              {COLORS.map((color) => (
                <motion.button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: color.value })}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className={`h-10 rounded-xl transition-all border-2 ${formData.color === color.value
                    ? "border-foreground scale-110 shadow-md"
                    : "border-transparent"
                    }`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="tactile-label">
              Daily Reminder
            </label>
            <input
              type="time"
              className="tactile-input"
              value={formData.reminderTime}
              onChange={(e) => setFormData({ ...formData, reminderTime: e.target.value })}
            />
          </div>
        </TactileCard>

        <motion.button
          disabled={loading}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full tactile-button bg-foreground text-background dark:bg-sand dark:text-forest flex items-center justify-center gap-2 py-4 text-lg font-bold shadow-xl disabled:opacity-50 transition-all"
        >
          <Save size={20} />
          {loading ? "Creating..." : "Save Habit"}
        </motion.button>
      </form>
    </div>
  );
}

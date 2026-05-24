"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { motion } from "framer-motion";

interface NoteFormProps {
  habitId: string;
}

export function NoteForm({ habitId }: NoteFormProps) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        body: JSON.stringify({ habitId, content }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        setContent("");
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <textarea
        placeholder="How did it go today?"
        className="w-full bg-sand/50 dark:bg-zinc-800/50 border border-forest/10 dark:border-sand/10 rounded-2xl px-4 py-4 pr-12 text-foreground focus:outline-none focus:ring-2 focus:ring-sage/50 transition-all resize-none min-h-[100px] placeholder:text-foreground/20"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <motion.button
        type="submit"
        disabled={loading || !content.trim()}
        whileTap={{ scale: 0.85 }}
        className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-foreground text-background dark:bg-sand dark:text-forest flex items-center justify-center shadow-lg disabled:opacity-30 transition-all"
      >
        <Send size={16} />
      </motion.button>
    </form>
  );
}

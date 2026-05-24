"use client";

import { useState, useEffect } from "react";
import { TactileCard } from "@/components/ui/TactileCard";
import { Search, Notebook, Calendar as CalendarIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NotesPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{ id: string; content: string; createdAt: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const searchNotes = async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(`/api/notes?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(searchNotes, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="space-y-8 pb-12">
      <header>
        <p className="text-sage font-medium mb-1">Reflections</p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Your Notes.
        </h1>
      </header>

      <section className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-foreground/20">
          <Search size={20} />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search through your journals..."
          className="w-full bg-white dark:bg-zinc-900 border-none rounded-tactile py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-sage transition-all text-foreground placeholder:text-foreground/20"
        />
      </section>

      <section className="space-y-4">
        {loading ? (
          <div className="flex justify-center py-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-4 border-sage/20 border-t-sage rounded-full"
            />
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {results.length > 0 ? (
              results.map((note, index) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05, duration: 0.2 }}
                >
                  <TactileCard className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-foreground/40">
                      <div className="flex items-center gap-2">
                        <CalendarIcon size={14} />
                        {new Date(note.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <Notebook size={14} />
                        Reflection
                      </div>
                    </div>
                    <p className="text-foreground leading-relaxed">
                      {note.content}
                    </p>
                  </TactileCard>
                </motion.div>
              ))
            ) : query.length >= 2 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 text-foreground/30 italic"
              >
                No reflections found for &quot;{query}&quot;
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20 bg-forest/5 dark:bg-sand/5 rounded-tactile border border-dashed border-forest/10"
              >
                <Notebook size={48} className="mx-auto mb-4 text-foreground/10" />
                <p className="text-foreground/40 font-medium">
                  Type to search your daily habit reflections.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </section>
    </div>
  );
}

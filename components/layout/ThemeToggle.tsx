"use client";

import { useTheme } from "@/lib/theme";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.85 }}
      className="fixed top-6 right-4 z-50 w-10 h-10 rounded-full bg-card border border-forest/10 dark:border-white/10 flex items-center justify-center shadow-md backdrop-blur-sm"
      style={{ right: "calc(50% - 256px + 16px)" }}
    >
      <motion.div
        key={isDark ? "moon" : "sun"}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {isDark ? <Moon size={16} className="text-sand" /> : <Sun size={16} className="text-forest" />}
      </motion.div>
    </motion.button>
  );
}

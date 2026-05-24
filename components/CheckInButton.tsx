"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useCallback } from "react";

interface CheckInButtonProps {
  isCompleted: boolean;
  onCheckIn: () => Promise<void>;
  color?: string;
}

function createParticles(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 360;
    const dist = 30 + Math.random() * 30;
    return {
      id: i,
      x: Math.cos((angle * Math.PI) / 180) * dist,
      y: Math.sin((angle * Math.PI) / 180) * dist,
      size: 3 + Math.random() * 4,
    };
  });
}

export function CheckInButton({ isCompleted, onCheckIn, color = "#8BA888" }: CheckInButtonProps) {
  const [loading, setLoading] = useState(false);
  const [burst, setBurst] = useState(false);
  const [particles, setParticles] = useState(createParticles(10));

  const handlePress = useCallback(async () => {
    if (isCompleted || loading) return;
    setLoading(true);
    setParticles(createParticles(10));
    setBurst(true);
    setTimeout(() => setBurst(false), 600);
    try {
      await onCheckIn();
    } catch (error) {
      console.error(error);
      setBurst(false);
    } finally {
      setLoading(false);
    }
  }, [isCompleted, loading, onCheckIn]);

  return (
    <motion.button
      onClick={handlePress}
      whileTap={{ scale: 0.85, opacity: 0.7 }}
      className={cn(
        "relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500 overflow-hidden",
        isCompleted
          ? "bg-sage border-sage text-white"
          : "bg-transparent border-forest/10 text-forest/20 hover:border-forest/30 dark:border-sand/10 dark:text-sand/20 dark:hover:border-sand/30"
      )}
      style={{
        backgroundColor: isCompleted ? color : undefined,
        borderColor: isCompleted ? color : undefined,
      }}
    >
      {/* Particle burst */}
      <AnimatePresence>
        {burst && !isCompleted && particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: p.x, y: p.y, opacity: 0, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: p.id * 0.02 }}
            className="absolute rounded-full"
            style={{ width: p.size, height: p.size, backgroundColor: color }}
          />
        ))}
      </AnimatePresence>

      {/* Ring wave */}
      <AnimatePresence>
        {burst && !isCompleted && (
          <motion.span
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: color }}
          />
        )}
      </AnimatePresence>

      {isCompleted ? (
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <Check size={24} strokeWidth={3} />
        </motion.div>
      ) : (
        <div className="w-4 h-4 rounded-full border-2 border-current" />
      )}
    </motion.button>
  );
}

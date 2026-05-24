"use client";

import { TactileCard } from "./ui/TactileCard";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface StoreItemProps {
  id: string;
  name: string;
  description: string | null;
  emoji: string;
  cost: number;
  userPoints: number;
  onRedeem: (id: string) => Promise<void>;
}

export function StoreItem({ id, name, description, emoji, cost, userPoints, onRedeem }: StoreItemProps) {
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const canAfford = userPoints >= cost;

  const handleRedeem = async () => {
    if (!canAfford) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setLoading(true);
    try {
      await onRedeem(id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        ...(shake ? { x: [-10, 10, -10, 10, 0] } : {}),
      }}
      transition={{ duration: shake ? 0.4 : 0.3 }}
    >
      <TactileCard className="flex flex-col h-full gap-4 relative overflow-hidden group">
        <div className="flex items-start justify-between">
          <motion.div
            whileHover={{ scale: 1.15, rotate: [0, -10, 10, 0] }}
            className="w-14 h-14 bg-sand dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-3xl"
          >
            {emoji}
          </motion.div>
          <div className={cn(
            "px-3 py-1 rounded-full text-sm font-bold",
            canAfford ? "bg-sage/10 text-sage" : "bg-terracotta/10 text-terracotta"
          )}>
            {cost} pts
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg text-foreground leading-tight mb-1">
            {name}
          </h3>
          <p className="text-sm text-foreground/50 line-clamp-2">
            {description}
          </p>
        </div>

        <motion.button
          onClick={handleRedeem}
          disabled={loading}
          whileTap={canAfford ? { scale: 0.95 } : undefined}
          className={cn(
            "tactile-button w-full mt-auto py-2.5 text-sm font-bold transition-all",
            canAfford
              ? "bg-foreground text-background dark:bg-sand dark:text-forest hover:opacity-90"
              : "bg-forest/5 text-foreground/20 dark:bg-sand/5 dark:text-sand/20 cursor-not-allowed"
          )}
        >
          {loading ? "Redeeming..." : "Redeem"}
        </motion.button>

        <div className="absolute top-0 left-0 w-1 h-full bg-sage opacity-20" />
      </TactileCard>
    </motion.div>
  );
}

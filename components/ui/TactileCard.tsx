"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface TactileCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function TactileCard({ children, className, hover = true }: TactileCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, scale: 1.005 } : undefined}
      whileTap={hover ? { scale: 0.995 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn("tactile-card p-5 bg-white dark:bg-zinc-900/50 backdrop-blur-sm", className)}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { ReactNode, Children, ReactElement } from "react";

interface AnimatedListProps {
  children: ReactNode;
  className?: string;
}

export function AnimatedList({ children, className = "grid gap-4" }: AnimatedListProps) {
  const items = Children.toArray(children);

  return (
    <div className={className}>
      {items.map((child, i) => (
        <motion.div
          key={(child as ReactElement).key ?? i}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: i * 0.07, ease: "easeOut" }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

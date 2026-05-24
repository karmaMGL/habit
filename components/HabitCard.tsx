"use client";

import { TactileCard } from "./ui/TactileCard";
import { CheckInButton } from "./CheckInButton";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";

interface HabitCardProps {
  id: string;
  name: string;
  emoji: string;
  color: string;
  reminderTime?: string | null;
  isCompleted: boolean;
  onCheckIn: (id: string) => Promise<void>;
}

function getReminderStatus(reminderTime: string | null | undefined): 'near' | 'very-close' | 'passed' | null {
  if (!reminderTime) return null;
  const [hours, minutes] = reminderTime.split(':').map(Number);
  const now = new Date();
  const reminderDate = new Date();
  reminderDate.setHours(hours, minutes, 0, 0);

  const diffMs = reminderDate.getTime() - now.getTime();
  const diffMins = diffMs / (1000 * 60);

  if (diffMins > 0 && diffMins <= 15) return 'very-close';
  if (diffMins > 15 && diffMins <= 45) return 'near';
  if (diffMins < 0 && diffMins >= -30) return 'passed';
  return null;
}

function getGlowStyle(reminderStatus: string | null, completed: boolean): React.CSSProperties {
  if (completed) {
    return { boxShadow: '0 0 0 2px #8BA888, 0 0 14px 3px rgba(139, 168, 136, 0.3)' };
  }
  switch (reminderStatus) {
    case 'very-close':
      return { boxShadow: '0 0 0 2px #ef4444, 0 0 16px 4px rgba(239, 68, 68, 0.35)' };
    case 'near':
      return { boxShadow: '0 0 0 2px #eab308, 0 0 14px 3px rgba(234, 179, 8, 0.3)' };
    case 'passed':
      return { boxShadow: '0 0 0 2px #f97316, 0 0 12px 3px rgba(249, 115, 22, 0.25)' };
    default:
      return {};
  }
}

export function HabitCard({ id, name, emoji, color, reminderTime, isCompleted, onCheckIn }: HabitCardProps) {
  const [showDone, setShowDone] = useState(false);
  const reminderStatus = useMemo(() => getReminderStatus(reminderTime), [reminderTime]);

  const handleCheckIn = async () => {
    setShowDone(true);
    await onCheckIn(id);
    setTimeout(() => setShowDone(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="relative rounded-2xl transition-shadow duration-300"
      style={getGlowStyle(reminderStatus, isCompleted)}
    >
      <motion.div
        animate={reminderStatus === 'very-close' ? { x: [0, -8, 8, -6, 6, -4, 4, 0] } : {}}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
      <TactileCard className="flex items-center justify-between group overflow-hidden relative">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner shrink-0"
            style={{ backgroundColor: `${color}20` }}
          >
            {emoji}
          </motion.div>
          <div className="relative min-w-0">
            <div className="relative inline-block">
              <h3 className="font-semibold text-foreground text-lg leading-none mb-1">
                {name}
                {reminderTime && (
                  <span className={cn(
                    "ml-2 text-xs px-2 py-0.5 rounded-full align-middle font-medium",
                    reminderStatus === 'very-close' && 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
                    reminderStatus === 'near' && 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
                    reminderStatus === 'passed' && 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
                    !reminderStatus && 'bg-white/50 dark:bg-black/20 text-foreground/60'
                  )}>
                    {reminderStatus === 'passed' ? '⚠ Overdue' : reminderTime}
                  </span>
                )}
              </h3>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isCompleted ? 1 : 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-x-0 top-[42%] h-[2px] origin-left rounded-full"
                style={{ backgroundColor: color }}
              />
            </div>
            <p className="text-sm text-foreground/60">Daily Goal</p>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <AnimatePresence>
            {showDone && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-xs font-bold text-sage"
              >
                Done!
              </motion.span>
            )}
          </AnimatePresence>
          <CheckInButton
            isCompleted={isCompleted}
            onCheckIn={handleCheckIn}
            color={color}
          />
        </div>
      </TactileCard>
      </motion.div>
    </motion.div>
  );
}

"use client";

import { ThemeProvider } from "@/lib/theme";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";
import { ThemeToggle } from "./ThemeToggle";
import { NotificationPrompt } from "@/components/NotificationPrompt";
import { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  return (
    <ThemeProvider>
      {isLogin ? (
        <main className="flex-1 max-w-lg mx-auto w-full px-4 pt-8 relative">
          {children}
        </main>
      ) : (
        <>
          <main className="flex-1 max-w-lg mx-auto w-full px-4 pt-8 relative">
            <ThemeToggle />
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
          <BottomNav />
          <NotificationPrompt />
        </>
      )}
    </ThemeProvider>
  );
}

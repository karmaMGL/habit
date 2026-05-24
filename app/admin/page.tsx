"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TactileCard } from "@/components/ui/TactileCard";
import { Lock, Plus, RefreshCcw, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function AdminPage() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
  };

  const handleReset = async () => {
    if (!confirm("Are you sure you want to reset all logs and points?")) return;
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        body: JSON.stringify({ action: "reset_logs", pin }),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) alert("Data reset successful");
      else alert("Reset failed - check PIN");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center pt-20">
        <TactileCard className="w-full max-w-sm p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-16 h-16 bg-sand dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 text-terracotta"
          >
            <Lock size={32} />
          </motion.div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Admin Access</h1>
          <p className="text-sm text-foreground/40 mb-6">Please enter your PIN to continue.</p>

          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••"
              className="w-full bg-sand dark:bg-zinc-800 border-none rounded-button px-4 py-3 text-center text-2xl tracking-[1em] focus:ring-2 focus:ring-sage transition-all"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="tactile-button w-full bg-foreground text-background dark:bg-sand dark:text-forest py-3 font-bold"
            >
              Unlock
            </motion.button>
          </form>
        </TactileCard>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <header>
        <p className="text-sage font-medium mb-1">System</p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Control Center.
        </h1>
      </header>

      <div className="flex justify-end">
        <motion.button
          onClick={async () => {
            await fetch("/api/auth/logout", { method: "POST" });
            router.push("/login");
          }}
          whileTap={{ scale: 0.9 }}
          className="flex items-center gap-2 text-xs font-bold text-foreground/40 hover:text-foreground transition-colors px-1"
        >
          <LogOut size={14} /> Logout
        </motion.button>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-foreground px-1">Danger Zone</h2>
        <TactileCard className="border-terracotta/20 bg-terracotta/5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-foreground">Reset Daily Progress</h3>
              <p className="text-sm text-foreground/40">This will wipe all habit logs and user points.</p>
            </div>
            <motion.button
              onClick={handleReset}
              disabled={loading}
              whileTap={{ scale: 0.95 }}
              className="tactile-button bg-terracotta text-white flex items-center gap-2"
            >
              <RefreshCcw size={18} className={cn(loading && "animate-spin")} />
              Reset All
            </motion.button>
          </div>
        </TactileCard>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xl font-bold text-foreground">Categories & Store</h2>
          <button className="text-sage font-bold flex items-center gap-1 text-sm">
            <Plus size={16} /> Add Item
          </button>
        </div>

        <TactileCard>
          <div className="text-center py-12">
            <p className="text-foreground/30 font-medium italic">
              CRUD interface for store items and categories coming in the next phase.
            </p>
          </div>
        </TactileCard>
      </section>
    </div>
  );
}

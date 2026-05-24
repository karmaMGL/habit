"use client";

import { useEffect, useState } from "react";
import { TactileCard } from "./ui/TactileCard";
import { Bell, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function NotificationPrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      const timer = setTimeout(() => setShow(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const requestPermission = async () => {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      console.log("Notification permission granted.");
      // Register SW if needed
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js");
      }
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-20 left-4 right-4 z-[60]"
        >
          <TactileCard className="bg-forest text-sand p-6 shadow-2xl relative">
            <button 
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-sand/40 hover:text-sand"
            >
              <X size={18} />
            </button>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sand/10 rounded-2xl flex items-center justify-center shrink-0">
                <Bell className="text-sand" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Stay Mindful</h4>
                <p className="text-sm text-sand/60 mb-4">
                  Enable notifications to receive gentle reminders for your daily habits.
                </p>
                <button
                  onClick={requestPermission}
                  className="bg-sand text-forest font-bold text-sm px-6 py-2.5 rounded-button"
                >
                  Enable Reminders
                </button>
              </div>
            </div>
          </TactileCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

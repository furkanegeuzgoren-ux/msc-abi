"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 80);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-[#0A0A0A] flex flex-col items-center justify-center"
        >
          {/* Animated red glow background */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute w-96 h-96 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(225,6,0,0.2) 0%, transparent 70%)" }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative z-10 text-center mb-12"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-[3px] bg-[#E10600]" style={{ boxShadow: "0 0 10px rgba(225,6,0,0.8)" }} />
              <span className="text-xs tracking-[0.4em] text-[#E10600] uppercase font-semibold">Loading</span>
              <div className="w-8 h-[3px] bg-[#E10600]" style={{ boxShadow: "0 0 10px rgba(225,6,0,0.8)" }} />
            </div>
            <h1
              className="text-5xl md:text-7xl tracking-wider text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              M. SUCU
            </h1>
            <p className="text-sm tracking-[0.5em] text-[#999999] uppercase mt-1">PERFORMANCE</p>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, width: "0%" }}
            animate={{ opacity: 1, width: "280px" }}
            transition={{ delay: 0.4 }}
            className="relative z-10"
          >
            <div className="w-[280px] h-[2px] bg-[#1A1A1A] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#E10600] rounded-full"
                style={{ width: `${Math.min(progress, 100)}%`, boxShadow: "0 0 10px rgba(225,6,0,0.8)" }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-[#999999] tracking-widest">
                {Math.min(Math.round(progress), 100)}%
              </span>
              <span className="text-xs text-[#999999] tracking-widest">HAZIR</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

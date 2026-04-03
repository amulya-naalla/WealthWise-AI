"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface XPToastProps {
  xp: number;
  message: string;
  onComplete?: () => void;
}

export function XPToast({ xp, message, onComplete }: XPToastProps) {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          style={{
            position: "fixed", bottom: 40, left: "50%", transform: "translateX(-50%)",
            background: "rgba(10, 15, 30, 0.95)", backdropFilter: "blur(12px)",
            padding: "16px 24px", borderRadius: 24, zIndex: 100000,
            display: "flex", alignItems: "center", gap: 16,
            boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 0 0 1.5px var(--teal)",
            color: "#fff", pointerEvents: "none"
          }}
        >
          <div style={{
            fontSize: 20, fontWeight: 800, color: "var(--teal)",
            background: "rgba(0,201,167,0.15)", width: 48, height: 48,
            display: "flex", alignItems: "center", justifyContent: "center",
            borderRadius: 16, letterSpacing: "-0.05em"
          }}>
            +{xp}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{message}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>XP EARNED</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

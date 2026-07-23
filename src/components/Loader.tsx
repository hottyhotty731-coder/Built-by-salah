import { motion } from "motion/react";
import { useEffect } from "react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      onComplete();
      document.body.style.overflow = "unset";
    }, 2400); // Loader duration
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset";
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex pointer-events-none">
      {/* 5 Vertical Shutters */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="h-full flex-1 bg-[#010603] border-r border-green-500/5 last:border-r-0"
          initial={{ y: 0 }}
          exit={{ y: i % 2 === 0 ? "-100%" : "100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 + i * 0.05 }}
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative flex flex-col items-center justify-center overflow-hidden"
          exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-green-500 to-green-700 tracking-tighter"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            SALAH
          </motion.h1>
          <motion.div
            className="w-full h-1 bg-green-500 mt-4 rounded-full"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.4 }}
            style={{ originX: 0.5 }}
          />
        </motion.div>
      </div>
    </div>
  );
}

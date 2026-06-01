"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function FirstLoad({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-[var(--gold)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-4xl md:text-6xl tracking-[0.4em] font-serif"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            MAISON LUXE
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
"use client";

import { useMobile } from "@/hooks/use-mobile";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function MobileCTA() {
  const isMobile = useMobile();

  if (!isMobile) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-gradient-to-t from-black via-black/95 to-transparent md:hidden"
    >
      <a
        href="#contact"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 py-3.5 text-base font-semibold text-black min-h-[44px] shadow-lg shadow-amber-500/20"
      >
        <MessageCircle size={18} />
        Get a Free Quote
      </a>
    </motion.div>
  );
}

"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useIsTouch } from "@/hooks/use-mobile";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  strength = 0.3,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const isTouch = useIsTouch();

  const handleMouse = (e: React.MouseEvent) => {
    if (isTouch || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * strength;
    const y = (e.clientY - top - height / 2) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const Tag = href ? "a" : "button";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 15, mass: 0.2 }}
      className="inline-block"
    >
      <Tag
        href={href}
        onClick={onClick}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors min-h-[44px] min-w-[44px] ${className}`}
      >
        {children}
      </Tag>
    </motion.div>
  );
}

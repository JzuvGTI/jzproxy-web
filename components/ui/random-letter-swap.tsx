"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#@$/";

type RandomLetterSwapProps = {
  label: string;
  className?: string;
  staggerDuration?: number;
  transition?: { duration?: number; type?: string };
};

export function RandomLetterSwap({
  label,
  className = "",
}: RandomLetterSwapProps) {
  const [displayText, setDisplayText] = useState(label);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplayText(label);
  }, [label]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    let iteration = 0;
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = window.setInterval(() => {
      setDisplayText(
        label
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return label[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );

      if (iteration >= label.length) {
        if (intervalRef.current !== null) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }
      iteration += 1 / 2;
    }, 30);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setDisplayText(label);
  };

  return (
    <motion.span
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-block cursor-pointer select-none font-medium transition-colors ${className}`}
      whileHover={{ y: -1 }}
      whileTap={{ y: 0 }}
    >
      <span className="tracking-tight">
        {displayText}
      </span>
      {isHovered && (
        <motion.span
          layoutId="nav-glow-underline"
          className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-sky-400"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0, scaleX: 0 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.span>
  );
}

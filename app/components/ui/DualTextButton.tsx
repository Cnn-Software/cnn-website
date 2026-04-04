"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Props = {
  defaultText: string;
  hoverText: string;
  onClick?: () => void;
};

export default function SwapButton({
  defaultText,
  hoverText,
  onClick,
}: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileTap={{ scale: 0.97 }}
      className="relative overflow-hidden h-12 px-6 border border-foreground/20 bg-background rounded-md"
    >
      {/* 🔥 Animated Gradient Sweep */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: hovered ? "100%" : "-100%" }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      {/* 🔥 Soft Glow Layer */}
      <motion.div
        animate={{
          opacity: hovered ? 1 : 0,
          scale: hovered ? 1 : 0.8,
        }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)]"
      />

      {/* 🔥 Content */}
      <div className="relative h-full flex items-center justify-center">
        <motion.div
          initial="rest"
          animate={hovered ? "hover" : "rest"}
          className="relative h-full flex flex-col"
        >
          {/* Default */}
          <motion.span
            variants={{
              rest: { y: "0%" },
              hover: { y: "100%" },
            }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="h-12 flex items-center justify-center"
          >
            {defaultText}
          </motion.span>

          {/* Hover */}
          <motion.span
            variants={{
              rest: { y: "-100%" },
              hover: { y: "0%" },
            }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="absolute top-0 left-0 w-full h-12 flex items-center justify-center"
          >
            {hoverText}
          </motion.span>
        </motion.div>
      </div>
    </motion.button>
  );
}
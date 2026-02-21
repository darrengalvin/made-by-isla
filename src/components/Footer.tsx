"use client";

import { motion } from "framer-motion";

const dotColors = [
  "#FFB5A7",
  "#FFEAA7",
  "#B5EAD7",
  "#A2D2FF",
  "#C9B1FF",
  "#FFC8DD",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden py-16 md:py-20 bg-foreground text-white">
      <div className="absolute inset-0 opacity-[0.03]">
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[1px] w-full"
            style={{
              top: `${i * 25 + 15}px`,
              background: [
                "#FFB5A7",
                "#FCD5CE",
                "#FFEAA7",
                "#B5EAD7",
                "#A2D2FF",
                "#C9B1FF",
                "#FFC8DD",
              ][i],
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="font-display text-3xl md:text-4xl font-bold mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Made by Isla
        </motion.h2>

        <motion.p
          className="font-body text-white/40 mb-8 text-sm max-w-sm mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Handmade jewelry crafted with love, creativity, and lots of
          colorful beads
        </motion.p>

        <motion.div
          className="flex justify-center gap-3 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {dotColors.map((color, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: color }}
              animate={{ scale: [1, 1.5, 1] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.25,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>

        <div className="border-t border-white/10 pt-8">
          <p className="font-accent text-lg text-white/30">
            handmade with love
          </p>
        </div>
      </div>
    </footer>
  );
}

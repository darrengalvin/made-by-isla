"use client";

import { motion } from "framer-motion";

const pastelStripes = [
  { color: "#FFB5A7", opacity: 0.18 },
  { color: "#FCD5CE", opacity: 0.14 },
  { color: "#FFEAA7", opacity: 0.16 },
  { color: "#B5EAD7", opacity: 0.18 },
  { color: "#A2D2FF", opacity: 0.18 },
  { color: "#C9B1FF", opacity: 0.16 },
  { color: "#FFC8DD", opacity: 0.14 },
];

const floatingBeads = [
  { size: 20, color: "#FFB5A7", x: "10%", y: "20%", delay: 0 },
  { size: 14, color: "#A2D2FF", x: "85%", y: "15%", delay: 1.2 },
  { size: 24, color: "#B5EAD7", x: "75%", y: "72%", delay: 2.4 },
  { size: 12, color: "#C9B1FF", x: "18%", y: "78%", delay: 0.6 },
  { size: 18, color: "#FFEAA7", x: "92%", y: "48%", delay: 1.8 },
  { size: 22, color: "#FFC8DD", x: "5%", y: "52%", delay: 3.2 },
  { size: 10, color: "#FCD5CE", x: "55%", y: "8%", delay: 2.8 },
  { size: 16, color: "#A2D2FF", x: "42%", y: "88%", delay: 1.4 },
  { size: 13, color: "#B5EAD7", x: "30%", y: "35%", delay: 0.8 },
  { size: 17, color: "#FFEAA7", x: "65%", y: "25%", delay: 2.0 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[60%] -rotate-12">
          {pastelStripes.map((stripe, i) => (
            <motion.div
              key={i}
              className="absolute w-[250%] left-[-75%]"
              style={{
                backgroundColor: stripe.color,
                opacity: stripe.opacity,
                height: "110px",
                top: `${i * 170 + 60}px`,
                borderRadius: "60px",
              }}
              animate={{
                x: [0, 50, -40, 0],
                scaleY: [1, 1.3, 0.85, 1],
              }}
              transition={{
                duration: 12 + i * 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.7,
              }}
            />
          ))}
        </div>
      </div>

      {floatingBeads.map((bead, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: bead.size,
            height: bead.size,
            backgroundColor: bead.color,
            left: bead.x,
            top: bead.y,
            opacity: 0.35,
          }}
          animate={{
            y: [0, -25, 0],
            x: [0, 12, -12, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 7 + i * 0.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: bead.delay,
          }}
        />
      ))}

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          className="font-accent text-lg md:text-xl text-muted/80 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          handmade jewelry with love
        </motion.p>

        <motion.h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-8">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
          >
            Made by
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          >
            Isla
          </motion.span>
        </motion.h1>

        <motion.p
          className="font-body text-base md:text-lg text-muted max-w-lg mx-auto mb-10 leading-relaxed font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          Bracelets, necklaces &amp; rings crafted with colourful beads and a
          whole lot of love
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <motion.a
            href="#products"
            className="inline-block font-body px-8 py-4 bg-foreground text-white rounded-full text-sm tracking-wide hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            See My Creations
          </motion.a>
          <motion.a
            href="#about"
            className="inline-block font-body px-8 py-4 rounded-full text-sm tracking-wide border border-foreground/15 hover:border-foreground/30 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            My Story
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-foreground/15 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1 h-1 bg-foreground/30 rounded-full"
            animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

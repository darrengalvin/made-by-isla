"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const accentDots = ["#FFB5A7", "#A2D2FF", "#B5EAD7", "#C9B1FF", "#FFEAA7"];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-cream" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
              <motion.div
                className="absolute -top-3 -left-3 w-full h-full rounded-full border-2 border-lavender/30"
                animate={isInView ? { rotate: 360 } : {}}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -bottom-3 -right-3 w-full h-full rounded-full border-2 border-mint/30"
                animate={isInView ? { rotate: -360 } : {}}
                transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative w-full h-full rounded-full overflow-hidden shadow-xl shadow-lavender/10">
                <Image
                  src="https://images.unsplash.com/photo-1762444760659-54caed7cbb1a?w=800&h=800&fit=crop&auto=format&q=80"
                  alt="Isla - young jewelry maker"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 288px, 384px"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <motion.span
              className="inline-block font-accent text-xl text-muted/70 mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              the story
            </motion.span>

            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Hi! I&apos;m Isla
            </h2>

            <div className="space-y-4 font-body text-foreground/65 leading-relaxed">
              <p className="text-lg">
                I started making bracelets because I love creating colorful
                jewelry that feels special and personal. Every piece is handmade
                and packaged with care.
              </p>
              <p>
                It all began with loom bands &mdash; I loved the bright colors
                and the fun of weaving them together. Then I discovered crystal
                beads and clay beads, and a whole new world of possibilities
                opened up!
              </p>
              <p>
                Now I make all kinds of jewelry &mdash; bracelets, necklaces,
                and rings &mdash; each one unique and made with love. My goal is
                to create beautiful pieces that make people really happy.
              </p>
            </div>

            <motion.div
              className="mt-8 flex items-center gap-4"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <div className="flex gap-2">
                {accentDots.map((color, i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: color }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </div>
              <span className="font-accent text-base text-muted/70">
                made with love
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

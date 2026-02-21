"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import PersonalizeModal from "./PersonalizeModal";

interface CategoryPageProps {
  title: string;
  description: string;
  products: Product[];
  accentColor: string;
}

const materialFilters = [
  "All",
  "Clay Beads",
  "Crystal Beads",
  "Loom Bands",
  "Mixed Beads",
];

const pastelStripes = [
  { color: "#FFB5A7", opacity: 0.12 },
  { color: "#FCD5CE", opacity: 0.1 },
  { color: "#FFEAA7", opacity: 0.12 },
  { color: "#B5EAD7", opacity: 0.12 },
  { color: "#A2D2FF", opacity: 0.12 },
  { color: "#C9B1FF", opacity: 0.1 },
  { color: "#FFC8DD", opacity: 0.1 },
];

const floatingBeads = [
  { size: 16, color: "#FFB5A7", x: "8%", y: "15%", delay: 0 },
  { size: 12, color: "#A2D2FF", x: "88%", y: "20%", delay: 1 },
  { size: 20, color: "#B5EAD7", x: "78%", y: "65%", delay: 2 },
  { size: 10, color: "#C9B1FF", x: "15%", y: "70%", delay: 0.5 },
  { size: 14, color: "#FFEAA7", x: "92%", y: "45%", delay: 1.5 },
  { size: 18, color: "#FFC8DD", x: "4%", y: "45%", delay: 2.5 },
];

export default function CategoryPage({
  title,
  description,
  products,
  accentColor,
}: CategoryPageProps) {
  const [filter, setFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const availableMaterials = [
    "All",
    ...new Set(products.map((p) => p.material)),
  ];
  const filters = materialFilters.filter((f) => availableMaterials.includes(f));

  const filtered =
    filter === "All" ? products : products.filter((p) => p.material === filter);

  return (
    <>
      <div className="min-h-screen bg-background">
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm py-3">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <Link
              href="/"
              className="font-display text-2xl font-bold tracking-tight"
            >
              Made by Isla
            </Link>
            <div className="flex items-center gap-6">
              <Link
                href="/bracelets"
                className="hidden md:block font-body text-sm tracking-wide hover:text-lavender transition-colors"
              >
                Bracelets
              </Link>
              <Link
                href="/necklaces"
                className="hidden md:block font-body text-sm tracking-wide hover:text-lavender transition-colors"
              >
                Necklaces
              </Link>
              <Link
                href="/rings"
                className="hidden md:block font-body text-sm tracking-wide hover:text-lavender transition-colors"
              >
                Rings
              </Link>
              <Link
                href="/earrings"
                className="hidden md:block font-body text-sm tracking-wide hover:text-lavender transition-colors"
              >
                Earrings
              </Link>
              <Link
                href="/"
                className="font-body text-sm tracking-wide hover:text-lavender transition-colors flex items-center gap-2"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Home
              </Link>
            </div>
          </div>
        </nav>

        <section className="relative pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -inset-[50%] -rotate-12">
              {pastelStripes.map((stripe, i) => (
                <motion.div
                  key={i}
                  className="absolute w-[250%] left-[-75%]"
                  style={{
                    backgroundColor: stripe.color,
                    opacity: stripe.opacity,
                    height: "80px",
                    top: `${i * 130 + 40}px`,
                    borderRadius: "40px",
                  }}
                  animate={{
                    x: [0, 40, -30, 0],
                    scaleY: [1, 1.2, 0.9, 1],
                  }}
                  transition={{
                    duration: 14 + i * 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5,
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
                opacity: 0.3,
              }}
              animate={{
                y: [0, -18, 0],
                x: [0, 8, -8, 0],
                scale: [1, 1.15, 0.95, 1],
              }}
              transition={{
                duration: 7 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: bead.delay,
              }}
            />
          ))}

          <div className="relative z-10 max-w-6xl mx-auto px-6">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="inline-block w-16 h-1 rounded-full mb-6"
                style={{ backgroundColor: accentColor }}
                initial={{ width: 0 }}
                animate={{ width: 64 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              />
              <motion.h1
                className="font-display text-6xl md:text-8xl font-bold mb-5 leading-[0.95]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7 }}
              >
                {title}
              </motion.h1>
              <motion.p
                className="font-body text-muted max-w-lg mx-auto text-base md:text-lg leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {description}
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section className="pb-6 md:pb-8 bg-cream/50">
          <div className="max-w-6xl mx-auto px-6 -mt-4">
            <motion.div
              className="flex flex-wrap justify-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`font-body text-xs tracking-widest uppercase px-5 py-2.5 rounded-full border transition-all duration-300 ${
                    filter === f
                      ? "bg-foreground text-white border-foreground"
                      : "border-foreground/10 text-muted hover:border-foreground/30"
                  }`}
                >
                  {f}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-10 md:py-14 bg-cream/50">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
              layout
            >
              {filtered.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  onPersonalize={setSelectedProduct}
                />
              ))}
            </motion.div>

            {filtered.length === 0 && (
              <div className="text-center py-16">
                <p className="font-body text-muted">
                  No products found with this filter.
                </p>
              </div>
            )}
          </div>
        </section>

        <footer className="py-12 bg-foreground text-white text-center">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-display text-xl font-bold mb-2">
              Made by Isla
            </h2>
            <p className="font-accent text-lg text-white/30">
              handmade with love
            </p>
            <div className="flex justify-center gap-2 mt-4">
              {["#FFB5A7", "#FFEAA7", "#B5EAD7", "#A2D2FF", "#C9B1FF", "#FFC8DD"].map(
                (color, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: color }}
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                )
              )}
            </div>
          </div>
        </footer>
      </div>

      {selectedProduct && (
        <PersonalizeModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}

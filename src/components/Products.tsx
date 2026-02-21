"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    name: "Bracelets",
    description: "Colorful, fun, and made just for you",
    href: "/bracelets",
    image:
      "https://images.unsplash.com/photo-1592330635702-aa49ad1e2c94?w=600&h=750&fit=crop&auto=format&q=80",
  },
  {
    name: "Necklaces",
    description: "Statement pieces that sparkle and shine",
    href: "/necklaces",
    image:
      "https://images.unsplash.com/photo-1579724449219-8da6b76bef68?w=600&h=750&fit=crop&auto=format&q=80",
  },
  {
    name: "Rings",
    description: "Tiny treasures for every finger",
    href: "/rings",
    image:
      "https://images.unsplash.com/photo-1603821317781-d252fcc18180?w=600&h=750&fit=crop&auto=format&q=80",
  },
  {
    name: "Earrings",
    description: "Pretty drops, studs & hoops",
    href: "/earrings",
    image:
      "https://images.unsplash.com/photo-1584948221378-93841f589fb7?w=600&h=750&fit=crop&auto=format&q=80",
  },
];

const materials = [
  {
    name: "Clay Beads",
    description:
      "Vibrant colours and unique shapes that make each piece one-of-a-kind. These hand-rolled beads come in every colour you can imagine!",
    color: "#FFB5A7",
    bgClass: "bg-coral/8",
    image:
      "https://images.unsplash.com/photo-1590884055604-eb4418d3d9d9?w=600&h=600&fit=crop&auto=format&q=80",
  },
  {
    name: "Crystal Beads",
    description:
      "Sparkling gemstone beads that catch the light beautifully. Each crystal adds a touch of shimmer and elegance.",
    color: "#C9B1FF",
    bgClass: "bg-lavender/8",
    image:
      "https://images.unsplash.com/photo-1643168661855-2d8929a9a759?w=600&h=600&fit=crop&auto=format&q=80",
  },
  {
    name: "Loom Bands",
    description:
      "Where it all began — colourful rubber bands woven with creativity and care into stretchy, fun designs.",
    color: "#A2D2FF",
    bgClass: "bg-sky/8",
    image:
      "https://images.unsplash.com/photo-1589313815891-3e32def41118?w=600&h=600&fit=crop&auto=format&q=80",
  },
];

export default function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const materialsRef = useRef(null);
  const materialsInView = useInView(materialsRef, {
    once: true,
    margin: "-80px",
  });

  return (
    <>
      <section id="products" className="py-24 md:py-32" ref={ref}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="font-accent text-xl text-muted/70 mb-4 block">
              collections
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">
              What I Make
            </h2>
            <p className="font-body text-muted max-w-md mx-auto">
              Every piece is handcrafted with care, using the best materials and
              lots of creativity
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category, i) => (
              <motion.div
                key={category.name}
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <Link href={category.href}>
                  <motion.div
                    className="relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer"
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  >
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                    <div className="absolute inset-0 flex flex-col justify-end p-8 z-10">
                      <h3 className="font-display text-3xl md:text-4xl font-bold mb-2 text-white">
                        {category.name}
                      </h3>
                      <p className="font-body text-white/70 text-sm">
                        {category.description}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-2 font-body text-xs text-white/80 tracking-wide">
                        Shop now
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-cream" ref={materialsRef}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={materialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="font-accent text-xl text-muted/70 mb-4 block">
              materials
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">
              Made With
            </h2>
            <p className="font-body text-muted max-w-md mx-auto">
              The finest beads and materials, each chosen with love
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {materials.map((material, i) => (
              <motion.div
                key={material.name}
                className={`${material.bgClass} rounded-3xl overflow-hidden`}
                initial={{ opacity: 0, y: 50 }}
                animate={materialsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className="relative aspect-square overflow-hidden group">
                  <Image
                    src={material.image}
                    alt={material.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div
                    className="absolute top-4 left-4 w-3 h-3 rounded-full"
                    style={{ backgroundColor: material.color }}
                  />
                </div>

                <div className="p-6 md:p-8 text-center">
                  <h3 className="font-display text-2xl font-bold mb-3">
                    {material.name}
                  </h3>
                  <p className="font-body text-foreground/55 text-sm leading-relaxed">
                    {material.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

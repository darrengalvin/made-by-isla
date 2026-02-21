"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const galleryItems = [
  {
    name: "Rainbow Clay Bracelet",
    material: "Clay Beads",
    image:
      "https://images.unsplash.com/photo-1592330635702-aa49ad1e2c94?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
  {
    name: "Crystal Pendant Necklace",
    material: "Crystal Beads",
    image:
      "https://images.unsplash.com/photo-1585506172580-9564a524231f?w=800&h=800&fit=crop&auto=format&q=80",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    name: "Ocean Crystal Bracelet",
    material: "Crystal Beads",
    image:
      "https://images.unsplash.com/photo-1636692323820-2dad1788c06e?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
  {
    name: "Gemstone Charm Bracelet",
    material: "Crystal Beads",
    image:
      "https://images.unsplash.com/photo-1706196739260-1568b1cf4acd?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
  {
    name: "Clay Drop Earrings",
    material: "Clay Beads",
    image:
      "https://images.unsplash.com/photo-1602232954141-39a24b436a2c?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
  {
    name: "Crystal Dangle Earrings",
    material: "Crystal Beads",
    image:
      "https://images.unsplash.com/photo-1584948221378-93841f589fb7?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
  {
    name: "Friendship Loom Bracelet",
    material: "Loom Bands",
    image:
      "https://images.unsplash.com/photo-1766560359421-e1df6831b545?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
  {
    name: "Stacking Ring Set",
    material: "Mixed Beads",
    image:
      "https://images.unsplash.com/photo-1562676468-66ce8e71a847?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
  {
    name: "Flower Bead Ring",
    material: "Clay Beads",
    image:
      "https://images.unsplash.com/photo-1603821317781-d252fcc18180?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
  {
    name: "Beaded Statement Necklace",
    material: "Clay Beads",
    image:
      "https://images.unsplash.com/photo-1579724449219-8da6b76bef68?w=600&h=600&fit=crop&auto=format&q=80",
    span: "",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const ctaRef = useRef(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-50px" });

  return (
    <>
      <section id="gallery" className="py-24 md:py-32" ref={ref}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="font-accent text-xl text-muted/70 mb-4 block">
              portfolio
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">
              My Creations
            </h2>
            <p className="font-body text-muted max-w-md mx-auto">
              A peek at some of the pieces I&apos;ve made &mdash; each one
              unique and full of color
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.name}
                className={`${item.span} group cursor-pointer`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <motion.div
                  className="relative overflow-hidden rounded-2xl h-full min-h-[200px] md:min-h-[240px]"
                  whileHover={{
                    scale: 1.03,
                    transition: { duration: 0.3 },
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes={
                      item.span
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 50vw, 25vw"
                    }
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                    <span className="text-[10px] font-body tracking-widest uppercase text-white/60 mb-1 block">
                      {item.material}
                    </span>
                    <h3 className="font-display text-sm md:text-base font-semibold text-white">
                      {item.name}
                    </h3>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={ctaRef}
        className="py-24 md:py-32 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-coral/10 via-sky/10 to-lavender/10" />
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[200%] h-[2px] left-[-50%]"
              style={{
                background: `linear-gradient(90deg, transparent, ${
                  ["#FFB5A7", "#FFEAA7", "#B5EAD7", "#A2D2FF", "#C9B1FF"][i]
                }40, transparent)`,
                top: `${20 + i * 15}%`,
                rotate: "-3deg",
              }}
              animate={{ x: [-100, 100, -100] }}
              transition={{
                duration: 15 + i * 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <motion.div
          className="relative z-10 max-w-2xl mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Want Something Special?
          </h2>
          <p className="font-body text-foreground/60 mb-8 leading-relaxed">
            I love making custom pieces! Tell me your favorite colors and style,
            and I&apos;ll create something unique just for you.
          </p>
          <motion.a
            href="#"
            className="inline-block font-body px-10 py-4 bg-foreground text-white rounded-full text-sm tracking-wide hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </section>
    </>
  );
}

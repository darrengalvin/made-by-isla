"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  index: number;
  onPersonalize: (product: Product) => void;
}

export default function ProductCard({
  product,
  index,
  onPersonalize,
}: ProductCardProps) {
  const hasOptions = product.customizable || product.personalizable;

  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />

          {hasOptions && (
            <div className="absolute top-3 left-3 flex gap-1.5">
              {product.customizable && (
                <span className="bg-lavender/90 backdrop-blur-sm text-white text-[10px] font-body tracking-wider uppercase px-2.5 py-1 rounded-full">
                  Customise
                </span>
              )}
              {product.personalizable && (
                <span className="bg-coral/90 backdrop-blur-sm text-white text-[10px] font-body tracking-wider uppercase px-2.5 py-1 rounded-full">
                  Personalise
                </span>
              )}
            </div>
          )}

          <div className="absolute top-3 right-3">
            <span className="bg-white/90 backdrop-blur-sm text-foreground text-xs font-body font-semibold px-3 py-1.5 rounded-full">
              £{product.price.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="p-4 md:p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-display text-base md:text-lg font-semibold leading-tight">
              {product.name}
            </h3>
          </div>

          <span className="inline-block text-[10px] font-body tracking-widest uppercase text-muted mb-2">
            {product.material}
          </span>

          <p className="font-body text-foreground/50 text-xs leading-relaxed line-clamp-2 mb-4">
            {product.description}
          </p>

          <div className="flex gap-2">
            {hasOptions ? (
              <button
                onClick={() => onPersonalize(product)}
                className="flex-1 font-body text-xs tracking-wide bg-foreground text-white py-2.5 rounded-full hover:bg-foreground/85 transition-colors duration-300"
              >
                {product.personalizable
                  ? "Personalise & Order"
                  : "Customise & Order"}
              </button>
            ) : (
              <button
                onClick={() => onPersonalize(product)}
                className="flex-1 font-body text-xs tracking-wide bg-foreground text-white py-2.5 rounded-full hover:bg-foreground/85 transition-colors duration-300"
              >
                Order Now
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

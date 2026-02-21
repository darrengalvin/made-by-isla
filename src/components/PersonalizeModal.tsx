"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Product } from "@/types/product";

interface PersonalizeModalProps {
  product: Product | null;
  onClose: () => void;
}

const sizeOptions = ["S", "M", "L"];

const allColors = [
  { name: "Coral", hex: "#FFB5A7" },
  { name: "Peach", hex: "#FCD5CE" },
  { name: "Rose", hex: "#F4978E" },
  { name: "Hot Pink", hex: "#FF6B8A" },
  { name: "Butter", hex: "#FFEAA7" },
  { name: "Sunshine", hex: "#FFD93D" },
  { name: "Orange", hex: "#FFB347" },
  { name: "Mint", hex: "#B5EAD7" },
  { name: "Emerald", hex: "#6BCB77" },
  { name: "Teal", hex: "#4ECDC4" },
  { name: "Sky", hex: "#A2D2FF" },
  { name: "Ocean", hex: "#6C9BCF" },
  { name: "Navy", hex: "#4A6FA5" },
  { name: "Lavender", hex: "#C9B1FF" },
  { name: "Purple", hex: "#9B72CF" },
  { name: "Blush", hex: "#FFC8DD" },
  { name: "Red", hex: "#E85D75" },
  { name: "Black", hex: "#333333" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Gold", hex: "#D4A574" },
];

export default function PersonalizeModal({
  product,
  onClose,
}: PersonalizeModalProps) {
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [otherColor, setOtherColor] = useState("");
  const [showOther, setShowOther] = useState(false);
  const [name, setName] = useState("");
  const [size, setSize] = useState("M");
  const [submitted, setSubmitted] = useState(false);

  if (!product) return null;

  const toggleColor = (hex: string) => {
    setSelectedColors((prev) =>
      prev.includes(hex) ? prev.filter((c) => c !== hex) : [...prev, hex]
    );
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setSelectedColors([]);
    setOtherColor("");
    setShowOther(false);
    setName("");
    setSize("M");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        <motion.div
          className="relative bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M1 1L13 13M13 1L1 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="relative aspect-[4/3] rounded-t-3xl overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="500px"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/40 to-transparent p-6">
              <span className="text-white/60 text-[10px] font-body tracking-widest uppercase">
                {product.material}
              </span>
              <h2 className="font-display text-2xl font-bold text-white">
                {product.name}
              </h2>
            </div>
          </div>

          <div className="p-6 md:p-8">
            {submitted ? (
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 rounded-full bg-mint/20 flex items-center justify-center mx-auto mb-4">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B5EAD7"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold mb-2">
                  Order Request Sent!
                </h3>
                <p className="font-body text-foreground/50 text-sm mb-6">
                  Thanks so much! I&apos;ll get back to you really soon to
                  confirm your order.
                </p>
                <button
                  onClick={handleClose}
                  className="font-body text-sm bg-foreground text-white px-8 py-3 rounded-full hover:bg-foreground/85 transition-colors"
                >
                  Close
                </button>
              </motion.div>
            ) : (
              <>
                <p className="font-body text-foreground/50 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>

                <div className="flex items-center gap-2 mb-6">
                  <span className="font-display text-2xl font-bold">
                    £{product.price.toFixed(2)}
                  </span>
                  {product.customizable && (
                    <span className="bg-lavender/15 text-lavender text-[10px] font-body tracking-wider uppercase px-2.5 py-1 rounded-full">
                      Customise
                    </span>
                  )}
                  {product.personalizable && (
                    <span className="bg-coral/15 text-coral text-[10px] font-body tracking-wider uppercase px-2.5 py-1 rounded-full">
                      Personalise
                    </span>
                  )}
                </div>

                {product.customizable && (
                  <div className="mb-6">
                    <label className="font-body text-xs tracking-widest uppercase text-muted block mb-3">
                      Choose Your Colours
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {allColors.map((color) => (
                        <button
                          key={color.hex}
                          onClick={() => toggleColor(color.hex)}
                          className={`w-8 h-8 rounded-full border-2 transition-all duration-200 relative group ${
                            selectedColors.includes(color.hex)
                              ? "border-foreground scale-110 shadow-md"
                              : "border-foreground/8 hover:scale-105"
                          }`}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        >
                          {selectedColors.includes(color.hex) && (
                            <svg
                              className="absolute inset-0 m-auto"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke={
                                ["#FFFFFF", "#FFEAA7", "#FCD5CE", "#FFD93D"].includes(color.hex)
                                  ? "#333"
                                  : "#fff"
                              }
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20 6L9 17l-5-5" />
                            </svg>
                          )}
                        </button>
                      ))}

                      <button
                        onClick={() => setShowOther(!showOther)}
                        className={`w-8 h-8 rounded-full border-2 border-dashed transition-all duration-200 flex items-center justify-center text-xs font-body ${
                          showOther
                            ? "border-foreground bg-foreground/5"
                            : "border-foreground/20 hover:border-foreground/40"
                        }`}
                        title="Other colour"
                      >
                        <span className="text-foreground/50 text-[10px] font-bold">
                          +
                        </span>
                      </button>
                    </div>

                    {selectedColors.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {selectedColors.map((hex) => {
                          const colorName =
                            allColors.find((c) => c.hex === hex)?.name || hex;
                          return (
                            <span
                              key={hex}
                              className="font-body text-[10px] tracking-wide bg-foreground/5 text-foreground/60 px-2 py-0.5 rounded-full"
                            >
                              {colorName}
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {showOther && (
                      <motion.div
                        className="mt-3"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                      >
                        <input
                          type="text"
                          value={otherColor}
                          onChange={(e) => setOtherColor(e.target.value)}
                          placeholder="e.g. baby blue, dark forest green, neon yellow..."
                          className="w-full font-body text-sm border border-foreground/10 rounded-xl px-4 py-3 focus:outline-none focus:border-lavender transition-colors placeholder:text-foreground/25"
                        />
                        <p className="font-body text-[11px] text-muted mt-1.5">
                          Describe any colour or shade you&apos;d like
                        </p>
                      </motion.div>
                    )}
                  </div>
                )}

                {product.personalizable && (
                  <div className="mb-6">
                    <label className="font-body text-xs tracking-widest uppercase text-muted block mb-3">
                      Add a Name or Message
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Best Friends, Emma, Love You"
                      maxLength={20}
                      className="w-full font-body text-sm border border-foreground/10 rounded-xl px-4 py-3 focus:outline-none focus:border-lavender transition-colors placeholder:text-foreground/25"
                    />
                    <p className="font-body text-[11px] text-muted mt-1.5">
                      Max 20 characters ({20 - name.length} remaining)
                    </p>
                  </div>
                )}

                <div className="mb-6">
                  <label className="font-body text-xs tracking-widest uppercase text-muted block mb-3">
                    Size
                  </label>
                  <div className="flex gap-2">
                    {sizeOptions.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`font-body text-sm w-12 h-12 rounded-xl border transition-all duration-200 ${
                          size === s
                            ? "border-foreground bg-foreground text-white"
                            : "border-foreground/10 hover:border-foreground/30"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full font-body text-sm tracking-wide bg-foreground text-white py-3.5 rounded-full hover:bg-foreground/85 transition-colors duration-300"
                >
                  Send Order Request — £{product.price.toFixed(2)}
                </button>

                <p className="font-body text-[11px] text-center text-muted mt-3">
                  I&apos;ll get back to you to confirm your order
                </p>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

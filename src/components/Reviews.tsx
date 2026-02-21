"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  product?: string;
}

const STORAGE_KEY = "madebyisla-reviews";

const sampleReviews: Review[] = [
  {
    id: "s1",
    name: "Sophie",
    rating: 5,
    comment:
      "I absolutely love my bracelet! The colours are gorgeous and it fits perfectly. Isla packaged it so beautifully too!",
    date: "2026-02-15",
    product: "Rainbow Clay Bracelet",
  },
  {
    id: "s2",
    name: "Emily",
    rating: 5,
    comment:
      "Got a personalised necklace for my best friend's birthday. She was so happy! Amazing quality for handmade jewelry.",
    date: "2026-02-10",
    product: "Crystal Charm Necklace",
  },
  {
    id: "s3",
    name: "Mia",
    rating: 4,
    comment:
      "Really pretty ring! The crystal beads sparkle so nicely. Would definitely order again.",
    date: "2026-02-08",
    product: "Crystal Bead Ring",
  },
  {
    id: "s4",
    name: "Olivia",
    rating: 5,
    comment:
      "Such a lovely experience. I chose my own colours and it came out even better than I imagined! Will be back for more.",
    date: "2026-01-28",
    product: "Custom Loom Bracelet",
  },
  {
    id: "s5",
    name: "Grace",
    rating: 5,
    comment:
      "Bought matching friendship bracelets for me and my sister. They're adorable! Thank you Isla!",
    date: "2026-01-22",
    product: "Friendship Bracelet Set",
  },
];

function StarRating({
  rating,
  onRate,
  size = 18,
  interactive = false,
}: {
  rating: number;
  onRate?: (r: number) => void;
  size?: number;
  interactive?: boolean;
}) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => interactive && onRate?.(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          className={interactive ? "cursor-pointer" : "cursor-default"}
          disabled={!interactive}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={
              star <= (interactive ? hover || rating : rating)
                ? "#FFEAA7"
                : "none"
            }
            stroke={
              star <= (interactive ? hover || rating : rating)
                ? "#F0D78C"
                : "#D1D5DB"
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-colors duration-150"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const bgColors = [
    "bg-coral/20",
    "bg-sky/20",
    "bg-lavender/20",
    "bg-mint/20",
    "bg-butter/20",
    "bg-blush/20",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-lg transition-shadow duration-500"
    >
      <div className="flex items-start gap-3 mb-3">
        <div
          className={`w-10 h-10 rounded-full ${bgColors[index % bgColors.length]} flex items-center justify-center shrink-0`}
        >
          <span className="font-display text-sm font-bold text-foreground/70">
            {initials}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-sm font-semibold truncate">
              {review.name}
            </h4>
            <span className="font-body text-[10px] text-muted whitespace-nowrap">
              {new Date(review.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
              })}
            </span>
          </div>
          <StarRating rating={review.rating} size={14} />
        </div>
      </div>

      <p className="font-body text-foreground/60 text-sm leading-relaxed">
        {review.comment}
      </p>

      {review.product && (
        <div className="mt-3 pt-3 border-t border-foreground/5">
          <span className="font-body text-[10px] tracking-widest uppercase text-muted">
            {review.product}
          </span>
        </div>
      )}
    </motion.div>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formRating, setFormRating] = useState(0);
  const [formComment, setFormComment] = useState("");
  const [formProduct, setFormProduct] = useState("");
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: Review[] = JSON.parse(stored);
        setReviews([...parsed, ...sampleReviews]);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const averageRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const handleSubmit = () => {
    if (!formName.trim() || formRating === 0 || !formComment.trim()) return;

    const newReview: Review = {
      id: `u-${Date.now()}`,
      name: formName.trim(),
      rating: formRating,
      comment: formComment.trim(),
      date: new Date().toISOString().split("T")[0],
      product: formProduct.trim() || undefined,
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    const userReviews = updatedReviews.filter((r) => r.id.startsWith("u-"));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userReviews));
    } catch {
      /* ignore */
    }

    setFormName("");
    setFormRating(0);
    setFormComment("");
    setFormProduct("");
    setShowForm(false);
    setJustSubmitted(true);
    setTimeout(() => setJustSubmitted(false), 3000);
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-cream/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-accent text-xl text-muted/70 block mb-3">
            what people say
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Customer Reviews
          </h2>

          <div className="flex items-center justify-center gap-3 mb-3">
            <StarRating rating={Math.round(averageRating)} size={22} />
            <span className="font-display text-lg font-bold">
              {averageRating.toFixed(1)}
            </span>
            <span className="font-body text-sm text-muted">
              ({reviews.length} review{reviews.length !== 1 ? "s" : ""})
            </span>
          </div>

          <p className="font-body text-muted max-w-md mx-auto text-sm leading-relaxed">
            See what my lovely customers think of their handmade jewelry
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-10">
          {reviews.slice(0, 6).map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i} />
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {justSubmitted ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="inline-flex items-center gap-2 bg-mint/20 text-foreground font-body text-sm px-6 py-3 rounded-full"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B5EAD7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Thank you for your review!
              </motion.div>
            ) : showForm ? null : (
              <motion.button
                key="btn"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={() => setShowForm(true)}
                className="font-body text-sm tracking-wide bg-foreground text-white px-8 py-3.5 rounded-full hover:bg-foreground/85 transition-colors duration-300 inline-flex items-center gap-2"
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
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Leave a Review
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="max-w-lg mx-auto mt-8 bg-white rounded-2xl p-6 md:p-8 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-lg font-bold">
                    Leave a Review
                  </h3>
                  <button
                    onClick={() => setShowForm(false)}
                    className="font-body text-xs text-muted hover:text-foreground transition-colors"
                  >
                    Cancel
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-muted block mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Sophie"
                      className="w-full font-body text-sm border border-foreground/10 rounded-xl px-4 py-3 focus:outline-none focus:border-lavender transition-colors placeholder:text-foreground/25"
                    />
                  </div>

                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-muted block mb-2">
                      Your Rating
                    </label>
                    <StarRating
                      rating={formRating}
                      onRate={setFormRating}
                      size={28}
                      interactive
                    />
                    {formRating === 0 && (
                      <p className="font-body text-[11px] text-muted mt-1">
                        Tap a star to rate
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-muted block mb-2">
                      What Did You Buy?
                    </label>
                    <input
                      type="text"
                      value={formProduct}
                      onChange={(e) => setFormProduct(e.target.value)}
                      placeholder="e.g. Rainbow Clay Bracelet (optional)"
                      className="w-full font-body text-sm border border-foreground/10 rounded-xl px-4 py-3 focus:outline-none focus:border-lavender transition-colors placeholder:text-foreground/25"
                    />
                  </div>

                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-muted block mb-2">
                      Your Review
                    </label>
                    <textarea
                      value={formComment}
                      onChange={(e) => setFormComment(e.target.value)}
                      placeholder="Tell me what you thought of your jewelry..."
                      rows={3}
                      maxLength={300}
                      className="w-full font-body text-sm border border-foreground/10 rounded-xl px-4 py-3 focus:outline-none focus:border-lavender transition-colors placeholder:text-foreground/25 resize-none"
                    />
                    <p className="font-body text-[11px] text-muted mt-1">
                      {300 - formComment.length} characters remaining
                    </p>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={
                      !formName.trim() ||
                      formRating === 0 ||
                      !formComment.trim()
                    }
                    className="w-full font-body text-sm tracking-wide bg-foreground text-white py-3.5 rounded-full hover:bg-foreground/85 transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Submit Review
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

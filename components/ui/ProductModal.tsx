"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "framer-motion";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [imgIndex, setImgIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (product) {
      setImgIndex(0);
      closeRef.current?.focus();
      document.body.style.overflow = "hidden";
    }
    return () => { document.body.style.overflow = ""; };
  }, [product]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!product) return null;

  const total = product.productionCost + product.packagingCost + product.operatingCost;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 bg-black/60"
          initial={reduce ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        <motion.div
          className="relative z-10 w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[85vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl"
          style={{ backgroundColor: "var(--bg)" }}
          initial={reduce ? {} : { opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl sm:rounded-t-2xl">
            <Image
              src={product.images[imgIndex]}
              alt={`${product.name} — image ${imgIndex + 1} of ${product.images.length}`}
              fill
              className="object-cover"
              sizes="(max-width: 672px) 100vw, 672px"
            />

            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setImgIndex((i) => (i - 1 + product.images.length) % product.images.length)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  onClick={() => setImgIndex((i) => (i + 1) % product.images.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5" aria-hidden="true">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIndex(i)}
                      aria-label={`Go to image ${i + 1}`}
                      className="w-2 h-2 rounded-full transition-colors"
                      style={{ backgroundColor: i === imgIndex ? "#fff" : "rgba(255,255,255,0.45)" }}
                    />
                  ))}
                </div>
              </>
            )}

            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between mb-2">
              <h2 id="modal-title" className="font-heading text-3xl font-semibold" style={{ color: "var(--primary)" }}>
                {product.name}
              </h2>
              <span className="font-body font-semibold text-lg ml-4 shrink-0" style={{ color: "var(--accent)" }}>
                £{product.price.toFixed(2)}
              </span>
            </div>

            <span
              className="inline-block font-body text-xs px-3 py-1 rounded-full mb-4"
              style={{ backgroundColor: "var(--bg2)", color: "var(--muted)", border: "1px solid var(--border)" }}
            >
              {product.category}
            </span>

            <p className="font-body text-sm leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
              {product.description}
            </p>

            <div className="space-y-5">
              <div>
                <h3 className="font-heading text-base font-semibold mb-2" style={{ color: "var(--fg)" }}>
                  Ingredients
                </h3>
                <p className="font-body text-sm" style={{ color: "var(--muted)" }}>
                  {product.ingredients.join(", ")}
                </p>
              </div>

              <div>
                <h3 className="font-heading text-base font-semibold mb-2" style={{ color: "var(--fg)" }}>
                  Allergens
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.allergens.map((a) => (
                    <span
                      key={a}
                      className="font-body text-xs px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: "var(--accent)", color: "#000" }}
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-heading text-base font-semibold mb-2" style={{ color: "var(--fg)" }}>
                  Storage
                </h3>
                <p className="font-body text-sm" style={{ color: "var(--muted)" }}>
                  {product.storage}
                </p>
              </div>

              <div
                className="rounded-xl p-5"
                style={{ backgroundColor: "var(--bg2)", border: "1px solid var(--border)" }}
              >
                <h3 className="font-heading text-base font-semibold mb-4" style={{ color: "var(--fg)" }}>
                  Price Transparency
                </h3>
                <ul className="space-y-2 font-body text-sm" role="list">
                  {[
                    { label: "Production cost", value: product.productionCost },
                    { label: "Packaging cost", value: product.packagingCost },
                    { label: "Operating cost", value: product.operatingCost },
                  ].map(({ label, value }) => (
                    <li key={label} className="flex justify-between" style={{ color: "var(--muted)" }}>
                      <span>{label}</span>
                      <span>£{value.toFixed(2)}</span>
                    </li>
                  ))}
                  <li
                    className="flex justify-between font-semibold pt-2"
                    style={{ color: "var(--fg)", borderTop: "1px solid var(--border)" }}
                  >
                    <span>Total costs</span>
                    <span>£{total.toFixed(2)}</span>
                  </li>
                  <li
                    className="flex justify-between font-semibold"
                    style={{ color: "var(--accent)" }}
                  >
                    <span>Selling price</span>
                    <span>£{product.price.toFixed(2)}</span>
                  </li>
                </ul>
                <p className="font-body text-xs mt-3" style={{ color: "var(--muted)" }}>
                  We believe in honest pricing. The difference between cost and price covers occasional ingredient price changes, our time, and a small contribution to future equipment.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

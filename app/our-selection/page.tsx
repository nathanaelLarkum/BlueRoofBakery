"use client";

import { useState, useMemo } from "react";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { Product, Category } from "@/types";
import ProductCard from "@/components/ui/ProductCard";
import ProductModal from "@/components/ui/ProductModal";

export default function OurSelectionPage() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const allCategories: Array<Category | "All"> = ["All", ...CATEGORIES];

  return (
    <>
      <div
        style={{ backgroundColor: "var(--bg2)", borderBottom: "1px solid var(--border)" }}
        className="px-4 pt-12 pb-8"
      >
        <div className="max-w-6xl mx-auto">
          <h1
            className="font-heading text-5xl sm:text-6xl font-semibold mb-3"
            style={{ color: "var(--primary)" }}
          >
            Our Selection
          </h1>
          <p className="font-body text-base max-w-lg" style={{ color: "var(--muted)" }}>
            Everything is made fresh and in small batches. Tap any item for full details, ingredients, and pricing.
          </p>
        </div>
      </div>

      <div
        className="sticky top-16 sm:top-20 z-30 px-4 py-3 overflow-x-auto"
        style={{ backgroundColor: "var(--bg)", borderBottom: "1px solid var(--border)" }}
      >
        <div
          className="flex gap-2 max-w-6xl mx-auto"
          role="tablist"
          aria-label="Filter by category"
        >
          {allCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className="shrink-0 px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-200 min-h-[40px]"
              style={
                activeCategory === cat
                  ? { backgroundColor: "var(--primary)", color: "#fff" }
                  : {
                      backgroundColor: "var(--bg2)",
                      color: "var(--muted)",
                      border: "1px solid var(--border)",
                    }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <section
        aria-label={`${activeCategory} products`}
        className="max-w-6xl mx-auto px-4 py-10"
      >
        <p className="font-body text-sm mb-6 sr-only" aria-live="polite">
          Showing {filtered.length} item{filtered.length !== 1 ? "s" : ""} in {activeCategory}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-heading text-2xl" style={{ color: "var(--muted)" }}>
              Nothing here yet — check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={setSelected}
                index={i}
              />
            ))}
          </div>
        )}
      </section>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </>
  );
}

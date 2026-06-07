"use client";

import Image from "next/image";
import { useState } from "react";
import { Product } from "@/types";
import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  onClick: (p: Product) => void;
  index: number;
}

export default function ProductCard({ product, onClick, index }: ProductCardProps) {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();

  const handleInteract = () => {
    setExpanded(true);
    onClick(product);
  };

  return (
    <motion.article
      initial={reduce ? {} : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group cursor-pointer rounded-2xl overflow-hidden"
      style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
      onClick={handleInteract}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleInteract()}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${product.name}, £${product.price.toFixed(2)}`}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          loading="lazy"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AJQAB/9k="
        />
        <div
          className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 md:flex hidden"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }}
          aria-hidden="true"
        >
          <p className="text-white font-heading text-lg font-semibold">{product.name}</p>
          <p className="text-white/80 font-body text-xs mt-0.5 line-clamp-2">{product.description}</p>
          <p className="text-white font-body font-semibold text-sm mt-1">£{product.price.toFixed(2)}</p>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold leading-snug" style={{ color: "var(--fg)" }}>
            {product.name}
          </h3>
          <span className="font-body font-semibold text-sm shrink-0 mt-0.5" style={{ color: "var(--accent)" }}>
            £{product.price.toFixed(2)}
          </span>
        </div>
        <p className="font-body text-xs mt-1.5 line-clamp-2" style={{ color: "var(--muted)" }}>
          {product.description}
        </p>
        <span
          className="inline-block mt-3 font-body text-xs px-2.5 py-0.5 rounded-full"
          style={{ backgroundColor: "var(--bg2)", color: "var(--muted)", border: "1px solid var(--border)" }}
        >
          {product.category}
        </span>
      </div>
    </motion.article>
  );
}

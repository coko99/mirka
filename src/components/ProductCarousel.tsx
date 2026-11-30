"use client";

import { useRef } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useI18n } from "@/components/LocaleProvider";
import type { Product } from "@/lib/products";

export function ProductCarousel({ products }: { products: Product[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const { dict } = useI18n();

  function move(direction: -1 | 1) {
    const node = scroller.current;
    if (!node) return;
    node.scrollBy({ left: direction * node.clientWidth * 0.72, behavior: "smooth" });
  }

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          aria-label={dict.hero.prev}
          onClick={() => move(-1)}
          className="grid size-10 place-items-center border border-ink/15 text-lg leading-none"
        >
          ←
        </button>
        <button
          type="button"
          aria-label={dict.hero.next}
          onClick={() => move(1)}
          className="grid size-10 place-items-center border border-ink/15 text-lg leading-none"
        >
          →
        </button>
      </div>
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-5"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[30%] lg:w-[22%]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

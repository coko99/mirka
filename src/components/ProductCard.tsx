"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/components/LocaleProvider";
import { useCart } from "@/lib/cart";
import { colorFilters, productName, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { locale, dict, href } = useI18n();
  const [added, setAdded] = useState(false);
  const name = productName(product, locale);

  return (
    <article className="group">
      <div className="relative aspect-square overflow-hidden bg-paper">
        <Link href={href(`/proizvod/${product.slug}`)} className="absolute inset-0">
          <Image
            src={product.image}
            alt={name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-contain p-3 transition duration-700 group-hover:scale-[1.04] md:p-4"
          />
        </Link>
        <button
          type="button"
          onClick={() => {
            add(product.slug);
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1600);
          }}
          className="absolute inset-x-2 bottom-2 z-10 hidden bg-ink/90 py-2 text-[10px] tracking-[0.2em] text-cream uppercase opacity-0 transition md:block md:group-hover:opacity-100"
        >
          {added ? dict.product.added : dict.product.add}
        </button>
      </div>
      <div className="mt-3">
        <Link
          href={href(`/proizvod/${product.slug}`)}
          className="font-serif text-[1.05rem] leading-snug md:text-xl"
        >
          {name}
        </Link>
        <p className="mt-1 text-[10px] tracking-[0.16em] text-muted uppercase">
          {dict.filters.categories[product.category]}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex gap-1">
            {product.colors.map((color) => {
              const swatch = colorFilters.find((item) => item.id === color);
              return (
                <span
                  key={color}
                  title={dict.filters.colors[color]}
                  className="size-2 ring-1 ring-ink/15"
                  style={{ background: swatch?.hex }}
                />
              );
            })}
          </div>
          <p className="shrink-0 text-xs tabular-nums md:text-sm">
            {product.priceLabel}
          </p>
        </div>
      </div>
    </article>
  );
}

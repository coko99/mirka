"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/LocaleProvider";
import { useCatalog } from "@/components/CatalogProvider";
import { productName, showcaseFrom } from "@/lib/products";

export function HeroSlider() {
  const { locale, dict, href } = useI18n();
  const slides = showcaseFrom(useCatalog(), 6);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slide = slides[index];

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, index, slides.length]);

  if (!slide) return null;

  return (
    <section
      className="relative isolate bg-paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[16/10] overflow-hidden md:aspect-[2.35/1]">
        {slides.map((product, slideIndex) => (
          <Link
            key={product.id}
            href={href(`/proizvod/${product.slug}`)}
            className={`absolute inset-0 transition-opacity duration-700 ${
              slideIndex === index ? "opacity-100" : "opacity-0"
            }`}
            tabIndex={slideIndex === index ? 0 : -1}
            aria-hidden={slideIndex !== index}
          >
            <Image
              src={product.image}
              alt={productName(product, locale)}
              fill
              priority={slideIndex === 0}
              className="object-contain object-center p-6 md:p-10"
              sizes="100vw"
            />
          </Link>
        ))}
      </div>

      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 md:px-10">
        <div className="min-w-0">
          <p className="truncate font-serif text-xl md:text-3xl">
            {productName(slide, locale)}
          </p>
          <Link
            href={href(`/proizvod/${slide.slug}`)}
            className="mt-1 inline-block text-[11px] tracking-[0.18em] text-muted uppercase hover:text-ink"
          >
            {dict.hero.viewPiece} →
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="text-[11px] tracking-[0.22em] tabular-nums text-muted">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
          {slides.length > 1 ? (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={dict.hero.prev}
                onClick={() =>
                  setIndex(
                    (current) => (current - 1 + slides.length) % slides.length,
                  )
                }
                className="grid size-10 place-items-center border border-ink/15 text-lg leading-none"
              >
                ←
              </button>
              <button
                type="button"
                aria-label={dict.hero.next}
                onClick={() =>
                  setIndex((current) => (current + 1) % slides.length)
                }
                className="grid size-10 place-items-center border border-ink/15 text-lg leading-none"
              >
                →
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

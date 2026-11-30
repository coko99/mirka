"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/components/LocaleProvider";
import { useCatalog } from "@/components/CatalogProvider";
import { productName } from "@/lib/products";

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const products = useCatalog();
  const { locale, dict, href } = useI18n();
  const needle = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (needle.length < 2) return [];
    return products
      .filter((product) => {
        const name = productName(product, locale).toLowerCase();
        return (
          name.includes(needle) ||
          product.fullName.toLowerCase().includes(needle) ||
          product.slug.includes(needle)
        );
      })
      .slice(0, 8);
  }, [needle, products, locale]);

  return (
    <div className="border-t border-ink/8 bg-cream px-5 py-5 md:px-10">
      <label className="block text-sm">
        {dict.nav.search}
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={dict.nav.searchPlaceholder}
          className="mt-2 w-full border border-ink/10 bg-white px-4 py-3 outline-none focus:border-ink"
        />
      </label>
      {needle.length >= 2 && results.length === 0 ? (
        <p className="mt-4 text-sm text-muted">{dict.nav.noResults}</p>
      ) : null}
      {results.length > 0 ? (
        <ul className="mt-4 divide-y divide-ink/8">
          {results.map((product) => (
            <li key={product.id}>
              <Link
                href={href(`/proizvod/${product.slug}`)}
                onClick={onClose}
                className="flex items-center justify-between gap-4 py-3 text-sm hover:text-rose"
              >
                <span>{productName(product, locale)}</span>
                <span className="shrink-0 text-muted">{product.priceLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

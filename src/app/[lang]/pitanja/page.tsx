import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedHref } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.faq.metaTitle,
    description: dict.faq.metaDescription,
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <section className="px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] tracking-[0.32em] text-muted uppercase">
          {dict.faq.kicker}
        </p>
        <h1 className="mt-3 font-serif text-6xl leading-none md:text-8xl">
          {dict.faq.title}
        </h1>
        <p className="mt-5 text-ink/65">{dict.faq.intro}</p>

        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {dict.faq.items.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="cursor-pointer list-none font-serif text-2xl md:text-3xl [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.q}
                  <span className="mt-1 text-lg text-muted transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65 md:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <Link
          href={localizedHref(lang, "/kontakt")}
          className="btn-ghost mt-10 inline-flex"
        >
          {dict.nav.contact} →
        </Link>
      </div>
    </section>
  );
}

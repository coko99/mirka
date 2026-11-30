import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <section className="px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[900px]">
        <p className="text-[11px] tracking-[0.32em] text-muted uppercase">
          {dict.about.kicker}
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[0.92] md:text-8xl">
          {dict.about.title}
        </h1>

        <div className="mt-12 space-y-6 text-base leading-relaxed text-ink/70 md:text-lg">
          <p>{dict.about.p1}</p>
          <p>{dict.about.p2}</p>
          <p>{dict.about.p3}</p>
          <p className="pt-4 font-serif text-2xl leading-snug text-ink md:text-3xl">
            {dict.about.closing1}
          </p>
          <p className="font-serif text-2xl leading-snug text-ink md:text-3xl">
            {dict.about.closing2}
          </p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost mt-6 inline-flex"
          >
            @mirka_withlove →
          </a>
        </div>
      </div>
    </section>
  );
}

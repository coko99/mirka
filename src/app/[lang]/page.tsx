import { notFound } from "next/navigation";
import { HomeBanner } from "@/components/HomeBanner";
import { ProductCarousel } from "@/components/ProductCarousel";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { listVisibleProducts } from "@/lib/catalog";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const newest = (await listVisibleProducts()).slice(0, 5);

  return (
    <>
      <HomeBanner />
      <section className="px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-serif text-4xl md:text-6xl">{dict.home.newestTitle}</h2>
          <div className="mt-8">
            <ProductCarousel products={newest} />
          </div>
        </div>
      </section>
    </>
  );
}

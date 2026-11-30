"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/components/LocaleProvider";

export function HomeBanner() {
  const { dict, href } = useI18n();

  return (
    <section className="relative isolate overflow-hidden bg-[#ececec]">
      <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[2.2/1]">
        <Image
          src="/brand/hero.jpg"
          alt=""
          fill
          priority
          quality={95}
          className="object-cover object-[80%_center] sm:object-[70%_center]"
          sizes="100vw"
        />
        <div className="absolute inset-y-0 left-0 w-full bg-linear-to-r from-[#ececec]/75 via-[#ececec]/35 to-transparent sm:w-3/5" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-xl px-6 md:px-14 lg:px-20">
            <p className="hero-line hero-line-1 font-serif text-4xl tracking-[0.04em] text-burgundy md:text-5xl lg:text-6xl">
              {dict.hero.beyond}
            </p>
            <p className="hero-line hero-line-2 mt-5 whitespace-pre-line font-script text-3xl leading-tight text-burgundy md:text-4xl lg:text-5xl">
              {dict.hero.handmadeLine}
            </p>
            <Link
              href={href("/kolekcija")}
              className="hero-line hero-line-3 mt-8 inline-block font-serif text-lg tracking-[0.16em] text-burgundy uppercase md:text-xl"
            >
              {dict.hero.discover}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

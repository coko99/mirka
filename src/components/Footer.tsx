"use client";

import Link from "next/link";
import { useI18n } from "@/components/LocaleProvider";
import { site } from "@/lib/site";

export function Footer() {
  const { dict, href } = useI18n();
  const links = [
    { href: "/", label: dict.nav.home },
    { href: "/kolekcija", label: dict.nav.collection },
    { href: "/o-nama", label: dict.nav.about },
    { href: "/pitanja", label: dict.nav.faq },
    { href: "/kontakt", label: dict.nav.contact },
  ];

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-2 text-sm">
            {links.map((link) => (
              <Link key={link.href} href={href(link.href)} className="hover:text-blush">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="space-y-3 text-sm text-cream/60">
            {site.shops.map((shop) => (
              <p key={shop.name}>
                <span className="block text-cream">{shop.name}</span>
                {shop.address}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-blush">
              Instagram
            </a>
            <a href={site.facebook} target="_blank" rel="noreferrer" className="hover:text-blush">
              Facebook
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-blush">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

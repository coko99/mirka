"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { SearchPanel } from "@/components/SearchPanel";
import { useI18n } from "@/components/LocaleProvider";
import { useCart } from "@/lib/cart";
import { stripLocale } from "@/lib/i18n";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const path = stripLocale(pathname);
  const { count } = useCart();
  const { locale, dict, href, switchHref } = useI18n();

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const cartCount = ready ? count : 0;
  const links = [
    { href: "/", label: dict.nav.home },
    { href: "/kolekcija?k=torbe", label: dict.nav.bags },
    { href: "/kolekcija?k=odeca", label: dict.nav.sweaters },
    { href: "/kolekcija?k=kape", label: dict.nav.hats },
    { href: "/kolekcija?k=papuce", label: dict.nav.slippers },
    { href: "/o-nama", label: dict.nav.about },
    { href: "/kontakt", label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream text-ink">
      <div className="relative mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3 md:px-8">
        <button
          type="button"
          aria-label={dict.nav.menu}
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((value) => !value);
            setSearchOpen(false);
          }}
          className="grid size-10 place-items-center"
        >
          <span className="flex w-5 flex-col gap-1.5">
            <span className="block h-px w-full bg-ink" />
            <span className="block h-px w-full bg-ink" />
            <span className="block h-px w-full bg-ink" />
          </span>
        </button>

        <Link
          href={href("/")}
          className="absolute left-1/2 -translate-x-1/2"
          onClick={() => {
            setMenuOpen(false);
            setSearchOpen(false);
          }}
        >
          <BrandLogo priority className="h-9 w-auto md:h-11" />
        </Link>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            type="button"
            aria-label={dict.nav.search}
            onClick={() => {
              setSearchOpen((value) => !value);
              setMenuOpen(false);
            }}
            className="grid size-10 place-items-center"
          >
            <SearchIcon />
          </button>
          <Link
            href={href("/korpa")}
            className="relative grid size-10 place-items-center"
            aria-label={dict.nav.cart}
          >
            <BagIcon />
            {cartCount > 0 ? (
              <span className="absolute top-0.5 right-0.5 grid size-4 place-items-center rounded-full bg-rose text-[9px] text-white">
                {cartCount}
              </span>
            ) : null}
          </Link>
          <div className="flex items-center gap-1 px-1 text-[11px] tracking-[0.12em]">
            <Link
              href={switchHref("sr")}
              hrefLang="sr"
              className={locale === "sr" ? "text-ink" : "text-ink/40 hover:text-ink"}
            >
              SR
            </Link>
            <span className="text-ink/25">/</span>
            <Link
              href={switchHref("en")}
              hrefLang="en"
              className={locale === "en" ? "text-ink" : "text-ink/40 hover:text-ink"}
            >
              EN
            </Link>
          </div>
        </div>
      </div>

      <nav
        className={`flex-col gap-4 border-t border-ink/8 bg-cream px-5 py-6 md:px-8 ${
          menuOpen ? "flex" : "hidden"
        }`}
      >
        {links.map((link) => {
          const [linkPath] = link.href.split("?");
          const active =
            linkPath === "/"
              ? path === "/"
              : !link.href.includes("?") && path.startsWith(linkPath);
          return (
            <Link
              key={link.href}
              href={href(link.href)}
              onClick={(event) => {
                event.preventDefault();
                router.push(href(link.href));
                setMenuOpen(false);
              }}
              className={`font-serif text-3xl ${active ? "text-rose" : ""}`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {searchOpen ? <SearchPanel onClose={() => setSearchOpen(false)} /> : null}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M16 16.5 20 20.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 8.5h11l-.7 11.2a1 1 0 0 1-1 .8H8.2a1 1 0 0 1-1-.8L6.5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M9 8.5V7a3 3 0 0 1 6 0v1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

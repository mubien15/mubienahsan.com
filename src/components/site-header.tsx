"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/container";
import { LogoMark } from "@/components/logo-mark";
import { NAV_LINKS } from "@/lib/nav";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  const isActive = (link: { href: string; owns?: string[] }) =>
    link.href === "/"
      ? pathname === "/"
      : [link.href, ...(link.owns ?? [])].some((p) => pathname.startsWith(p));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper" style={{ backgroundColor: "#edf4fc" }}>
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="Mubien home" className="group flex min-w-0 items-center gap-2.5">
          <LogoMark className="h-7 w-7 text-[#c45529] transition-colors group-hover:text-[#a5411d]" />
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            mubienahsan<span className="text-[#c45529]">.com</span>
          </span>
          <span aria-hidden className="hidden h-4 w-px bg-line sm:block lg:hidden xl:block" />
          <span className="hidden max-w-28 text-[0.68rem] leading-[1.15] text-muted sm:block sm:max-w-none sm:text-xs lg:hidden xl:block">
            clarity for what comes next
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              title={link.summary}
              aria-current={isActive(link) ? "page" : undefined}
              className={cn(
                "rounded-full px-2.5 py-1.5 text-sm transition-colors",
                isActive(link)
                  ? "bg-accent-soft text-accent-strong"
                  : "text-muted hover:text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink hover:bg-sunken lg:hidden"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </>
            )}
          </svg>
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-paper lg:hidden">
          <nav id="mobile-navigation" aria-label="Mobile navigation">
            <Container className="flex flex-col gap-1 py-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2.5",
                    isActive(link)
                      ? "bg-accent-soft/70 text-accent-strong"
                      : "text-ink hover:bg-sunken"
                  )}
                >
                  <span className="block text-base font-semibold">{link.label}</span>
                  <span
                    className={cn(
                      "mt-0.5 block text-xs leading-5",
                      isActive(link) ? "text-accent-strong/75" : "text-muted"
                    )}
                  >
                    {link.summary}
                  </span>
                </Link>
              ))}
            </Container>
          </nav>
        </div>
      )}
    </header>
  );
}

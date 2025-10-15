"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
  { href: "#appointment", label: "Appointment" },
];

export default function Header() {
  // Ensure smooth scroll works across browsers
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.scrollBehavior = "smooth";
    }
  }, []);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeHash, setActiveHash] = useState<string | null>(null);

  // Observe home sections to update active link while scrolling
  useEffect(() => {
    if (!isHome || typeof window === "undefined") return;
    const ids = ["services", "pricing", "testimonials", "contact", "appointment"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry closest to top and intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.boundingClientRect.top || 0) - (b.boundingClientRect.top || 0));
        if (visible[0]?.target?.id) setActiveHash(`#${visible[0].target.id}`);
      },
      { rootMargin: "-50% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const isActive = useMemo(() => {
    return (href: string) => {
      if (href.startsWith("#")) {
        return isHome && activeHash === href;
      }
      // Route link
      return pathname?.startsWith(href);
    };
  }, [pathname, activeHash, isHome]);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-blue-100">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
        <Link href="#" className="text-xl font-semibold text-blue-700 tracking-wide">
          BlueSmile Family Dental
        </Link>
        <nav className="hidden md:flex gap-6 text-sm text-blue-900">
          {NAV.map((n) => {
            const isSection = n.href.startsWith("#");
            if (isSection) {
              // On home, use a plain anchor to scroll. On other routes, navigate to home with hash.
              return isHome ? (
                <a
                  key={n.href}
                  href={n.href}
                  className={`hover:text-blue-600 ${isActive(n.href) ? "text-blue-700 font-semibold" : ""}`}
                  onClick={() => setActiveHash(n.href)}
                >
                  {n.label}
                </a>
              ) : (
                <Link
                  key={n.href}
                  href={`/${n.href}`}
                  className={`hover:text-blue-600 ${isActive(n.href) ? "text-blue-700 font-semibold" : ""}`}
                >
                  {n.label}
                </Link>
              );
            }
            // Route link (e.g., /about)
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`hover:text-blue-600 ${isActive(n.href) ? "text-blue-700 font-semibold" : ""}`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <a href="#appointment" className="md:hidden inline-flex items-center px-3 py-2 rounded bg-blue-600 text-white text-sm">
          Book
        </a>
      </div>
    </header>
  );
}

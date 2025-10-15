"use client";

import Link from "next/link";

export default function TopBar() {
  return (
    <div className="w-full bg-blue-900 text-white text-sm">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">Douala Bonaberi, rail 020487</span>
          <a href="tel:+237650216011" className="underline underline-offset-2">
            +237650216011
          </a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" aria-label="Facebook" className="hover:opacity-80">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.563 9.874v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.771-1.63 1.562V12h2.773l-.443 2.887h-2.33v6.987A10.002 10.002 0 0 0 22 12"/></svg>
          </Link>
          <Link href="#" aria-label="Instagram" className="hover:opacity-80">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3m-5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10m6.5-.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"/></svg>
          </Link>
          <Link href="#" aria-label="Twitter" className="hover:opacity-80">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 5.96c-.75.33-1.56.55-2.41.66a4.15 4.15 0 0 0 1.82-2.3 8.3 8.3 0 0 1-2.63 1.01 4.14 4.14 0 0 0-7.04 3.77 11.75 11.75 0 0 1-8.53-4.32 4.14 4.14 0 0 0 1.28 5.52 4.1 4.1 0 0 1-1.87-.52v.05a4.14 4.14 0 0 0 3.32 4.06c-.46.12-.95.18-1.45.07a4.14 4.14 0 0 0 3.86 2.86A8.31 8.31 0 0 1 2 19.54a11.74 11.74 0 0 0 6.35 1.86c7.62 0 11.79-6.31 11.79-11.79 0-.18-.01-.36-.02-.54A8.43 8.43 0 0 0 22 5.96Z"/></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

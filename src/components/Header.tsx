"use client";

import Link from "next/link";

export default function Header() {
  return (
  <header className="w-full border-b border-black/6 dark:border-white/6 bg-transparent">
      <div className="mx-auto flex max-w-5xl items-center justify-between py-4 px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Showroom
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="#projects" className="hover:underline">
            Projects
          </Link>
          <Link href="#about" className="hover:underline">
            About
          </Link>
          <Link href="#contact" className="rounded-md border px-3 py-1 text-sm hover:bg-black/[.04] dark:hover:bg-white/[.04]">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

"use client";

export default function Footer() {
  return (
  <footer className="w-full border-t border-black/6 dark:border-white/6">
      <div className="mx-auto max-w-5xl py-6 px-6 text-sm text-zinc-600 dark:text-zinc-400">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Showroom — Built with Next.js</span>
          <span className="text-xs">Designed for showcasing projects</span>
        </div>
      </div>
    </footer>
  );
}

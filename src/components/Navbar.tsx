"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Command, Menu, Search, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const activeId =
    portfolioData.navigation.find((item) => item.href === pathname)?.id ?? "";
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
      if (event.key === "Escape") {
        setMobileOpen(false);
        setPaletteOpen(false);
      }
    };
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-rule/80 bg-paper/85 backdrop-blur-xl">
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-accent via-cyan-500 to-violet-500"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 sm:px-8"
      >
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          onClick={handleNavClick}
        >
          {portfolioData.personal.wordmark}
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-5 lg:flex">
          {portfolioData.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={handleNavClick}
                  className={`relative py-1 text-sm transition-colors ${
                    isActive
                      ? "font-medium text-accent"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-accent"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden h-10 items-center gap-2 rounded-full border border-rule bg-surface px-3 text-xs text-ink-muted hover:text-accent sm:inline-flex"
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Jump to</span>
            <span className="rounded border border-rule px-1.5 py-0.5 font-mono">Ctrl K</span>
          </button>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-rule bg-surface text-ink transition-colors hover:border-accent/40 hover:text-accent lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-rule bg-surface shadow-sm lg:hidden"
          >
            <ul className="mx-auto flex max-w-5xl flex-col px-6 py-3 sm:px-8">
              {portfolioData.navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={handleNavClick}
                      className={`block rounded-md px-3 py-2.5 text-sm transition-colors ${
                        isActive
                          ? "bg-accent-soft font-medium text-accent"
                          : "text-ink-secondary hover:bg-paper hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/55 px-4 pt-24 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setPaletteOpen(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              className="w-full max-w-lg rounded-2xl border border-rule bg-surface p-3 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
            >
              <div className="flex items-center gap-2 border-b border-rule px-2 pb-3">
                <Search className="h-4 w-4 text-ink-muted" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search pages or projects..."
                  className="h-9 w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
                />
                <kbd className="rounded border border-rule px-2 py-1 font-mono text-[10px] text-ink-muted">ESC</kbd>
              </div>
              <div className="mt-2 max-h-72 overflow-y-auto">
                {[...portfolioData.navigation.map((item) => ({ label: item.label, href: item.href, section: true })),
                  ...portfolioData.projects.map((project) => ({ label: project.title, href: `/projects/${project.slug}`, section: false }))]
                  .filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setPaletteOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-ink-secondary hover:bg-accent-soft hover:text-accent"
                    >
                      <span>{item.label}</span>
                      {item.section && <Command className="h-3.5 w-3.5" />}
                    </Link>
                  ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

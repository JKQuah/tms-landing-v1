"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "../ui/button";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [atTop, setAtTop] = useState(true);
  const [floating, setFloating] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("zonnetix-theme");
    const initial = stored === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setAtTop(window.scrollY <= 12);
      setFloating(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.localStorage.setItem("zonnetix-theme", next);
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return (
      pathname.startsWith(href.split("#")[0]) && href.split("#")[0] !== "/"
    );
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      {/* ── Full-width bar (at top of page) ─────────────────────────── */}
      <div
        className={`pointer-events-auto absolute inset-x-0 top-0 transition-all duration-300 ${
          floating
            ? "opacity-0 -translate-y-2 pointer-events-none"
            : "opacity-100 translate-y-0"
        } ${
          !atTop
            ? "navbar-blur border-b border-slate-200/70 dark:border-slate-800/70 shadow-sm"
            : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo/light.png"
              alt="Zonnetix"
              width={120}
              height={32}
              className="h-7 w-auto dark:hidden"
              priority
            />
            <Image
              src="/logo/dark.png"
              alt="Zonnetix"
              width={120}
              height={32}
              className="h-7 w-auto hidden dark:block"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive(link.href)
                    ? "text-primary bg-primary/8"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* <button
              onClick={toggleTheme}
              className="hidden md:flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button> */}
            <Link href="" className="hidden md:block">
              <Button variant="secondary" className="text-sm px-4 py-2 h-9">
                Try Yourself
              </Button>
            </Link>
            <Link href="/contact" className="hidden md:block">
              <Button variant="cta" className="text-sm px-4 py-2 h-9">
                Ask for Demo
              </Button>
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Floating pill (after scrolling 60 px) ───────────────────── */}
      <div
        className={`pointer-events-auto absolute inset-x-0 top-0 flex justify-center pt-3 transition-all duration-300 ${
          floating
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200/80 dark:border-slate-700/60 bg-white/92 dark:bg-slate-900/92 backdrop-blur-xl shadow-lg shadow-black/6">
          {/* Logo */}
          <Link href="/" className="flex items-center mr-2">
            <Image
              src="/logo/light.png"
              alt="Zonnetix"
              width={100}
              height={28}
              className="h-6 w-auto dark:hidden"
              priority
            />
            <Image
              src="/logo/dark.png"
              alt="Zonnetix"
              width={100}
              height={28}
              className="h-6 w-auto hidden dark:block"
              priority
            />
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  isActive(link.href)
                    ? "text-primary bg-primary/8"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 ml-2">
            {/* <button
              onClick={toggleTheme}
              className="hidden md:flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === "light" ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </button> */}
            <Link href="/contact" className="hidden md:block">
              <Button
                variant="cta"
                className="text-xs px-3.5 py-1.5 h-7 rounded-full"
              >
                Ask for Demo
              </Button>
            </Link>

            {/* Mobile toggle in pill */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex md:hidden h-8 w-8 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile menu (shared, shown below whichever bar is active) ── */}
      {mobileOpen && (
        <div
          className={`pointer-events-auto border-t border-slate-200/60 dark:border-slate-800/60 navbar-blur md:hidden px-4 py-4 ${
            floating ? "mt-15" : "mt-16"
          }`}
        >
          <nav className="flex flex-col gap-1 mb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive(link.href)
                    ? "text-primary bg-primary/8"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>
            <Button variant="secondary" className="flex-1 text-sm h-9">
              Login
            </Button>
            <Link href="/pricing" className="flex-1">
              <Button className="w-full text-sm h-9">Get Started</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConnectButton } from "@/components/wallet/ConnectButton";
import { useIsClient } from "@/hooks/useIsClient";

function subscribeToScroll(onChange: () => void): () => void {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function isScrolledPastHero(): boolean {
  return window.scrollY > 24;
}

const menuLinks = [
  { href: "/swap", label: "Swap" },
  { href: "/liquidity", label: "Liquidity" },
  { href: "/earn", label: "Earn" },
  { href: "/stitan", label: "sTitan" },
  { href: "/borrow", label: "Borrow" },
  { href: "/governance", label: "Governance" },
  { href: "/faucet", label: "Faucet" },
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const mounted = useIsClient();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrolled = useSyncExternalStore(subscribeToScroll, isScrolledPastHero, () => false);
  // Navigating closes the mobile menu; adjusted while rendering the new route, not in an effect.
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setMobileMenuOpen(false);
  }
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuPanelRef = useRef<HTMLDivElement | null>(null);

  const isHomepage = pathname === "/";
  const isHeroVisible = isHomepage && !scrolled;
  const showFloatingChrome = !isHomepage || scrolled || mobileMenuOpen;

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (menuButtonRef.current?.contains(target)) return;
      if (menuPanelRef.current?.contains(target)) return;
      setMobileMenuOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // Zero height, so it overlays the page: it starts below the address notice and sticks once that scrolls away.
  return (
    <header className="sticky inset-x-0 top-0 z-50 h-0">
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            aria-hidden="true"
            className="fixed inset-0 z-0 bg-transparent"
            onClick={() => setMobileMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
          />
        )}
      </AnimatePresence>

      <motion.div
        className="relative z-10 mt-4 w-full px-4 md:px-6"
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.62, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={cn(
            "relative w-full p-2 transition-all duration-300",
            isHomepage ? "text-[var(--color-warm-50)]" : "text-[var(--color-foreground)]"
          )}
        >
          <div className="grid grid-cols-[1fr_40px] items-center">
            <motion.div
              className="flex items-center"
              initial={{
                opacity: 0,
                y: prefersReducedMotion ? 0 : 28,
                scaleY: prefersReducedMotion ? 1 : 1.28,
                scaleX: prefersReducedMotion ? 1 : 0.94,
              }}
              animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.9,
                ease: [0.16, 1, 0.3, 1],
                delay: prefersReducedMotion ? 0 : 0.08,
              }}
              style={{ transformOrigin: "center bottom" }}
            >
            <Link
              href="/"
              className={cn(
                "ml-2 inline-flex h-11 items-center justify-self-start rounded-xl px-3 transition-all duration-300 sm:ml-3",
                showFloatingChrome
                  ? "bg-[var(--color-background)]/96 text-[var(--color-foreground)] shadow-[0_14px_28px_rgba(0,0,0,0.06)] backdrop-blur-sm"
                  : "bg-transparent text-[var(--color-warm-50)]"
              )}
            >
              <Image
                src={isHeroVisible ? "/titan-logo.svg" : "/titan-logo-black.svg"}
                alt="Titan"
                width={48}
                height={48}
                className="block h-8 w-auto sm:h-9"
              />
            </Link>
            </motion.div>

            <motion.button
              ref={menuButtonRef}
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className={cn(
                "flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-all duration-300",
                mobileMenuOpen
                  ? "border-[#243025] bg-[#243025] text-[#e1ded6]"
                  : isHeroVisible
                    ? "border-white/30 bg-transparent text-[var(--color-warm-50)]"
                    : "border-[color:color-mix(in_srgb,var(--color-foreground)_15%,transparent)] bg-[var(--color-background)]/96 text-[var(--color-foreground)] shadow-[0_14px_28px_rgba(0,0,0,0.06)] backdrop-blur-sm"
              )}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.56,
                ease: [0.16, 1, 0.3, 1],
                delay: prefersReducedMotion ? 0 : 0.14,
              }}
            >
              {/* Both icons stay mounted so the hamburger and close icons crossfade with a rotation */}
              <span className="relative block h-[18px] w-[18px]" aria-hidden="true">
                <motion.span
                  className="absolute inset-0"
                  initial={false}
                  animate={
                    mobileMenuOpen
                      ? { opacity: 0, rotate: prefersReducedMotion ? 0 : -90, scale: prefersReducedMotion ? 1 : 0.5 }
                      : { opacity: 1, rotate: 0, scale: 1 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Menu className="h-[18px] w-[18px]" />
                </motion.span>
                <motion.span
                  className="absolute inset-0"
                  initial={false}
                  animate={
                    mobileMenuOpen
                      ? { opacity: 1, rotate: 0, scale: 1 }
                      : { opacity: 0, rotate: prefersReducedMotion ? 0 : 90, scale: prefersReducedMotion ? 1 : 0.5 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <X className="h-[18px] w-[18px]" />
                </motion.span>
              </span>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={menuPanelRef}
            className="mt-2 w-full rounded-xl bg-[var(--color-background)] px-4 py-4 text-[var(--color-foreground)] shadow-[0_14px_28px_rgba(0,0,0,0.06)] sm:ml-auto sm:max-w-[360px]"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -10, scale: prefersReducedMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8, scale: prefersReducedMotion ? 1 : 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid gap-y-1">
              {menuLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "inline-flex items-center justify-between rounded-xl px-3 py-2.5 text-[18px] leading-[1.25] tracking-[-0.02em] transition-colors duration-200",
                      isActive
                        ? "bg-[var(--color-secondary)] text-[var(--color-foreground)]"
                        : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-foreground)]"
                    )}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {mounted && (
              <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                <ConnectButton inMobileMenu />
              </div>
            )}
          </motion.div>
        )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { config } from "@/config";
import { Reveal } from "@/components/motion/Reveal";

const productLinks = [
  { href: "/swap", label: "Swap" },
  { href: "/liquidity", label: "Liquidity" },
  { href: "/earn", label: "Earn" },
  { href: "/borrow", label: "Borrow" },
  { href: "/stitan", label: "sTitan" },
  { href: "/faucet", label: "Faucet" },
  { href: "/governance", label: "Governance" },
];

const productColumns = [
  productLinks.slice(0, 4),
  productLinks.slice(4),
];

const resourceLinks = [
  { href: config.links.github, label: "GitHub" },
];

const footerSections = [
  { title: "Product", links: productColumns[0] },
  { title: "More", links: productColumns[1] },
  { title: "Resources", links: resourceLinks },
];

const footerYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[var(--color-titan-green-dark)] text-[var(--color-warm-50)]">
      <div className="px-4 sm:px-5 md:px-6 lg:px-8">
        {/* Studio brand on the left two fifths; the link columns share the rest evenly. */}
        <div className="mx-auto grid max-w-[1880px] gap-12 py-16 md:py-20 lg:grid-cols-5 xl:py-24">
          <Reveal className="flex flex-col lg:col-span-2" y={40}>
            <a
              href="https://pzza.works"
              target="_blank"
              rel="noreferrer"
              aria-label="pzza.works"
              className="flex w-fit"
            >
              <Image
                src="/pzzaworks-logo.svg"
                alt="pzzaworks"
                width={1986}
                height={792}
                unoptimized
                className="block h-[72px] w-auto"
              />
            </a>
            <p className="mt-6 text-[17px] leading-[1.4] font-[350] tracking-[-0.03em] text-white/70">
              Swap, stake, borrow, add liquidity, and vote.
            </p>
            <p className="mt-3 text-[15px] tracking-[-0.02em] text-white/52">
              © {footerYear}{" "}
              <a
                href="https://pzza.works"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                pzza.works
              </a>
              {" · Made by "}
              <a
                href="https://berkekiran.com/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                Berke Kiran
              </a>
            </p>
          </Reveal>
          <Reveal
            className="grid grid-cols-2 gap-x-16 gap-y-10 min-[540px]:grid-cols-3 lg:col-span-3"
            delay={0.08}
            y={40}
          >
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-5">
                <p className="text-[17px] leading-[1.18] uppercase text-white/52">
                  {section.title}
                </p>
                <nav className="flex flex-col gap-4">
                  {section.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer nofollow"
                          : undefined
                      }
                      className="text-[17px] leading-[1.18] font-[350] tracking-[-0.03em] text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </footer>
  );
}

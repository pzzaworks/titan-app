import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import { homeFaqItems } from "@/components/pages/home-faq";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildFaqSchema, createPageMetadata } from "@/lib/seo";

const faqSchema = buildFaqSchema(homeFaqItems);

export const metadata: Metadata = createPageMetadata({
  description:
    "Titan DeFi is a DeFi super app on Sepolia: swap on Uniswap V4, add liquidity, stake TITAN, borrow tUSD and vote, with a faucet for free testnet tokens.",
  path: "/",
  keywords: [
    "titan defi",
    "sepolia defi app",
    "ethereum testnet defi",
    "defi super app",
    "experimental defi",
    "sepolia dapp",
  ],
  ogImage: "/og-image.png",
});

export default function Page() {
  return (
    <>
      <StructuredData data={[faqSchema]} />
      <HomePage />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { StructuredData } from "@/components/seo/StructuredData";
import { PageContainer } from "@/components/shared/PageContainer";
import { config } from "@/config";
import {
  buildFaqSchema,
  createPageMetadata,
  seoConfig,
  type FaqItem,
  type JsonLdNode,
} from "@/lib/seo";

const path = "/how-titan-works";
const pageUrl = `${seoConfig.siteUrl}${path}`;
const title = "How Titan works";
const description =
  "How Titan DeFi works on Ethereum Sepolia: swaps through a Uniswap v4 pool, sTITAN liquid staking, and tUSD borrowing against TITAN, with every contract address.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
  keywords: [
    "how titan defi works",
    "uniswap v4 sepolia swap",
    "stitan staking",
    "tusd borrowing",
    "titan contract addresses",
    "sepolia defi contracts",
  ],
});

const explorerUrl = (address: string) => `https://sepolia.etherscan.io/address/${address}`;

interface Flow {
  name: string;
  route: string[];
  description: string;
  href: string;
  linkLabel: string;
}

// Each flow lists the contracts a transaction passes through, in call order.
const flows: Flow[] = [
  {
    name: "Swap",
    route: ["Wallet", "SwapRouter", "Uniswap v4 PoolManager", "TITAN/WETH pool"],
    description:
      "The SwapRouter takes the input token, opens a PoolManager unlock, swaps exact input against the TITAN/WETH pool (0.3% fee, no hooks), and returns any unfilled input. Quotes come from the Uniswap v4 Quoter and pool state from StateView. The pool holds WETH, so ETH is wrapped to WETH before it can be swapped for TITAN.",
    href: "/swap",
    linkLabel: "Open Swap",
  },
  {
    name: "sTITAN staking",
    route: ["Wallet", "StakedTitan", "sTITAN shares"],
    description:
      "Depositing TITAN mints sTITAN shares at the current exchange rate. Rewards accrue to the TITAN backing those shares, so the exchange rate rises instead of your balance. sTITAN carries ERC20Votes voting power, delegated to yourself on your first deposit, and the Governor counts it for proposals.",
    href: "/stitan",
    linkLabel: "Open sTitan",
  },
  {
    name: "tUSD borrowing",
    route: ["Wallet", "Vault", "TitanUSD (tUSD)"],
    description:
      "The Vault holds TITAN as collateral and mints tUSD against it, up to a 150% minimum collateral ratio. A position below 110% can be liquidated: the liquidator repays tUSD and receives that value in TITAN plus a 10% bonus. Debt carries no interest. The TITAN price is set by an admin as a testnet stand-in for an oracle.",
    href: "/borrow",
    linkLabel: "Open Borrow",
  },
];

interface ContractEntry {
  name: string;
  role: string;
  address: `0x${string}`;
}

const { contracts } = config;

const titanContracts: ContractEntry[] = [
  { name: "TitanToken", role: "TITAN, the ERC-20 token", address: contracts.titanToken },
  { name: "StakedTitan", role: "sTITAN liquid staking and voting power", address: contracts.stakedTitan },
  { name: "Vault", role: "TITAN collateral and tUSD debt", address: contracts.vault },
  { name: "TitanUSD", role: "tUSD, minted by the Vault", address: contracts.titanUsd },
  { name: "SwapRouter", role: "Swaps through the Uniswap v4 pool", address: contracts.swapRouter },
  { name: "LiquidityRouter", role: "TITAN/WETH pool positions", address: contracts.liquidityRouter },
  { name: "Earn", role: "TITAN staking rewards", address: contracts.earn },
  { name: "Governor", role: "Proposals and sTITAN votes", address: contracts.governance },
  { name: "Faucet", role: "Test TITAN for new wallets", address: contracts.faucet },
];

const uniswapContracts: ContractEntry[] = [
  { name: "PoolManager", role: "Uniswap v4 singleton holding the pool", address: contracts.poolManager },
  { name: "Quoter", role: "Swap quotes", address: contracts.quoter },
  { name: "StateView", role: "Pool price and liquidity reads", address: contracts.stateView },
  { name: "WETH", role: "Wrapped Ether, the pool's other side", address: contracts.weth },
];

const contractGroups = [
  { title: "Titan contracts", entries: titanContracts },
  { title: "Uniswap v4 and WETH", entries: uniswapContracts },
];

// Shared by the visible FAQ and the FAQPage JSON-LD so both carry identical text.
const faqItems: FaqItem[] = [
  {
    question: "Does Titan DeFi use real money?",
    answer:
      "No. Titan DeFi runs only on the Ethereum Sepolia testnet and uses test tokens with no real value. The contracts are unaudited and meant for trying DeFi flows, not for mainnet funds.",
  },
  {
    question: "How does a Titan swap reach Uniswap v4?",
    answer:
      "Your wallet calls the Titan SwapRouter, which unlocks the Uniswap v4 PoolManager and swaps exact input against the TITAN/WETH pool with a 0.3% fee. If the output is below your minimum, the whole swap reverts.",
  },
  {
    question: "How does sTITAN earn rewards?",
    answer:
      "sTITAN is a share of the TITAN held by the StakedTitan contract. Rewards are added to that TITAN over time, so each sTITAN redeems for more TITAN while your sTITAN balance stays the same.",
  },
  {
    question: "How much tUSD can I borrow?",
    answer:
      "Your TITAN collateral must stay worth at least 150% of your tUSD debt, and the minimum debt is 1 tUSD. Borrowing has no interest, and you can repay at any time.",
  },
  {
    question: "When can a tUSD position be liquidated?",
    answer:
      "When its collateral ratio falls below 110%. A liquidator then repays some or all of the debt and receives the same value in TITAN plus a 10% bonus from the collateral.",
  },
  {
    question: "Where do I get TITAN to try it?",
    answer:
      "Claim test TITAN from the faucet once every 24 hours with a wallet on Sepolia. You also need a little Sepolia ETH for gas.",
  },
];

const schema: JsonLdNode[] = [
  {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${pageUrl}#article`,
    headline: title,
    description,
    url: pageUrl,
    inLanguage: "en",
    about: { "@id": `${seoConfig.siteUrl}/#app` },
    isPartOf: { "@id": `${seoConfig.siteUrl}/#website` },
    publisher: { "@id": "https://pzza.works/#organization" },
  },
  buildFaqSchema(faqItems),
];

const sectionTitleClass =
  "font-display text-[32px] leading-[0.98] font-[300] tracking-[-0.025em] text-[var(--color-foreground)] md:text-[40px]";
const bodyClass =
  "text-[17px] leading-[1.4] font-[350] tracking-[-0.02em] text-[var(--color-muted-foreground)]";

export default function HowTitanWorksPage() {
  return (
    <>
      <StructuredData data={schema} />
      <PageContainer>
        <article className="mx-auto max-w-3xl">
          <Reveal className="mb-14 text-center">
            <h1 className="mb-3 font-display text-[44px] leading-[0.95] font-[300] tracking-[-0.03em] text-[var(--color-foreground)] sm:text-[56px]">
              How Titan works
            </h1>
            <p className="mx-auto max-w-xl text-[17px] leading-[1.28] text-[var(--color-muted-foreground)]">
              Titan DeFi is a testnet app on Ethereum Sepolia. It swaps through a Uniswap v4 pool,
              stakes TITAN into sTITAN, and lends tUSD against TITAN collateral.
            </p>
          </Reveal>

          <section aria-labelledby="architecture" className="mb-16">
            <h2 id="architecture" className={sectionTitleClass}>
              Architecture
            </h2>
            <p className={`mt-4 ${bodyClass}`}>
              Titan is a web interface over its own contracts on Sepolia. Your wallet signs every
              transaction; there is no Titan backend holding funds. TITAN, an ERC-20 token, is the
              asset all three flows share.
            </p>
            <div className="mt-8 space-y-4">
              {flows.map((flow) => (
                <div key={flow.name} className="titan-card p-6">
                  <h3 className="font-display text-[26px] leading-[1.1] font-[350] tracking-[-0.02em] text-[var(--color-foreground)]">
                    {flow.name}
                  </h3>
                  <p className="mt-3 font-mono text-[13px] leading-[1.5] text-[var(--color-foreground)]">
                    {flow.route.join(" → ")}
                  </p>
                  <p className={`mt-3 ${bodyClass}`}>{flow.description}</p>
                  <Link
                    href={flow.href}
                    className="mt-4 inline-flex text-[16px] font-[350] text-[var(--color-titan-green-text)] underline-offset-4 hover:underline"
                  >
                    {flow.linkLabel}
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="contracts" className="mb-16">
            <h2 id="contracts" className={sectionTitleClass}>
              Contract addresses
            </h2>
            <p className={`mt-4 ${bodyClass}`}>
              All contracts are on Ethereum Sepolia (chain ID {config.defaultChain.id}). Each
              address opens on Sepolia Etherscan.
            </p>
            {contractGroups.map((group) => (
              <div key={group.title} className="mt-8">
                <h3 className="font-display text-[24px] leading-[1.1] font-[350] tracking-[-0.02em] text-[var(--color-foreground)]">
                  {group.title}
                </h3>
                <dl className="mt-3 divide-y divide-[var(--color-border)]">
                  {group.entries.map((entry) => (
                    <div
                      key={entry.name}
                      className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
                    >
                      <dt>
                        <span className="text-[17px] font-[350] tracking-[-0.02em] text-[var(--color-foreground)]">
                          {entry.name}
                        </span>
                        <span className="block text-[15px] leading-[1.35] text-[var(--color-muted-foreground)]">
                          {entry.role}
                        </span>
                      </dt>
                      <dd>
                        <a
                          href={explorerUrl(entry.address)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[13px] break-all text-[var(--color-foreground)] underline-offset-4 hover:underline"
                        >
                          {entry.address}
                        </a>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </section>

          <section aria-labelledby="faq">
            <h2 id="faq" className={sectionTitleClass}>
              FAQ
            </h2>
            <div className="mt-4 divide-y divide-[var(--color-border)]">
              {faqItems.map((item) => (
                <div key={item.question} className="py-6">
                  <h3 className="font-display text-[24px] leading-[1.08] font-[350] tracking-[-0.02em] text-[var(--color-foreground)]">
                    {item.question}
                  </h3>
                  <p className={`mt-3 max-w-[68ch] ${bodyClass}`}>{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </PageContainer>
    </>
  );
}

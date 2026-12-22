import { seoConfig } from "@/lib/seo";

/**
 * Tells visitors which address is the real one. The old domain will leave our
 * hands, and whoever registers it next could put up a copy that asks for a
 * wallet. It scrolls away with the page; the navbar then sticks to the top.
 */
export function AddressNotice() {
  return (
    <aside
      aria-label="Official address"
      className="flex h-[var(--address-notice-height)] shrink-0 items-center justify-center bg-[var(--color-titan-green)] px-4 text-center text-[14px] leading-[1.3] text-[var(--color-titan-black)] md:text-[15px]"
    >
      <p className="max-w-[340px] text-balance md:max-w-none">
        <strong className="font-semibold">Titan now lives only at {new URL(seoConfig.siteUrl).host}.</strong>{" "}
        {seoConfig.retiredDomain} is being retired, so never connect a wallet there.
      </p>
    </aside>
  );
}

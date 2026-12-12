import { createOgImage, ogContentType, ogImageSize } from "@/lib/og";

export const alt = "How Titan DeFi works on Sepolia";
export const size = ogImageSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage({
    title: "How Titan works",
  });
}

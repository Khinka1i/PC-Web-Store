"use client";

/** Resize Pexels photos on Pexels' own CDN instead of the local optimizer. */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.pexels.com/")) {
    return `${src}?auto=compress&cs=tinysrgb&w=${width}`;
  }
  return src;
}

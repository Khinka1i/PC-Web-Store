"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({ images, alt, badge }: { images: string[]; alt: string; badge?: React.ReactNode }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col-reverse gap-3 self-start xl:flex-row">
      <div className="no-scrollbar flex gap-3 overflow-x-auto xl:flex-col">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
              active === i ? "border-volt" : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
      <div className="group relative aspect-[4/3] w-full overflow-hidden xl:flex-1 rounded-[1.75rem] border border-line bg-panel">
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            priority={i === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`object-cover transition duration-500 group-hover:scale-[1.03] ${active === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {badge}
      </div>
    </div>
  );
}

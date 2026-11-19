"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";

type Props = {
  title: string;
  desc: string;
  img: string;
  /** Si existe una página pública del servicio, la tarjeta es un enlace rastreable a ella. */
  href?: string;
  selected?: boolean;
  onSelect?: () => void;
};

export default function ServiceCard({ title, desc, img, href, selected, onSelect }: Props) {
  const [isLoading, setIsLoading] = useState(true);

  const className = clsx(
    "group relative block h-full w-full overflow-hidden rounded-lg border bg-white text-left shadow-sm outline-none transition-all duration-300",
    "hover:-translate-y-1 hover:shadow-xl focus:shadow-xl",
    selected
      ? "ring-2 ring-[#33C3C9]"
      : "ring-1 ring-black/5 hover:ring-[#33C3C9]/60 focus-visible:ring-2 focus-visible:ring-[#33C3C9]"
  );

  const content = (
    <>
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={img}
          alt={title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 33vw, 400px"
          className={clsx(
            "object-cover transition-transform duration-500 ease-out",
            "group-hover:scale-[1.06] group-focus:scale-[1.06]",
            isLoading ? "scale-105 blur-sm" : "blur-0"
          )}
          onLoad={() => setIsLoading(false)}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/70 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#173C61] shadow-sm">
          Servicio
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold tracking-tight text-[#173C61]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
        <span className="mt-4 inline-flex text-sm font-semibold text-[#218F93]">
          Ver detalles
        </span>
      </div>

      <span
        className={clsx(
          "pointer-events-none absolute inset-0 rounded-lg ring-0 ring-[#33C3C9] transition-[box-shadow] duration-300",
          selected ? "ring-2" : "ring-0"
        )}
      />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onSelect} className={className}>
      {content}
    </button>
  );
}

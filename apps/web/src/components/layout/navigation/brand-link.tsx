"use client";

import Link from "next/link";
import Image from "next/image";


export function BrandLink() {
  return (
    <Link
      href="/"
      className="group flex shrink-0 cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-85"
    >
      <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#0F5132]">
        <Image
          src="/WebLogo.jpeg"
          alt=""
          width={64}
          height={64}
          priority
          className="size-full scale-[1.65] object-cover"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-heading text-sm font-bold tracking-tight text-cobalt transition-colors group-hover:text-[#C85A32] sm:text-lg">
          Thrift Hub
        </span>
        <span className="hidden text-[10px] font-medium tracking-widest text-ink-muted uppercase sm:block">
          Lahore • Pakistan
        </span>
      </div>
    </Link>
  );
}

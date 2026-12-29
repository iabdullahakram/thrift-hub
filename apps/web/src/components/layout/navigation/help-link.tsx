"use client";

import { Question } from "@phosphor-icons/react";
import Link from "next/link";


export function HelpLink() {
  return (
    <Link
      href="/help"
      title="Help Center"
      aria-label="Help Center"
      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-paper/60 text-ink transition-colors hover:border-ink/40 hover:bg-white hover:text-cobalt"
    >
      <Question size={17} weight="duotone" />
    </Link>
  );
}

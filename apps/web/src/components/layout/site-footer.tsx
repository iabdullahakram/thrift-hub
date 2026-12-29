"use client";

import { ArrowUpRight } from "@phosphor-icons/react";


export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-wordmark" href="#">
        Thrift <span>Hub</span>
      </a>
      <span>Thoughtful finds. A little more trust.</span>
      <a href="#trust">
        How it works <ArrowUpRight aria-hidden="true" size={14} />
      </a>
    </footer>
  );
}

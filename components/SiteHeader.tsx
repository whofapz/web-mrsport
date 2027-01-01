"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export type NavLabels = Record<"katalog" | "printing" | "sewa" | "proses" | "partner" | "kontak", string>;
const links: { href: string; key: keyof NavLabels; label: string }[] = [
  { href: "/katalog", key: "katalog", label: "Katalog" },
  { href: "/printing", key: "printing", label: "Printing" },
  { href: "/sewa-jersey", key: "sewa", label: "Sewa" },
  { href: "/proses-produksi", key: "proses", label: "Proses" },
  { href: "/partner", key: "partner", label: "Partner" },
  { href: "/kontak", key: "kontak", label: "Kontak" },
];

export default function SiteHeader({ logo, wa, labels }: { logo: string; wa: string; labels: NavLabels }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="nav">
      <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="MR Sport Apparel">
        <Image className="brand-logo" src={logo} alt="MR Sport Apparel" width={42} height={42} priority />
        <span>MR SPORT<small>APPAREL</small></span>
      </Link>

      <nav className="nav-links">
        {links.map((l) => (
          <Link key={l.href} href={l.href}>{labels[l.key] || l.label}</Link>
        ))}
      </nav>

      <a className="nav-cta" href={wa}>Chat WhatsApp <b><WhatsAppIcon /></b></a>

      <button className={`nav-toggle ${open ? "is-open" : ""}`} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span /><span /><span />
      </button>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open ? true : undefined}>
        <nav>
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${80 + i * 40}ms` }}>
              <small>0{i + 1}</small>{labels[l.key] || l.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a className="button primary" href={wa} onClick={() => setOpen(false)}>Chat WhatsApp <b><WhatsAppIcon /></b></a>
          <p>Segoroyoso, Bantul<br />Yogyakarta 55791</p>
        </div>
      </div>
    </header>
  );
}

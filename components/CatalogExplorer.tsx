"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { JerseyItem } from "@/data/catalog";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function CatalogExplorer({ catalog, whatsapp }: { catalog: JerseyItem[]; whatsapp: string }) {
  const orderLink = (item: JerseyItem) =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Halo MR Sport, saya mau pesan desain ini:\n\nDesain: ${item.name}\nCatatan: ${item.note}\n\nMohon info harga dan estimasi produksinya.`)}`;
  const [selected, setSelected] = useState<JerseyItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        return;
      }
      if (e.key !== "Tab" || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const opener = openerRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [selected]);

  const open = (item: JerseyItem) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setSelected(item);
  };

  return (
    <>
      <div className="product-grid">
        {catalog.map((item) => (
          <article className="product product-hover" key={item.id}>
            <button className="product-visual" onClick={() => open(item)} aria-label={`Lihat detail ${item.name}`}>
              <Image 
                src={item.image} 
                alt={`Jersey ${item.name}`} 
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                style={{ objectFit: "contain" }}
              />
              <span className="product-index">MR SPORT</span>
              <span className="product-overlay"><b>Lihat detail</b><em>↗</em></span>
            </button>
            <div className="product-meta">
              <div><b>{item.name}</b><small>Warna, logo, nama, nomor bisa di-custom</small></div>
              <a href={orderLink(item)} onClick={(e) => e.stopPropagation()} aria-label={`Pesan desain ${item.name} lewat WhatsApp`}><WhatsAppIcon /></a>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div ref={modalRef} className="modal" role="dialog" aria-modal="true" aria-label={`Detail ${selected.name}`} onClick={(e) => e.stopPropagation()}>
            <button ref={closeRef} className="modal-close" onClick={() => setSelected(null)} aria-label="Tutup detail">×</button>
            <div className="modal-visual">
              <Image src={selected.image} alt={`Jersey ${selected.name}`} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "contain" }} />
              <span className="modal-image-index">MR SPORT / {String(catalog.indexOf(selected) + 1).padStart(2, "0")}</span>
            </div>
            <div className="modal-body">
              <p className="eyebrow">Contoh desain {String(catalog.indexOf(selected) + 1).padStart(2, "0")}</p>
              <h3>{selected.name}</h3>
              <p className="modal-note">{selected.note}</p>
              <dl className="spec-list"><div><dt>Minimal</dt><dd>8 pcs</dd></div><div><dt>Bonus</dt><dd>Setiap order 12 pcs gratis 1 pcs dan berkelipatan</dd></div></dl>
              <a className="button primary" href={orderLink(selected)}>Pesan desain ini <b><WhatsAppIcon /></b></a>
              <p className="fine-print">Bisa diubah warna, logo, nama, dan nomor. Biaya final dikonfirmasi admin.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

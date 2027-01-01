"use client";

import Link from "next/link";
import Image from "next/image";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Hero from "@/components/Hero";
import Jersey from "@/components/Jersey";
import Reveal from "@/components/Reveal";
import TestimonialSlider from "@/components/TestimonialSlider";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";
import { useDraft } from "@/lib/draft";
import type { JerseyItem } from "@/data/catalog";

export default function HomeView({ content, catalog }: { content: Record<string, string>; catalog: JerseyItem[] }) {
  const { values, catalog: draftCatalog } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const items = draftCatalog ?? catalog;
  const featured = items.slice(0, 3);
  const t = (key: string) => contentText(c, key);
  const wa = waLink(c, "Halo MR Sport, saya ingin konsultasi jersey custom.");
  const faqs = [1, 2, 3, 4, 5].map((n) => ({ q: t(`home.faq${n}.q`), a: t(`home.faq${n}.a`) }));
  const whyItems = [1, 2, 3, 4].map((n) => ({ title: t(`home.why.item${n}.title`), text: t(`home.why.item${n}.text`) }));
  const steps = [1, 2, 3].map((n) => ({ title: t(`home.proses.step${n}.title`), text: t(`home.proses.step${n}.text`) }));
  const offerCards = [1, 2, 3].map((n) => ({ title: t(`home.offer.card${n}.title`), items: t(`home.offer.card${n}.items`).split("\n").filter(Boolean) }));

  return (
    <main>
      <Hero content={c} />

      <section className="marquee" aria-hidden="true">
        <span>{t("home.marquee.1")}</span><i>✦</i><span>{t("home.marquee.2")}</span><i>✦</i><span>{t("home.marquee.3")}</span><i>✦</i><span>{t("home.marquee.4")}</span><i>✦</i>
      </section>

      <section className="section collection" id="koleksi">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">{t("home.collection.eyebrow")}</p>
              <h2>{t("home.collection.title")}<br /><em>{t("home.collection.titleAccent")}</em></h2>
            </div>
            <div className="section-intro"><p>{t("home.collection.intro")}</p></div>
          </div>
        </Reveal>

        <div className="featured-grid">
          {featured.map((item, i) => (
            <Reveal key={item.id} delay={i * 90} className={i === 0 ? "featured-first" : ""}>
              <Link className="product product-featured product-hover" href="/katalog">
                <div className="product-visual">
                  {item.image ? (
                    <Image src={item.image} alt={`Jersey ${item.name}`} fill sizes="(max-width: 800px) 100vw, 40vw" style={{ objectFit: "contain" }} unoptimized />
                  ) : (
                    <Jersey base={item.base} accent={item.accent} ink={item.ink} pattern={item.pattern} name={item.name.split(" ")[0]} number={item.number} />
                  )}
                  <span className="product-index">0{i + 1}</span>
                  <span className="product-overlay"><b>Lihat detail</b><em>↗</em></span>
                </div>
                <div className="product-meta"><div><b>{item.name}</b><small>{item.note}</small></div><span className="product-arrow">↗</span></div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="catalog-bar">
          <p>{t("home.collection.barText")}</p>
          <Link href="/katalog">{t("home.collection.barLink")} <b>→</b></Link>
        </div>
      </section>

      <section className="manifesto">
        <Reveal>
          <div>
            <p className="eyebrow">{t("home.manifesto.eyebrow")}</p>
            <h2>{t("home.manifesto.title")}<br /><em>{t("home.manifesto.titleAccent")}</em></h2>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="manifesto-copy">
            <p>{t("home.manifesto.copy")}</p>
            <a className="text-link" href={wa}>{t("home.manifesto.link")} <b><WhatsAppIcon /></b></a>
          </div>
        </Reveal>
      </section>

      <section className="why section">
        <Reveal>
          <div className="why-photo">
            <div className="photo-placeholder">
              <Image src={t("image.printing")} alt="Mesin mencetak desain sublimasi untuk jersey MR Sport" fill sizes="(max-width: 800px) 100vw, 40vw" quality={100} unoptimized className="production-photo" />
              <div className="photo-overlay" />
              <div className="photo-title">
                <span>PROSES PRODUKSI</span>
                <b>MR SPORT</b>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="why-copy">
            <p className="eyebrow">{t("home.why.eyebrow")}</p>
            <h2>{t("home.why.title")}<br /><em>{t("home.why.titleAccent")}</em></h2>
            <p>{t("home.why.copy")}</p>
            <div className="feature-list">
              {whyItems.map((item, i) => (
                <div key={i}><b>0{i + 1}</b><span><strong>{item.title}</strong><small>{item.text}</small></span></div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="split section" id="proses">
        <div className="split-art split-photo">
          <Image src={t("image.jahit")} alt="Proses menjahit jersey di tempat produksi MR Sport" fill sizes="(max-width: 800px) 100vw, 40vw" quality={100} unoptimized className="production-photo" />
          <div className="split-photo-overlay" />
          <div className="stamp">MR<br />SPORT</div>
          <div className="sample-text">CUSTOM<br /><em>IS OUR<br />STANDARD.</em></div>
        </div>
        <div className="split-copy">
          <p className="eyebrow">{t("home.proses.eyebrow")}</p>
          <h2>{t("home.proses.title")}<br /><em>{t("home.proses.titleAccent")}</em></h2>
          <p>{t("home.proses.copy")}</p>
          <ol>
            {steps.map((step, i) => (
              <li key={i}><b>0{i + 1}</b><span><strong>{step.title}</strong><small>{step.text}</small></span></li>
            ))}
          </ol>
          <Link className="text-link" href="/proses-produksi">{t("home.proses.link")} <b>↗</b></Link>
        </div>
      </section>

      <section className="section" id="penawaran">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">{t("home.offer.eyebrow")}</p>
              <h2>{t("home.offer.title")}<br /><em>{t("home.offer.titleAccent")}</em></h2>
            </div>
            <div className="section-intro"><p>{t("home.offer.intro")}</p></div>
          </div>
        </Reveal>
        <div className="card-grid">
          {offerCards.map((card, i) => (
            <Reveal key={i} delay={i * 90}>
              <article className="info-card">
                <span className="num">0{i + 1}</span>
                <b>{card.title}</b>
                <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.9 }}>
                  {card.items.map((line) => <li key={line}>{line}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <a className="button primary" href={wa} style={{ marginTop: 30 }}>{t("home.offer.button")} <b><WhatsAppIcon /></b></a>
      </section>

      <section className="social section">
        <div className="section-head">
          <div><p className="eyebrow">{t("home.social.eyebrow")}</p><h2>{t("home.social.title")}<br /><em>{t("home.social.titleAccent")}</em></h2></div>
          <p className="section-intro">{t("home.social.intro")}</p>
        </div>
        <TestimonialSlider images={Array.from({ length: 12 }, (_, n) => t(`image.testimoni${n + 1}`))} />
      </section>

      <section className="faq section">
        <div className="faq-intro">
          <p className="eyebrow">{t("home.faq.eyebrow")}</p>
          <h2>{t("home.faq.title")}<br /><em>{t("home.faq.titleAccent")}</em></h2>
          <a className="text-link" href={wa}>{t("home.faq.link")} <b><WhatsAppIcon /></b></a>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={i}>
              <summary>{f.q}<span>+</span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <p className="eyebrow">{t("home.cta.eyebrow")}</p>
        <h2>{t("home.cta.title")}<br /><em>{t("home.cta.titleAccent")}</em></h2>
        <p>{t("home.cta.copy")}</p>
        <div className="actions-cta">
          <a className="button light" href={wa}>{t("home.cta.button")} <b><WhatsAppIcon /></b></a>
          <Link className="button outline-light" href="/katalog">{t("home.cta.button2")}</Link>
        </div>
      </section>
    </main>
  );
}

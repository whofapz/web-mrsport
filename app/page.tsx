import Link from "next/link";
import Image from "next/image";
import { whatsappUrl } from "@/config/site";
import Hero from "@/components/Hero";
import Jersey from "@/components/Jersey";
import Reveal from "@/components/Reveal";
import { catalog } from "@/data/catalog";

const wa = whatsappUrl("Halo MR Sport, saya ingin konsultasi jersey custom.");
const featured = catalog.slice(0, 3);

const testimonials = [
  { quote: "Kami pesan 18 jersey, mockup direvisi dua kali sampai pas. Datang tepat waktu sebelum turnamen kampus.", name: "Tim Kampus", city: "Sleman" },
  { quote: "Desainnya dibantu sampai jadi. Bahan adem, printing tidak pecah setelah sering dicuci.", name: "Tim Kampung", city: "Bantul" },
  { quote: "Order mendadak buat event sekolah, tetap selesai sesuai janji. Komunikasinya enak.", name: "OSIS SMA", city: "Bantul" },
];

const faqs = [
  { q: "Berapa lama produksi jersey?", a: "Rata-rata 10 hari kerja setelah desain disetujui dan DP masuk. Untuk jumlah besar atau musim ramai, admin akan menginformasikan estimasi pastinya." },
  { q: "Minimal pesan berapa pcs?", a: "Minimal 12 pcs. Setiap pesanan minimal 12 pcs mendapat gratis 1 pcs." },
  { q: "Bisa meminta desain sendiri?", a: "Bisa. Kirim referensi, logo, atau sketsa sederhana. Tim desain akan membuatkan mockup untuk disetujui sebelum produksi." },
  { q: "Bahan apa yang digunakan?", a: "Dry-fit, Milano, dan Benzema. Semua cocok untuk berbagai kebutuhan jersey. Admin akan memberi rekomendasi bahan sesuai anggaran dan kebutuhan tim." },
  { q: "Bisa kirim ke luar Jogja?", a: "Bisa, pengiriman ke seluruh Indonesia. Ongkir menyesuaikan alamat dan berat paket." },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="marquee" aria-hidden="true">
        <span>DESAIN BEBAS</span><i>✦</i><span>PRINTING TAJAM</span><i>✦</i><span>10 HARI JADI</span><i>✦</i><span>KIRIM SELURUH INDONESIA</span>
      </section>

      <section className="section collection" id="koleksi">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">01 — The lookbook</p>
              <h2>Cari yang cocok<br /><em>untuk tim kamu.</em></h2>
            </div>
            <div className="section-intro"><span className="section-count">{catalog.length}</span><p>Pilih desain dasar untuk tim kamu. Sesuaikan warna, logo, nama, dan nomor agar cocok dengan cerita tim.</p></div>
          </div>
        </Reveal>

        <div className="featured-grid">
          {featured.map((item, i) => (
            <Reveal key={item.id} delay={i * 90} className={i === 0 ? "featured-first" : ""}>
              <Link className="product product-featured product-hover" href="/katalog">
                <div className="product-visual">
                  {item.image ? (
                    <Image src={item.image} alt={`Jersey ${item.name}`} fill sizes="(max-width: 800px) 100vw, 40vw" style={{ objectFit: "contain" }} />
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
          <p>Satu desain, banyak kemungkinan</p>
          <Link href="/katalog">Lihat semua <b>→</b></Link>
        </div>
      </section>

      <section className="manifesto">
        <Reveal>
          <div>
            <p className="eyebrow">02 — Bukan sekadar seragam</p>
            <h2>Ini identitas<br /><em>bersama.</em></h2>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="manifesto-copy">
            <p>Jersey terbaik bukan yang paling ramai. Tapi yang bikin semua orang di dalamnya merasa: <strong>ini tim kami.</strong></p>
            <a className="text-link" href={wa}>Mulai dari cerita tim kamu <b>↗</b></a>
          </div>
        </Reveal>
      </section>

      <section className="why section">
        <Reveal>
          <div className="why-photo">
            <div className="photo-placeholder">
              <Image src="/images/printing.jpeg" alt="Mesin mencetak desain sublimasi untuk jersey MR Sport" fill sizes="(max-width: 800px) 100vw, 40vw" quality={100} unoptimized className="production-photo" />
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
            <p className="eyebrow">03 — Kenapa MR Sport</p>
            <h2>Solid dari<br /><em>awal.</em></h2>
            <p>Kamu dapat partner yang paham: jersey bukan cuma baju. Ini hal yang kamu pakai bareng saat jatuh dan saat menang.</p>
            <div className="feature-list">
              <div><b>01</b><span><strong>10 hari kerja</strong><small>Deadline jelas. Update rutin. Tidak ada tebak-tebakan.</small></span></div>
              <div><b>02</b><span><strong>Desain tanpa batas</strong><small>Mulai dari sketsa, referensi, atau cuma vibes. Kami bantu wujudkan.</small></span></div>
              <div><b>03</b><span><strong>Printing sublimasi tajam</strong><small>Warna awet. Detail hidup. Tahan cuci berkali-kali.</small></span></div>
              <div><b>04</b><span><strong>Minimal 12 pcs dapat bonus</strong><small>Tim kecil atau besar, sama-sama dilayani serius.</small></span></div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="split section" id="proses">
        <div className="split-art split-photo">
          <Image src="/images/jahit.jpeg" alt="Proses menjahit jersey di tempat produksi MR Sport" fill sizes="(max-width: 800px) 100vw, 40vw" quality={100} unoptimized className="production-photo" />
          <div className="split-photo-overlay" />
          <div className="stamp">MR<br />SPORT</div>
          <div className="sample-text">CUSTOM<br /><em>IS OUR<br />STANDARD.</em></div>
        </div>
        <div className="split-copy">
          <p className="eyebrow">04 — Cara kerja kami</p>
          <h2>Dari vibes jadi<br /><em>identitas.</em></h2>
          <p>Proses jelas. Komunikasi terus. Hasilnya? Jersey yang kamu pakai dengan bangga.</p>
          <ol>
            <li><b>01</b><span><strong>Konsultasi & desain</strong><small>Ceritakan kebutuhan tim, kami bantu wujudkan.</small></span></li>
            <li><b>02</b><span><strong>Mockup & persetujuan</strong><small>Revisi sampai desain benar-benar pas.</small></span></li>
            <li><b>03</b><span><strong>Produksi & kirim</strong><small>Diproduksi teliti, dikirim tepat waktu.</small></span></li>
          </ol>
          <Link className="text-link" href="/proses-produksi">Lihat lengkap <b>↗</b></Link>
        </div>
      </section>

      <section className="section" id="penawaran">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">05 — Penawaran custom jersey</p>
              <h2>Pesan bersama.<br /><em>Untung bersama.</em></h2>
            </div>
            <div className="section-intro"><p>Desain gratis untuk semua pesanan. Makin banyak pesanan, makin banyak yang kamu bawa pulang.</p></div>
          </div>
        </Reveal>
        <div className="card-grid" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>
          <Reveal>
            <article className="info-card">
              <span className="num">01</span>
              <b>Utama</b>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.9 }}>
                <li>Pembuatan minimal 12 pcs gratis 1 pcs</li>
                <li>Gratis desain</li>
              </ul>
            </article>
          </Reveal>
          <Reveal delay={90}>
            <article className="info-card">
              <span className="num">02</span>
              <b>Pilihan — minimal order 30 pcs</b>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.9 }}>
                <li>Free rompi 1 lusin</li>
                <li>Free bendera tim</li>
                <li>Free ban kapten</li>
                <li>Diskon ongkir</li>
                <li>Free bola</li>
              </ul>
            </article>
          </Reveal>
        </div>
        <a className="button primary" href={wa} style={{ marginTop: 30 }}>Tanya paket tim kamu <b>↗</b></a>
      </section>

      <section className="social section">
        <div className="section-head">
          <div><p className="eyebrow">06 — Kata mereka</p><h2>Sudah dipercaya<br /><em>banyak tim.</em></h2></div>
          <p className="section-intro">Testimoni contoh. Ganti dengan ulasan asli pelanggan sebelum website dipublikasikan.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="testimonial">
                <span className="stars" aria-label="Rating 5 dari 5">★★★★★</span>
                <blockquote>{t.quote}</blockquote>
                <figcaption><b>{t.name}</b><small>{t.city}</small></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="faq section">
        <div className="faq-intro">
          <p className="eyebrow">07 — FAQ</p>
          <h2>Masih<br /><em>ragu?</em></h2>
          <a className="text-link" href={wa}>Tanya langsung ke admin <b>↗</b></a>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<span>+</span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <p className="eyebrow">Siap turun dengan identitas sendiri?</p>
        <h2>Mulai dari satu<br /><em>chat.</em></h2>
        <p>Tim kamu. Cerita kamu. Jersey yang benar-benar milik kamu.</p>
        <div className="actions-cta">
          <a className="button light" href={wa}>Chat sekarang <b>↗</b></a>
          <Link className="button outline-light" href="/katalog">Lihat katalog</Link>
        </div>
      </section>
    </main>
  );
}

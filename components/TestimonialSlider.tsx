"use client";

import { useRef } from "react";

type Testimonial = { quote: string; name: string; city: string };

export default function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <div className="testimonial-slider">
      <div className="testimonial-grid" ref={trackRef} aria-label="Testimoni pelanggan">
        {items.map((t, i) => (
          <figure className="testimonial" key={`${t.name}-${i}`}>
            <blockquote>{t.quote}</blockquote>
            <figcaption><b>{t.name}</b><small>{t.city}</small></figcaption>
          </figure>
        ))}
      </div>
      <div className="slider-nav">
        <button type="button" onClick={() => scroll(-1)} aria-label="Testimoni sebelumnya">←</button>
        <button type="button" onClick={() => scroll(1)} aria-label="Testimoni berikutnya">→</button>
      </div>
    </div>
  );
}

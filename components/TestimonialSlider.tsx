"use client";

import Image from "next/image";
import { useRef } from "react";

export default function TestimonialSlider({ images }: { images: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <div className="testimonial-slider">
      <div className="testimonial-grid" ref={trackRef} aria-label="Testimoni pelanggan">
        {images.filter(Boolean).map((src, index) => (
          <figure className="testimonial" key={`${src}-${index}`}>
            <Image src={src} alt={`Screenshot testimoni pelanggan ${index + 1}`} width={768} height={1792} unoptimized />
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

"use client";

import { useEffect, useRef } from "react";

export function PartnerVideo({ className }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reducedMotion.matches) void element.play().catch(() => {});
    const onChange = () => reducedMotion.matches ? element.pause() : void element.play().catch(() => {});
    reducedMotion.addEventListener("change", onChange);
    return () => reducedMotion.removeEventListener("change", onChange);
  }, []);

  return <figure className={className}>
    <video ref={video} controls loop muted playsInline preload="metadata" poster="/partners/nirva-energy-operations.webp" aria-label="Nirva Energy transport and loading operations">
      <source src="/partners/nirva-energy-operations.mp4" type="video/mp4" />
    </video>
    <figcaption><strong>Nirva Energy</strong><span>Transport and loading operations</span></figcaption>
  </figure>;
}

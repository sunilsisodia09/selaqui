"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import "./PageHero.css";

interface PageHeroProps {
  title: string;
  eyebrow?: string;
  description?: string;
  video?: string;
  poster?: string;
}

export default function PageHero({
  title,
  eyebrow = "DISCOVER DDPS",
  description,
  video = "/videos/campus.mp4",
  poster = "/images/dc.jpeg",
}: PageHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;

    if (!videoElement) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const playVideo = () => {
      if (reducedMotion.matches) {
        videoElement.pause();
        return;
      }

      videoElement.muted = true;

      videoElement.play().catch(() => {
        // Poster remains visible if autoplay is blocked.
      });
    };

    playVideo();

    reducedMotion.addEventListener("change", playVideo);

    return () => {
      videoElement.pause();
      reducedMotion.removeEventListener("change", playVideo);
    };
  }, [video]);

  return (
    <section
      className="page-hero"
      aria-label={`${title} page banner`}
      style={{
        backgroundImage: `url("${poster}")`,
      }}
    >
      {/* Full Width Background Video */}
      <div className="page-hero-video-wrap" aria-hidden="true">
        <video
          ref={videoRef}
          className="page-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden="true"
        >
          <source src={video} type="video/mp4" />
        </video>
      </div>

      {/* Background Overlay */}
      <div className="page-hero-overlay" aria-hidden="true" />

      <div className="page-hero-pattern" aria-hidden="true" />

      {/* Decorative Elements */}
      <div
        className="page-hero-decoration page-hero-decoration-one"
        aria-hidden="true"
      />

      <div
        className="page-hero-decoration page-hero-decoration-two"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="page-hero-content">
        <nav
          className="page-hero-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>

          <ArrowRight size={14} />

          <span aria-current="page">{title}</span>
        </nav>

        <div className="page-hero-heading">
          <p className="page-hero-eyebrow">
            <span className="page-hero-eyebrow-line" />
            {eyebrow}
          </p>

          <h1>{title}</h1>

          {description && (
            <p className="page-hero-desc">
              {description}
            </p>
          )}

          <div className="page-hero-accent" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      {/* Bottom Information Bar */}
      <div className="page-hero-bottom">
        <div className="page-hero-bottom-inner">
          <span>
            ✦ LEARNING TODAY, LEADING TOMORROW
          </span>

          <span>
            PITHUWALA · DEHRADUN · UTTARAKHAND
          </span>
        </div>
      </div>
    </section>
  );
}
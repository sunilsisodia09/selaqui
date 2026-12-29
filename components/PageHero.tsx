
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
  poster = "/images/dc.png",
}: PageHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;

    if (!videoElement) return;

    videoElement.muted = true;

    const playVideo = async () => {
      try {
        await videoElement.play();
      } catch {
        // Autoplay can be restricted by browser settings.
      }
    };

    playVideo();

    return () => {
      videoElement.pause();
    };
  }, [video]);

  return (
    <section className="page-hero" aria-label={`${title} page banner`}>
      {/* Background video */}
      <div className="page-hero-video-wrap">
        <video
          ref={videoRef}
          className="page-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-hidden="true"
        >
          <source src={video} type="video/mp4" />
        </video>
      </div>

      {/* Background overlays */}
      <div className="page-hero-overlay" />
      <div className="page-hero-pattern" />

      {/* Decorative elements */}
      <div className="page-hero-decoration page-hero-decoration-one" />
      <div className="page-hero-decoration page-hero-decoration-two" />

      {/* Main content */}
      <div className="container page-hero-content">
        <nav className="page-hero-breadcrumb" aria-label="Breadcrumb">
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
            <p className="page-hero-desc">{description}</p>
          )}

          <div className="page-hero-accent" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      {/* Bottom information bar */}
      <div className="page-hero-bottom">
        <div className="page-hero-bottom-inner">
          <span>✦ LEARNING TODAY, LEADING TOMORROW</span>
          <span>PITHUWALA · DEHRADUN · UTTARAKHAND</span>
        </div>
      </div>
    </section>
  );
}

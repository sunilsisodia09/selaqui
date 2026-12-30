"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import "./HomeHero.css";

export default function HeroSection() {
  return (
    <section className="dd-hero">
      <div className="dd-hero-bg">
        <Image
          src="/images/selaqui.jpeg"
          alt="D.D. Public School Dehradun Campus"
          width={1920}
          height={1080}
          priority
          sizes="100vw"
          className="dd-hero-image"
        />
      </div>

      <div className="dd-hero-overlay" />

      <div className="dd-hero-container">
        <div className="dd-hero-content">
          <div className="dd-hero-badge">
            <GraduationCap size={20} />
            Admissions Open 2026–27
          </div>

          <h1>
            Learning Today,
            <span> Leading Tomorrow.</span>
          </h1>

          <h2>Welcome to D.D. Public School, Dehradun</h2>

          <p>
            Empowering young minds through quality education,
            innovative learning, strong values and holistic
            development.
          </p>

          <div className="dd-hero-actions">
            <Link href="/admissions" className="dd-hero-primary">
              Apply Now <ArrowRight size={18} />
            </Link>

            <Link href="/about" className="dd-hero-secondary">
              Explore School
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
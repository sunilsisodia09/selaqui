
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Trophy,
  Sparkles,
} from "lucide-react";

import "./HomeHero.css";

export default function HomeHero() {
  return (
    <section className="dd-hero">
      {/* SCHOOL BACKGROUND IMAGE */}
      <div className="dd-hero-video">
        <Image
          src="/images/dd.png"
          alt="D.D. Public School campus, Pithuwala, Dehradun"
          fill
          priority
          sizes="100vw"
          className="dd-hero-background-image"
        />
      </div>

      {/* IMAGE OVERLAY */}
      <div className="dd-hero-overlay" />
      <div className="dd-hero-grid" />

      {/* DESKTOP 3D VISUAL - HIDDEN ON MOBILE */}
      <div className="dd-hero-visual" aria-hidden="true">
        <div className="dd-hero-orbit dd-orbit-one" />
        <div className="dd-hero-orbit dd-orbit-two" />
        <div className="dd-hero-orbit dd-orbit-three" />

        <div className="dd-hero-3d-card">
          <div className="dd-hero-book">
            <BookOpen size={76} strokeWidth={1.2} />
            <span>KNOWLEDGE</span>
          </div>
        </div>

        <div className="dd-hero-float dd-float-one">
          <GraduationCap size={32} />
        </div>

        <div className="dd-hero-float dd-float-two">
          <Trophy size={27} />
        </div>

        <div className="dd-hero-float dd-float-three">
          <Sparkles size={25} />
        </div>

        <div className="dd-hero-mini-label">
          <span className="dd-mini-dot" />
          LEARN · GROW · SUCCEED
        </div>
      </div>

      {/* HERO CONTENT */}
      <div className="dd-hero-container">
        <div className="dd-hero-content">
          <div className="dd-hero-eyebrow">
            <span />
            WELCOME TO D.D. PUBLIC SCHOOL
          </div>

          <h1>
            Learning Today,
            <br />
            <em>Leading Tomorrow.</em>
          </h1>

          <p className="dd-hero-description">
            Discover a place where curiosity is encouraged, talents are
            nurtured and every student is inspired to become their best.
          </p>

          <div className="dd-hero-actions">
            <Link href="/admissions" className="dd-hero-primary">
              Explore Admissions
              <ArrowUpRight size={19} />
            </Link>

            <Link href="/about" className="dd-hero-secondary">
              Discover Our School
              <span>
                <ArrowRight size={17} />
              </span>
            </Link>
          </div>

          <div className="dd-hero-highlights">
            <div>
              <BookOpen size={19} />
              <span>Quality Education</span>
            </div>

            <div>
              <Trophy size={19} />
              <span>Holistic Development</span>
            </div>

            <div>
              <GraduationCap size={19} />
              <span>Bright Futures</span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="dd-hero-bottom">
        <div className="dd-hero-bottom-inner">
          <span>✦ A COMMUNITY OF CURIOUS MINDS</span>
          <span>PITHUWALA · DEHRADUN · UTTARAKHAND</span>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="dd-hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <div />
      </div>
    </section>
  );
}

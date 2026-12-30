
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

import "./HomeAbout.css";

const highlights = [
  {
    icon: BookOpen,
    title: "Quality Education",
    description:
      "Creating strong academic foundations through meaningful and engaging learning.",
  },
  {
    icon: GraduationCap,
    title: "Holistic Development",
    description:
      "Promoting academics, creativity, sports and essential life skills.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive Environment",
    description:
      "Encouraging every student to learn, grow and develop confidence.",
  },
];

export default function HomeAbout() {
  return (
    <section
      className="home-about-section"
      aria-labelledby="home-about-title"
    >
      <div className="home-about-container">

        {/* IMAGE SIDE */}
        <div className="home-about-image-side">
          <div className="home-about-image">
            <Image
              src="/images/dm.png"
              alt="D.D. Public School, Selaqui, Dehradun"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="home-about-image-label">
            <div className="home-about-label-icon">
              <Sparkles size={20} />
            </div>

            <div>
              <strong>Learning with Purpose</strong>
              <span>Growing with Confidence</span>
            </div>
          </div>

          <div className="home-about-image-decoration" />
        </div>

        {/* CONTENT SIDE */}
        <div className="home-about-content">
          <div className="home-about-eyebrow">
            <span />
            ABOUT OUR SCHOOL
          </div>

          <h2 id="home-about-title">
            Inspiring Young Minds,
            <br />
            <em>Creating Bright Futures.</em>
          </h2>

          <p className="home-about-intro">
            Welcome to D.D. Public School, Selaqui, Dehradun — a place
            where every child is encouraged to explore, learn and
            discover their true potential.
          </p>

          <p className="home-about-description">
            We believe education goes beyond textbooks and examinations.
            It is about developing knowledge, character, creativity
            and confidence. We aim to provide a positive and supportive
            learning environment that inspires curiosity, builds
            responsibility and nurtures a lifelong love of learning.
          </p>

          {/* SCHOOL HIGHLIGHTS */}
          <div className="home-about-highlights">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="home-about-highlight"
                  key={item.title}
                >
                  <div className="home-about-highlight-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  <div className="home-about-highlight-text">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* BUTTON */}
          <Link href="/about" className="home-about-button">
            <span>Discover Our School</span>
            <span className="home-about-button-icon">
              <ArrowRight size={18} />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}


import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Heart,
  Lightbulb,
  Sparkles,
} from "lucide-react";

import "./HomeWelcome.css";

const values = [
  {
    icon: BookOpen,
    title: "Quality Education",
    description: "Building strong foundations through meaningful learning.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "Encouraging curiosity, ideas and independent thinking.",
  },
  {
    icon: Heart,
    title: "Care & Values",
    description: "Nurturing confidence, respect and responsibility.",
  },
];

export default function HomeWelcome() {
  return (
    <section className="home-welcome">
      <div className="home-welcome-container">
        <div className="home-welcome-image-wrap">
          <div className="home-welcome-image">
            <Image
              src="/images/welcome-school.jpg"
              alt="Students learning at D.D. Public School"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="home-welcome-image-label">
            <Sparkles size={19} />
            <div>
              <strong>Learning Today</strong>
              <span>Leading Tomorrow</span>
            </div>
          </div>
        </div>

        <div className="home-welcome-content">
          <span className="home-welcome-eyebrow">
            <span />
            WELCOME TO DDPS
          </span>

          <h2>
            A Warm Welcome to
            <br />
            <span>D.D. Public School</span>
          </h2>

          <p className="home-welcome-lead">
            Where every child is encouraged to learn, discover and
            become the best version of themselves.
          </p>

          <p className="home-welcome-description">
            At D.D. Public School, we believe education is about more
            than academic achievement. It is about nurturing young
            minds, building confidence, encouraging creativity and
            developing values that guide students throughout life.
          </p>

          <p className="home-welcome-description">
            We strive to create a positive and supportive learning
            environment where students can explore their potential,
            develop essential skills and prepare for a bright future.
          </p>

          <div className="home-welcome-values">
            {values.map(({ icon: Icon, title, description }) => (
              <div className="home-welcome-value" key={title}>
                <div className="home-welcome-value-icon">
                  <Icon size={21} />
                </div>

                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>

          <Link href="/about" className="home-welcome-button">
            Discover Our School
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}

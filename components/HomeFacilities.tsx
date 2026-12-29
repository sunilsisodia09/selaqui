
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Microscope,
  Dumbbell,
  Palette,
  HeartHandshake,
  Monitor,
} from "lucide-react";

import "./HomeFacilities.css";

const facilities = [
  {
    title: "Smart Classrooms",
    description:
      "Technology-supported lessons that make concepts engaging and easy to understand.",
    image: "/images/dd.png",
    icon: Monitor,
  },
  {
    title: "Library",
    description:
      "A welcoming reading space that nurtures imagination and independent learning.",
    image: "/images/facilities/library.jpg",
    icon: BookOpen,
  },
  {
    title: "Science Laboratory",
    description:
      "Hands-on activities that connect classroom concepts with practical discovery.",
    image: "/images/facilities/science-lab.jpg",
    icon: Microscope,
  },
  {
    title: "Sports & Games",
    description:
      "Opportunities to build fitness, teamwork, confidence and sportsmanship.",
    image: "/images/facilities/sports.jpg",
    icon: Dumbbell,
  },
  {
    title: "Art & Creativity",
    description:
      "Creative activities that encourage imagination and self-expression.",
    image: "/images/facilities/creative.jpg",
    icon: Palette,
  },
  {
    title: "Student Well-being",
    description:
      "A caring and supportive environment where every student can thrive.",
    image: "/images/facilities/wellbeing.jpg",
    icon: HeartHandshake,
  },
];

export default function HomeFacilities() {
  return (
    <section className="home-facilities">
      <div className="home-facilities-container">

        <div className="home-facilities-heading">
          <div>
            <span className="home-facilities-eyebrow">
              THE DDPS EXPERIENCE
            </span>

            <h2>
              Facilities That
              <br />
              <span>Inspire Learning.</span>
            </h2>
          </div>

          <div className="home-facilities-intro">
            <p>
              Explore the learning spaces and activities at D.D. Public
              School. We create opportunities for students to discover
              their interests, develop their abilities and grow with
              confidence.
            </p>

            <Link
              href="/facilities"
              className="home-facilities-view-link"
            >
              Explore All Facilities
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="home-facilities-grid">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;

            return (
              <Link
                href="/facilities"
                className="home-facility-card"
                key={facility.title}
              >
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className="home-facility-background"
                />

                <div className="home-facility-overlay" />

                <span className="home-facility-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="home-facility-details">
                  <div className="home-facility-icon">
                    <Icon size={31} strokeWidth={1.9} />
                  </div>

                  <h3>{facility.title}</h3>

                  <p>{facility.description}</p>

                  <span className="home-facility-accent" />

                  <span className="home-facility-explore">
                    Explore Facility
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="home-facilities-bottom">
          <div className="home-facilities-bottom-text">
            <h3>Discover the DDPS learning environment</h3>
            <p>
              Every space is an opportunity to learn, explore and grow.
            </p>
          </div>

          <Link
            href="/facilities"
            className="home-facilities-bottom-btn"
          >
            View All Facilities
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}

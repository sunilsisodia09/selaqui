
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  Dumbbell,
  Palette,
  HeartHandshake,
  School,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import "./facilities.css";

const facilities = [
  {
    number: "01",
    title: "Modern Learning Spaces",
    category: "CLASSROOMS",
    description:
      "Bright, purposeful classrooms that encourage discussion, collaboration, creativity and focused learning.",
    image: "/images/facilities/classrooms.jpg",
    icon: School,
  },
  {
    number: "02",
    title: "Library & Reading",
    category: "KNOWLEDGE",
    description:
      "A welcoming reading environment that inspires imagination, research and independent discovery.",
    image: "/images/facilities/library.jpg",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Science & Technology",
    category: "EXPLORATION",
    description:
      "Practical learning opportunities that encourage curiosity, experimentation and a better understanding of the world.",
    image: "/images/facilities/science-lab.jpg",
    icon: FlaskConical,
  },
  {
    number: "04",
    title: "Sports & Physical Education",
    category: "FITNESS",
    description:
      "Activities that develop physical fitness, teamwork, discipline and healthy habits.",
    image: "/images/facilities/sports.jpg",
    icon: Dumbbell,
  },
  {
    number: "05",
    title: "Art & Creative Activities",
    category: "CREATIVITY",
    description:
      "Opportunities for students to express themselves through art, music and hands-on creative activities.",
    image: "/images/facilities/creative.jpg",
    icon: Palette,
  },
  {
    number: "06",
    title: "Student Well-being",
    category: "CARE & SUPPORT",
    description:
      "A supportive school environment that values student safety, belonging, confidence and personal growth.",
    image: "/images/facilities/wellbeing.jpg",
    icon: HeartHandshake,
  },
];

export default function Facilities() {
  return (
    <main className="facilities-page">
      <PageHero
        title="Campus & Facilities"
        eyebrow="EXPLORE OUR CAMPUS"
        description="Thoughtful spaces and experiences that make learning engaging, active and meaningful."
      />

      <section className="facilities-intro section-pad">
        <div className="container">
          <SectionTitle
            eyebrow="A PLACE TO THRIVE"
            title="Spaces that support every kind of growth."
            description="At D.D. Public School, learning goes beyond textbooks. We believe that the right environment helps students explore their interests, build confidence and discover their potential."
            center
          />

          <div className="facilities-grid">
            {facilities.map((facility) => {
              const Icon = facility.icon;

              return (
                <article className="facility-card" key={facility.number}>
                  <div className="facility-image-wrap">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="facility-image"
                    />

                    <span className="facility-number">
                      {facility.number}
                    </span>

                    <span className="facility-image-icon">
                      <Icon size={23} strokeWidth={1.8} />
                    </span>
                  </div>

                  <div className="facility-card-content">
                    <span className="facility-category">
                      {facility.category}
                    </span>

                    <h3>{facility.title}</h3>

                    <p>{facility.description}</p>

                    <div className="facility-card-bottom">
                      <span>DISCOVER DDPS</span>
                      <span className="facility-arrow">
                        <ArrowUpRight size={19} />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="campus-section short-campus">
        <div className="campus-overlay" />

        <div className="container campus-content">
          <span className="eyebrow light">EXPERIENCE DDPS</span>

          <h2>
            See the learning
            <br />
            <em>environment in person.</em>
          </h2>

          <p>
            Connect with the school to arrange a visit and learn more about
            campus life, learning spaces and student experiences.
          </p>

          <Link href="/contact" className="button button-gold">
            Plan a Visit <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

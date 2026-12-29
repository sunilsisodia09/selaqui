
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Heart,
  Users,
} from "lucide-react";

import "./coordinator-message.css";

export default function CoordinatorMessagePage() {
  return (
    <main className="coordinator-page">

      {/* HERO SECTION */}
      <section className="coordinator-hero">
        <div className="coordinator-hero-image">
          <Image
            src="/images/campus.jpg"
            alt="D.D. Public School campus"
            fill
            priority
            sizes="100vw"
            className="coordinator-campus-image"
          />
        </div>

        <div className="coordinator-hero-overlay" />

        <div className="coordinator-hero-content">
          <div className="coordinator-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/about">About Us</Link>
            <span>/</span>
            <span>Coordinator's Message</span>
          </div>

          <span className="coordinator-hero-tag">
            LEADERSHIP & GUIDANCE
          </span>

          <h1>Coordinator's Message</h1>

          <p>
            Building a foundation of knowledge, confidence,
            discipline and lifelong learning.
          </p>

          <div className="coordinator-hero-line" />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="coordinator-intro">
        <div className="coordinator-container">
          <div className="coordinator-intro-grid">

            <div className="coordinator-photo-column">
              <div className="coordinator-photo-frame">
                <Image
                  src="/images/coordinator.jpg"
                  alt="School Coordinator of D.D. Public School"
                  fill
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="coordinator-person-image"
                />
              </div>

              <div className="coordinator-photo-caption">
                <span className="coordinator-caption-icon">
                  <GraduationCap size={22} />
                </span>

                <div>
                  <strong>School Coordinator</strong>
                  <span>D.D. Public School, Pithuwala</span>
                </div>
              </div>
            </div>

            <article className="coordinator-message-content">
              <span className="coordinator-section-tag">
                A MESSAGE FROM OUR COORDINATOR
              </span>

              <h2>
                Every child has the potential to learn,
                grow and achieve.
              </h2>

              <div className="coordinator-heading-line" />

              <p className="coordinator-greeting">
                Dear Parents, Students and Well-wishers,
              </p>

              <p>
                It is a pleasure to welcome you to D.D. Public
                School, Pithuwala. Education is not simply about
                acquiring knowledge; it is about developing
                character, confidence, creativity and the ability
                to face the challenges of life.
              </p>

              <p>
                At DDPS, we strive to create a positive and
                supportive learning environment where every
                student feels valued, encouraged and motivated
                to discover their individual strengths.
              </p>

              <p>
                We believe that meaningful learning happens when
                students are encouraged to think independently,
                ask questions, explore new ideas and participate
                actively in classroom activities. Our teachers
                work continuously to make learning engaging,
                purposeful and connected to real life.
              </p>

              <p>
                Along with academic excellence, we give importance
                to discipline, respect, honesty, responsibility
                and teamwork. Sports, cultural programmes,
                creative activities and co-curricular experiences
                help our students develop confidence and a
                balanced personality.
              </p>

              <p>
                We also recognise that parents are important
                partners in a child's educational journey.
                Cooperation between parents and teachers helps
                us understand every child's needs and support
                their progress.
              </p>

              <p>
                I encourage all students to remain curious,
                work sincerely, respect others and never be
                afraid of learning from their mistakes.
                Every day brings a new opportunity to improve
                and move closer to your goals.
              </p>

              <p className="coordinator-message-highlight">
                Together, let us create an inspiring learning
                community where every child is prepared to
                become a confident, responsible and compassionate
                individual.
              </p>

              <div className="coordinator-signature">
                <span className="coordinator-signature-stroke" />
                <strong>School Coordinator</strong>
                <span>D.D. Public School, Pithuwala</span>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* SCHOOL VALUES */}
      <section className="coordinator-values">
        <div className="coordinator-container">

          <div className="coordinator-values-heading">
            <span>OUR COMMITMENT</span>
            <h2>Learning Beyond the Classroom</h2>
            <p>
              We encourage every student to develop knowledge,
              character and confidence through meaningful
              learning experiences.
            </p>
          </div>

          <div className="coordinator-values-grid">

            <div className="coordinator-value-card">
              <div className="coordinator-value-icon">
                <BookOpen size={27} />
              </div>
              <h3>Academic Growth</h3>
              <p>
                Encouraging curiosity, independent thinking
                and a strong foundation of knowledge.
              </p>
            </div>

            <div className="coordinator-value-card">
              <div className="coordinator-value-icon">
                <Heart size={27} />
              </div>
              <h3>Strong Values</h3>
              <p>
                Developing honesty, kindness, discipline
                and respect for others.
              </p>
            </div>

            <div className="coordinator-value-card">
              <div className="coordinator-value-icon">
                <Users size={27} />
              </div>
              <h3>Overall Development</h3>
              <p>
                Supporting creativity, teamwork, confidence
                and participation in activities.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="coordinator-bottom">
        <div className="coordinator-container">
          <span>DISCOVER THE DDPS EXPERIENCE</span>

          <h2>Learning Today, Leading Tomorrow.</h2>

          <p>
            Together, let us nurture young minds and build
            a brighter future through education.
          </p>

          <Link href="/admissions" className="coordinator-cta">
            Explore Admissions
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}

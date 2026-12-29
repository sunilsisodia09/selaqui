
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Heart,
  GraduationCap,
  Quote,
  ShieldCheck,
  Target,
} from "lucide-react";

import "./chairman-message.css";

const commitments = [
  {
    icon: BookOpen,
    title: "Quality Education",
    description:
      "Encouraging academic excellence through meaningful learning, curiosity and continuous improvement.",
  },
  {
    icon: Heart,
    title: "Strong Values",
    description:
      "Building a culture of kindness, respect, honesty and responsibility in every learner.",
  },
  {
    icon: GraduationCap,
    title: "Holistic Growth",
    description:
      "Supporting students in developing their talents, confidence and individual potential.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Environment",
    description:
      "Promoting an inclusive and supportive atmosphere where every child feels valued.",
  },
];

export default function ChairmanMessagePage() {
  return (
    <main className="chairman-page">

      {/* HERO */}
      <section className="chairman-hero">
        <div className="chairman-hero-image">
          <Image
            src="/images/campus.jpg"
            alt="D.D. Public School campus"
            fill
            priority
            sizes="100vw"
            className="chairman-campus-image"
          />
        </div>

        <div className="chairman-hero-overlay" />

        <div className="chairman-hero-content">
          <nav className="chairman-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/about">About Us</Link>
            <span>/</span>
            <span>Chairman's Message</span>
          </nav>

          <span className="chairman-hero-eyebrow">
            LEADERSHIP & VISION
          </span>

          <h1>Chairman's Message</h1>

          <p>
            A message of purpose, commitment and a shared
            vision for the future of our students.
          </p>

          <div className="chairman-hero-line" />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="chairman-intro section-pad">
        <div className="container chairman-intro-grid">

          <div className="chairman-visual">
            <div className="chairman-photo-frame">
              <div className="chairman-photo-image">
                <Image
                  src="/images/chairman.jpg"
                  alt="Chairman of D.D. Public School"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 450px"
                  className="chairman-real-image"
                />
              </div>

              <div className="chairman-photo-caption">
                <span className="chairman-caption-dot" />
                Leadership with purpose
              </div>
            </div>

            <div className="chairman-visual-decoration chairman-decoration-one" />
            <div className="chairman-visual-decoration chairman-decoration-two" />
          </div>

          <div className="chairman-intro-content">
            <span className="chairman-eyebrow">
              <span />
              A MESSAGE FROM OUR CHAIRMAN
            </span>

            <h2>
              Education is the foundation of a
              <em> brighter tomorrow.</em>
            </h2>

            <p>
              At D.D. Public School, Pithuwala, we believe that
              education is much more than academic achievement.
              It is about nurturing curiosity, building character
              and helping every child discover the confidence
              to shape their own future.
            </p>

            <p>
              Our vision is to provide a learning environment
              where students are encouraged to think independently,
              explore their interests and grow into responsible
              individuals. We want every learner to develop not
              only knowledge and skills but also compassion,
              discipline and respect for others.
            </p>

            <p>
              We believe that every child deserves an opportunity
              to discover their strengths, develop their abilities
              and work towards their dreams.
            </p>

            <div className="chairman-signature">
              <span className="chairman-signature-line" />
              <div>
                <strong>Chairman</strong>
                <small>D.D. Public School, Pithuwala</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAIRMAN MESSAGE */}
      <section className="chairman-message-section">
        <div className="container">
          <div className="chairman-message-card">

            <div className="chairman-message-icon">
              <Quote size={34} />
            </div>

            <span className="chairman-eyebrow">
              OUR EDUCATIONAL PHILOSOPHY
            </span>

            <h2>
              Learning Today,
              <em> Leading Tomorrow.</em>
            </h2>

            <div className="chairman-message-text">
              <p className="chairman-greeting">
                Dear Parents, Students and Well-wishers,
              </p>

              <p>
                It gives me great pleasure to welcome you to the
                D.D. Public School community. We recognise that
                every child is unique, with individual abilities,
                interests and dreams. Our responsibility is to
                create opportunities that help each student
                grow with confidence and purpose.
              </p>

              <p>
                We believe that strong foundations are built
                through a balanced approach to education. Along
                with classroom learning, we value creativity,
                sports, communication, collaboration and
                participation in co-curricular activities.
                These experiences help students understand
                themselves, appreciate others and prepare for
                the opportunities and challenges ahead.
              </p>

              <p>
                Our teachers are committed to creating meaningful
                learning experiences that encourage students
                to ask questions, share ideas and develop
                independent thinking.
              </p>

              <p>
                We also believe that education is a partnership
                between school, parents and students. The
                encouragement and involvement of families play
                an important role in shaping a child's learning
                journey. Together, we can build a community that
                values effort, celebrates progress and supports
                every learner.
              </p>

              <p>
                As we continue our journey, our commitment
                remains to provide a positive, inclusive and
                inspiring environment where students can learn,
                grow and aim high.
              </p>

              <p className="chairman-closing">
                Let us work together to help every child discover
                their potential and become a thoughtful, confident
                and responsible individual. Together, let us
                build a brighter future through education.
              </p>
            </div>

            <div className="chairman-message-footer">
              <div>
                <strong>With best wishes,</strong>
                <span>Chairman</span>
                <small>D.D. Public School, Pithuwala</small>
              </div>

              <div className="chairman-footer-mark">
                <GraduationCap size={35} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COMMITMENTS */}
      <section className="chairman-commitments section-pad">
        <div className="container">

          <div className="chairman-section-heading">
            <span className="chairman-eyebrow">
              <span />
              OUR COMMITMENT
            </span>

            <h2>
              Growing together,
              <em> achieving together.</em>
            </h2>

            <p>
              The principles that guide our approach to education
              and student development.
            </p>
          </div>

          <div className="chairman-commitment-grid">
            {commitments.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="chairman-commitment-card"
                  key={item.title}
                >
                  <div className="chairman-card-top">
                    <span className="chairman-card-number">
                      0{index + 1}
                    </span>

                    <div className="chairman-card-icon">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <span className="chairman-card-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="chairman-cta-section">
        <div className="container">
          <div className="chairman-cta">

            <div className="chairman-cta-content">
              <span className="chairman-cta-eyebrow">
                BE A PART OF OUR JOURNEY
              </span>

              <h2>
                Every child's future
                <em> begins with a step.</em>
              </h2>

              <p>
                Discover the learning environment, opportunities
                and values that make D.D. Public School a place
                to learn and grow.
              </p>

              <div className="chairman-cta-actions">
                <Link
                  href="/admissions"
                  className="chairman-cta-primary"
                >
                  Explore Admissions
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  href="/contact"
                  className="chairman-cta-secondary"
                >
                  Contact Our School
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>

            <div
              className="chairman-cta-decoration"
              aria-hidden="true"
            >
              <Target size={105} strokeWidth={0.8} />
            </div>

          </div>
        </div>
      </section>

      {/* BACK TO ABOUT */}
      <div className="container chairman-back">
        <Link href="/about">
          <ArrowRight size={17} />
          Back to About Us
        </Link>
      </div>

    </main>
  );
}

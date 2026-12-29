
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Heart,
  Lightbulb,
  GraduationCap,
  Quote,
  Users,
} from "lucide-react";

import "./principal-message.css";

export default function PrincipalMessagePage() {
  return (
    <main className="principal-page">

      {/* HERO SECTION */}
      <section className="principal-hero">
        <div className="principal-hero-image">
          <Image
            src="/images/campus.jpg"
            alt="D.D. Public School campus"
            fill
            priority
            sizes="100vw"
            className="principal-campus-image"
          />
        </div>

        <div className="principal-hero-overlay" />

        <div className="principal-hero-content">
          <nav className="principal-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/about">About Us</Link>
            <span>/</span>
            <span>Principal's Message</span>
          </nav>

          <span className="principal-hero-eyebrow">
            LEADERSHIP & EDUCATION
          </span>

          <h1>Principal's Message</h1>

          <p>
            Inspiring young minds through knowledge, values
            and meaningful learning.
          </p>

          <div className="principal-hero-line" />
        </div>
      </section>

      {/* PRINCIPAL MESSAGE */}
      <section className="principal-message-section">
        <div className="container principal-message-layout">

          {/* PRINCIPAL PROFILE */}
          <aside className="principal-profile">

            <div className="principal-photo">
              <Image
                src="/images/principal.jpg"
                alt="Principal of D.D. Public School, Pithuwala"
                fill
                sizes="(max-width: 768px) 90vw, 380px"
                className="principal-person-image"
              />
            </div>

            <div className="principal-profile-info">
              <span className="principal-profile-tag">
                ACADEMIC LEADERSHIP
              </span>

              <div className="principal-profile-icon">
                <GraduationCap size={22} />
              </div>

              <h2>Principal</h2>

              <p>D.D. Public School, Pithuwala</p>

              <div className="principal-profile-divider" />

              <span className="principal-profile-motto">
                Learning Today,
                <br />
                Leading Tomorrow.
              </span>
            </div>

          </aside>

          {/* MESSAGE CONTENT */}
          <article className="principal-content">

            <span className="principal-eyebrow">
              A MESSAGE FROM OUR PRINCIPAL
            </span>

            <h2>
              Every child has the potential to achieve greatness.
            </h2>

            <div className="principal-heading-line" />

            <div className="principal-quote-icon">
              <Quote size={25} />
            </div>

            <p className="principal-greeting">
              Dear Parents, Students and Members of the DDPS Family,
            </p>

            <p>
              It is a pleasure to welcome you to D.D. Public School,
              Pithuwala. Education is a continuous journey of discovery,
              growth and transformation. At DDPS, we believe that every
              child has unique abilities and deserves the opportunity
              to explore, learn and achieve their full potential.
            </p>

            <p>
              Our vision is to provide an educational environment
              where learning goes beyond textbooks and examinations.
              We encourage curiosity, critical thinking, creativity
              and confidence so that students develop the knowledge
              and skills needed to face the opportunities and
              challenges of tomorrow.
            </p>

            <p>
              We place equal importance on academic development,
              discipline, physical well-being, communication skills
              and moral values. Through classroom learning, sports,
              cultural programmes and co-curricular activities,
              students are encouraged to discover their strengths
              and develop a balanced personality.
            </p>

            <p>
              Our teachers play an important role in this journey.
              Their dedication, guidance and encouragement help
              create a classroom environment where every learner
              feels supported, respected and motivated to improve.
            </p>

            <p>
              We also recognise that parents are our valued partners
              in education. Open communication and cooperation
              between families and teachers help us understand
              each child's needs and support their individual progress.
            </p>

            <p>
              To our dear students, I encourage you to remain curious,
              work sincerely, respect one another and never stop
              learning. Do not be discouraged by mistakes; treat
              every challenge as an opportunity to grow.
            </p>

            <p className="principal-closing">
              Let us work together to make every learning experience
              meaningful and every student's journey inspiring.
              Together, we can nurture responsible, confident and
              compassionate individuals who contribute positively
              to society.
            </p>

            {/* SIGNATURE */}
            <div className="principal-signature">
              <span className="principal-signature-line" />

              <strong>Principal</strong>

              <span>D.D. Public School, Pithuwala</span>
            </div>

          </article>
        </div>
      </section>

      {/* EDUCATIONAL VALUES */}
      <section className="principal-values-section">
        <div className="container">

          <div className="principal-section-heading">
            <span>OUR EDUCATIONAL APPROACH</span>

            <h2>
              Learning that prepares students for life.
            </h2>

            <p>
              We believe in nurturing capable, confident and
              responsible individuals through education,
              values and meaningful experiences.
            </p>
          </div>

          <div className="principal-values-grid">

            <article className="principal-value-card">
              <div className="principal-value-icon">
                <BookOpen size={28} />
              </div>

              <h3>Meaningful Learning</h3>

              <p>
                Developing knowledge, understanding and curiosity
                through engaging educational experiences.
              </p>
            </article>

            <article className="principal-value-card">
              <div className="principal-value-icon">
                <Heart size={28} />
              </div>

              <h3>Character Building</h3>

              <p>
                Encouraging kindness, honesty, discipline,
                empathy and respect for others.
              </p>
            </article>

            <article className="principal-value-card">
              <div className="principal-value-icon">
                <Lightbulb size={28} />
              </div>

              <h3>Creative Thinking</h3>

              <p>
                Inspiring students to ask questions, explore ideas
                and find thoughtful solutions.
              </p>
            </article>

            <article className="principal-value-card">
              <div className="principal-value-icon">
                <Users size={28} />
              </div>

              <h3>Collaborative Growth</h3>

              <p>
                Building teamwork, communication and positive
                relationships among students and teachers.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="principal-cta-section">
        <div className="container principal-cta-inner">

          <div className="principal-cta-content">
            <span>JOIN THE DDPS COMMUNITY</span>

            <h2>
              Let's shape a brighter future together.
            </h2>

            <p>
              Discover our learning environment and explore
              opportunities for your child's growth.
            </p>
          </div>

          <Link
            href="/admissions"
            className="principal-cta-button"
          >
            Explore Admissions
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

      {/* BACK LINK */}
      <div className="container principal-back">
        <Link href="/about">
          <ArrowLeft size={17} />
          Back to About Us
        </Link>
      </div>

    </main>
  );
}


import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Eye,
  Star,
  Users,
  Trophy,
  School,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

import "./about.css";

const values = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We encourage honesty, responsibility and ethical behaviour in everyday learning and life.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "We inspire students to ask questions, explore ideas and develop a lifelong love of learning.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "Respect",
    description:
      "We nurture kindness, empathy and respect for every individual and community.",
  },
  {
    number: "04",
    icon: Star,
    title: "Excellence",
    description:
      "We motivate every learner to discover their strengths and continuously improve.",
  },
];

const highlights = [
  {
    icon: BookOpen,
    title: "Meaningful Learning",
    description:
      "Encouraging curiosity, understanding and a strong academic foundation.",
  },
  {
    icon: Users,
    title: "Supportive Community",
    description:
      "Building positive relationships among students, teachers and families.",
  },
  {
    icon: Trophy,
    title: "Holistic Development",
    description:
      "Giving importance to academics, creativity, activities and well-being.",
  },
  {
    icon: GraduationCap,
    title: "Future Readiness",
    description:
      "Developing confidence, communication and responsible decision-making.",
  },
];

export default function AboutPage() {
  return (
    <main className="ddps-about-page">

      {/* PAGE HERO */}

      <PageHero
        title="About D.D. Public School"
        description="A learning community committed to nurturing knowledge, character and confidence."
      />

      {/* INTRODUCTION */}

      <section className="ddps-about-intro section-pad">
        <div className="container ddps-about-intro-grid">

          <div className="ddps-about-intro-content">
            <SectionTitle
              eyebrow="WELCOME TO DDPS"
              title="Learning with purpose. Growing with values."
              description="Discover a school environment where every learner is encouraged to explore, achieve and become their best."
            />

            <p>
              D.D. Public School, Pithuwala, Dehradun, is envisioned as a
              welcoming and engaging learning environment where students
              are encouraged to ask questions, explore ideas and discover
              their strengths.
            </p>

            <p>
              We believe meaningful education brings together academic
              learning, creativity, physical well-being and strong human
              values. Our approach aims to prepare students not only for
              examinations, but also for the opportunities and
              responsibilities of life.
            </p>

            <p>
              Our focus is to help every child become a thoughtful learner,
              a responsible citizen and a confident individual.
            </p>

            <div className="ddps-about-intro-actions">
              <Link href="/admissions" className="ddps-about-primary-btn">
                Explore Admissions
                <ArrowUpRight size={18} />
              </Link>

              <Link href="/contact" className="ddps-about-text-link">
                Contact Our School
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="ddps-about-visual">
            <div className="ddps-about-image-frame">
              <div className="ddps-about-image-placeholder">
                <School size={76} strokeWidth={1.2} />
                <span>D.D. PUBLIC SCHOOL</span>
                <small>PITHUWALA · DEHRADUN</small>
              </div>
            </div>

            <div className="ddps-about-floating-card">
              <span className="ddps-about-floating-icon">
                <GraduationCap size={25} />
              </span>
              <div>
                <strong>Learning Today</strong>
                <small>Leading Tomorrow</small>
              </div>
            </div>

            <div className="ddps-about-decoration ddps-about-decoration-one" />
            <div className="ddps-about-decoration ddps-about-decoration-two" />
          </div>

        </div>
      </section>

      {/* COMMITMENT */}

      <section className="ddps-about-commitment">
        <div className="container ddps-about-commitment-inner">

          <div className="ddps-about-commitment-icon">
            <HeartHandshake size={36} />
          </div>

          <div className="ddps-about-commitment-content">
            <span>OUR COMMITMENT</span>
            <h2>Every learner matters.</h2>
            <p>
              We strive to create a safe, inclusive and inspiring
              environment where each student is seen, supported and
              encouraged to do their best.
            </p>
          </div>

          <Link href="/academics" className="ddps-about-commitment-link">
            Discover Academics
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

      {/* VISION AND MISSION */}

      <section className="ddps-about-purpose section-pad">
        <div className="container">

          <SectionTitle
            eyebrow="OUR PURPOSE"
            title="A clear direction for a brighter future."
            description="Our educational philosophy is built around meaningful learning, personal growth and strong values."
            center
          />

          <div className="ddps-about-purpose-grid">

            <article className="ddps-about-purpose-card">
              <div className="ddps-about-purpose-icon">
                <Eye size={29} />
              </div>

              <span className="ddps-about-card-number">01 / OUR VISION</span>

              <h3>Our Vision</h3>

              <p>
                To inspire lifelong learners who lead with wisdom,
                compassion and courage, and contribute positively to
                society.
              </p>

              <div className="ddps-about-card-bottom">
                <span>Imagine · Aspire · Achieve</span>
              </div>
            </article>

            <article className="ddps-about-purpose-card ddps-about-purpose-featured">
              <div className="ddps-about-purpose-icon">
                <Target size={29} />
              </div>

              <span className="ddps-about-card-number">02 / OUR MISSION</span>

              <h3>Our Mission</h3>

              <p>
                To provide engaging and supportive education that develops
                intellectual, social, emotional and physical potential in
                every learner.
              </p>

              <div className="ddps-about-card-bottom">
                <span>Learn · Grow · Succeed</span>
              </div>
            </article>

            <article className="ddps-about-purpose-card">
              <div className="ddps-about-purpose-icon">
                <HeartHandshake size={29} />
              </div>

              <span className="ddps-about-card-number">03 / OUR VALUES</span>

              <h3>Our Values</h3>

              <p>
                To build a culture of integrity, respect, curiosity,
                responsibility, collaboration and excellence.
              </p>

              <div className="ddps-about-card-bottom">
                <span>Character · Care · Confidence</span>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* OUR VALUES */}

      <section className="ddps-about-values section-pad">
        <div className="container">

          <div className="ddps-about-values-heading">
            <div>
              <SectionTitle
                eyebrow="WHAT GUIDES US"
                title="Values that shape every learner."
                description="The principles that guide our school culture and everyday experiences."
              />
            </div>

            <Link href="/academics" className="ddps-about-outline-btn">
              Explore Our Approach
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="ddps-about-values-grid">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <article className="ddps-about-value-card" key={item.number}>
                  <div className="ddps-about-value-top">
                    <span>{item.number}</span>

                    <div className="ddps-about-value-icon">
                      <Icon size={25} />
                    </div>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="ddps-about-value-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCHOOL HIGHLIGHTS */}

      <section className="ddps-about-highlights section-pad">
        <div className="container">

          <SectionTitle
            eyebrow="THE DDPS EXPERIENCE"
            title="Growing beyond the classroom."
            description="We believe every aspect of school life contributes to a child's development."
            center
          />

          <div className="ddps-about-highlights-grid">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="ddps-about-highlight-card" key={item.title}>
                  <span className="ddps-about-highlight-number">
                    0{index + 1}
                  </span>

                  <div className="ddps-about-highlight-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="ddps-about-cta-section">
        <div className="container">

          <div className="ddps-about-cta">
            <div className="ddps-about-cta-decoration">
              <Sparkles size={100} />
            </div>

            <div className="ddps-about-cta-content">
              <span>COME SEE FOR YOURSELF</span>

              <h2>Get to know our school.</h2>

              <p>
                We welcome families to connect with us, ask questions and
                discover more about the D.D. Public School experience.
              </p>

              <div className="ddps-about-cta-actions">
                <Link href="/contact" className="ddps-about-cta-primary">
                  Contact the School
                  <ArrowUpRight size={18} />
                </Link>

                <Link href="/admissions" className="ddps-about-cta-secondary">
                  Admission Information
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

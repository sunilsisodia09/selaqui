
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Lightbulb,
  Users,
  MessageCircle,
  GraduationCap,
  Target,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

import "./academics.css";

const stages = [
  {
    number: "01",
    title: "Foundational Stage",
    level: "Early Years",
    description:
      "A nurturing start that uses play, stories, exploration and guided activities to build early language, numeracy, social and motor skills.",
    points: [
      "Play-based learning",
      "Language and communication",
      "Early numeracy",
      "Creative exploration",
    ],
  },
  {
    number: "02",
    title: "Preparatory & Primary",
    level: "Primary Education",
    description:
      "Strong foundations in literacy, numeracy, environmental awareness and communication, supported by activity-based learning.",
    points: [
      "Reading and writing skills",
      "Mathematical understanding",
      "Environmental awareness",
      "Hands-on activities",
    ],
  },
  {
    number: "03",
    title: "Middle School",
    level: "Middle Years",
    description:
      "Subject depth, project work, critical thinking and collaborative learning help students become independent learners.",
    points: [
      "Concept-based learning",
      "Research and projects",
      "Critical thinking",
      "Teamwork and collaboration",
    ],
  },
  {
    number: "04",
    title: "Secondary & Senior Secondary",
    level: "Senior Years",
    description:
      "Focused subject learning, mentoring and academic guidance help students prepare for board examinations and future pathways.",
    points: [
      "Subject-focused learning",
      "Academic mentoring",
      "Board examination preparation",
      "Career and future guidance",
    ],
  },
];

const skills = [
  {
    number: "01",
    title: "Critical Thinking",
    description:
      "Questioning, reasoning and problem-solving across subjects help students develop independent thinking.",
    icon: Brain,
  },
  {
    number: "02",
    title: "Communication",
    description:
      "Expressing ideas clearly, listening actively and sharing perspectives with confidence and empathy.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Collaboration",
    description:
      "Working together, sharing responsibilities and respecting different perspectives.",
    icon: Users,
  },
  {
    number: "04",
    title: "Creativity",
    description:
      "Exploring new ideas, experimenting and finding imaginative approaches to everyday challenges.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Confidence",
    description:
      "Developing self-belief through participation, practice, achievement and positive encouragement.",
    icon: Sparkles,
  },
  {
    number: "06",
    title: "Responsibility",
    description:
      "Building discipline, integrity and respect for people, the environment and the wider community.",
    icon: Target,
  },
];

export default function AcademicsPage() {
  return (
    <main className="academics-page">
      <PageHero
        title="Academics"
        eyebrow="LEARNING AT DDPS"
        description="A progressive learning journey that builds strong foundations, inspires curiosity and opens doors to future possibilities."
      />

      {/* INTRODUCTION */}
      <section className="academics-intro section-pad">
        <div className="container academics-intro-grid">
          <div className="academics-intro-content">
            <span className="academics-eyebrow">
              <span />
              OUR ACADEMIC PHILOSOPHY
            </span>

            <h2>
              Education that inspires
              <em> every learner.</em>
            </h2>

            <p>
              At D.D. Public School, we believe meaningful education
              goes beyond textbooks and examinations. Our academic
              approach encourages students to explore ideas,
              understand concepts and apply knowledge in everyday life.
            </p>

            <p>
              Through structured learning, practical experiences
              and guidance from teachers, we aim to develop confident,
              curious and responsible individuals.
            </p>

            <div className="academics-intro-points">
              <div>
                <CheckCircle2 size={19} />
                <span>Concept-based learning</span>
              </div>
              <div>
                <CheckCircle2 size={19} />
                <span>Student-centred teaching</span>
              </div>
              <div>
                <CheckCircle2 size={19} />
                <span>Holistic development</span>
              </div>
            </div>
          </div>

          <div className="academics-intro-visual">
            <div className="academics-visual-main">
              <div className="academics-visual-icon">
                <BookOpen size={62} strokeWidth={1.4} />
              </div>
              <span className="academics-visual-label">
                LEARN · EXPLORE · GROW
              </span>
              <h3>
                Building knowledge.
                <br />
                Shaping futures.
              </h3>
              <p>
                Every lesson is an opportunity to discover something new.
              </p>
            </div>

            <div className="academics-visual-badge">
              <GraduationCap size={27} />
              <span>Learning Today, Leading Tomorrow</span>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMIC STAGES */}
      <section className="academics-stages section-pad">
        <div className="container">
          <SectionTitle
            eyebrow="OUR ACADEMIC JOURNEY"
            title="Every stage builds a stronger foundation."
            description="A progressive educational journey designed to support students as they grow, discover their strengths and prepare for the future."
          />

          <div className="academics-stage-list">
            {stages.map((stage) => (
              <article className="academics-stage-card" key={stage.number}>
                <div className="academics-stage-number">
                  {stage.number}
                </div>

                <div className="academics-stage-content">
                  <span className="academics-stage-level">
                    {stage.level}
                  </span>

                  <h3>{stage.title}</h3>

                  <p>{stage.description}</p>

                  <div className="academics-stage-points">
                    {stage.points.map((point) => (
                      <span key={point}>
                        <CheckCircle2 size={15} />
                        {point}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="academics-stage-arrow">
                  <ArrowRight size={23} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BEYOND TEXTBOOK */}
      <section className="academics-skills section-pad">
        <div className="container">
          <SectionTitle
            eyebrow="BEYOND THE TEXTBOOK"
            title="Skills for a changing world."
            description="We encourage students to develop the abilities, attitudes and values they need to navigate an ever-changing world."
            center
          />

          <div className="academics-skills-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <article className="academics-skill-card" key={skill.number}>
                  <div className="academics-skill-top">
                    <span>{skill.number}</span>
                    <div className="academics-skill-icon">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>

                  <div className="academics-skill-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING APPROACH */}
      <section className="academics-approach section-pad">
        <div className="container academics-approach-grid">
          <div className="academics-approach-heading">
            <span className="academics-eyebrow">
              <span />
              HOW WE LEARN
            </span>

            <h2>
              Learning with purpose.
              <em> Growing with confidence.</em>
            </h2>

            <p>
              We aim to make learning engaging, meaningful and relevant
              through a balanced combination of classroom instruction,
              activities and opportunities for student participation.
            </p>
          </div>

          <div className="academics-approach-list">
            <div>
              <span>01</span>
              <div>
                <h3>Interactive Classrooms</h3>
                <p>
                  Encouraging questions, discussion and active participation.
                </p>
              </div>
            </div>

            <div>
              <span>02</span>
              <div>
                <h3>Activity-Based Learning</h3>
                <p>
                  Connecting classroom concepts with practical experiences.
                </p>
              </div>
            </div>

            <div>
              <span>03</span>
              <div>
                <h3>Continuous Guidance</h3>
                <p>
                  Supporting student progress through feedback and mentoring.
                </p>
              </div>
            </div>

            <div>
              <span>04</span>
              <div>
                <h3>Holistic Development</h3>
                <p>
                  Providing opportunities to develop academic and life skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="academics-cta-section">
        <div className="container">
          <div className="academics-cta">
            <div className="academics-cta-content">
              <span>YOUR CHILD'S JOURNEY STARTS HERE</span>

              <h2>
                Give every dream
                <em> room to grow.</em>
              </h2>

              <p>
                Discover an educational environment that encourages
                learning, confidence and all-round development.
              </p>

              <div className="academics-cta-actions">
                <Link href="/admissions" className="academics-cta-primary">
                  Explore Admissions
                  <ArrowRight size={18} />
                </Link>

                <Link href="/contact" className="academics-cta-secondary">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="academics-cta-icon">
              <GraduationCap size={105} strokeWidth={1} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

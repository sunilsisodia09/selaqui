
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  School,
  FileCheck,
  Phone,
  Users,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import EnquiryForm from "@/components/EnquiryForm";

import "./admissions.css";

const admissionSteps = [
  {
    number: "01",
    title: "Connect With Our School",
    description:
      "Contact our admissions team to express your interest and receive initial information about the school.",
    icon: Phone,
  },
  {
    number: "02",
    title: "Visit the Campus",
    description:
      "Arrange a school visit to explore the campus, understand the learning environment and interact with our team.",
    icon: School,
  },
  {
    number: "03",
    title: "Understand Eligibility",
    description:
      "Discuss the appropriate class, age eligibility, admission availability and required documents with the school office.",
    icon: ClipboardList,
  },
  {
    number: "04",
    title: "Complete Admission Formalities",
    description:
      "Submit the application and required documents and follow the instructions shared by the admissions office.",
    icon: FileCheck,
  },
];

const admissionFeatures = [
  {
    icon: BookOpen,
    title: "Learning-Focused Environment",
    description:
      "An educational approach that encourages curiosity, understanding and active participation.",
  },
  {
    icon: Users,
    title: "Student Development",
    description:
      "Opportunities to build confidence, communication skills and positive values.",
  },
  {
    icon: ShieldCheck,
    title: "Supportive Community",
    description:
      "A school community that values care, respect, discipline and cooperation.",
  },
];

const documentGuidance = [
  "Student's birth certificate",
  "Previous school records, if applicable",
  "Recent passport-size photographs",
  "Parent or guardian contact details",
  "Other documents as advised by the school office",
];

export default function AdmissionsPage() {
  return (
    <main className="admissions-page">
      <PageHero
        title="Admissions"
        eyebrow="JOIN THE DDPS FAMILY"
        description="Begin a meaningful learning journey. Discover an environment where children are encouraged to learn, grow and build a brighter future."
      />

      {/* INTRODUCTION */}
      <section className="admission-intro section-pad">
        <div className="container admission-intro-grid">
          <div className="admission-intro-content">
            <span className="admission-eyebrow">
              <span />
              WELCOME TO D.D. PUBLIC SCHOOL
            </span>

            <h2>
              Every great journey
              <em> begins with a first step.</em>
            </h2>

            <p>
              Choosing the right school is an important decision
              for every family. At D.D. Public School, Pithuwala,
              we aim to provide a positive learning environment
              where students are encouraged to develop knowledge,
              confidence, creativity and strong values.
            </p>

            <p>
              Our admissions team is available to help parents
              understand the admission process, class availability
              and other important information.
            </p>

            <div className="admission-intro-actions">
              <a href="#admission-enquiry" className="admission-primary-btn">
                Enquire for Admission
                <ArrowRight size={18} />
              </a>

              <a href="tel:01352559361" className="admission-call-link">
                <Phone size={17} />
                01352559361
              </a>
            </div>
          </div>

          <div className="admission-intro-visual">
            <div className="admission-visual-card">
              <div className="admission-visual-icon">
                <GraduationCap size={62} strokeWidth={1.4} />
              </div>

              <span>YOUR CHILD'S FUTURE STARTS HERE</span>

              <h3>
                Learning Today,
                <br />
                Leading Tomorrow.
              </h3>

              <p>
                Building strong foundations for a lifetime
                of learning and growth.
              </p>

              <div className="admission-visual-bottom">
                <span>DDPS</span>
                <span>DEHRADUN</span>
              </div>
            </div>

            <div className="admission-visual-decoration" />
          </div>
        </div>
      </section>

  

      {/* CLASSES */}
      <section className="admission-classes section-pad">
        <div className="container admission-classes-grid">
          <div className="admission-classes-content">
            <span className="admission-eyebrow">
              <span />
              SCHOOL EDUCATION
            </span>

            <h2>
              Learning opportunities
              <em> at every stage.</em>
            </h2>

            <p>
              D.D. Public School offers a learning journey from
              Nursery to Class XII. Parents can contact the school
              office to discuss class availability, eligibility
              and the admission procedure.
            </p>

            <div className="admission-class-list">
              <div>
                <span>01</span>
                <div>
                  <strong>Pre-Primary</strong>
                  <small>Nursery, LKG & UKG</small>
                </div>
              </div>

              <div>
                <span>02</span>
                <div>
                  <strong>Primary School</strong>
                  <small>Classes I – V</small>
                </div>
              </div>

              <div>
                <span>03</span>
                <div>
                  <strong>Middle School</strong>
                  <small>Classes VI – VIII</small>
                </div>
              </div>

              <div>
                <span>04</span>
                <div>
                  <strong>Secondary & Senior Secondary</strong>
                  <small>Classes IX – XII</small>
                </div>
              </div>
            </div>

            <p className="admission-disclaimer">
              Class availability and subject options should be
              confirmed with the school office.
            </p>
          </div>

          <div className="admission-class-visual">
            <div className="admission-class-visual-inner">
              <School size={58} strokeWidth={1.4} />

              <span>AN EDUCATION FOR EVERY STAGE</span>

              <h3>
                Discover.
                <br />
                Learn.
                <br />
                Achieve.
              </h3>

              <p>
                Encouraging every learner to move forward
                with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

  

      {/* DOCUMENT GUIDANCE */}
      <section className="admission-documents section-pad">
        <div className="container admission-documents-grid">
          <div>
            <span className="admission-eyebrow">
              <span />
              ADMISSION PREPARATION
            </span>

            <h2>
              Documents to discuss
              <em> with the school.</em>
            </h2>

            <p>
              Parents may be asked to provide some of the following
              documents during the admission process. Please confirm
              the latest requirements with the school office.
            </p>

            <div className="admission-document-note">
              <CalendarDays size={21} />
              <span>
                Admission dates, eligibility criteria and document
                requirements are subject to confirmation by the school.
              </span>
            </div>
          </div>

          <div className="admission-document-list">
            <h3>Document Guidance</h3>

            {documentGuidance.map((document, index) => (
              <div className="admission-document-item" key={document}>
                <CheckCircle2 size={19} />
                <span>{document}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section
        className="admission-enquiry section-pad"
        id="admission-enquiry"
      >
        <div className="container admission-enquiry-grid">
          <div className="admission-enquiry-content">
            <span className="admission-eyebrow">
              <span />
              TAKE THE NEXT STEP
            </span>

            <h2>
              Start your child's
              <em> learning journey.</em>
            </h2>

            <p>
              Interested in admission at D.D. Public School?
              Complete the enquiry form and share your requirements.
              Our school team can guide you with the next steps.
            </p>

            <div className="admission-contact-details">
              <a href="tel:01352559361">
                <span><Phone size={20} /></span>
                <div>
                  <small>CALL OUR SCHOOL</small>
                  <strong>7900354930</strong>
                </div>
              </a>

              <a href="mailto:ddpspithuwala.in	">
                <span><MessageCircle size={20} /></span>
                <div>
                  <small>EMAIL ENQUIRIES</small>
                  <strong>ddpspithuwala.in</strong>
                </div>
              </a>
            </div>

            <div className="admission-enquiry-note">
              <CheckCircle2 size={18} />
              <span>
                Our team will guide you regarding admission-related
                information and school procedures.
              </span>
            </div>
          </div>

          <div className="admission-form-card">
            <div className="admission-form-heading">
              <div className="admission-form-icon">
                <ClipboardList size={25} />
              </div>

              <div>
                <h3>Admission Enquiry</h3>
                <p>Share your details with our school team.</p>
              </div>
            </div>

            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="admission-final-cta">
        <div className="container">
          <div className="admission-final-content">
            <span>WE ARE HERE TO HELP</span>

            <h2>
              Have questions about admissions?
            </h2>

            <p>
              Speak with our school office for the latest
              admission information and guidance.
            </p>

            <div className="admission-final-actions">
              <a href="tel:01352559361">
                <Phone size={17} />
                Call School
              </a>

              <Link href="/contact">
                Contact Us
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

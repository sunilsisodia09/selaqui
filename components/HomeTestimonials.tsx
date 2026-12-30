"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Play,
  X,
  Quote,
  ArrowUpRight,
  GraduationCap,
  Users,
} from "lucide-react";

import "./HomeTestimonials.css";

type Testimonial = {
  name: string;
  role: string;
  category: string;
  video: string;
  thumbnail: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Parent Testimonial",
    role: "Parent Experience",
    category: "Parents",
    video: "/videos/testimonial-1.mp4",
    thumbnail: "/images/testimonials/parent-1.jpg",
    quote:
      "A positive learning environment where children are encouraged to grow.",
  },
  {
    name: "Student Testimonial",
    role: "Student Experience",
    category: "Students",
    video: "/videos/testimonial-2.mp4",
    thumbnail: "/images/testimonials/student-1.jpg",
    quote:
      "A place to learn new things, explore interests and build confidence.",
  },
  {
    name: "Parent Testimonial",
    role: "Parent Experience",
    category: "Parents",
    video: "/videos/testimonial-3.mp4",
    thumbnail: "/images/testimonials/parent-2.jpg",
    quote:
      "We value the care, guidance and learning environment at DDPS.",
  },
];

export default function HomeTestimonials() {
  const [activeVideo, setActiveVideo] =
    useState<Testimonial | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
      lastTriggerRef.current?.focus();
    };
  }, [activeVideo]);

  return (
    <section className="home-testimonials">
      <div className="home-testimonials-container">

        {/* SECTION HEADING */}

        <div className="home-testimonials-heading">
          <div className="home-testimonials-heading-content">

            <span className="home-testimonials-eyebrow">
              <span className="testimonial-eyebrow-dot" />
              VOICES OF DDPS
            </span>

            <h2>
              Stories That Speak,
              <span> Experiences That Inspire.</span>
            </h2>

            <p>
              Hear from our students and parents about their
              experiences, learning journeys and life at
              D.D. Public School, Dehradun.
            </p>

          </div>

          <div
            className="home-testimonials-quote-icon"
            aria-hidden="true"
          >
            <Quote size={38} strokeWidth={1.5} />
          </div>
        </div>

        {/* TESTIMONIAL CARDS */}

        <div className="home-testimonials-grid">

          {testimonials.map((item, index) => (
            <article
              className="home-testimonial-card"
              key={item.video}
            >

              {/* VIDEO THUMBNAIL */}

              <button
                type="button"
                className="home-testimonial-video"
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setActiveVideo(item);
                }}
                aria-label={`Play ${item.name} video ${index + 1}`}
              >

                <Image
                  src={item.thumbnail}
                  alt={`${item.name} video thumbnail`}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className="home-testimonial-thumbnail"
                />

                <span className="home-testimonial-video-overlay" />

                {/* PLAY BUTTON */}

                <span className="home-testimonial-play">
                  <Play
                    size={26}
                    fill="currentColor"
                    strokeWidth={1.5}
                  />
                </span>

                {/* CARD NUMBER */}

                <span className="home-testimonial-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* CATEGORY */}

                <span className="home-testimonial-category">

                  {item.category === "Students" ? (
                    <GraduationCap size={15} />
                  ) : (
                    <Users size={15} />
                  )}

                  {item.category}

                </span>

              </button>

              {/* CARD INFORMATION */}

              <div className="home-testimonial-info">

                <span className="home-testimonial-role">
                  {item.role}
                </span>

                <h3>{item.name}</h3>

                <p>“{item.quote}”</p>

              </div>

            </article>
          ))}

        </div>

        {/* BOTTOM CTA */}

        <div className="home-testimonials-footer">

          <p>
            Every student's journey is a story worth celebrating.
          </p>

        

        </div>

      </div>

      {/* VIDEO POPUP */}

      {activeVideo && (
        <div
          className="home-testimonial-modal"
          onClick={() => setActiveVideo(null)}
          role="presentation"
        >

          <div
            className="home-testimonial-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVideo.name} video`}
            onClick={(event) => event.stopPropagation()}
          >

            <div className="testimonial-modal-header">

              <div>
                <span>DDPS TESTIMONIAL</span>
                <h3>{activeVideo.name}</h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="home-testimonial-close"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
              >
                <X size={24} />
              </button>

            </div>

            <video
              key={activeVideo.video}
              src={activeVideo.video}
              controls
              autoPlay
              playsInline
              className="testimonial-modal-video"
            >
              Your browser does not support video playback.
            </video>

          </div>

        </div>
      )}

    </section>
  );
}
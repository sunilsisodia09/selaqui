
"use client";

import { useState } from "react";
import { Play, X, Quote, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import "./HomeTestimonials.css";

const testimonials = [
  {
    name: "Parent Testimonial",
    role: "Parent Experience",
    category: "Parents",
    video: "/videos/testimonial-1.mp4",
    thumbnail: "/images/testimonials/parent-1.jpg",
    quote: "A positive learning environment where children are encouraged to grow.",
  },
  {
    name: "Student Testimonial",
    role: "Student Experience",
    category: "Students",
    video: "/videos/testimonial-2.mp4",
    thumbnail: "/images/testimonials/student-1.jpg",
    quote: "A place to learn new things, explore interests and build confidence.",
  },
  {
    name: "Parent Testimonial",
    role: "Parent Experience",
    category: "Parents",
    video: "/videos/testimonial-3.mp4",
    thumbnail: "/images/testimonials/parent-2.jpg",
    quote: "We value the care, guidance and learning environment at DDPS.",
  },
];

export default function HomeTestimonials() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="home-testimonials">
      <div className="home-testimonials-container">

        <div className="home-testimonials-heading">
          <div>
            <span className="home-testimonials-eyebrow">
              <span />
              VOICES OF DDPS
            </span>

            <h2>
              Stories That Speak,
              <br />
              <em>Experiences That Inspire.</em>
            </h2>

            <p>
              Hear from our students and parents about their experiences,
              learning journeys and life at D.D. Public School.
            </p>
          </div>

          <div className="home-testimonials-quote-icon">
            <Quote size={38} />
          </div>
        </div>

        <div className="home-testimonials-grid">
          {testimonials.map((item, index) => (
            <article className="home-testimonial-card" key={item.video}>
              <button
                type="button"
                className="home-testimonial-video"
                onClick={() => setActiveVideo(item.video)}
                aria-label={`Play ${item.name}`}
              >
                <img
                  src={item.thumbnail}
                  alt={`${item.name} video thumbnail`}
                  loading="lazy"
                />

                <span className="home-testimonial-video-overlay" />

                <span className="home-testimonial-play">
                  <Play size={23} fill="currentColor" />
                </span>

                <span className="home-testimonial-number">
                  0{index + 1}
                </span>

                <span className="home-testimonial-category">
                  {item.category}
                </span>
              </button>

              <div className="home-testimonial-info">
                <span>{item.role}</span>
                <h3>{item.name}</h3>
                <p>{item.quote}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="home-testimonials-footer">
          <p>
            Every student's journey is a story worth celebrating.
          </p>

          <Link href="/testimonials" className="home-testimonials-button">
            View All Testimonials
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      {activeVideo && (
        <div
          className="home-testimonial-modal"
          onClick={() => setActiveVideo(null)}
          role="presentation"
        >
          <div
            className="home-testimonial-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="home-testimonial-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <X size={25} />
            </button>

            <video
              src={activeVideo}
              controls
              autoPlay
              playsInline
            >
              Your browser does not support video playback.
            </video>
          </div>
        </div>
      )}
    </section>
  );
}

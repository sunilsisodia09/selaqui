
"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  X,
  Maximize2,
  BookOpen,
  Trophy,
  PartyPopper,
  Palette,
  School,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import "./gallery.css";

const gallerySections = [
  {
    id: "academic",
    title: "Academic Activities",
    subtitle: "LEARNING & EXCELLENCE",
    description:
      "Classroom learning, academic activities, practical experiences and student achievements.",
    icon: BookOpen,
    photos: [
      { title: "Classroom Learning", image: "/images/gallery/academic/classroom.jpg" },
      { title: "Science Activities", image: "/images/gallery/academic/science.jpg" },
      { title: "Reading & Library", image: "/images/gallery/academic/library.jpg" },
      { title: "Academic Achievements", image: "/images/gallery/academic/achievements.jpg" },
    ],
  },
  {
    id: "sports",
    title: "Sports & Games",
    subtitle: "ENERGY & TEAMWORK",
    description:
      "Celebrating physical fitness, sportsmanship, teamwork and the spirit of participation.",
    icon: Trophy,
    photos: [
      { title: "Outdoor Sports", image: "/images/gallery/sports/outdoor.jpg" },
      { title: "Team Games", image: "/images/gallery/sports/team-games.jpg" },
      { title: "Sports Competition", image: "/images/gallery/sports/competition.jpg" },
      { title: "Physical Activities", image: "/images/gallery/sports/activities.jpg" },
    ],
  },
  {
    id: "events",
    title: "Events & Celebrations",
    subtitle: "MOMENTS TO REMEMBER",
    description:
      "School functions, celebrations, special occasions and memorable moments.",
    icon: PartyPopper,
    photos: [
      { title: "Annual Function", image: "/images/gallery/events/annual-function.jpg" },
      { title: "Independence Day", image: "/images/gallery/events/independence-day.jpg" },
      { title: "Republic Day", image: "/images/gallery/events/republic-day.jpg" },
      { title: "Festival Celebrations", image: "/images/gallery/events/festivals.jpg" },
    ],
  },
  {
    id: "creative",
    title: "Art & Creative Activities",
    subtitle: "IMAGINATION & EXPRESSION",
    description:
      "Encouraging imagination through art, craft, music and creative experiences.",
    icon: Palette,
    photos: [
      { title: "Art & Painting", image: "/images/gallery/creative/painting.jpg" },
      { title: "Craft Activities", image: "/images/gallery/creative/craft.jpg" },
      { title: "Music & Dance", image: "/images/gallery/creative/music-dance.jpg" },
      { title: "Creative Projects", image: "/images/gallery/creative/projects.jpg" },
    ],
  },
  {
    id: "campus",
    title: "Campus & School Life",
    subtitle: "LIFE AT DDPS",
    description:
      "Everyday moments, friendships, school surroundings and experiences at DDPS.",
    icon: School,
    photos: [
      { title: "School Campus", image: "/images/gallery/campus/campus.jpg" },
      { title: "Student Activities", image: "/images/gallery/campus/students.jpg" },
      { title: "School Assembly", image: "/images/gallery/campus/assembly.jpg" },
      { title: "Special Moments", image: "/images/gallery/campus/moments.jpg" },
    ],
  },
];

const allPhotos = gallerySections.flatMap((section) =>
  section.photos.map((photo) => ({
    ...photo,
    section: section.title,
  }))
);

export default function Gallery() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const closeViewer = useCallback(() => {
    setActivePhoto(null);
  }, []);

  const showNext = useCallback(() => {
    setActivePhoto((current) =>
      current === null ? null : (current + 1) % allPhotos.length
    );
  }, []);

  const showPrevious = useCallback(() => {
    setActivePhoto((current) =>
      current === null
        ? null
        : (current - 1 + allPhotos.length) % allPhotos.length
    );
  }, []);

  useEffect(() => {
    if (activePhoto === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activePhoto, closeViewer, showNext, showPrevious]);

  return (
    <main className="ddps-gallery-page">
      <PageHero
        title="Photo Gallery"
        eyebrow="LIFE AT DDPS"
        description="Explore academic activities, sports, celebrations and memorable experiences from our school community."
      />

      <section className="gallery-intro section-pad">
        <div className="container">
          <SectionTitle
            eyebrow="MOMENTS AT DDPS"
            title="Every picture tells a story."
            description="Explore different aspects of school life through photographs of learning, achievements, creativity and togetherness."
            center
          />

          <div className="gallery-category-nav">
            {gallerySections.map((section) => {
              const Icon = section.icon;

              return (
                <a
                  href={`#${section.id}`}
                  className="gallery-category-link"
                  key={section.id}
                >
                  <Icon size={18} />
                  {section.title}
                  <ArrowRight size={14} />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {gallerySections.map((section) => {
        const Icon = section.icon;

        return (
          <section
            className="gallery-category-section"
            id={section.id}
            key={section.id}
          >
            <div className="container">
              <div className="gallery-section-heading">
                <div className="gallery-section-icon">
                  <Icon size={25} />
                </div>

                <div className="gallery-section-title">
                  <span>{section.subtitle}</span>
                  <h2>{section.title}</h2>
                  <p>{section.description}</p>
                </div>
              </div>

              <div className="gallery-photo-grid">
                {section.photos.map((photo) => {
                  const photoIndex = allPhotos.findIndex(
                    (item) => item.image === photo.image
                  );

                  return (
                    <button
                      type="button"
                      className="gallery-photo-item"
                      key={photo.image}
                      onClick={() => setActivePhoto(photoIndex)}
                      aria-label={`View ${photo.title} in full screen`}
                    >
                      <Image
                        src={photo.image}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="gallery-photo"
                      />

                      <span className="gallery-photo-zoom">
                        <Maximize2 size={19} />
                      </span>

                      <span className="gallery-photo-caption">
                        {photo.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <section className="gallery-bottom-cta">
        <div className="container gallery-bottom-inner">
          <div>
            <span>EXPERIENCE OUR SCHOOL</span>
            <h2>Be a part of the DDPS story.</h2>
            <p>
              Visit our campus and discover the learning environment,
              activities and experiences that make school life meaningful.
            </p>
          </div>

          <a href="/contact" className="gallery-bottom-button">
            Plan a Visit <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {activePhoto !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen photo viewer"
          onClick={closeViewer}
        >
          <button
            className="gallery-lightbox-close"
            onClick={closeViewer}
            aria-label="Close full screen viewer"
          >
            <X size={27} />
          </button>

          <button
            className="gallery-lightbox-nav gallery-lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous photo"
          >
            <ArrowLeft size={25} />
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="gallery-lightbox-image">
              <Image
                key={allPhotos[activePhoto].image}
                src={allPhotos[activePhoto].image}
                alt={allPhotos[activePhoto].title}
                fill
                priority
                sizes="100vw"
                className="gallery-lightbox-img"
              />
            </div>

            <div className="gallery-lightbox-info">
              <div>
                <span>{allPhotos[activePhoto].section}</span>
                <h3>{allPhotos[activePhoto].title}</h3>
              </div>

              <p>
                {String(activePhoto + 1).padStart(2, "0")} /{" "}
                {String(allPhotos.length).padStart(2, "0")}
              </p>
            </div>
          </div>

          <button
            className="gallery-lightbox-nav gallery-lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
          >
            <ArrowRight size={25} />
          </button>
        </div>
      )}
    </main>
  );
}

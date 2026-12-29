
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";

import "./HomePhotos.css";

const photos = [
  {
    image: "/images/dd.png",
    title: "Learning in Action",
    category: "Academic Activities",
    className: "home-photo-large",
  },
  {
    image: "/images/gallery/sports/outdoor.jpg",
    title: "Play & Perform",
    category: "Sports & Games",
    className: "",
  },
  {
    image: "/images/gallery/events/annual-function.jpg",
    title: "Celebrating Together",
    category: "Events & Celebrations",
    className: "",
  },
  {
    image: "/images/gallery/creative/painting.jpg",
    title: "Creative Minds",
    category: "Art & Creativity",
    className: "",
  },
  {
    image: "/images/gallery/campus/campus.jpg",
    title: "Our School Campus",
    category: "Campus Life",
    className: "",
  },
];

export default function HomePhotos() {
  return (
    <section className="home-photos">
      <div className="home-photos-container">

        <div className="home-photos-heading">
          <div>
            <span className="home-photos-eyebrow">
              MOMENTS AT DDPS
            </span>

            <h2>
              Life at Our
              <br />
              <span>School.</span>
            </h2>
          </div>

          <div className="home-photos-heading-right">
            <p>
              Every picture tells a story of learning, friendship,
              creativity and unforgettable school memories.
              Take a glimpse into everyday life at D.D. Public School.
            </p>

            <Link href="/gallery" className="home-photos-view-link">
              Explore Full Gallery
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="home-photos-grid">
          {photos.map((photo, index) => (
            <Link
              href="/gallery"
              key={photo.title}
              className={`home-photo-card ${photo.className}`}
            >
              <Image
                src={photo.image}
                alt={photo.title}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 600px) 100vw, 50vw"
                    : "(max-width: 600px) 100vw, 25vw"
                }
              />

              <div className="home-photo-overlay" />

              <div className="home-photo-info">
                <span>{photo.category}</span>
                <h3>{photo.title}</h3>
              </div>

              <span className="home-photo-arrow">
                <ArrowUpRight size={21} />
              </span>
            </Link>
          ))}
        </div>

        <div className="home-photos-bottom">
          <div className="home-photos-bottom-icon">
            <Images size={24} />
          </div>

          <div className="home-photos-bottom-content">
            <h3>More memories, more moments.</h3>
            <p>
              Discover more activities and celebrations from DDPS.
            </p>
          </div>

          <Link href="/gallery" className="home-photos-bottom-btn">
            View All Photos
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}


import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
} from "lucide-react";

import "./Footer.css";

const PHONE = "7900354930";
const WHATSAPP = "7900354930";
const EMAIL = "ddps.selaqui@gmail.com";

const exploreLinks = [
  { label: "About the School", href: "/about" },
  { label: "Chairman's Message", href: "/about/chairman-message" },
  { label: "Principal's Message", href: "/about/principal-message" },
  { label: "Academics", href: "/academics" },
  { label: "Teachers & Staff", href: "/teachers" },
  { label: "Admissions", href: "/admissions" },
];

const usefulLinks = [
  { label: "School Facilities", href: "/facilities" },
  { label: "Co-curricular Activities", href: "/activities" },
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Downloads", href: "/downloads" },
  { label: "Mandatory Disclosure", href: "/mandatory-disclosure" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="ddps-footer">
      <div className="ddps-footer-main">
        <div className="ddps-footer-container">

          {/* SCHOOL BRAND AND DESCRIPTION */}

          <div className="ddps-footer-about">
            <Link href="/" className="ddps-footer-brand">

              <span className="ddps-footer-logo-wrap">
                <Image
                  src="/images/nam.webp"
                  alt="D.D. Public School Logo"
                  width={150}
                  height={100}
                  className="ddps-footer-logo"
                />
              </span>


            </Link>

            <p className="ddps-footer-description">
              Learning Today, Leading Tomorrow. We believe in nurturing
              curious minds, building strong values and empowering every
              student with the knowledge and confidence to shape a brighter
              future.
            </p>

            <div className="ddps-footer-socials">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook size={19} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={19} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <Youtube size={19} />
              </a>
            </div>
          </div>

          {/* EXPLORE LINKS */}

          <div className="ddps-footer-column">
            <h3>Explore</h3>
            <span className="ddps-footer-heading-line" />

            {exploreLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <ArrowUpRight size={15} />
                {link.label}
              </Link>
            ))}
          </div>

          {/* QUICK LINKS */}

          <div className="ddps-footer-column">
            <h3>Quick Links</h3>
            <span className="ddps-footer-heading-line" />

            {usefulLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <ArrowUpRight size={15} />
                {link.label}
              </Link>
            ))}
          </div>

          {/* CONTACT INFORMATION */}

          <div className="ddps-footer-contact">
            <h3>Get in Touch</h3>
            <span className="ddps-footer-heading-line" />

            <a
              href="https://www.google.com/maps/search/?api=1&query=D.D.+Public+School+Pithuwala+Dehradun"
              target="_blank"
              rel="noopener noreferrer"
              className="ddps-footer-contact-item"
            >
              <span className="ddps-footer-contact-icon">
                <MapPin size={20} />
              </span>

              <span>
                <small>OUR LOCATION</small>
                Selaqui, Dehradun,
                Uttarakhand, India
              </span>
            </a>

            <a
              href={`tel:${PHONE}`}
              className="ddps-footer-contact-item"
            >
              <span className="ddps-footer-contact-icon">
                <Phone size={20} />
              </span>

              <span>
                <small>CALL US</small>
                {PHONE}
              </span>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="ddps-footer-contact-item"
            >
              <span className="ddps-footer-contact-icon">
                <Mail size={20} />
              </span>

              <span>
                <small>EMAIL US</small>
                {EMAIL}
              </span>
            </a>

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ddps-footer-whatsapp"
            >
              <MessageCircle size={19} />
              Enquire on WhatsApp
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}

      <div className="ddps-footer-bottom">
        <div className="ddps-footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} D.D. Public School, Selaqui.
            All Rights Reserved.
          </p>

          <p className="ddps-footer-tagline">
            Learning Today <span>•</span> Leading Tomorrow
          </p>
        </div>
      </div>
    </footer>
  );
}

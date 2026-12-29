
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import "./Header.css";

const PHONE = "01352559361";
const WHATSAPP = "916399719881";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About the School", href: "/about" },
      { label: "Chairman's Message", href: "/about/chairman-message" },
      { label: "Principal's Message", href: "/about/principal-message" },
      { label: "Coordinator's Message", href: "/about/coordinator-message" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Academic Overview", href: "/academics" },
      { label: "Teachers & Staff", href: "/academics/teachers-staff" },
     
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Facilities", href: "/facilities" },
  // { label: "Beyond Academics", href: "/beyond-academics" },
  { label: "Gallery", href: "/gallery" },
  {
    label: "Downloads",
    href: "/downloads",
    children: [
      { label: "School Recognition", href: "/downloads/school-recognition" },
      { label: "School Affiliation", href: "/downloads/school-affiliation" },
      { label: "Mandatory Disclosure", href: "/mandatory-disclosure" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setActiveDropdown(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMenus() {
    setMobileOpen(false);
    setActiveDropdown(null);
  }

  function toggleDropdown(label: string) {
    setActiveDropdown((current) => (current === label ? null : label));
  }

  return (
    <header className="dd-header" ref={headerRef}>
      {/* Top information bar */}
      <div className="dd-topbar">
        <div className="dd-topbar-inner">
          <p className="dd-topbar-message">
            Learning Today, Leading Tomorrow
          </p>

          <div className="dd-topbar-links">
            <a href={`tel:${PHONE}`}>
              <Phone size={14} />
              <span>{PHONE}</span>
            </a>

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="dd-main-header">
        <div className="dd-main-inner">
          {/* School branding */}
          <Link
            href="/"
            className="dd-brand"
            aria-label="D.D. Public School Home"
            onClick={closeMenus}
          >
            <div className="dd-brand-logo">
              <Image
                src="/images/nam.webp"
                alt="D.D. Public School logo"
                width={68}
                height={68}
                priority
              />
            </div>

           
          </Link>

          {/* Desktop navigation */}
          <nav className="dd-desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <div className="dd-nav-item" key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className={`dd-nav-link ${
                        activeDropdown === item.label ? "active" : ""
                      }`}
                      aria-expanded={activeDropdown === item.label}
                      onClick={() => toggleDropdown(item.label)}
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={
                          activeDropdown === item.label ? "rotate" : ""
                        }
                      />
                    </button>

                    <div
                      className={`dd-dropdown-menu ${
                        activeDropdown === item.label ? "show" : ""
                      }`}
                    >
                      {item.children.map((child) => (
                        <Link
                          href={child.href}
                          key={child.href}
                          onClick={closeMenus}
                        >
                          <span>{child.label}</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="dd-nav-link"
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="dd-enquire-btn"
          >
            Enquire Now
            <ArrowUpRight size={17} />
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="dd-mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile backdrop */}
      <div
        className={`dd-mobile-backdrop ${mobileOpen ? "show" : ""}`}
        onClick={closeMenus}
        aria-hidden="true"
      />

      {/* Mobile navigation panel */}
      <aside
        className={`dd-mobile-panel ${mobileOpen ? "open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div className="dd-mobile-panel-heading">
          <Link href="/" className="dd-brand" onClick={closeMenus}>
            <div className="dd-brand-logo">
              <Image
                src="/images/logo.png"
                alt="D.D. Public School logo"
                width={54}
                height={54}
              />
            </div>

            <div className="dd-brand-text">
              <strong>D.D. PUBLIC SCHOOL</strong>
              <span>PITHUWALA · DEHRADUN</span>
            </div>
          </Link>

          <button
            type="button"
            className="dd-mobile-close"
            aria-label="Close navigation"
            onClick={closeMenus}
          >
            <X size={25} />
          </button>
        </div>

        <nav className="dd-mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <div className="dd-mobile-nav-item" key={item.label}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="dd-mobile-nav-link"
                    aria-expanded={activeDropdown === item.label}
                    onClick={() => toggleDropdown(item.label)}
                  >
                    {item.label}
                    <ChevronDown
                      size={17}
                      className={
                        activeDropdown === item.label ? "rotate" : ""
                      }
                    />
                  </button>

                  <div
                    className={`dd-mobile-submenu ${
                      activeDropdown === item.label ? "show" : ""
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        href={child.href}
                        key={child.href}
                        onClick={closeMenus}
                      >
                        {child.label}
                        <ArrowUpRight size={14} />
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  className="dd-mobile-nav-link"
                  onClick={closeMenus}
                >
                  {item.label}
                  <ArrowUpRight size={15} />
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="dd-mobile-actions">
          <Link
            href="/contact"
            className="dd-enquire-btn dd-mobile-enquire"
            onClick={closeMenus}
          >
            Enquire Now
            <ArrowUpRight size={17} />
          </Link>

          <div className="dd-mobile-contact">
            <a href={`tel:${PHONE}`}>
              <Phone size={17} />
              Call School
            </a>

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>
          </div>
        </div>
      </aside>
    </header>
  );
}

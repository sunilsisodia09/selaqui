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

type NavItem = {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
  }[];
};

const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About the School", href: "/about" },
      {
        label: "Chairman's Message",
        href: "/about/chairman-message",
      },
      {
        label: "Principal's Message",
        href: "/about/principal-message",
      },
      {
        label: "Coordinator's Message",
        href: "/about/coordinator-message",
      },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      {
        label: "Academic Overview",
        href: "/academics",
      },
      {
        label: "Teachers & Staff",
        href: "/academics/teachers-staff",
      },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
  },
  {
    label: "Facilities",
    href: "/facilities",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "Downloads",
    href: "/downloads",
    children: [
      {
        label: "School Affiliation",
        href: "/downloads/school-affiliation",
      },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [activeDropdown, setActiveDropdown] =
    useState<string | null>(null);

  const [mobileDropdown, setMobileDropdown] =
    useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setMobileOpen(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  }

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
        setActiveDropdown(null);
        setMobileDropdown(null);
        setMobileOpen(false);
      }
    }

    const desktop = window.matchMedia("(min-width: 1201px)");

    function handleResize() {
      if (desktop.matches) {
        setMobileOpen(false);
        setMobileDropdown(null);
      } else {
        setActiveDropdown(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    desktop.addEventListener("change", handleResize);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <header className="dd-header" ref={headerRef}>
      {/* TOP INFORMATION BAR */}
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

      {/* MAIN HEADER */}
      <div className="dd-main-header">
        <div className="dd-main-inner">
          {/* ORIGINAL HORIZONTAL SCHOOL LOGO */}
          <Link
            href="/"
            className="dd-brand"
            aria-label="D.D. Public School Home"
            onClick={closeMenus}
          >
            <Image
              src="/images/nam.webp"
              alt="D.D. Public School"
              width={432}
              height={80}
              priority
              className="dd-logo-image"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="dd-desktop-nav"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <div
                className="dd-nav-item"
                key={item.label}
                onMouseEnter={() =>
                  setActiveDropdown(
                    item.children ? item.label : null
                  )
                }
                onMouseLeave={() => setActiveDropdown(null)}
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget as Node | null
                    )
                  ) {
                    setActiveDropdown(null);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setActiveDropdown(null);
                  }
                }}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className={`dd-nav-link ${
                        activeDropdown === item.label
                          ? "active"
                          : ""
                      }`}
                      aria-expanded={
                        activeDropdown === item.label
                      }
                      onClick={() =>
                        setActiveDropdown(item.label)
                      }
                      onKeyDown={(event) => {
                        if (event.key === "ArrowDown") {
                          event.preventDefault();
                          setActiveDropdown(item.label);
                        }
                      }}
                    >
                      {item.label}

                      <ChevronDown
                        size={15}
                        className={
                          activeDropdown === item.label
                            ? "rotate"
                            : ""
                        }
                      />
                    </button>

                    <div
                      className={`dd-dropdown-menu ${
                        activeDropdown === item.label
                          ? "show"
                          : ""
                      }`}
                    >
                      {item.children.map((child) => (
                        <Link
                          href={child.href}
                          key={child.href}
                          onClick={closeMenus}
                        >
                          <span>{child.label}</span>
                          <ArrowUpRight size={15} />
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

          {/* ENQUIRY BUTTON */}
          <Link
            href="/contact"
            className="dd-enquire-btn"
            onClick={closeMenus}
          >
            Enquire Now
            <ArrowUpRight size={17} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            ref={mobileButtonRef}
            type="button"
            className="dd-mobile-toggle"
            aria-label="Open navigation"
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen(true);
              setMobileDropdown(null);
            }}
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* MOBILE BACKDROP */}
      <div
        className={`dd-mobile-backdrop ${
          mobileOpen ? "show" : ""
        }`}
        onClick={closeMenus}
        aria-hidden="true"
      />

      {/* MOBILE SIDE MENU */}
      <aside
        className={`dd-mobile-panel ${
          mobileOpen ? "open" : ""
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="dd-mobile-panel-heading">
          <Link
            href="/"
            className="dd-brand"
            onClick={closeMenus}
          >
            <Image
              src="/images/nam.webp"
              alt="D.D. Public School"
              width={432}
              height={80}
              className="dd-logo-image"
            />
          </Link>

          <button
            type="button"
            className="dd-mobile-close"
            aria-label="Close navigation"
            onClick={() => {
              closeMenus();
              mobileButtonRef.current?.focus();
            }}
          >
            <X size={23} />
          </button>
        </div>

        <nav
          className="dd-mobile-nav"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <div
              className="dd-mobile-nav-item"
              key={item.label}
            >
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="dd-mobile-nav-link"
                    aria-expanded={
                      mobileDropdown === item.label
                    }
                    onClick={() =>
                      setMobileDropdown((current) =>
                        current === item.label
                          ? null
                          : item.label
                      )
                    }
                  >
                    {item.label}

                    <ChevronDown
                      size={18}
                      className={
                        mobileDropdown === item.label
                          ? "rotate"
                          : ""
                      }
                    />
                  </button>

                  <div
                    className={`dd-mobile-submenu ${
                      mobileDropdown === item.label
                        ? "show"
                        : ""
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={closeMenus}
                      >
                        {child.label}
                        <ArrowUpRight size={15} />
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
                  <ArrowUpRight size={16} />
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
              <Phone size={16} />
              Call School
            </a>

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      </aside>
    </header>
  );
}
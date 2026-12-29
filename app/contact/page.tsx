
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
  Navigation,
  School,
  Headphones,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import EnquiryForm from "@/components/EnquiryForm";
import "./contact.css";

const PHONE = "7900354930";
const WHATSAPP = "7900354930";
const EMAIL = "	ddpspithuwala.in";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Address",
    value: "Pithuwala, Dehradun, Uttarakhand, India",
    href: "https://maps.app.goo.gl/DYLmuD1i1Ag8pKe39",
    action: "Get Directions",
  },
  {
    icon: Phone,
    title: "Call the School",
    value: PHONE,
    href: `tel:${PHONE}`,
    action: "Call Now",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    action: "Send Email",
  },

];

export default function Contact() {
  return (
    <main className="ddps-contact-page">
      <PageHero
        title="Contact Us"
        eyebrow="GET IN TOUCH"
        description="We are happy to answer your questions and help you connect with D.D. Public School, Pithuwala."
      />

      {/* Contact introduction */}
      <section className="contact-main-section section-pad">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-information">
              <SectionTitle
                eyebrow="LET'S CONNECT"
                title="We're just a conversation away."
                description="Whether you are enquiring about admissions, campus visits or school information, our team is here to help."
              />

              <div className="contact-items">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div className="contact-item" key={item.title}>
                      <div className="contact-item-icon">
                        <Icon size={22} />
                      </div>

                      <div className="contact-item-content">
                        <h3>{item.title}</h3>
                        <p>{item.value}</p>

                        <a
                          href={item.href}
                          target={
                            item.title === "Our Address"
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            item.title === "Our Address"
                              ? "noreferrer"
                              : undefined
                          }
                        >
                          {item.action}
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="contact-whatsapp">
                <div className="contact-whatsapp-icon">
                  <MessageCircle size={24} />
                </div>

                <div>
                  <h3>Prefer WhatsApp?</h3>
                  <p>Send us a message for general enquiries.</p>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Contact DDPS on WhatsApp"
                >
                  <ArrowUpRight size={20} />
                </a>
              </div>
            </div>

            {/* Enquiry form */}
            <div className="contact-form-card">
              <div className="contact-form-heading">
                <span className="contact-form-icon">
                  <Headphones size={23} />
                </span>

                <div>
                  <span>WE'RE HERE TO HELP</span>
                  <h2>Send an Enquiry</h2>
                </div>
              </div>

              <p className="contact-form-description">
                Fill in your details and share your question. Our school
                office can assist you with the next steps.
              </p>

              <EnquiryForm />

              <div className="contact-form-note">
                <School size={16} />
                <span>
                  Thank you for your interest in D.D. Public School.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

     

      {/* Bottom CTA */}
      <section className="contact-bottom-section">
        <div className="container contact-bottom-inner">
          <div>
            <span>WE LOOK FORWARD TO HEARING FROM YOU</span>
            <h2>Let's start a conversation.</h2>
            <p>
              Have questions about admissions or school life? Our team
              is ready to help.
            </p>
          </div>

          <div className="contact-bottom-actions">
            <a href={`tel:${PHONE}`} className="contact-call-button">
              <Phone size={18} />
              Call School
            </a>

            <Link href="/admissions" className="contact-admission-button">
              Admissions
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

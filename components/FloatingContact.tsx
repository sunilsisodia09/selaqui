
"use client";

import { Phone, MessageCircle } from "lucide-react";
import "./FloatingContact.css";

const PHONE = "01352559361";
const WHATSAPP = "916399719881";

export default function FloatingContact() {
  return (
    <div className="ddps-floating-contact">
      <a
        href={`tel:${PHONE}`}
        className="ddps-float-btn ddps-call-btn"
        aria-label="Call DD Public School"
        title="Call Us"
      >
        <Phone size={23} strokeWidth={2.2} />
        <span className="ddps-float-tooltip">Call Us</span>
      </a>

      <a
        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
          "Hello DD Public School, I would like to enquire about admissions."
        )}`}
        className="ddps-float-btn ddps-whatsapp-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with DD Public School on WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle size={24} strokeWidth={2.2} />
        <span className="ddps-float-tooltip">WhatsApp</span>
      </a>
    </div>
  );
}

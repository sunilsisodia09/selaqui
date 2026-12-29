
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Plus,
} from "lucide-react";

import "./HomeFAQ.css";

const faqs = [
  {
    question: "Where is D.D. Public School located?",
    answer:
      "D.D. Public School is located in Pithuwala, Dehradun, Uttarakhand. You can contact our school office for directions and further information.",
  },
  {
    question: "Which classes are offered at DDPS?",
    answer:
      "For information about the classes and academic levels currently offered, please contact the school office directly.",
  },
  {
    question: "How can I apply for admission?",
    answer:
      "Parents can contact the school office to enquire about admission availability, eligibility, the application process and required documents.",
  },
  {
    question: "What documents are required for admission?",
    answer:
      "The required documents may vary depending on the admission class. Please contact the school office for the current document checklist.",
  },
  {
    question: "How can parents contact the school?",
    answer:
      "Parents can contact D.D. Public School by calling 01352559361 or emailing ddps.dun@gmail.com.",
  },
  {
    question: "How can I know more about school facilities?",
    answer:
      "You can explore the Facilities section on our website or contact the school office for more information about the facilities available.",
  },
];

export default function HomeFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="home-faq-section">
      <div className="home-faq-container">

        {/* LEFT CONTENT */}
        <div className="home-faq-left">
          <span className="home-faq-eyebrow">
            <span />
            GOT QUESTIONS?
          </span>

          <h2>
            Frequently Asked
            <br />
            <em>Questions.</em>
          </h2>

          <p className="home-faq-description">
            Find answers to common questions about D.D. Public School,
            admissions and school information. We are here to help parents
            make informed decisions.
          </p>

          <div className="home-faq-contact-card">
            <div className="home-faq-contact-icon">
              <MessageCircle size={24} />
            </div>

            <div>
              <h3>Still have questions?</h3>
              <p>Our school team is happy to help you.</p>
            </div>
          </div>

          <Link href="/contact" className="home-faq-contact-button">
            Contact Our School
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* RIGHT FAQ ACCORDION */}
        <div className="home-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                className={`home-faq-item ${isOpen ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="home-faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`home-faq-answer-${index}`}
                  id={`home-faq-question-${index}`}
                >
                  <span className="home-faq-number">
                    0{index + 1}
                  </span>

                  <span className="home-faq-question-text">
                    {faq.question}
                  </span>

                  <span className="home-faq-toggle">
                    {isOpen ? (
                      <ChevronDown size={19} />
                    ) : (
                      <Plus size={19} />
                    )}
                  </span>
                </button>

                <div
                  className="home-faq-answer"
                  id={`home-faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`home-faq-question-${index}`}
                  hidden={!isOpen}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/fazero/ContactForm";
import { pageHead } from "@/lib/seo";
import "./contact-design.css";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Book a Business Growth Consultation | Fazero International",
      "Tell Fazero about your business, current challenge and target market to begin a focused growth conversation.",
      "/contact",
    ),
  component: Contact,
});

const nextSteps = [
  {
    number: "01",
    title: "We review your enquiry",
    description: "We read the details and understand what you need.",
  },
  {
    number: "02",
    title: "We clarify the context",
    description: "We consider your business, goals and target market.",
  },
  {
    number: "03",
    title: "We discuss next steps",
    description: "We outline a practical way to move the conversation forward.",
  },
] as const;

function Contact() {
  return (
    <section className="contact-redesign">
      <div className="site-container contact-redesign__layout">
        <section className="contact-redesign__information" aria-labelledby="contact-page-title">
          <div className="contact-redesign__intro">
            <p className="contact-redesign__eyebrow">CONTACT / BUSINESS ENQUIRIES</p>
            <h1 id="contact-page-title">Tell us what your business needs next.</h1>
            <p className="contact-redesign__lead">
              Share your goals, current challenge and target market. We’ll use that context to
              understand whether strategy, marketing, technology, AI or sales support is the
              right fit.
            </p>
          </div>

          <section className="contact-redesign__direct" aria-labelledby="direct-contact-title">
            <div className="contact-redesign__section-heading">
              <h2 id="direct-contact-title">Talk to our team</h2>
              <p>Choose the contact method that works best for you.</p>
            </div>

            <a
              className="contact-redesign__contact-row"
              href="mailto:sales@fazerointernational.com"
            >
              <span className="contact-redesign__contact-icon" aria-hidden="true">
                <Mail />
              </span>
              <span className="contact-redesign__contact-copy">
                <span className="contact-redesign__contact-label">Email</span>
                <span className="contact-redesign__contact-value">
                  sales@fazerointernational.com
                </span>
              </span>
              <span className="contact-redesign__contact-action" aria-hidden="true">↗</span>
            </a>

            <div className="contact-redesign__phone-group">
              <div className="contact-redesign__contact-icon" aria-hidden="true">
                <Phone />
              </div>
              <div className="contact-redesign__phone-content">
                <span className="contact-redesign__contact-label">Phone</span>
                <div className="contact-redesign__phone-links">
                  <a href="tel:+919585717122">+91 95857 17122</a>
                  <a href="tel:+918754363952">+91 87543 63952</a>
                  <a href="tel:+16072970320">+1 (607) 297-0320</a>
                </div>
              </div>
            </div>
          </section>

          <section className="contact-redesign__process" aria-labelledby="contact-process-title">
            <div className="contact-redesign__process-heading">
              <p className="contact-redesign__process-kicker">AFTER YOU CONTACT US</p>
              <h2 id="contact-process-title">A clear next step.</h2>
            </div>
            <ol className="contact-redesign__steps">
              {nextSteps.map((step) => (
                <li className="contact-redesign__step" key={step.number}>
                  <span className="contact-redesign__step-number">{step.number}</span>
                  <span className="contact-redesign__step-content">
                    <strong>{step.title}</strong>
                    <span>{step.description}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="contact-redesign__process-note">
              The discussion starts with your business requirements—not a pre-selected package.
            </p>
          </section>
        </section>

        <section className="contact-redesign__form-card" aria-labelledby="contact-form-title">
          <div className="contact-redesign__form-heading">
            <div>
              <p className="contact-redesign__eyebrow">START A CONVERSATION</p>
              <h2 id="contact-form-title">Tell us about your requirement.</h2>
              <p>Complete the form and include the details that will help us understand your enquiry.</p>
            </div>
            <span className="contact-redesign__form-index" aria-hidden="true">01</span>
          </div>
          <ContactForm />
        </section>
      </div>
    </section>
  );
}

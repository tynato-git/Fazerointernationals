import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Eyebrow,
  FrameworkSteps,
  ServicesGrid,
} from "@/components/fazero/Sections";
import { pageHead } from "@/lib/seo";
import "./services-design.css";

import digi from "../assets/digital-marketing.webp";


export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Growth Services | Fazero International",
      "Explore integrated marketing, technology, CRM, search, strategy and sales services designed to build measurable growth.",
      "/services",
    ),
  component: Services,
});

function Services() {
  return (
    <main className="f-services-page">
      {/* HERO */}
      <section
        className="f-services-hero"
        style={digi ? { backgroundImage: `url("${digi}")` } : undefined}
      >
        <div className="f-services-hero-shade" aria-hidden="true" />
        <div className="site-container f-services-hero-inner">
          <div className="f-services-hero-copy">
            <div className="f-services-kicker">
              <span className="f-services-kicker-dot" />
              <span>FAZERO INTERNATIONAL</span>
              <span className="f-services-kicker-divider">/</span>
              <span>OUR CAPABILITIES</span>
            </div>

            <h1 className="f-services-title">
              Connected capabilities.
              <span> Clearer outcomes.</span>
            </h1>

            <p className="f-services-lead">
              The right mix of marketing, technology and commercial thinking
              helps a business move from scattered activity to focused growth.
            </p>

            <div className="f-services-actions">
              <Button asChild className="f-services-button-primary">
                <Link to="/contact">
                  Discuss your priorities <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <a className="f-services-text-link" href="#service-architecture">
                Explore capabilities <ArrowDown aria-hidden="true" />
              </a>
            </div>

            <div className="f-services-hero-facts" aria-label="Service overview">
              <div>
                <strong>09</strong>
                <span>Capabilities</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Connected disciplines</span>
              </div>
              <div>
                <strong>01</strong>
                <span>Business-led approach</span>
              </div>
            </div>
          </div>

          <aside className="f-services-hero-panel" aria-label="Our connected disciplines">
            <div className="f-services-panel-topline">
              <span>THE GROWTH SYSTEM</span>
              <span>FZ / 01</span>
            </div>
            <p className="f-services-panel-intro">
              Three disciplines. One connected direction.
            </p>
            <div className="f-services-panel-item">
              <span className="f-services-panel-index">01</span>
              <div>
                <strong>Demand</strong>
                <span>Attract the right audience.</span>
              </div>
              <Check aria-hidden="true" />
            </div>
            <div className="f-services-panel-item">
              <span className="f-services-panel-index">02</span>
              <div>
                <strong>Discoverability</strong>
                <span>Be found and understood.</span>
              </div>
              <Check aria-hidden="true" />
            </div>
            <div className="f-services-panel-item">
              <span className="f-services-panel-index">03</span>
              <div>
                <strong>Systems</strong>
                <span>Enable better execution.</span>
              </div>
              <Check aria-hidden="true" />
            </div>
            <div className="f-services-panel-footer">
              Built around your market, model and priorities.
            </div>
          </aside>
        </div>

        <div className="f-services-hero-bottom" aria-hidden="true">
          <span>STRATEGY</span>
          <span />
          <span>MARKETING</span>
          <span />
          <span>TECHNOLOGY</span>
          <span />
          <span>GROWTH</span>
        </div>
      </section>

      {/* SERVICE ARCHITECTURE */}
      <section className="f-services-catalogue" id="service-architecture">
        <div className="site-container">
          <div className="f-services-section-heading">
            <div>
              <Eyebrow>Service architecture</Eyebrow>
              <h2>
                Built around the way
                <em> businesses grow.</em>
              </h2>
            </div>
            <p>
              Explore the capabilities by the role they play in your growth
              journey. The right combination depends on your market, business
              model and current priorities.
            </p>
          </div>
          <ServicesGrid />
        </div>
      </section>

      {/* DELIVERY FRAMEWORK */}
      <section className="f-services-process">
        <div className="site-container">
          <div className="f-services-process-heading">
            <div>
              <Eyebrow>How the work connects</Eyebrow>
              <h2>
                From the right question
                <em> to measurable action.</em>
              </h2>
            </div>
            <p>
              We start with the business need, prioritize the work that matters
              and connect the appropriate capabilities around it.
            </p>
          </div>
          <FrameworkSteps />
          {/* <div className="f-services-process-note">
            <span className="f-services-process-note-mark">F</span>
            <p>
              No fixed package or one-size-fits-all formula. The work is shaped
              around the business objective and the systems already in place.
            </p>
          </div> */}
        </div>
      </section>

      {/* SEARCH CAPABILITIES */}
      {/* <section className="f-services-search-section">
        <div className="site-container">
          <SearchSystem />
        </div>
      </section> */}

      {/* <CTA /> */}
    </main>
  );
}

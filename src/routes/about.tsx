import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CTA, Eyebrow } from "@/components/fazero/Sections";
import { pageHead } from "@/lib/seo";
import "./about.css";
import{Footer} from "@/components/fazero/SiteShell.tsx";
import kamalesh from "../assets/Kamalesh.jpg";
import karthick from "../assets/karthick.png";
/**
 * Image placeholder for the Fazero Philosophy panel.
 * To add the final image, replace this declaration with:
 * import img from "@/assets/about-philosophy.jpg";
 * Keep the variable name `img` unchanged.
 */
const img: string | undefined = undefined;

/**
 * Replace each undefined value with an imported team portrait.
 * Example: import teamPortraitOne from "@/assets/team-member-01.jpg";
 * Then set image: teamPortraitOne in the matching entry below.
 */
const teamMembers = [
  {
    name: "KAMALESH",
    designation: "FOUNDER",
    bio: "" as string,
    image: kamalesh,
  },
  {
    name: "KARTHICK",
    designation: "FOUNDER",
    bio: "" as string,
    image:karthick,
  },
  // {
  //   name: "MOHAMMED IBHRAHIM ",
  //   designation: "FOUNDER",
  //   bio: "" as string,
  //   image: undefined as string | undefined,
  // },
];

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Fazero International | Business Growth Consultancy",
      "Learn how Fazero connects business strategy, marketing, technology, AI and sales into scalable growth systems.",
      "/about",
    ),
  component: About,
});

const principles = [
  {
    number: "01",
    title: "Start with the business",
    copy: "Understand the commercial objective before choosing channels, tools or tactics.",
  },
  {
    number: "02",
    title: "Connect the disciplines",
    copy: "Align marketing, technology and sales so activity supports the same outcome.",
  },
  {
    number: "03",
    title: "Make progress visible",
    copy: "Use clear measures, practical reporting and honest interpretation of results.",
  },
  {
    number: "04",
    title: "Build for continuity",
    copy: "Create repeatable processes that can improve as the business evolves.",
  },
];

const operatingSteps = [
  ["01", "Discover", "Understand the business, market and growth constraint."],
  ["02", "Prioritize", "Choose the highest-value opportunity and define the plan."],
  ["03", "Implement", "Put the right marketing, technology and sales systems in place."],
  ["04", "Measure", "Review performance, learn and improve the approach."],
  ["05", "Scale", "Expand what works with clear ownership and measurement."],
];

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="site-container about-hero-grid">
          <div>
            <Eyebrow>About Fazero / Our point of view</Eyebrow>
            <h1>Growth is a business discipline, built through connected decisions.</h1>
          </div>
           <div className="about-hero-aside">
            <p>
              Fazero International helps organizations identify opportunities, acquire customers,
              adopt technology, integrate AI, improve sales and build scalable growth systems.
            </p>
            <div className="about-hero-tags" aria-label="Our focus areas">
              <span>Strategy</span>
              <span>Execution</span>
              <span>Accountability</span>
            </div>
          </div>
        </div> 
      </section>

      <section className="about-team-section" aria-labelledby="about-team-heading">
        <div className="site-container">
          <div className="about-team-heading">
            <div>
              <Eyebrow>Our people</Eyebrow>
              <h2 id="about-team-heading">The people behind the work.</h2>
            </div>
            <p>Meet the people responsible for turning business priorities into focused, practical execution.</p>
          </div>

          <div className="about-team-grid">
            {teamMembers.map((member) => (
              <article className="about-team-member" key={member.name}>
                <div className="about-team-photo">
                  {member.image ? (
                    <img src={member.image} alt={`${member.name} — ${member.designation}`} loading="lazy" />
                  ) : (
                    <span className="about-team-photo-placeholder" aria-label="Team portrait placeholder">ADD PHOTO</span>
                  )}
                </div>
                <div className="about-team-meta">
                  <p className="about-team-designation">{member.designation}</p>
                  <h3>{member.name}</h3>
                  {member.bio && <p className="about-team-bio">{member.bio}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="about-story-section">
        <div className="site-container about-story-grid">
          <div className="about-story-copy">
            <Eyebrow>Why Fazero exists</Eyebrow>
            <h2>
              Less disconnected activity.
              <span>More deliberate progress.</span>
            </h2>
            <p>
              Businesses rarely need another isolated tactic. They need clarity about where to
              focus, a practical way to execute and the systems to learn from what happens next.
            </p>
            <Link to="/services" className="about-text-link">
              Explore our capabilities <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <div
            className="about-philosophy"
            style={img ? { backgroundImage: `url("${img}")` } : undefined}
            role="img"
            aria-label="Visual representing the Fazero philosophy"
          >
            <div className="about-philosophy-shade" />
            <div className="about-philosophy-top">
              <span>THE FAZERO PHILOSOPHY</span>
              <span className="about-philosophy-index">01 / APPROACH</span>
            </div>
            <div className="about-philosophy-bottom">
              <p>OUR WORKING BELIEF</p>
              <h3>Clarity before activity.</h3>
              <span>Strategy first. Connected execution. Measurable progress.</span>
            </div>
          </div>
        </div>
      </section> */}

      <section className="about-mission-section">
        <div className="site-container">
          <div className="about-section-intro">
            <Eyebrow>Our direction</Eyebrow>
            <p>What we work towards, and the standard we aim to build.</p>
          </div>
          <div className="about-mission-grid">
            <article className="about-mission-card about-mission-card-dark">
              <p>Our mission</p>
              <h2>
                To help ambitious businesses build sustainable and scalable growth through
                strategy, technology, marketing, AI and sales.
              </h2>
            </article>
            <article className="about-mission-card about-mission-card-light">
              <Eyebrow>Our vision</Eyebrow>
              <h2>
                To become a trusted global growth partner for businesses entering new markets
                and building their next stage of growth.
              </h2>
            </article>
          </div>
        </div>
      </section>

      <section className="about-principles-section">
  <div className="site-container">
    <div className="about-principles-layout">

      {/* LEFT: EDITORIAL INTRODUCTION */}
      <div className="about-principles-feature">
        <div className="about-principles-feature-top">
          <Eyebrow>Our working philosophy</Eyebrow>
          <span>FAZERO / 01</span>
        </div>

        <div className="about-principles-feature-content">
          <span className="about-principles-overline">
            PRINCIPLES IN PRACTICE
          </span>

          <h2>
            Principles that
            <span> shape every move.</span>
          </h2>

          <p>
            A clear way of thinking. A consistent way of working.
            Every decision is guided by purpose, structure and
            meaningful business outcomes.
          </p>
        </div>

        <div className="about-principles-feature-footer">
          <span>CLARITY</span>
          <i />
          <span>PURPOSE</span>
          <i />
          <span>DELIVERY</span>
        </div>

        <div className="about-principles-decoration" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* RIGHT: CONNECTED PRINCIPLES */}
      <div className="about-principles-list">
        <div className="about-principles-list-heading">
          <span>THE WAY WE WORK</span>
          <span>{String(principles.length).padStart(2, "0")} PRINCIPLES</span>
        </div>

        {principles.map((item, index) => (
          <article className="about-principle-row" key={item.number}>
            <div className="about-principle-marker">
              <span>{item.number}</span>
              <i />
            </div>

            <div className="about-principle-copy">
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </div>

            <span className="about-principle-arrow" aria-hidden="true">
              ↗
            </span>
          </article>
        ))}

        <div className="about-principles-list-footer">
          <span>ONE CONNECTED APPROACH</span>
          <span>FAZERO INTERNATIONAL</span>
        </div>
      </div>

    </div>
  </div>
</section>

      

      {/* <Footer /> */}
    </div>
  );
}

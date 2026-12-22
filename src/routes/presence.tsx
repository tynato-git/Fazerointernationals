import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/fazero/Sections";
import { pageHead } from "@/lib/seo";
import { locations } from "@/lib/fazero-data";
import "./presence-design.css";
import indiaImage from "../assets/india.jpg";
import tamilnaduImage from "../assets/tamilnadu.jpg";
import malaysiaImage from "../assets/malasiya.jpg";
import chennaiImage from "../assets/chennai.jpg";
import trichyImage from "../assets/trichy.avif";
import uaeImage from "../assets/dubai.avif";
import usaImage from "../assets/usa.jpg";
import russia from "../assets/russia.jpg";

const LOCATION_IMAGES: Record<string, string> = {
  trichy: trichyImage,
  chennai: chennaiImage,
  "tamil-nadu": tamilnaduImage,
  india: indiaImage,
  malaysia: malaysiaImage,
  uae: uaeImage,
  "united-arab-emirates": uaeImage,
  usa: usaImage,
  russia : russia,
};

type MarketItem = {
  slug: string;
  name: string;
  intro: string;
  image?: string;
};

export const Route = createFileRoute("/presence")({
  head: () =>
    pageHead(
      "Markets We Serve | Fazero International",
      "Explore Fazero's market information pages for Trichy, Chennai, Tamil Nadu, India, Russia, the UAE, Malaysia and the USA.",
      "/presence",
    ),
  component: Presence,
});

function MarketGroup({
  title,
  description,
  items,
  variant,
}: {
  title: string;
  description: string;
  items: MarketItem[];
  variant: "india" | "international";
}) {
  if (!items.length) return null;

  return (
    <section className={`presence-market-group presence-market-group--${variant}`}>
      <header className="presence-market-intro">
        <div className="presence-market-heading-copy">
          <Eyebrow>{variant === "india" ? "01 / India" : "02 / International"}</Eyebrow>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <span className="presence-market-count">
          <strong>{String(items.length).padStart(2, "0")}</strong>
          <span>{items.length === 1 ? "Location" : "Locations"}</span>
        </span>
      </header>

      <div className="presence-market-list">
        {items.map((item) => (
          <Link
            key={item.slug}
            to="/locations/$slug"
            params={{ slug: item.slug }}
            className="presence-market-card"
          >
            <div className="presence-card-image-placeholder">
              {item.image && (
                <img
                  className="presence-card-image"
                  src={item.image}
                  alt={`${item.name} market`}
                  loading="lazy"
                  decoding="async"
                />
              )}

              <span className="presence-image-placeholder-copy">
                <strong>{item.name}</strong>
                <small>{item.image ? "Explore market" : "Image coming soon"}</small>
              </span>
            </div>

            <div className="presence-market-card-content">
              <div className="presence-market-copy">
                <h3>{item.name}</h3>
                <p>{item.intro}</p>
              </div>
              <span className="presence-market-action">
                <span>Explore market</span>
                <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Presence() {
  const entries = Object.entries(locations);
  const indiaSlugs = ["trichy", "chennai", "tamil-nadu", "india"];

  const india = entries
    .filter(([slug]) => indiaSlugs.includes(slug))
    .map(([slug, item]) => ({
      slug,
      name: item.name,
      intro: item.intro,
      image: LOCATION_IMAGES[slug],
    }));

  const international = entries
    .filter(([slug]) => !indiaSlugs.includes(slug))
    .map(([slug, item]) => ({
      slug,
      name: item.name,
      intro: item.intro,
      image: LOCATION_IMAGES[slug],
    }));

  return (
    <main className="presence-page">
      <section className="presence-hero">
        <div className="site-container presence-container">
          <div className="presence-hero-main">
            <div className="presence-hero-title">
              <Eyebrow>Presence / Locations</Eyebrow>
              <h1>
                Markets we serve.
                <span>Local insight. Wider reach.</span>
              </h1>
            </div>

            <div className="presence-hero-support">
              <p>
                Explore the markets where Fazero supports business growth through
                strategy, customer acquisition, technology and sales.
              </p>
              <p className="presence-disclaimer">
                These pages describe markets served or explored. They do not
                represent a claim of a physical office in every location.
              </p>
            </div>
          </div>

          <div className="presence-hero-summary">
            <div className="presence-summary-stat">
              <strong>{String(india.length).padStart(2, "0")}</strong>
              <span>India locations</span>
            </div>
            <div className="presence-summary-stat">
              <strong>{String(international.length).padStart(2, "0")}</strong>
              <span>International locations</span>
            </div>
            <p>Select a location to explore its market profile and business context.</p>
          </div>
        </div>
      </section>

      <section className="presence-directory">
        <div className="site-container presence-container">
          <div className="presence-directory-heading">
            <div>
              <Eyebrow>Explore our markets</Eyebrow>
              <h2>Local presence. Global perspective.</h2>
            </div>
            <p>
              Browse the locations below to find market-specific information,
              local context and relevant business priorities.
            </p>
          </div>

          <div className="presence-market-groups">
            <MarketGroup
              title="India"
              description="Our Indian markets, presented city by city."
              items={india}
              variant="india"
            />

            <MarketGroup
              title="International"
              description="Explore the international markets connected to our work."
              items={international}
              variant="international"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

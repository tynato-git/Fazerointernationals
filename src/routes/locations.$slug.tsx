import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTA, Eyebrow } from "@/components/fazero/Sections";
import { locations } from "@/lib/fazero-data";
import "./locations-design.css";

const indiaSlugs = new Set(["trichy", "chennai", "tamil-nadu", "india"]);

const legacyLocationSlugs: Record<string, string> = {
  dubai: "russia",
};

export const Route = createFileRoute("/locations/$slug")({
  loader: ({ params }) => {
    const canonicalSlug = legacyLocationSlugs[params.slug];
    if (canonicalSlug) {
      throw redirect({
        to: "/locations/$slug",
        params: { slug: canonicalSlug },
        statusCode: 301,
      });
    }

    const location = locations[params.slug];
    if (!location) throw notFound();

    return {
      slug: params.slug,
      location,
      region: indiaSlugs.has(params.slug) ? "India" : "International",
    };
  },
  head: ({ params, loaderData }) => {
    const title = `${loaderData?.location.title ?? "Location"} | Fazero International`;
    const description = loaderData?.location.intro ?? "Fazero International market information.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/locations/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/locations/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: loaderData?.location.title,
            areaServed: loaderData?.location.name,
            provider: { "@type": "Organization", name: "Fazero International" },
          }),
        },
      ],
    };
  },
  component: LocationPage,
});

function LocationPage() {
  const { slug, location, region } = Route.useLoaderData();
  const isRussia = slug === "russia";

  return (
    <div className="location-page">
      <section className="location-hero">
        <div className="site-container location-container">
          <nav className="location-breadcrumb" aria-label="Breadcrumb">
            <Link to="/presence">Presence</Link>
            <span aria-hidden="true">/</span>
            <span>Locations</span>
            <span aria-hidden="true">/</span>
            <strong aria-current="page">{location.name}</strong>
          </nav>

          <div className="location-hero-grid">
            <div className="location-hero-copy">
              <Eyebrow>{region} / Location profile</Eyebrow>
              <h1>{location.title}</h1>
              <p className="location-intro">{location.intro}</p>
              <div className="location-hero-actions">
                <Button asChild className="location-primary-button">
                  <Link to="/contact">
                    Discuss {location.name} <ArrowUpRight size={16} />
                  </Link>
                </Button>
                <Link to="/presence" className="location-back-link">
                  <ArrowLeft size={15} /> All locations
                </Link>
              </div>
            </div>

            <aside className="location-profile-card" aria-label={`${location.name} market profile`}>
              <div className="location-profile-top">
                <span>Location profile</span>
                <span>{region}</span>
              </div>
              <div className="location-profile-main">
                <span className="location-profile-label">Market</span>
                <strong>{location.name}</strong>
                <p>{location.themes.length} listed planning areas</p>
              </div>
              <div className="location-profile-bottom">
                <span>Market served or explored</span>
                <span>Not an office listing</span>
              </div>
            </aside>
          </div>

          <p className="location-disclaimer">
            This page provides market information. Listing a location does not imply that Fazero has a physical office there.
          </p>
        </div>
      </section>

      <section className="location-main-section">
        <div className="site-container location-container">
          <div className="location-context-grid">
            <div className="location-section-title">
              <Eyebrow>Market context</Eyebrow>
              <h2>What to consider in {location.name}.</h2>
            </div>
            <p className="location-context-copy">{location.insight}</p>
          </div>

          <div className="location-priorities">
            <div className="location-priorities-heading">
              <div>
                <Eyebrow>Planning priorities</Eyebrow>
                <h2>Areas relevant to this market</h2>
              </div>
              <p>
                These focus areas are taken from the existing {location.name} market profile. The right combination depends on your business and objectives.
              </p>
            </div>

            <ul className="location-priority-list">
              {location.themes.map((theme, index) => (
                <li key={theme}>
                  <span className="location-priority-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="location-priority-name">{theme}</span>
                  <Check size={15} aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {isRussia && (
        <section className="location-russia-section">
          <div className="site-container location-container location-russia-inner">
            <div>
              <Eyebrow>Russia / Client acquisition</Eyebrow>
              <h2>How can a business reach customers in Russia?</h2>
            </div>
            <p>
              Start with a defined Russian region, industry and buyer. Localize the website and sales materials into Russian, build search visibility through Yandex, and assess suitable local social and business channels such as VK. Develop credible local partnerships, connect qualified enquiries to a CRM, and review advertising, personal-data, payment, trade and sanctions requirements before launching campaigns or transactions. Validate the channel and compliance position for the specific product and region before scaling.
            </p>
          </div>
        </section>
      )}

      <section className="location-bottom-nav">
        <div className="site-container location-container">
          <div>
            <Eyebrow>Continue exploring</Eyebrow>
            <h2>Compare other market profiles.</h2>
          </div>
          <Link to="/presence" className="location-directory-link">
            Return to Presence directory <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <CTA />
    </div>
  );
}

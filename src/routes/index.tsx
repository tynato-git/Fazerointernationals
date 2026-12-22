import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import mech from "../assets/Mechtal-01.jpg";
import {
  Eyebrow,
  ResultsBand,
  SectionIntro,
} from "@/components/fazero/Sections";
import { caseStudies, resources } from "@/lib/fazero-data";
import { pageHead } from "@/lib/seo";
import "./home-redesign.css";
import digi2 from "../assets/digital-marketing-3.webp";
import russia from "../assets/russia.jpg";

const description =
  "Fazero International helps businesses grow through digital marketing, SEO, AEO, GEO, CRM solutions, technology solutions, referral marketing, business strategy and sales consulting across India, Russia, the UAE, Malaysia and the USA.";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Fazero International | Business Growth, Marketing & Technology",
      description,
      "/",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Fazero International",
          description,
          areaServed: [
            "India",
            "Russia",
            "United Arab Emirates",
            "Malaysia",
            "United States",
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

function ImageFrame({
  src,
  alt,
  eyebrow,
  title,
  className = "",
}: {
  src: string;
  alt: string;
  eyebrow: string;
  title?: string;
  className?: string;
}) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <div className={`home-image-frame ${className}`}>
      {!imageUnavailable ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setImageUnavailable(true)}
        />
      ) : (
        <div className="home-image-fallback">
          <span>Image placeholder</span>
          <strong>{title}</strong>
          <small>Add image: {src}</small>
        </div>
      )}

      <div className="home-image-caption">
        <span>{eyebrow}</span>
        <strong>{title}</strong>
      </div>
    </div>
  );
}

function HomePage() {
  const featured =
    caseStudies.find((item) => item.client === "FMS") ??
    caseStudies.find((item) => item.hasReport) ??
    caseStudies[0];

  const secondary = caseStudies.filter(
    (item) => item.client !== featured?.client,
  );

  const featuredResource = resources[0];

  return (
    <div className="home-v2">

      {/* HOMEPAGE HERO BANNER */}
      <section
        className="home-hero-v2"
        style={{ backgroundImage: `url("${digi2}")` }}
      >
        <div className="site-container home-hero-v2-grid">

          {/* LEFT CONTENT */}
          <div className="home-hero-v2-copy">
            <Eyebrow>Business growth consultancy</Eyebrow>

            <h1>
              Strategy, marketing and technology—working together to grow
              your business.
            </h1>

            <p>
              Fazero International helps businesses attract customers,
              strengthen digital visibility, improve sales processes and
              put practical technology to work.
            </p>

            <div className="home-hero-v2-actions">
              <Button
                asChild
                className="h-11 rounded-md bg-[#F4F6F4] px-5 font-semibold text-[#1B2D38] hover:bg-white"
              >
                <Link to="/contact">
                  Discuss your growth plan
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-11 rounded-md border-white/45 bg-white/10 px-5 text-white hover:bg-white/15 hover:text-white"
              >
                <Link to="/services">
                  Explore services
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="home-hero-v2-note">
              <span>Business strategy</span>
              <span>Customer acquisition</span>
              <span>Technology &amp; sales</span>
            </div>
          </div>

          {/* RIGHT CAPABILITIES PANEL */}
          <aside
            className="home-hero-v2-panel"
            aria-label="Connected growth capabilities"
          >
            <div className="home-hero-v2-panel-topline">
              <span>THE FAZERO APPROACH</span>
              <span>FZ / 01</span>
            </div>

            <p className="home-hero-v2-panel-intro">
              One connected plan for business growth.
            </p>

            <div className="home-hero-v2-panel-item">
              <span>01</span>
              <div>
                <strong>Strategy</strong>
                <small>Set the direction and priorities.</small>
              </div>
              <Check aria-hidden="true" />
            </div>

            <div className="home-hero-v2-panel-item">
              <span>02</span>
              <div>
                <strong>Marketing</strong>
                <small>Attract and engage the right audience.</small>
              </div>
              <Check aria-hidden="true" />
            </div>

            <div className="home-hero-v2-panel-item">
              <span>03</span>
              <div>
                <strong>Technology &amp; sales</strong>
                <small>Connect systems, leads and execution.</small>
              </div>
              <Check aria-hidden="true" />
            </div>

            <div className="home-hero-v2-panel-footer">
              Built around your market, model and business priorities.
            </div>
          </aside>
        </div>

        {/* BOTTOM CAPABILITY STRIP */}
        <div className="home-hero-v2-bottom" aria-hidden="true">
          <span>STRATEGY</span>
          <i />
          <span>MARKETING</span>
          <i />
          <span>TECHNOLOGY</span>
          <i />
          <span>GROWTH</span>
        </div>
      </section>

      <ResultsBand />

      {/* POSITIONING */}
      {/* <section className="home-positioning-section">
        <div className="site-container home-positioning-grid">
          <div>
            <Eyebrow>One connected growth approach</Eyebrow>
            <h2>Bring the important parts of growth into one plan.</h2>
          </div>

          <div className="home-positioning-copy">
            <p>
              Marketing, technology and sales are more effective when they
              support the same business objective. We help identify what
              needs attention, connect the right capabilities and make
              progress easier to measure.
            </p>

            <Link to="/about" className="home-text-link">
              Learn about Fazero
              <ArrowUpRight aria-hidden="true" />
            </Link>

            <div className="home-principles">
              <span>01&nbsp; Strategy</span>
              <span>02&nbsp; Acquisition</span>
              <span>03&nbsp; Systems</span>
              <span>04&nbsp; Conversion</span>
            </div>
          </div>
        </div>
      </section> */}

      {/* SERVICES SECTION - PRESERVED */}
      {/* <section className="home-services-section">
        <div className="site-container">
          <SectionIntro
            eyebrow="Services"
            title="Capabilities built around business priorities."
            body="Choose the support your business needs across customer acquisition, digital visibility, technology, AI and sales."
          />
          <ServicesGrid limit={9} />
          <div className="home-section-link-row">
            <p>Nine defined capabilities, organized around three connected business needs.</p>
            <Button asChild variant="outline" className="h-10 rounded-md">
              <Link to="/services">
                View all services <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section> */}

      {/* CLIENT WORK */}
      {featured && (
        <section className="home-work-section">
          <div className="site-container">
            <SectionIntro
              eyebrow="Selected client work"
              title="Documented work. Clear performance."
              body="Explore four client profiles and the lead-generation results available in their campaign reports."
            />

            <div className="home-featured-work">
              {/* <div className="home-work-image">
                {/* <div className="home-work-image-brand">
                  <img
                    // src={mech}
                    alt="Mechtal company logo"
                    className="home-work-logo"
                  />
                </div> */}

                {/* <div className="home-work-image-copy">
                  <span className="home-work-image-eyebrow">
                    Featured client campaign
                  </span>
                  <p>{featured.campaign}</p>
                  <h3>{featured.client}</h3>
                  <span className="home-work-image-period">
                    {featured.period}
                  </span>
                </div>
              </div> */} 
              <div className="home-work-image">
  <div className="home-work-image-brand">
    <img
      src={mech}
      alt="Mechtal company logo"
      className="home-work-logo"
    />
  </div>

  <div className="home-work-image-copy">
    <span className="home-work-image-eyebrow">
      Featured client campaign
    </span>

    <p>{featured.campaign}</p>

    <h3>{featured.client}</h3>

    <span className="home-work-image-period">
      {featured.period}
    </span>
  </div>
</div>

              <div className="home-featured-work-details">
                <div>
                  <span className="home-data-label">
                    Reported campaign
                  </span>

                  <h3>{featured.client}</h3>

                  <p>
                    {featured.campaign}. Reporting period: {featured.period}.
                  </p>
                </div>

                <div className="home-work-metrics">
                  <div>
                    <strong>{featured.leads || "—"}</strong>
                    <span>Lead forms</span>
                  </div>

                  <div>
                    <strong>{featured.spend || "—"}</strong>
                    <span>Ad spend</span>
                  </div>

                  <div>
                    <strong>{featured.cpr || "—"}</strong>
                    <span>Cost per lead</span>
                  </div>
                </div>

                <Link to="/case-studies" className="home-text-link">
                  View case studies
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="home-project-list">
              {secondary.slice(0, 4).map((item) => (
                <Link
                  to="/case-studies"
                  key={item.id}
                  className="home-project-row"
                >
                  <span className="home-project-name">{item.client}</span>
                  <span>{item.industry || item.category}</span>

                  <strong>
                    {item.leads ? `${item.leads} leads` : "Client profile"}
                  </strong>

                  <span>
                    {item.cpr
                      ? `${item.cpr} / lead`
                      : "Campaign figures unavailable"}
                  </span>

                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROCESS SECTION - PRESERVED */}
      {/* <section className="home-process-section">
        <div className="site-container">
          <SectionIntro
            eyebrow="How we work"
            title="A clear process from first review to implementation."
            body="The work begins with the business context, then moves through prioritization, delivery and review."
          />
          <FrameworkSteps />
        </div>
      </section> */}

      {/* MARKETS */}
      <section className="home-markets-section">
        <div className="site-container home-markets-grid">
          <div>
            <Eyebrow>Markets we serve</Eyebrow>

            <h2>Local understanding. International perspective.</h2>

            <p>
              Market needs vary by audience, competition and buying behavior.
              Our planning reflects the market a business is seeking to reach.
            </p>

            <Link to="/presence" className="home-text-link">
              Explore our market coverage
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <div className="home-market-links">
            {[
              ["Chennai", "Tamil Nadu, India", "chennai"],
              ["Russia", "Russian Federation", "russia"],
              ["Malaysia", "Market exploration", "malaysia"],
              ["United States", "Market strategy", "usa"],
            ].map(([name, caption, slug]) => (
              <Link
                key={slug}
                to="/locations/$slug"
                params={{slug}}
              >
                <span>
                  <strong>{name}</strong>
                  <small>{caption}</small>
                </span>

                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      {featuredResource && (
        <section className="home-resources-section">
          <div className="site-container">
            <SectionIntro
              eyebrow="Resources"
              title="Practical guidance for better business decisions."
              body="Explore guidance on customer acquisition, search visibility, AI and market expansion."
            />

            <div className="home-featured-resource">
              <ImageFrame
                src={russia}
                alt="International business growth and customer acquisition planning"
                eyebrow={featuredResource.category}
                title="Featured business guide"
                className="home-resource-image"
              />

              <div className="home-featured-resource-copy">
                <span className="home-data-label">
                  {featuredResource.category}
                </span>

                <h3>{featuredResource.title}</h3>

                <p>{featuredResource.excerpt}</p>

                <Link
                  to="/resources/$slug"
                  params={{ slug: featuredResource.slug }}
                  className="home-text-link"
                >
                  Read the guide
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="home-resource-links">
              {resources.slice(1, 4).map((resource) => (
                <Link
                  to="/resources/$slug"
                  params={{ slug: resource.slug }}
                  key={resource.slug}
                >
                  <span>
                    <small>{resource.category}</small>
                    <strong>{resource.title}</strong>
                  </span>

                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className="home-section-link-row home-all-resources">
              <span>More insights and practical guides</span>

              <Link to="/resources" className="home-text-link">
                Browse all resources
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* <CTA /> */}
    </div>
  );
}

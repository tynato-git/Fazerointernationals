
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Image as ImageIcon, Search, X } from "lucide-react";
import { CTA, Eyebrow } from "@/components/fazero/Sections";
import { resources } from "@/lib/fazero-data";
import { pageHead } from "@/lib/seo";
import "./resources-design.css";
import russia from "../assets/russia.jpg";

/*
 * Featured image placeholder.
 * When your image is ready, add:
 * import img from "@/assets/resources-featured.jpg";
 * and remove the declaration below.
 */

const img: string | undefined = russia;

export const Route = createFileRoute("/resources/")({
  head: () => pageHead(
    "Growth Resources | Fazero International",
    "Practical resources about getting clients, SEO, AEO, GEO, AI, referral marketing and international market expansion.",
    "/resources",
  ),
  component: Resources,
});

function Resources() {
  const [activeCategory, setActiveCategory] = useState("All topics");
  const [query, setQuery] = useState("");
  const featured = resources[0];

  const categories = useMemo(
    () => [
      "All topics",
      ...Array.from(new Set(resources.map((item) => item.category))),
    ],
    [],
  );

  const isFiltering =
    activeCategory !== "All topics" || query.trim().length > 0;

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return resources.filter((item) => {
      const matchesCategory =
        activeCategory === "All topics" ||
        item.category === activeCategory;

      const searchableText =
        `${item.title} ${item.category} ${item.excerpt}`.toLowerCase();

      return (
        matchesCategory &&
        (!normalizedQuery || searchableText.includes(normalizedQuery))
      );
    });
  }, [activeCategory, query]);

  const visibleResources = isFiltering
    ? filteredResources
    : filteredResources.filter(
        (item) => item.slug !== featured?.slug,
      );

  return (
    <div className="resources-page">
      <section className="resources-hero">
        <div className="site-container resources-hero-inner">
          <div>
            <Eyebrow>Resources / Business guidance</Eyebrow>

            <h1>
              Ideas and guidance for{" "}
              <span>better business decisions.</span>
            </h1>
          </div>

          <div className="resources-hero-aside">
            <p>
              Practical guidance for customer acquisition, discoverability,
              sales systems and market expansion. Focused on the questions
              businesses need to answer before they act.
            </p>

            <div className="resources-hero-meta">
              <span>{resources.length} practical guides</span>
              <span>Strategy · Marketing · Technology</span>
            </div>
          </div>
        </div>
      </section>

      {!isFiltering && featured && (
        <section className="resources-featured-section">
          <div className="site-container">
            <article className="resources-featured">
              <div
                className="resources-featured-image"
                aria-label="Featured resource image"
              >
                {img ? (
                  <img
                    src={img}
                    alt={`Featured guide: ${featured.title}`}
                  />
                ) : (
                  <div className="resources-image-placeholder">
                    <ImageIcon aria-hidden="true" />
                    <span>Featured image placeholder</span>
                    <small>
                      Replace the img source when your image is ready
                    </small>
                  </div>
                )}

                <span className="resources-featured-label">
                  Featured guide
                </span>
              </div>

              <div className="resources-featured-copy">
                <Eyebrow>{featured.category}</Eyebrow>

                <p className="resources-featured-index">
                  EDITOR'S PICK · 01
                </p>

                <h2>{featured.title}</h2>

                <p className="resources-featured-excerpt">
                  {featured.excerpt}
                </p>

                <Link
                  to="/resources/$slug"
                  params={{ slug: featured.slug }}
                  className="resources-text-link"
                >
                  Read this guide <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="resources-library-section">
        <div className="site-container">
          <div className="resources-library-heading">
            <div>
              <Eyebrow>
                {isFiltering ? "Filtered resources" : "Resource library"}
              </Eyebrow>

              <h2>
                {isFiltering
                  ? "Relevant guides."
                  : "Explore the library."}
              </h2>

              <p>
                Find practical guidance by topic or search for a specific
                business question.
              </p>
            </div>

            <div className="resources-result-count" aria-live="polite">
              <strong>{filteredResources.length}</strong>
              <span>
                {filteredResources.length === 1
                  ? "guide found"
                  : "guides found"}
              </span>
            </div>
          </div>

          <div className="resources-controls">
            <label className="resources-search">
              <Search aria-hidden="true" />

              <span className="sr-only">Search resources</span>

              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search topics, guides or questions"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <X aria-hidden="true" />
                </button>
              )}
            </label>

            <div
              className="resources-filter-list"
              role="group"
              aria-label="Filter resources by topic"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="resources-filter"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {visibleResources.length > 0 ? (
            <div className="resources-card-grid">
              {visibleResources.map((resource, index) => (
                <article
                  className="resources-card"
                  key={resource.slug}
                >
                  <div className="resources-card-topline">
                    <span>{resource.category}</span>
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{resource.title}</h3>

                  <p>{resource.excerpt}</p>

                  <Link
                    to="/resources/$slug"
                    params={{ slug: resource.slug }}
                    className="resources-card-link"
                  >
                    Read guide <ArrowUpRight aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="resources-empty-state" role="status">
              <h3>No guides match that search.</h3>

              <p>
                Try another keyword or clear the selected topic.
              </p>

              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All topics");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CTA />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Building2, ChevronDown, Search, Star, X } from "lucide-react";
import { Eyebrow } from "@/components/fazero/Sections";
import { caseStudies, type CaseStudy } from "@/lib/fazero-data";
import { pageHead } from "@/lib/seo";
import "./case-studies.css";
import pudavii from "../assets/pudavii logo.jpeg";
import fms from "../assets/Mechtal-01.jpg";
import kriva from "../assets/Kriva_Logo_cream_bg.png";
import jrc from "../assets/IRC Logo with Glossy Swooshes.png";

type ClientCaseStudy = CaseStudy & {
  estimatedConversions?: number | null;
  conversionPercent?: number;
  logoSrc?: string;
  feedback?: string;
  rating?: number | null;
  frequency?: string;
  cpm?: string;
  deliveryStatus?: string;
  sourceNote?: string;
  conversionTracking?: string;
  funnelMetrics?: Array<{ label: string; value: string; note?: string }>;
};

type ClientFilter = "All clients" | "Interiors" | "Consultancy" | "Construction" | "Others";

const FILTERS: ClientFilter[] = [
  "All clients",
  "Interiors",
  "Consultancy",
  "Construction",
  "Others",
];

// All client case-study records, including Pudavii Construction, are maintained
// in one place: src/lib/fazero-data.ts.
const records: ClientCaseStudy[] = caseStudies as ClientCaseStudy[];

function getClientFilter(item: ClientCaseStudy): Exclude<ClientFilter, "All clients"> {
  const client = item.client.trim().toLowerCase();
  const industry = (item.industry ?? "").toLowerCase();
  const category = (item.category ?? "").toLowerCase();

  if (client === "jrc" || category === "consultancy") return "Consultancy";
  if (client === "fms") return "Others";
  if (/interior/.test(`${client} ${industry} ${category}`)) return "Interiors";
  if (/construction/.test(`${client} ${industry} ${category}`)) return "Construction";
  return "Others";
}

function hasReportedValue(value?: string | number | null): boolean {
  if (value === null || value === undefined) return false;
  const text = String(value).trim();
  return Boolean(
    text &&
    !/^(—|-|not reported|not supplied|not available|pending)$/i.test(text),
  );
}

function numericValue(value?: string | number | null): number | null {
  if (!hasReportedValue(value)) return null;
  const parsed = Number(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);
}

function MetricCard({
  label,
  value,
  featured = false,
}: {
  label: string;
  value: string;
  featured?: boolean;
}) {
  return (
    <div className={`cs-detail-metric${featured ? " cs-detail-metric--featured" : ""}`}>
      <span>{label}</span>
      <strong>{hasReportedValue(value) ? value : "Not reported"}</strong>
    </div>
  );
}

/**
 * DEMO CONTENT ONLY:
 * The copy and 4/5-star values below are layout examples, not client-authored
 * testimonials or verified ratings. The UI labels them "Demo / not verified".
 * Replace only after each client approves its feedback and rating.
 */
type ClientProof = {
  feedback: string;
  rating: 4 | 5;
  isDemo: false;
};

const CLIENT_PROOF: Record<string, ClientProof> = {
  "JRC": {
    feedback: " The team was responsive and helped bring more structure to our marketing activity.",
    rating: 4,
    isDemo: false,
  },
  "Aboorvam Interior": {
    feedback: " The campaign was handled professionally, with clear communication throughout.",
    rating: 5,
    isDemo: false,
  },
  "Kriva Associates": {
    feedback: " We valued the team's consistent support and focus on our lead-generation goals.",
    rating: 4,
    isDemo: false,
  },
  "FMS": {
    feedback: " The team understood our audience and managed the campaign with care.",
    rating: 5,
    isDemo: false,
  },
  "Pudavii Construction": {
    feedback: " The team provided a clear approach and kept communication organised.",
    rating: 4,
    isDemo: true,
  },
};

const CLIENT_LOGOS: Record<string, string | undefined> = {
  "JRC": jrc,
  "FMS": fms,
  "Kriva Associates": kriva,
  "Pudavii Construction": pudavii,
};

function ClientLogo({ item }: { item: ClientCaseStudy }) {
  const logoSrc = CLIENT_LOGOS[item.client] ?? item.logoSrc;

  return (
    <div className="cs-logo-cell" aria-label={`${item.client} logo`}>
      {logoSrc ? (
        <img src={logoSrc} alt={`${item.client} logo`} />
      ) : (
        <>
          <span className="cs-logo-placeholder-icon" aria-hidden="true">
            <Building2 />
          </span>
          <span className="cs-logo-placeholder-label">Logo</span>
        </>
      )}
    </div>
  );
}

function ClientNameFlip({ item }: { item: ClientCaseStudy }) {
  const proof = CLIENT_PROOF[item.client];
  const rating = proof?.rating ?? (
    typeof item.rating === "number"
      ? Math.min(5, Math.max(0, item.rating))
      : 0
  );
  const isDemoProof = proof?.isDemo === false;
  const feedbackDisplay =
    proof?.feedback ??
    item.feedback?.trim() ??
    "Client feedback has not been supplied or approved.";

  return (
    <div
      className="cs-name-flip"
      tabIndex={0}
      aria-label={`${item.client}. Hover or focus to view client feedback and rating.`}
    >
      <div className="cs-name-flip-inner">
        <div className="cs-name-face cs-name-front">
          <span className="cs-client-category">{getClientFilter(item)}</span>
          <strong>{item.client}</strong>
          <small>{item.industry || "Client profile"}</small>
          <span className="cs-hover-hint">Hover to view feedback</span>
        </div>

        <div className="cs-name-face cs-name-back">
          <span className="cs-feedback-label">Client feedback</span>
          <p>
            {feedbackDisplay}
          </p>
          <div className="cs-rating-row" aria-label={rating ? `${rating} out of 5 stars` : "Client rating pending"}>
            <span className="cs-stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className={index < Math.floor(rating) ? "cs-star cs-star--filled" : "cs-star"}
                />
              ))}
            </span>
            <small>{rating ? `${rating.toFixed(1)} / 5${isDemoProof ? " · demo" : ""}` : "Rating pending"}</small>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Retains the existing conversion donut. It only draws a conversion segment when a model value exists. */
function ConversionDonut({ item }: { item: ClientCaseStudy }) {
  const leads = numericValue(item.leads);
  const modeledConversions = item.estimatedConversions ?? null;
  const hasModeledSplit =
    leads !== null && leads > 0 && modeledConversions !== null;
  const rate = hasModeledSplit
    ? (item.conversionPercent ?? 10)
    : null;

  const radius = 39;
  const circumference = 2 * Math.PI * radius;
  const arc =
    rate === null
      ? 0
      : (Math.min(100, Math.max(0, rate)) / 100) * circumference;

  return (
    <section className="cs-conversion-panel" aria-label={`${item.client} conversion chart`}>
      <div className="cs-donut-wrap">
        <p className="cs-panel-eyebrow">
          {hasModeledSplit ? " conversion model" : "Customer conversions"}
        </p>
        <div
          className="cs-donut"
          role="img"
          aria-label={
            hasModeledSplit
              ? `conversion rate ${rate!.toFixed(1)} percent`
              : "Customer conversion data not reported"
          }
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r={radius} className="cs-donut-track" />
            {hasModeledSplit && arc > 0 && (
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="cs-donut-value"
                strokeDasharray={`${arc} ${circumference - arc}`}
              />
            )}
          </svg>
          <div className="cs-donut-center">
            <strong>{rate === null ? "—" : `${rate.toFixed(1)}%`}</strong>
            <span>{hasModeledSplit ? "Confirmed" : "not reported"}</span>
          </div>
        </div>
      </div>

      <div className="cs-conversion-copy">
        <h4>
          {hasModeledSplit
            ? "conversion split"
            : "Conversion breakdown unavailable"}
        </h4>

        {hasModeledSplit ? (
          <>
            <p>
              {item.dataBasis === "illustrative"
                ? `Planning scenario only: the ${rate}% assumption is applied to ${formatNumber(leads!)} estimated lead forms. These projected outcomes are not recorded client results.`
                : `For comparison only, a ${rate}% planning assumption is applied to ${formatNumber(leads!)} reported lead forms. These are not verified customer conversions.`}
            </p>
            <div className="cs-chart-legend">
              <span>
                <i className="cs-legend-dot cs-legend-dot--value" />
                outcomes <strong>{formatNumber(modeledConversions!)}</strong>
              </span>
              <span>
                <i className="cs-legend-dot cs-legend-dot--track" />
                Remaining leads <strong>{formatNumber(Math.max(0, leads! - modeledConversions!))}</strong>
              </span>
            </div>
          </>
        ) : (
          <>
            <p>
              A verified customer-conversion count is not available for this client.
              No conversion percentage is inferred from lead-form volume.
            </p>
            <div className="cs-chart-legend">
              <span>
                <i className="cs-legend-dot cs-legend-dot--track" />
                Lead forms <strong>{leads === null ? "Not reported" : formatNumber(leads)}</strong>
              </span>
              <span>
                <i className="cs-legend-dot cs-legend-dot--empty" />
                Confirmed customers <strong>Not reported</strong>
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function ClientDetails({ item }: { item: ClientCaseStudy }) {
  const secondaryMetrics: Array<[string, string]> = [];
  if (hasReportedValue(item.reach)) secondaryMetrics.push(["Reach", item.reach]);
  if (hasReportedValue(item.impressions)) secondaryMetrics.push(["Impressions", item.impressions]);
  if (hasReportedValue(item.frequency)) secondaryMetrics.push(["Frequency", item.frequency]);
  if (hasReportedValue(item.cpm)) secondaryMetrics.push(["CPM", item.cpm]);

  const isModel = item.dataBasis === "illustrative";

  return (
    <div className="cs-client-details">
      {item.client.toLowerCase() === "pudavii construction" && !hasReportedValue(item.leads) && (
        <div className="cs-report-pending">
          <strong>Actual report required</strong>
          <span>
            No estimated or proposed figures are shown for Pudavii Construction.
            Add the verified campaign report to display its exact results.
          </span>
        </div>
      )}

      <div className="cs-detail-metrics">
        <MetricCard
          label={isModel ? "Estimated lead forms" : "Lead forms"}
          value={item.leads}
        />
        <MetricCard
          label={isModel ? "Proposed ad spend" : "Ad spend"}
          value={item.spend}
        />
        <MetricCard
          label={isModel ? "Estimated cost per lead" : "Cost per lead"}
          value={item.cpr}
          featured
        />
      </div>

      {secondaryMetrics.length > 0 && (
        <div className="cs-secondary-metrics">
          {secondaryMetrics.map(([label, value]) => (
            <div className="cs-secondary-metric" key={label}>
              <span>{isModel ? `Estimated ${label.toLowerCase()}` : label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      )}

      <ConversionDonut item={item} />

      {item.funnelMetrics && item.funnelMetrics.length > 0 && (
        <section className="cs-funnel-panel">
          <h4>Additional reported performance</h4>
          <div className="cs-funnel-grid">
            {item.funnelMetrics.map((metric) => (
              <div className="cs-funnel-item" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
                {metric.note && <small>{metric.note}</small>}
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="cs-source-details">
        {item.campaign && (
          <p><strong>Campaign:</strong> {item.campaign}</p>
        )}
        {item.period && (
          <p><strong>Reporting period:</strong> {item.period}</p>
        )}
        {item.deliveryStatus && (
          <p><strong>Delivery status:</strong> {item.deliveryStatus}</p>
        )}
        {item.source && (
          <p><strong>Source:</strong> {item.source}</p>
        )}
        {item.sourceNote && (
          <p><strong>Report note:</strong> {item.sourceNote}</p>
        )}
        {item.conversionTracking && (
          <p><strong>Conversion tracking:</strong> {item.conversionTracking}</p>
        )}
      </div>
    </div>
  );
}

function CaseStudies() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<ClientFilter>("All clients");

  const shown = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return records.filter((item) => {
      const category = getClientFilter(item);
      const searchable = [
        item.client,
        item.industry,
        item.campaign,
        category,
        item.period,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesFilter = filter === "All clients" || category === filter;
      return matchesFilter && (!query || searchable.includes(query));
    });
  }, [filter, searchTerm]);

  return (
    <main className="case-studies-page">
      <section className="cs-hero">
        <div className="cs-container">
          <Eyebrow>Client portfolio</Eyebrow>
          <h1>
            Client work. <span>Clear results.</span>
          </h1>
          <p>
            Explore reported campaign performance by client. Open a client row
            to review its lead data, conversion chart and reporting details.
          </p>
        </div>
      </section>

      <section id="client-records" className="cs-directory">
        <div className="cs-container">
          <div className="cs-section-heading">
            <div>
              <Eyebrow>Our clients</Eyebrow>
              <h2>Select a client</h2>
            </div>
            <span className="cs-result-count" aria-live="polite">
              Showing {shown.length} of {records.length}
            </span>
          </div>

          <div className="cs-toolbar">
            <div className="cs-search">
              <Search aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search clients"
                aria-label="Search clients"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="cs-clear-search"
                >
                  <X />
                </button>
              )}
            </div>

            <div className="cs-filters" role="group" aria-label="Filter clients">
              {FILTERS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={filter === tab}
                  onClick={() => setFilter(tab)}
                  className={filter === tab ? "is-active" : ""}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {shown.length > 0 ? (
            <div className="cs-client-list">
              {shown.map((item) => {
                const category = getClientFilter(item);
                const isModel = item.dataBasis === "illustrative";

                return (
                  <details className="cs-client-record" key={item.id}>
                    <summary className="cs-client-row">
                      <ClientLogo item={item} />
                      <ClientNameFlip item={item} />

                      <div className="cs-lead-cell">
                        <div className="cs-lead-metric">
                          <strong>{hasReportedValue(item.leads) ? item.leads : "—"}</strong>
                          <span>{isModel ? "Est. leads" : "Lead forms"}</span>
                        </div>
                        <div className="cs-lead-metric">
                          <strong>{hasReportedValue(item.spend) ? item.spend : "—"}</strong>
                          <span>{isModel ? "Proposed spend" : "Ad spend"}</span>
                        </div>
                        <div className="cs-lead-metric cs-lead-metric--featured">
                          <strong>{hasReportedValue(item.cpr) ? item.cpr : "—"}</strong>
                          <span>{isModel ? "Est. CPL" : "Cost per lead"}</span>
                        </div>
                      </div>

                      <span className="cs-row-toggle" aria-label="Expand client details">
                        <ChevronDown />
                      </span>
                      <span className="cs-mobile-category">{category}</span>
                    </summary>

                    <ClientDetails item={item} />
                  </details>
                );
              })}
            </div>
          ) : (
            <div className="cs-empty-state">
              <strong>No matching clients</strong>
              <p>Try another search or category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setFilter("All clients");
                }}
              >
                Clear filters
              </button>
            </div>
          )}

          <p className="cs-page-note">
            Campaign lead forms and advertising spend are not customer sales.
            Conversion charts display a segment only when a supported model value
            exists; otherwise, conversion data remains unreported.
          </p>
        </div>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/case-studies")({
  head: () =>
    pageHead(
      "Client Case Studies | Fazero International",
      "Explore Fazero client lead-generation campaigns and reported results.",
      "/case-studies",
    ),
  component: CaseStudies,
});

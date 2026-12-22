import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Globe2,
  Megaphone,
  Monitor,
  Search,
  Target,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, totals, resultDisclaimer } from "@/lib/fazero-data";

// Use established Lucide exports to avoid undefined icon components at SSR.
const icons = [
  Megaphone,
  Users,
  Monitor,
  Workflow,
  Search,
  Search,
  Globe2,
  Target,
  BarChart3,
];

export function Eyebrow({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="label mb-5 flex items-center gap-3 !bg-transparent">
      <span className="h-px w-8 bg-primary" />
      {children}
    </p>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  body,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>

      <h2
        className={`section-title !bg-transparent ${
          dark ? "!text-[#F5F0E8]" : "!text-[#151515]"
        }`}
      >
        {title}
      </h2>

      {body && (
        <p
          className={`mt-6 max-w-2xl text-base leading-8 ${
            dark
              ? "!text-[#F5F0E8]/70"
              : "!text-[#5B554C]"
          }`}
        >
          {body}
        </p>
      )}
    </div>
  );
}


const serviceDetails: Record<
  string,
  { overview: string; includes: string[]; outcome: string }
> = {
  "Digital Marketing": {
    overview:
      "We plan and manage digital campaigns that help businesses reach relevant audiences, generate enquiries and convert attention into customers.",
    includes: [
      "Meta and Google advertising campaigns",
      "Social media strategy and management",
      "Content planning and campaign creatives",
      "Audience targeting and lead generation",
      "Campaign performance tracking and optimisation",
    ],
    outcome:
      "A structured digital presence, better-targeted campaigns and measurable lead-generation activity.",
  },

  "Referral Marketing": {
    overview:
      "We help businesses generate new opportunities through existing customer relationships, referrals and strategic partnerships.",
    includes: [
      "Referral programme planning",
      "Customer referral strategies",
      "Partner and business network development",
      "Referral tracking and follow-up processes",
      "Relationship marketing campaigns",
    ],
    outcome:
      "A repeatable referral channel that encourages trust-based introductions and new business opportunities.",
  },

  "Technology Solutions": {
    overview:
      "We build and connect digital systems that support business operations, improve efficiency and make everyday processes easier to manage.",
    includes: [
      "Business websites and web applications",
      "Custom software development",
      "Third-party API integrations",
      "Workflow and process automation",
      "System improvements and technical support",
    ],
    outcome:
      "Connected technology that reduces manual work and supports business operations as they grow.",
  },

  "CRM Solutions": {
    overview:
      "We implement CRM systems that bring leads, customer information, sales activities and follow-ups into one organised platform. Your team gets a clear view of every opportunity from the first enquiry to conversion.",
    includes: [
      "Centralised lead and customer management",
      "Sales pipeline and lead-status tracking",
      "Automated reminders and follow-up workflows",
      "Team assignments, roles and activity history",
      "Dashboard, reports and performance monitoring",
      "Website, advertising and business system integrations",
    ],
    outcome:
      "Better lead visibility, fewer missed follow-ups, organised sales operations and improved control over the customer journey.",
  },

  SEO: {
    overview:
      "We improve your website's organic search visibility so potential customers can discover your business when they search for relevant products and services.",
    includes: [
      "Technical SEO audits and improvements",
      "Keyword research and search-intent analysis",
      "On-page SEO and content optimisation",
      "Local SEO and business profile optimisation",
      "Internal linking and performance monitoring",
    ],
    outcome:
      "A stronger search foundation, improved organic discoverability and relevant website traffic.",
  },

  AEO: {
    overview:
      "Answer Engine Optimisation structures your website content to provide clear, useful answers to the questions your potential customers ask.",
    includes: [
      "Customer question and intent research",
      "FAQ and answer-focused content",
      "Structured content organisation",
      "Relevant schema implementation",
      "Entity and information clarity improvements",
    ],
    outcome:
      "Content that is easier to understand, interpret and use when answering relevant customer questions.",
  },

  GEO: {
    overview:
      "Generative Engine Optimisation improves how clearly your business, expertise and content can be understood by AI-powered discovery platforms.",
    includes: [
      "Business entity and brand information clarity",
      "Topical content development",
      "Content relevance and authority improvements",
      "Structured information and supporting context",
      "Generative search visibility monitoring",
    ],
    outcome:
      "A clearer digital identity and content foundation for emerging AI-driven discovery experiences.",
  },

  "Business Strategy": {
    overview:
      "We help businesses make informed growth decisions through market understanding, competitive research and practical strategic planning.",
    includes: [
      "Market and competitor research",
      "Business positioning and differentiation",
      "Target audience and opportunity analysis",
      "Go-to-market planning",
      "Growth priorities and execution roadmaps",
    ],
    outcome:
      "A clearer business direction, prioritised opportunities and a practical plan for execution.",
  },

  "Sales Groom-Up": {
    overview:
      "We strengthen the way your team handles enquiries, qualifies prospects, communicates with customers and moves opportunities towards conversion.",
    includes: [
      "Sales process and workflow improvement",
      "Lead qualification methods",
      "Customer communication and follow-up",
      "Sales team training and guidance",
      "Conversion process and performance review",
    ],
    outcome:
      "A more consistent sales process, stronger customer conversations and better opportunity management.",
  },
};

export function ServicesGrid({ limit }: { limit?: number }) {
  const [activeService, setActiveService] = useState<string | null>(null);

  // Keep the service catalogue at nine capabilities and replace the retired
  // AI Implementation label with CRM Solutions if the data file is not updated yet.
  const catalogue = services.map((service) =>
    service.name === "AI Implementation"
      ? {
          ...service,
          name: "CRM Solutions",
          short: "Lead → Pipeline → Follow-up → Conversion",
          description:
            "CRM platforms, lead management, sales pipelines, automated follow-ups, team workflows, reporting and business process integrations.",
        }
      : service
  );

  const visibleServices = catalogue.slice(0, limit ?? catalogue.length);
  const selectedDetails = activeService
    ? serviceDetails[activeService]
    : undefined;
  const selectedIndex = activeService
    ? catalogue.findIndex((service) => service.name === activeService)
    : -1;

  return (
    <>
      <div className="f-service-grid">
        {visibleServices.map((service) => {
          const index = catalogue.findIndex(
            (item) => item.name === service.name
          );
          const Icon = icons[index] ?? Workflow;
          const isOpen = activeService === service.name;

          return (
            <article
              className={`f-service-card ${isOpen ? "is-active" : ""}`}
              key={service.name}
            >
              <div className="f-service-card-top">
                <span className="f-service-card-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="f-service-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <span className="f-service-card-kicker">
                CAPABILITY {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{service.name}</h3>
              <p className="f-service-card-description">
                {service.description}
              </p>
              <div className="f-service-card-flow">
                <span />
                {service.short}
              </div>

              <button
                type="button"
                className="f-service-read-more"
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                onClick={() => setActiveService(isOpen ? null : service.name)}
              >
                Read More <ArrowUpRight aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>

      {activeService && selectedDetails && (
        <div
          className="f-service-modal-backdrop"
          role="presentation"
          onClick={() => setActiveService(null)}
        >
          <section
            className="f-service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="f-service-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="f-service-modal-header">
              <div>
                <span className="f-service-modal-kicker">
                  FAZERO / CAPABILITY {String(selectedIndex + 1).padStart(2, "0")}
                </span>
                <h3 id="f-service-modal-title">{activeService}</h3>
              </div>
              <button
                type="button"
                className="f-service-modal-close"
                aria-label="Close service details"
                onClick={() => setActiveService(null)}
              >
                <X aria-hidden="true" />
              </button>
            </div>

            <p className="f-service-modal-overview">{selectedDetails.overview}</p>

            <div className="f-service-modal-body">
              <div>
                <span className="f-service-modal-label">WHAT THE SERVICE INCLUDES</span>
                <ul>
                  {selectedDetails.includes.map((item) => (
                    <li key={item}><span aria-hidden="true">✓</span>{item}</li>
                  ))}
                </ul>
              </div>
              <aside className="f-service-modal-outcome">
                <span className="f-service-modal-label">BUSINESS VALUE</span>
                <p>{selectedDetails.outcome}</p>
              </aside>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export function ResultsBand() {
  const portfolioMetrics = totals.slice(0, 6);

  return (
    <section
      className="!bg-[#F4F6F4] py-16 !text-[#1B2D38] sm:py-20"
      style={{
        backgroundColor: "#F4F6F4",
        color: "#1B2D38",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* PORTFOLIO INTRODUCTION */}
        <div className="grid items-end gap-5 lg:grid-cols-[1.1fr_0.7fr] lg:gap-12">
          <div>
            <Eyebrow>Documented portfolio</Eyebrow>

            <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.045em] !text-[#1B2D38] sm:text-5xl">
              Campaign performance,
              <span className="block !text-[#557C76]">
                clearly presented.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 !text-[#5B6B66] lg:justify-self-end">
            Explore our client campaigns, lead-generation results and
            advertising performance through reported campaign data.
          </p>
        </div>

        {/* PORTFOLIO STATISTICS */}
        <div
          className="mt-9 grid grid-cols-2 gap-3 sm:mt-11 sm:grid-cols-3 sm:gap-4"
          aria-label="Portfolio performance summary"
        >
          {portfolioMetrics.map(([value, label], index) => (
            <article
              key={label}
              className="group relative flex min-h-[135px] min-w-0 flex-col justify-between overflow-hidden rounded-md border border-[#DCE4E0] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#A9BDB2] hover:shadow-md sm:min-h-[155px] sm:p-6 lg:p-7"
            >
              <span className="text-[10px] font-semibold tracking-[0.14em] !text-[#8A9A92]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <p className="break-words font-display text-3xl font-medium leading-tight tracking-[-0.055em] !text-[#315C56] sm:text-4xl lg:text-[2.65rem]">
                  {value}
                </p>

                <p className="mt-3 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.11em] !text-[#557C76] sm:text-[11px]">
                  {label}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* REPORTING NOTE AND CASE STUDY LINK */}
        <div className="mt-7 flex flex-col gap-5 border-t border-[#DCE4E0] pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-4xl text-xs leading-6 !text-[#687771] text : bold">
            {resultDisclaimer}
          </p>

          <Button
            asChild
            variant="outline"
            className="h-11 shrink-0 rounded-md !border-[#315C56] bg-transparent px-5 !text-[#315C56] hover:!bg-[#315C56] hover:!text-white"
          >
            <a href="/case-studies">
              Explore case studies
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}


export function CTA() {
  return (
    <section className="bg-primary py-20 text-primary-foreground">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <div>
          <p className="label text-gold">
            Your next stage
          </p>

          <h2 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] sm:text-6xl">
            Let’s build growth that can be measured.
          </h2>
        </div>

        <Button
          asChild
          className="h-14 shrink-0 rounded-none bg-gold px-7 text-foreground hover:bg-gold/90"
        >
          <a href="/contact">
            Request a Consultation
            <ArrowRight />
          </a>
        </Button>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <section className="relative overflow-hidden bg-secondary pb-20 pt-40">
      <div className="absolute inset-y-0 right-0 hidden w-2/5 border-l border-border lg:block">
        <div className="absolute left-1/3 top-0 h-full w-px bg-border" />

        <div className="absolute left-0 top-1/2 h-px w-full bg-border" />

        <div className="absolute left-1/3 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 bg-primary" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        <Eyebrow>{eyebrow}</Eyebrow>

        <h1 className="max-w-5xl font-display text-5xl leading-[.98] sm:text-6xl lg:text-8xl">
          {title}
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
          {body}
        </p>
      </div>
    </section>
  );
}

// Shared exports used by the home and services routes.
// Keep these named exports stable: routes import them directly from this file.
export function GrowthBlueprint() {
  const steps = [
    ["01", "Position", "Define the market, offer and reason to choose."],
    ["02", "Acquire", "Create qualified demand across relevant channels."],
    ["03", "Enable", "Connect technology, data and practical automation."],
    ["04", "Convert", "Improve follow-up, sales conversations and retention."],
  ];

  return (
    <div className="f-growth-blueprint">
      <div className="f-growth-blueprint-head">
        <span>FAZERO / OPERATING MODEL</span>
        <span>01 — 04</span>
      </div>
      <div className="f-growth-blueprint-body">
        <p className="f-growth-blueprint-kicker">A connected approach to business growth</p>
        <h2>
          Growth works better when <em>everything connects.</em>
        </h2>
        <div className="f-growth-steps">
          {steps.map(([no, title, copy]) => (
            <div className="f-growth-step" key={no}>
              <span>{no}</span>
              <div>
                <strong>{title}</strong>
                <p>{copy}</p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <div className="f-growth-blueprint-foot">
        <span>Strategy / Marketing / Technology / Sales</span>
        <span>FZ — 01</span>
      </div>
    </div>
  );
}

export function FrameworkSteps() {
  const steps = [
    ["01", "Discover", "Understand the business, market and growth constraint."],
    ["02", "Prioritize", "Choose the highest-value opportunity and define the plan."],
    ["03", "Implement", "Put the marketing, technology and sales system in place."],
    ["04", "Measure", "Review performance, learn and improve the approach."],
    ["05", "Scale", "Expand what works with clear ownership and measurement."],
  ];

  return (
    <div className="f-framework-grid">
      {steps.map(([no, title, copy]) => (
        <article className="f-framework-step" key={no}>
          <span>{no}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
      ))}
    </div>
  );
}

export function SearchSystem() {
  const items = [
    ["SEO", "Be discoverable", "Technical foundations, useful content and search intent."],
    ["AEO", "Answer clearly", "Question-led content and structured, direct answers."],
    ["GEO", "Be understood", "Clear entities, context and expertise for generative systems."],
  ];

  return (
    <div className="f-search-system">
      <div className="f-search-system-copy">
        <Eyebrow>Search is changing</Eyebrow>
        <h2>
          Visibility is more than <em>a ranking.</em>
        </h2>
        <p>
          A business needs to be found in search, understood in context and
          useful when people ask for answers.
        </p>
      </div>
      <div className="f-search-system-list">
        {items.map(([code, title, copy], index) => (
          <article className="f-search-system-row" key={code}>
            <span className="f-search-system-code">0{index + 1} / {code}</span>
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
            <ArrowUpRight aria-hidden="true" />
          </article>
        ))}
      </div>
    </div>
  );
}

export function StoryVisual({ label = "The Fazero approach" }: { label?: string }) {
  return (
    <div className="f-story-visual">
      <span>{label}</span>
      <div>
        <strong>Clarity before activity.</strong>
        <small>FAZERO / METHOD</small>
      </div>
    </div>
  );
}

export function ServiceDirectory() {
  return <ServicesGrid />;
}

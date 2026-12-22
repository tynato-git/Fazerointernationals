import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CTA, Eyebrow } from "@/components/fazero/Sections";
import { resources } from "@/lib/fazero-data";
import "./resources-design.css";

const legacyResourceSlugs: Record<string, string> = {
  "how-to-get-clients-in-dubai": "how-to-get-clients-in-russia",
  "indian-company-get-dubai-clients": "indian-company-get-russia-clients",
  "expand-indian-business-into-dubai": "expand-indian-business-into-russia",
};

const articles: Record<string, { intro: string; steps: string[]; answer: string }> = {
  "how-to-get-clients-in-russia": {
    intro:
      "A focused Russia customer-acquisition plan starts with the right region and industry, Russian-language positioning, trusted local channels and a disciplined sales process.",
    answer:
      "To find clients in Russia, define a specific business segment and target region, research local demand and competitors, prepare Russian-language sales materials, and build a credible local presence. Evaluate suitable channels such as Yandex search and VK, develop relevant partner relationships, check advertising and data-protection requirements, and manage qualified enquiries through a CRM.",
    steps: [
      "Choose a target industry, customer profile and Russian region",
      "Research local demand, competitors and buying requirements",
      "Localize your website, offer and sales materials into Russian",
      "Build visibility through relevant search and local business channels",
      "Develop distributors, referral sources and local partnerships",
      "Review advertising, data, payment and trade compliance before launch",
      "Qualify enquiries and follow up through a structured CRM",
    ],
  },
  "how-to-get-clients-in-india": {
    intro: "India rewards focus. Choose the audience, geography and buying problem before selecting channels.",
    answer: "Businesses get clients in India by combining clear positioning with locally relevant content, search visibility, referral relationships, targeted campaigns and a disciplined sales process.",
    steps: ["Select a focused segment", "Clarify the offer", "Build relevant visibility", "Generate and qualify demand", "Improve follow-up"]
  },
  "indian-company-get-russia-clients": {
    intro:
      "An India-to-Russia expansion plan should move from market validation to localization, compliant market access, partner development and measurable customer acquisition.",
    answer:
      "An Indian company can pursue Russian clients by selecting a specific industry and region, validating demand, adapting its positioning for Russian-speaking buyers and preparing localized business materials. It should assess applicable sanctions, export controls, customs, payment and personal-data requirements before entering the market. Then it can identify suitable distributors or business partners, build visibility through appropriate local channels such as Yandex and VK, generate qualified enquiries and manage follow-up through a CRM.",
    steps: [
      "Define the product or service and ideal Russian customer",
      "Select priority regions and validate market demand",
      "Research competitors, pricing and local buying expectations",
      "Localize the website, proposals and sales communication",
      "Check sanctions, export controls, customs and payment restrictions",
      "Identify local distributors, partners and business networks",
      "Build compliant visibility and generate qualified leads",
      "Track enquiries, proposals and follow-ups in a CRM",
    ],
  },
  "how-to-generate-b2b-leads": { intro: "B2B lead generation is a connected system rather than a list of isolated campaigns.", answer: "Generate B2B leads by defining an ideal buyer, publishing useful expertise, combining inbound and outbound channels, creating a clear offer and following up with context.", steps: ["Define the ideal account", "Map buying problems", "Create useful proof and content", "Activate search, outreach and referrals", "Qualify and nurture"] },
  "seo-vs-aeo-vs-geo": { intro: "Three disciplines help a business remain discoverable as search behavior changes.", answer: "SEO helps pages rank in search results, AEO structures content as direct answers, and GEO helps generative AI systems understand and reference a business or its expertise.", steps: ["SEO: earn search visibility", "AEO: answer clear questions", "GEO: clarify entities and context", "Connect all three through useful content"] },
  "ai-customer-acquisition": { intro: "AI can increase speed and consistency when it supports—not replaces—sound acquisition strategy.", answer: "AI can improve customer acquisition through faster research, content support, lead qualification, personalized follow-up, customer support and workflow automation.", steps: ["Research audiences", "Support content production", "Qualify incoming leads", "Personalize communication", "Automate routine handoffs"] },
  "build-referral-marketing-system": { intro: "Referrals become dependable when trust is supported by a repeatable process.", answer: "Build a referral system by defining who should refer, what an ideal introduction looks like, when to ask, how to make introductions easy and how to track outcomes.", steps: ["Identify advocates", "Define the ideal referral", "Create a clear request", "Make introductions easy", "Track and nurture relationships"] },
  "expand-indian-business-into-russia": {
    intro:
      "Expansion into Russia is a sequence of validated commercial and compliance decisions, not simply a digital advertising campaign.",
    answer:
      "An Indian business planning to enter Russia should first validate demand for a specific product or service, select priority regions, understand local competition and determine whether its operating model can meet Russian legal, trade, payment and data requirements. It should then localize its proposition, identify credible local partners, establish suitable digital and sales channels, run a measured pilot and scale only after the commercial and operational assumptions are validated.",
    steps: [
      "Validate demand for the product or service",
      "Select priority customer segments and regions",
      "Assess sanctions, export controls, customs and regulatory requirements",
      "Review payment, banking, logistics and contractual feasibility",
      "Localize the offer and Russian-language business materials",
      "Identify distributors, partners and customer-acquisition channels",
      "Run a controlled market-entry pilot",
      "Measure results before scaling operations",
    ],
  },
};

export const Route = createFileRoute("/resources/$slug")({
  loader: ({ params }) => {
    const canonicalSlug = legacyResourceSlugs[params.slug];
    if (canonicalSlug) {
      throw redirect({
        to: "/resources/$slug",
        params: { slug: canonicalSlug },
        statusCode: 301,
      });
    }

    const meta = resources.find((resource) => resource.slug === params.slug);
    const article = articles[params.slug];
    if (!meta || !article) throw notFound();
    return { meta, article };
  },
  head: ({ params, loaderData }) => ({
    meta: [
      { title: `${loaderData?.meta.title ?? "Resource"} | Fazero International` },
      { name: "description", content: loaderData?.meta.excerpt },
      { property: "og:title", content: loaderData?.meta.title },
      { property: "og:description", content: loaderData?.meta.excerpt },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/resources/${params.slug}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `/resources/${params.slug}` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: loaderData?.meta.title,
        description: loaderData?.meta.excerpt,
        publisher: { "@type": "Organization", name: "Fazero International" },
      }),
    }],
  }),
  component: Article,
});

function Article() {
  const { meta, article } = Route.useLoaderData();
  const related = resources.filter((resource) => resource.slug !== meta.slug).slice(0, 3);

  return (
    <div className="resource-article-page">
      <article>
        <header className="resource-article-hero">
          <div className="site-container">
            <nav aria-label="Breadcrumb" className="resource-breadcrumb">
              <Link to="/resources"><ArrowLeft aria-hidden="true" />All resources</Link>
              <span aria-hidden="true">/</span>
              <span>{meta.category}</span>
            </nav>
            <div className="resource-article-heading">
              <Eyebrow>{meta.category} / Practical guide</Eyebrow>
              <h1>{meta.title}</h1>
              <p>{article.intro}</p>
            </div>
          </div>
        </header>

        <div className="site-container resource-article-content">
          <div className="resource-article-layout">
            <div className="resource-article-main">
              <section className="resource-answer-block" aria-labelledby="short-answer-title">
                <Eyebrow>The short answer</Eyebrow>
                <h2 id="short-answer-title">Start with the business problem.</h2>
                <p>{article.answer}</p>
              </section>

              <section className="resource-steps-section" aria-labelledby="practical-path-title">
                <Eyebrow>A practical path</Eyebrow>
                <h2 id="practical-path-title">Put the plan into practice.</h2>
                <div className="resource-steps-list">
                  {article.steps.map((step, index) => (
                    <article className="resource-article-step" id={`step-${index + 1}`} key={step}>
                      <span className="resource-article-step-number">{String(index + 1).padStart(2, "0")}</span>
                      <h3>{step}</h3>
                    </article>
                  ))}
                </div>
              </section>

              <p className="resource-article-note">The right mix depends on your market, offer, audience and current capabilities. Validate the opportunity before scaling investment.</p>
              <Link to="/resources" className="resource-back-link"><ArrowLeft aria-hidden="true" /> Back to all resources</Link>
            </div>

            <aside className="resource-guide-nav" aria-label="Guide contents">
              <Eyebrow>In this guide</Eyebrow>
              <h2>Key steps</h2>
              <ol>
                {article.steps.map((step, index) => (
                  <li key={step}>
                    <a href={`#step-${index + 1}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {step}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </article>

      <section className="resource-related-section">
        <div className="site-container">
          <div className="resource-related-heading">
            <div>
              <Eyebrow>Continue exploring</Eyebrow>
              <h2>Related resources</h2>
            </div>
            <Link to="/resources" className="resource-text-link">All resources <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="resource-related-grid">
            {related.map((item) => (
              <Link to="/resources/$slug" params={{ slug: item.slug }} key={item.slug} className="resource-related-card">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <strong>Read guide <ArrowUpRight aria-hidden="true" /></strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </div>
  );
}

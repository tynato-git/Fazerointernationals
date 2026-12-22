export const services = [
  { name: "Digital Marketing", short: "Audience → Attention → Lead → Customer", description: "Performance marketing, social media, paid advertising, content, campaign management, lead generation and conversion optimization." },
  { name: "Referral Marketing", short: "Customer → Referral → Prospect → Customer", description: "Referral programs, partner networks, customer referrals and relationship marketing." },
  { name: "Technology Solutions", short: "Data → System → Automation → Scale", description: "CRM, websites, applications, automation, integrations and business platforms." },
{
  name: "CRM Solutions",
  short: "Lead → Pipeline → Follow-up → Conversion",
  description:
    "CRM platforms, lead management, sales pipelines, automated follow-ups, team workflows, reporting and business process integrations.",
}, { name: "SEO", short: "Search → Discovery → Website → Lead", description: "Technical SEO, local SEO, content, keyword strategy, internal linking and search analytics." },
  { name: "AEO", short: "Question → Answer → Discovery", description: "Answer Engine Optimization through question-based content, semantic structure and clear answers." },
  { name: "GEO", short: "Business Entity → AI Understanding → Visibility", description: "Generative Engine Optimization for AI-readable content, entity clarity and search visibility." },
  { name: "Business Strategy", short: "Insight → Strategy → Execution → Growth", description: "Market research, positioning, competitive analysis, go-to-market planning and expansion." },
  { name: "Sales Groom-Up", short: "Lead → Qualification → Conversation → Conversion", description: "Sales processes, CRM, follow-up, communication, training and conversion improvement." },
] as const;

export const totals = [
  ["5", "Client profiles"],
  ["3", "Campaign reports"],
  ["234", "Lead-form results"],
  ["₹7,094.27", "Reported ad spend"],
  ["57,200", "Reach · 2 reports"],
  ["81,810", "Impressions · 2 reports"],
] as const;

export type CaseStudy = {
  id: string;
  client: string;
  industry: string;
  category: string;
  campaign: string;
  period: string;
  leads: string;
  spend: string;
  cpr: string;
  reach: string;
  impressions: string;
  hasReport: boolean;
  dataBasis: "reported" | "illustrative" | "unreported" | "target";
  estimatedConversions?: number;
  conversionPercent?: number;
  source?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "01",
    client: "JRC",
    industry: "Lead generation pilot",
    category: "Lead Generation",
    campaign: "JRC 30-day lead generation pilot",
    period: " 30-day planning scenario",
    leads: "40",
    spend: "₹3,000",
    cpr: "₹75.00",
    reach: "8,000",
    impressions: "14,000",
    hasReport: false,
    dataBasis: "illustrative",
    estimatedConversions: 2,
    conversionPercent: 5,
    source: "planning model prepared by Fazero; not an Ads Manager report or historical JRC result.",
  },
  {
    id: "02",
    client: "Aboorvam Interior",
    industry: "Interior design",
    category: "Interior Design",
    campaign: "Aboorvam Leads Campaign",
    period: "19–26 August 2026",
    leads: "19",
    spend: "₹847.45",
    cpr: "₹44.60",
    reach: "",
    impressions: "",
    hasReport: true,
    dataBasis: "reported",
    estimatedConversions: 4,
    conversionPercent: 20,
    source: "Aboorvam Meta Ads Performance Report, 19–26 August 2026.",
  },
  {
    id: "03",
    client: "Kriva Associates",
    industry: "Interior design",
    category: "Interior Design",
    campaign: "Kriva's New Leads Campaign",
    period: "25 October–25 November 2026",
    leads: "39",
    spend: "₹2,813.27",
    cpr: "₹72.14",
    reach: "12,455",
    impressions: "21,397",
    hasReport: true,
    dataBasis: "reported",
    estimatedConversions: 4,
    conversionPercent: 10,
    source: "Kriva Associates Monthly Work Report, 25 October–25 November 2026.",
  },
  {
    id: "04",
    client: "FMS",
    industry: "Lead generation",
    category: "Lead Generation",
    campaign: "FMS Leads Campaign",
    period: "20 October–27 November 2026",
    leads: "176",
    spend: "₹3,433.55",
    cpr: "₹19.51",
    reach: "44,745",
    impressions: "60,413",
    hasReport: true,
    dataBasis: "reported",
    estimatedConversions: 50,
    conversionPercent: 25,
    source: "FMS Meta Ads Manager workbook, 20 October–27 November 2026.",
  },
  {
    id: "05",
    client: "Pudavii Construction",
    industry: "Residential Construction",
    category: "Construction",
    campaign: "Residential Construction Enquiry Campaign — Meta Lead Forms",
    period: "30-day target plan",
    leads: "40",
    spend: "₹12,000",
    cpr: "₹300.00",
    reach: "45,000",
    impressions: "72,000",
    hasReport: false,
    dataBasis: "target",
    estimatedConversions: 18,
    conversionPercent: 12,
    source: "Fazero 30-day campaign performance target — not historical campaign results.",
},
];

export const resultDisclaimer = "Lead forms represent enquiries. Customer-sale conversions are not included in the supplied campaign reports.";

export const locations: Record<string, {name:string; title:string; intro:string; themes:string[]; insight:string}> = {
  trichy:{name:"Trichy",title:"Digital Marketing & Business Growth Consultancy in Trichy",intro:"Fazero helps Trichy businesses connect local visibility with stronger lead generation, sales follow-up and practical growth systems.",themes:["Local SEO","Lead generation","Business strategy","AI implementation","Technology","Sales"],insight:"For local businesses, healthcare, restaurants, real estate, education, professional services and SMEs, the opportunity starts with clearer positioning and a measurable path from search to enquiry."},
  chennai:{name:"Chennai",title:"Digital Marketing & Business Growth Consultancy in Chennai",intro:"Fazero supports Chennai businesses with integrated acquisition, technology and sales strategies designed for complex, competitive markets.",themes:["B2B growth","Technology & SaaS","Healthcare","Real estate","Professional services","Startup & enterprise strategy"],insight:"Chennai’s varied business landscape rewards focused positioning, useful content, disciplined paid acquisition and a connected sales process."},
  "tamil-nadu":{name:"Tamil Nadu",title:"Business Growth & Digital Marketing Consultancy in Tamil Nadu",intro:"Build a connected growth system across Tamil Nadu with market-aware digital visibility, lead generation, CRM and sales execution.",themes:["Regional SEO","Customer acquisition","Campaign strategy","CRM systems","Sales enablement","Market expansion"],insight:"Regional growth works best when local market knowledge, language-aware communication and consistent measurement support one strategy."},
  india:{name:"India",title:"Business Growth, Marketing & AI Consultancy in India",intro:"Fazero helps Indian businesses acquire customers, modernize their growth systems and prepare for expansion into new markets.",themes:["National visibility","B2B lead generation","AI adoption","Digital platforms","Sales systems","International expansion"],insight:"India’s scale creates opportunity and complexity. A clear market segment, credible digital presence and structured follow-up turn reach into sustainable growth."},
  russia:{name:"Russia",title:"Digital Marketing & Business Growth Consultancy in Russia",intro:"Fazero helps businesses assess and reach Russian-speaking customers through market-specific positioning, Yandex and VK visibility, qualified lead generation, CRM and structured sales execution.",themes:["Russian market research","Yandex SEO & search","VK Ads & local visibility","B2B lead generation","CRM & sales operations","Market-entry planning"],insight:"Russia is a large, regionally diverse market with a distinct digital ecosystem. Effective entry starts with selecting the right city, sector and Russian-speaking audience; building search visibility through Yandex; using suitable domestic channels such as VK; and connecting enquiries to a measurable CRM-led sales process. Before campaigns launch, validate advertising restrictions, ad labelling and reporting, Russian personal-data handling, payment routes and sector-specific sanctions or trade requirements."},
  uae:{name:"UAE",title:"Business Growth & Customer Acquisition Consultancy in the UAE",intro:"Connect digital acquisition, relationship-led growth and scalable sales systems for opportunities across the UAE.",themes:["Market positioning","Search visibility","Partnerships","Paid acquisition","CRM","Sales follow-up"],insight:"A market-specific offer and trusted network can strengthen acquisition across the UAE, supported by data, automation and clear accountability."},
  malaysia:{name:"Malaysia",title:"International Business Growth Consultancy for Malaysia",intro:"Fazero supports market exploration and customer-acquisition planning for businesses considering opportunities in Malaysia.",themes:["Market research","Positioning","Digital presence","Lead generation","Partnership strategy","Technology"],insight:"Entry planning should validate demand, audience, channels and partnership potential before scaling investment."},
  usa:{name:"USA",title:"International Growth Strategy & Digital Consultancy for the USA",intro:"Fazero helps businesses structure a research-led approach to visibility, lead generation and sales development in the USA.",themes:["Market research","B2B acquisition","SEO & content","AI workflows","Sales systems","Digital infrastructure"],insight:"The USA is not one uniform market. Segment selection, differentiated positioning and a focused go-to-market system are essential first steps."},
};

export const resources = [
  {slug:"how-to-get-clients-in-russia", title:"How to Get Clients in Russia", category:"Getting Clients", excerpt:"A Russia-focused system for Russian-language positioning, Yandex visibility, compliant acquisition, partnerships and disciplined sales follow-up."},
  {slug:"how-to-get-clients-in-india", title:"How to Get Clients in India", category:"Getting Clients", excerpt:"Build a focused acquisition system for India’s diverse, competitive markets."},
  {slug:"indian-company-get-russia-clients", title:"How Can an Indian Company Get Clients in Russia?", category:"Market Expansion", excerpt:"A market-entry roadmap for Indian businesses: validate demand, localize the offer, assess cross-border constraints and build a measurable customer-acquisition pipeline in Russia."},
  {slug:"how-to-generate-b2b-leads", title:"How to Generate B2B Leads", category:"Sales", excerpt:"Connect positioning, useful content, outreach and follow-up into one measurable pipeline."},
  {slug:"seo-vs-aeo-vs-geo", title:"SEO vs AEO vs GEO", category:"Search", excerpt:"Understand how search visibility, answer engines and generative systems work together."},
  {slug:"ai-customer-acquisition", title:"How AI Can Improve Customer Acquisition", category:"AI", excerpt:"Use AI to support research, qualification, communication and workflow automation."},
  {slug:"build-referral-marketing-system", title:"How to Build a Referral Marketing System", category:"Referral Marketing", excerpt:"Turn trusted relationships into a repeatable, measurable source of opportunities."},
  {slug:"expand-indian-business-into-russia", title:"How to Expand an Indian Business Into Russia", category:"Market Expansion", excerpt:"A staged approach to Russian market validation, localization, channel selection, compliance checks, lead generation and sales operations."},
] as const;

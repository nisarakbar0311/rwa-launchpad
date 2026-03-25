import type {
  CexStatus,
  DexStatus,
  LaunchpadStatus,
  LifecycleStage,
  MarketStage,
  Offering,
  TokenizationStatus,
} from "@/types/rwa";
 
 function monthsProjection(
   initial: number,
   annualRoiPct: number,
   months: number,
 ) {
   const r = annualRoiPct / 100 / 12;
   return Array.from({ length: months + 1 }).map((_, i) => ({
     month: i,
     projectedValue: Math.round(initial * Math.pow(1 + r, i)),
   }));
 }
 
const offeringsBase = [
   {
     id: "ofr_ae_dubai_marina_01",
     slug: "dubai-marina-income-suite",
     title: "Dubai Marina Income Suite",
     subtitle: "Grade-A serviced apartment with contracted operator yield",
     type: "Real Estate",
     location: "Dubai Marina, UAE",
     region: "GCC",
     image: "/images/offerings/dubai-marina.svg",
     targetRaiseUsd: 8_500_000,
     raisedAmountUsd: 6_120_000,
     projectedRoiAnnualPct: 11.2,
     durationMonths: 24,
     minInvestmentUsd: 1_000,
     riskLevel: "Medium",
     status: "Active",
     isShariahCompliant: true,
     launchDate: "2026-03-01T00:00:00.000Z",
     closeDate: "2026-04-05T00:00:00.000Z",
     description:
       "Tokenized exposure to a stabilized serviced apartment unit with a contracted operator and audited cashflow history. Investors receive distributions from net rental income, with targeted capital appreciation at exit.",
     highlights: [
       "Contracted operator with minimum occupancy covenant",
       "Quarterly distributions (net of fees)",
       "Independent valuation and legal structure",
       "Shariah-compliant structuring option",
     ],
     useOfProceeds: [
       "Acquire title interest via SPV",
       "Reserve account funding (6 months)",
       "Token issuance + custody setup",
       "Transaction and servicing fees",
     ],
     issuer: {
       id: "iss_horizon_spv",
       name: "Horizon Asset SPV Ltd.",
       jurisdiction: "ADGM, UAE",
       aumUsd: 420_000_000,
       yearsOperating: 9,
       rating: "A",
       website: "https://example.com",
     },
     documents: [
       {
         id: "doc_valuation",
         title: "Independent Valuation Report",
         type: "PDF",
         description: "RICS-compliant valuation with comps and sensitivity.",
         lastUpdated: "2026-02-12T00:00:00.000Z",
         size: "2.4 MB",
         href: "#",
       },
       {
         id: "doc_om",
         title: "Offering Memorandum",
         type: "PDF",
         description: "Key terms, risks, structure, and distributions policy.",
         lastUpdated: "2026-02-18T00:00:00.000Z",
         size: "1.9 MB",
         href: "#",
       },
       {
         id: "doc_shariah",
         title: "Shariah Compliance Opinion",
         type: "PDF",
         description: "Fatwa summary and ongoing compliance process.",
         lastUpdated: "2026-02-20T00:00:00.000Z",
         size: "820 KB",
         href: "#",
       },
     ],
     timeline: [
       {
         id: "t1",
         title: "Launch Opens",
         date: "2026-03-01T00:00:00.000Z",
         status: "Done",
         description: "Primary subscription window opens.",
       },
       {
         id: "t2",
         title: "KYC / Suitability Cutoff",
         date: "2026-03-28T00:00:00.000Z",
         status: "In Progress",
         description: "Final date to complete onboarding for allocation.",
       },
       {
         id: "t3",
         title: "Launch Closes",
         date: "2026-04-05T00:00:00.000Z",
         status: "Planned",
       },
       {
         id: "t4",
         title: "Token Settlement",
         date: "2026-04-12T00:00:00.000Z",
         status: "Planned",
       },
     ],
     updates: [
       {
         id: "u1",
         title: "Operator contract executed",
         date: "2026-02-25T00:00:00.000Z",
         body: "The operator contract and performance covenants have been executed and added to the data room.",
         tag: "Operations",
       },
       {
         id: "u2",
         title: "Valuation appendix published",
         date: "2026-02-18T00:00:00.000Z",
         body: "We published an appendix covering cap-rate sensitivity and downside scenarios.",
         tag: "Disclosure",
       },
     ],
     financials: {
       payoutFrequency: "Quarterly",
       subscriptionFeeBps: 75,
       projectedRoiAnnualPct: 11.2,
       allocation: [
         { label: "Asset Purchase", valuePct: 92 },
         { label: "Reserves", valuePct: 5 },
         { label: "Fees", valuePct: 3 },
       ],
       returnProjection: monthsProjection(10_000, 11.2, 24),
       fees: [
         { label: "Subscription", valuePct: 0.75 },
         { label: "Servicing (annual)", valuePct: 1.0 },
         { label: "Custody (annual)", valuePct: 0.2 },
       ],
     },
   },
   {
     id: "ofr_sa_sukuk_01",
     slug: "riyadh-infrastructure-sukuk",
     title: "Riyadh Infrastructure Sukuk",
     subtitle: "Asset-backed sukuk linked to contracted availability payments",
     type: "Sukuk",
     location: "Riyadh, Saudi Arabia",
     region: "GCC",
     image: "/images/offerings/riyadh.svg",
     targetRaiseUsd: 15_000_000,
     raisedAmountUsd: 10_800_000,
     projectedRoiAnnualPct: 8.4,
     durationMonths: 36,
     minInvestmentUsd: 2_500,
     riskLevel: "Low",
     status: "Active",
     isShariahCompliant: true,
     launchDate: "2026-02-20T00:00:00.000Z",
     closeDate: "2026-03-25T00:00:00.000Z",
     description:
       "A tokenized sukuk offering backed by a ring-fenced asset pool and contracted availability payments, designed for stable income profiles.",
     highlights: [
       "Asset-backed structure with independent trustee",
       "Targeted stable income profile",
       "Quarterly distributions",
       "Shariah board oversight",
     ],
     useOfProceeds: [
       "Acquire sukuk certificates via SPV",
       "Establish liquidity buffer",
       "Legal, trustee, and custody costs",
     ],
     issuer: {
       id: "iss_sahara_capital",
       name: "Sahara Capital Partners",
       jurisdiction: "KSA",
       aumUsd: 1_250_000_000,
       yearsOperating: 14,
       rating: "A",
       website: "https://example.com",
     },
     documents: [
       {
         id: "doc_structure",
         title: "Legal Structure Diagram",
         type: "PDF",
         description: "SPV, trustee, custody, and investor flow.",
         lastUpdated: "2026-02-05T00:00:00.000Z",
         size: "520 KB",
         href: "#",
       },
       {
         id: "doc_shariah2",
         title: "Shariah Supervisory Report",
         type: "PDF",
         description: "Ongoing compliance and audit schedule.",
         lastUpdated: "2026-02-10T00:00:00.000Z",
         size: "640 KB",
         href: "#",
       },
     ],
     timeline: [
       {
         id: "t1",
         title: "Launch Opens",
         date: "2026-02-20T00:00:00.000Z",
         status: "Done",
       },
       {
         id: "t2",
         title: "Launch Closes",
         date: "2026-03-25T00:00:00.000Z",
         status: "Planned",
       },
       {
         id: "t3",
         title: "Settlement",
         date: "2026-04-01T00:00:00.000Z",
         status: "Planned",
       },
     ],
     updates: [
       {
         id: "u1",
         title: "Trustee appointed",
         date: "2026-02-12T00:00:00.000Z",
         body: "Independent trustee engagement has been executed.",
         tag: "General",
       },
     ],
     financials: {
       payoutFrequency: "Quarterly",
       subscriptionFeeBps: 50,
       projectedRoiAnnualPct: 8.4,
       allocation: [
         { label: "Certificates", valuePct: 95 },
         { label: "Liquidity Buffer", valuePct: 3 },
         { label: "Fees", valuePct: 2 },
       ],
       returnProjection: monthsProjection(10_000, 8.4, 36),
       fees: [
         { label: "Subscription", valuePct: 0.5 },
         { label: "Servicing (annual)", valuePct: 0.6 },
         { label: "Custody (annual)", valuePct: 0.15 },
       ],
     },
   },
   {
     id: "ofr_uk_credit_01",
     slug: "london-private-credit-senior",
     title: "London Private Credit (Senior)",
     subtitle: "First-lien senior secured loan portfolio",
     type: "Private Credit",
     location: "London, UK",
     region: "EU",
     image: "/images/offerings/london.svg",
     targetRaiseUsd: 12_000_000,
     raisedAmountUsd: 12_000_000,
     projectedRoiAnnualPct: 12.6,
     durationMonths: 18,
     minInvestmentUsd: 5_000,
     riskLevel: "Medium",
     status: "Completed",
     isShariahCompliant: false,
     launchDate: "2025-12-10T00:00:00.000Z",
     closeDate: "2026-01-10T00:00:00.000Z",
     description:
       "Tokenized exposure to a diversified portfolio of senior secured private credit positions with strict covenants and monthly reporting.",
     highlights: [
       "First-lien senior secured positions",
       "Monthly servicing and covenant reporting",
       "Diversified borrower base",
     ],
     useOfProceeds: ["Acquire loan participations", "Hedge costs", "Servicing"],
     issuer: {
       id: "iss_northbridge",
       name: "Northbridge Credit LLP",
       jurisdiction: "UK",
       aumUsd: 780_000_000,
       yearsOperating: 11,
       rating: "BBB",
       website: "https://example.com",
     },
     documents: [
       {
         id: "doc_portfolio",
         title: "Portfolio Overview",
         type: "PDF",
         description: "Borrower concentration and risk limits.",
         lastUpdated: "2025-12-05T00:00:00.000Z",
         size: "1.2 MB",
         href: "#",
       },
     ],
     timeline: [
       { id: "t1", title: "Launch Opens", date: "2025-12-10T00:00:00.000Z", status: "Done" },
       { id: "t2", title: "Launch Closes", date: "2026-01-10T00:00:00.000Z", status: "Done" },
       { id: "t3", title: "Settlement", date: "2026-01-17T00:00:00.000Z", status: "Done" },
     ],
     updates: [
       {
         id: "u1",
         title: "Launch fully subscribed",
         date: "2026-01-08T00:00:00.000Z",
         body: "The offering reached 100% subscription ahead of the close date.",
         tag: "General",
       },
     ],
     financials: {
       payoutFrequency: "Monthly",
       subscriptionFeeBps: 100,
       projectedRoiAnnualPct: 12.6,
       allocation: [
         { label: "Loans", valuePct: 93 },
         { label: "Liquidity", valuePct: 4 },
         { label: "Fees", valuePct: 3 },
       ],
       returnProjection: monthsProjection(10_000, 12.6, 18),
       fees: [
         { label: "Subscription", valuePct: 1.0 },
         { label: "Servicing (annual)", valuePct: 1.25 },
         { label: "Custody (annual)", valuePct: 0.25 },
       ],
     },
   },
   {
     id: "ofr_us_fund_01",
     slug: "us-logistics-income-fund",
     title: "US Logistics Income Fund",
     subtitle: "Core-plus logistics portfolio with inflation-linked leases",
     type: "Fund",
     location: "Dallas, TX, USA",
     region: "US",
     image: "/images/offerings/dallas.svg",
     targetRaiseUsd: 25_000_000,
     raisedAmountUsd: 2_900_000,
     projectedRoiAnnualPct: 10.1,
     durationMonths: 48,
     minInvestmentUsd: 2_000,
     riskLevel: "Low",
     status: "Upcoming",
     isShariahCompliant: false,
     launchDate: "2026-04-20T00:00:00.000Z",
     closeDate: "2026-06-05T00:00:00.000Z",
     description:
       "A tokenized feeder into a core-plus logistics strategy targeting durable income with inflation-linked leases and conservative leverage.",
     highlights: [
       "Inflation-linked lease escalators",
       "Institutional property management",
       "Quarterly reporting and NAV updates",
     ],
     useOfProceeds: [
       "Commitment to underlying fund",
       "Working capital reserve",
       "Custody and administration",
     ],
     issuer: {
       id: "iss_orchard",
       name: "Orchard Funds Management",
       jurisdiction: "US (DE)",
       aumUsd: 3_600_000_000,
       yearsOperating: 18,
       rating: "A",
       website: "https://example.com",
     },
     documents: [
       {
         id: "doc_ppm",
         title: "Private Placement Memorandum",
         type: "PDF",
         description: "Fund terms, strategy, and risk factors.",
         lastUpdated: "2026-03-02T00:00:00.000Z",
         size: "3.1 MB",
         href: "#",
       },
     ],
     timeline: [
       { id: "t1", title: "Upcoming Launch", date: "2026-04-20T00:00:00.000Z", status: "Planned" },
       { id: "t2", title: "First NAV", date: "2026-07-15T00:00:00.000Z", status: "Planned" },
     ],
     updates: [
       {
         id: "u1",
         title: "Data room opening soon",
         date: "2026-03-12T00:00:00.000Z",
         body: "We are finalizing the PPM annexes and property pipeline memos.",
         tag: "General",
       },
     ],
     financials: {
       payoutFrequency: "Quarterly",
       subscriptionFeeBps: 75,
       projectedRoiAnnualPct: 10.1,
       allocation: [
         { label: "Fund Commitment", valuePct: 96 },
         { label: "Reserve", valuePct: 2 },
         { label: "Fees", valuePct: 2 },
       ],
       returnProjection: monthsProjection(10_000, 10.1, 48),
       fees: [
         { label: "Subscription", valuePct: 0.75 },
         { label: "Admin (annual)", valuePct: 0.35 },
         { label: "Custody (annual)", valuePct: 0.2 },
       ],
     },
   },
   {
     id: "ofr_id_infra_01",
     slug: "jakarta-renewables-note",
     title: "Jakarta Renewables Note",
     subtitle: "Infrastructure-linked note backed by contracted offtake",
     type: "Infrastructure",
     location: "Jakarta, Indonesia",
     region: "APAC",
     image: "/images/offerings/jakarta.svg",
     targetRaiseUsd: 9_000_000,
     raisedAmountUsd: 1_650_000,
     projectedRoiAnnualPct: 13.3,
     durationMonths: 30,
     minInvestmentUsd: 1_500,
     riskLevel: "High",
     status: "Upcoming",
     isShariahCompliant: false,
     launchDate: "2026-05-10T00:00:00.000Z",
     closeDate: "2026-06-20T00:00:00.000Z",
     description:
       "A tokenized infrastructure note linked to renewable energy projects with contracted offtake and third-party monitoring.",
     highlights: [
       "Offtake-backed revenue profile",
       "Independent engineering monitoring",
       "Monthly construction progress updates",
     ],
     useOfProceeds: ["Project deployment", "Reserves", "Monitoring & legal"],
     issuer: {
       id: "iss_pacific",
       name: "Pacific Infra Partners",
       jurisdiction: "Singapore",
       aumUsd: 620_000_000,
       yearsOperating: 7,
       rating: "BB",
       website: "https://example.com",
     },
     documents: [
       {
         id: "doc_eng",
         title: "Engineering Due Diligence",
         type: "PDF",
         description: "Technical report and performance assumptions.",
         lastUpdated: "2026-03-08T00:00:00.000Z",
         size: "1.6 MB",
         href: "#",
       },
     ],
     timeline: [
       { id: "t1", title: "Upcoming Launch", date: "2026-05-10T00:00:00.000Z", status: "Planned" },
       { id: "t2", title: "First Drawdown", date: "2026-06-30T00:00:00.000Z", status: "Planned" },
     ],
     updates: [
       {
         id: "u1",
         title: "Offtake term sheet finalized",
         date: "2026-03-05T00:00:00.000Z",
         body: "The draft offtake term sheet has been finalized and is undergoing legal review.",
         tag: "Disclosure",
       },
     ],
     financials: {
       payoutFrequency: "Semi-Annual",
       subscriptionFeeBps: 125,
       projectedRoiAnnualPct: 13.3,
       allocation: [
         { label: "Project Capex", valuePct: 90 },
         { label: "Reserves", valuePct: 6 },
         { label: "Fees", valuePct: 4 },
       ],
       returnProjection: monthsProjection(10_000, 13.3, 30),
       fees: [
         { label: "Subscription", valuePct: 1.25 },
         { label: "Servicing (annual)", valuePct: 1.1 },
         { label: "Custody (annual)", valuePct: 0.25 },
       ],
     },
   },
   {
     id: "ofr_qr_realestate_01",
     slug: "doha-prime-office-tranche-a",
     title: "Doha Prime Office (Tranche A)",
     subtitle: "Multi-tenant office with staggered lease renewals",
     type: "Real Estate",
     location: "West Bay, Doha, Qatar",
     region: "GCC",
     image: "/images/offerings/doha.svg",
     targetRaiseUsd: 6_500_000,
     raisedAmountUsd: 4_980_000,
     projectedRoiAnnualPct: 9.8,
     durationMonths: 30,
     minInvestmentUsd: 1_000,
     riskLevel: "Low",
     status: "Active",
     isShariahCompliant: true,
     launchDate: "2026-03-10T00:00:00.000Z",
     closeDate: "2026-04-15T00:00:00.000Z",
     description:
       "A stabilized multi-tenant office asset with diversified tenants and staggered lease expiries, targeting predictable income and capital preservation.",
     highlights: [
       "Diversified tenant base",
       "Conservative underwriting assumptions",
       "Quarterly distributions",
       "Shariah-compliant SPV structure",
     ],
     useOfProceeds: ["Acquire tranche interest", "Capital reserve", "Fees"],
     issuer: {
       id: "iss_gulfstone",
       name: "GulfStone Sponsors",
       jurisdiction: "Qatar",
       aumUsd: 980_000_000,
       yearsOperating: 12,
       rating: "A",
       website: "https://example.com",
     },
     documents: [
       {
         id: "doc_lease",
         title: "Lease Schedule Summary",
         type: "PDF",
         description: "Tenant mix, expiries, and rent roll.",
         lastUpdated: "2026-03-01T00:00:00.000Z",
         size: "680 KB",
         href: "#",
       },
     ],
     timeline: [
       { id: "t1", title: "Launch Opens", date: "2026-03-10T00:00:00.000Z", status: "Done" },
       { id: "t2", title: "Launch Closes", date: "2026-04-15T00:00:00.000Z", status: "Planned" },
       { id: "t3", title: "Settlement", date: "2026-04-22T00:00:00.000Z", status: "Planned" },
     ],
     updates: [
       {
         id: "u1",
         title: "Tenant renewal completed",
         date: "2026-03-09T00:00:00.000Z",
         body: "A key tenant renewed for 24 months with CPI-linked escalators.",
         tag: "Operations",
       },
     ],
     financials: {
       payoutFrequency: "Quarterly",
       subscriptionFeeBps: 75,
       projectedRoiAnnualPct: 9.8,
       allocation: [
         { label: "Asset Purchase", valuePct: 94 },
         { label: "Reserve", valuePct: 4 },
         { label: "Fees", valuePct: 2 },
       ],
       returnProjection: monthsProjection(10_000, 9.8, 30),
       fees: [
         { label: "Subscription", valuePct: 0.75 },
         { label: "Servicing (annual)", valuePct: 0.9 },
         { label: "Custody (annual)", valuePct: 0.2 },
       ],
     },
   },
   {
     id: "ofr_fr_fund_01",
     slug: "paris-urban-renewal-fund",
     title: "Paris Urban Renewal Fund",
     subtitle: "Value-add redevelopment strategy with phased deployments",
     type: "Fund",
     location: "Paris, France",
     region: "EU",
     image: "/images/offerings/paris.svg",
     targetRaiseUsd: 18_000_000,
     raisedAmountUsd: 7_400_000,
     projectedRoiAnnualPct: 14.0,
     durationMonths: 42,
     minInvestmentUsd: 2_500,
     riskLevel: "High",
     status: "Active",
     isShariahCompliant: false,
     launchDate: "2026-03-05T00:00:00.000Z",
     closeDate: "2026-04-30T00:00:00.000Z",
     description:
       "Tokenized feeder exposure to a Paris-focused redevelopment strategy targeting value creation through repositioning and energy efficiency upgrades.",
     highlights: [
       "Phased capital deployment",
       "ESG-aligned capex program",
       "Quarterly NAV updates",
     ],
     useOfProceeds: ["Fund commitment", "Capex reserve", "Admin & custody"],
     issuer: {
       id: "iss_atelier",
       name: "Atelier Capital",
       jurisdiction: "France",
       aumUsd: 510_000_000,
       yearsOperating: 10,
       rating: "BBB",
       website: "https://example.com",
     },
     documents: [
       {
         id: "doc_esg",
         title: "ESG & Energy Upgrade Plan",
         type: "PDF",
         description: "Planned retrofit, targets, and monitoring.",
         lastUpdated: "2026-02-27T00:00:00.000Z",
         size: "1.1 MB",
         href: "#",
       },
     ],
     timeline: [
       { id: "t1", title: "Launch Opens", date: "2026-03-05T00:00:00.000Z", status: "Done" },
       { id: "t2", title: "Launch Closes", date: "2026-04-30T00:00:00.000Z", status: "Planned" },
       { id: "t3", title: "First Deployment", date: "2026-05-20T00:00:00.000Z", status: "Planned" },
     ],
     updates: [
       {
         id: "u1",
         title: "Energy audit completed",
         date: "2026-02-24T00:00:00.000Z",
         body: "Baseline energy audits are complete for the initial pipeline assets.",
         tag: "General",
       },
     ],
     financials: {
       payoutFrequency: "Semi-Annual",
       subscriptionFeeBps: 100,
       projectedRoiAnnualPct: 14.0,
       allocation: [
         { label: "Fund Commitment", valuePct: 95 },
         { label: "Reserve", valuePct: 2 },
         { label: "Fees", valuePct: 3 },
       ],
       returnProjection: monthsProjection(10_000, 14.0, 42),
       fees: [
         { label: "Subscription", valuePct: 1.0 },
         { label: "Admin (annual)", valuePct: 0.4 },
         { label: "Custody (annual)", valuePct: 0.25 },
       ],
     },
   },
   {
     id: "ofr_us_credit_02",
     slug: "us-private-credit-growth",
     title: "US Private Credit (Growth)",
     subtitle: "Unitranche lending to cashflow-positive SMEs",
     type: "Private Credit",
     location: "New York, USA",
     region: "US",
     image: "/images/offerings/new-york.svg",
     targetRaiseUsd: 10_000_000,
     raisedAmountUsd: 3_250_000,
     projectedRoiAnnualPct: 15.2,
     durationMonths: 24,
     minInvestmentUsd: 3_000,
     riskLevel: "High",
     status: "Upcoming",
     isShariahCompliant: false,
     launchDate: "2026-04-08T00:00:00.000Z",
     closeDate: "2026-05-08T00:00:00.000Z",
     description:
       "Tokenized unitranche exposure to a curated pipeline of cashflow-positive SMEs with strong collateral packages and quarterly covenant testing.",
     highlights: [
       "Quarterly covenant testing and reporting",
       "Senior secured / unitranche positions",
       "Diversified borrower exposure",
     ],
     useOfProceeds: ["Loan deployment", "Liquidity buffer", "Servicing"],
     issuer: {
       id: "iss_ironwood",
       name: "Ironwood Credit Advisors",
       jurisdiction: "US (NY)",
       aumUsd: 910_000_000,
       yearsOperating: 13,
       rating: "BB",
       website: "https://example.com",
     },
     documents: [
       {
         id: "doc_policy",
         title: "Credit Policy Summary",
         type: "PDF",
         description: "Underwriting standards, covenants, and controls.",
         lastUpdated: "2026-03-06T00:00:00.000Z",
         size: "890 KB",
         href: "#",
       },
     ],
     timeline: [
       { id: "t1", title: "Upcoming Launch", date: "2026-04-08T00:00:00.000Z", status: "Planned" },
       { id: "t2", title: "First Deployment", date: "2026-05-20T00:00:00.000Z", status: "Planned" },
     ],
     updates: [
       {
         id: "u1",
         title: "Pipeline memo published",
         date: "2026-03-14T00:00:00.000Z",
         body: "We published a pipeline memo including sector breakdown and initial borrower profiles.",
         tag: "Disclosure",
       },
     ],
     financials: {
       payoutFrequency: "Quarterly",
       subscriptionFeeBps: 125,
       projectedRoiAnnualPct: 15.2,
       allocation: [
         { label: "Loans", valuePct: 92 },
         { label: "Liquidity", valuePct: 4 },
         { label: "Fees", valuePct: 4 },
       ],
       returnProjection: monthsProjection(10_000, 15.2, 24),
       fees: [
         { label: "Subscription", valuePct: 1.25 },
         { label: "Servicing (annual)", valuePct: 1.35 },
         { label: "Custody (annual)", valuePct: 0.25 },
       ],
     },
   },
];

function addDaysIso(iso: string, days: number) {
  const d = new Date(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString();
}

function networkForRegion(region: string) {
  switch (region) {
    case "US":
      return "Polygon";
    case "EU":
      return "Arbitrum";
    case "APAC":
      return "Base";
    case "MENA":
    case "GCC":
      return "Ethereum";
    default:
      return "Ethereum";
  }
}

function allocForType(type: string, seed: number) {
  // Keep totals at 100 for consistent allocation visuals.
  const treasuryAllocationPercent = type === "Sukuk" ? 50 : 45;
  const liquidityAllocationPercent =
    type === "Real Estate"
      ? 30
      : type === "Fund"
        ? 27
        : type === "Private Credit"
          ? 25
          : type === "Infrastructure"
            ? 28
            : 26;
  const investorAllocationPercent =
    100 - treasuryAllocationPercent - liquidityAllocationPercent;

  return {
    liquidityAllocationPercent,
    treasuryAllocationPercent,
    investorAllocationPercent,
  };
}

function stageProfileForOffering(o: Pick<Offering, "status" | "closeDate" | "id">) {
  const dexLaunchDate = addDaysIso(o.closeDate, 20);
  const cexListingDate = addDaysIso(o.closeDate, 95);

  // Use OfferingStatus to decide which leg of the journey we're emphasizing.
  if (o.status === "Active") {
    return {
      lifecycleStage: "launchpad_live" as LifecycleStage,
      marketStage: "launchpad" as MarketStage,
      isTokenized: true,
      tokenizationStatus: "Tokenized" as TokenizationStatus,
      launchpadStatus: "Live" as LaunchpadStatus,
      dexStatus: "In Setup" as DexStatus,
      cexStatus: "Not Started" as CexStatus,
      dexLaunchDate,
      cexListingDate: undefined,
      listingReadiness: 10,
    };
  }

  if (o.status === "Upcoming") {
    return {
      lifecycleStage: "tokenization_in_progress" as LifecycleStage,
      marketStage: "tokenization" as MarketStage,
      isTokenized: false,
      tokenizationStatus: "In Progress" as TokenizationStatus,
      launchpadStatus: "Not Started" as LaunchpadStatus,
      dexStatus: "Not Started" as DexStatus,
      cexStatus: "Not Started" as CexStatus,
      dexLaunchDate,
      cexListingDate: undefined,
      listingReadiness: 0,
    };
  }

  // Completed: token is already trading; vary where it is in the exchange journey.
  return {
    ...((o.id.length % 3) === 0
      ? {
          lifecycleStage: "dex_live" as LifecycleStage,
          marketStage: "dex" as MarketStage,
          isTokenized: true,
          tokenizationStatus: "Tokenized" as TokenizationStatus,
          launchpadStatus: "Closed" as LaunchpadStatus,
          dexStatus: "Live" as DexStatus,
          cexStatus: "In Review" as CexStatus,
          dexLaunchDate,
          cexListingDate,
          listingReadiness: 70,
        }
      : (o.id.length % 3) === 1
        ? {
            lifecycleStage: "cex_review" as LifecycleStage,
            marketStage: "cex" as MarketStage,
            isTokenized: true,
            tokenizationStatus: "Tokenized" as TokenizationStatus,
            launchpadStatus: "Closed" as LaunchpadStatus,
            dexStatus: "Live" as DexStatus,
            cexStatus: "In Review" as CexStatus,
            dexLaunchDate,
            cexListingDate,
            listingReadiness: 80,
          }
        : {
            lifecycleStage: "cex_listed" as LifecycleStage,
            marketStage: "cex" as MarketStage,
            isTokenized: true,
            tokenizationStatus: "Tokenized" as TokenizationStatus,
            launchpadStatus: "Closed" as LaunchpadStatus,
            dexStatus: "Live" as DexStatus,
            cexStatus: "Listed" as CexStatus,
            dexLaunchDate,
            cexListingDate,
            listingReadiness: 100,
          }),
  };
}

export const offerings: Offering[] = offeringsBase.map((o, idx) => {
  const network = networkForRegion(String((o as any).region));
  const seed = idx + o.id.length;
  const tokenSupply = o.targetRaiseUsd; // Mock: 1 token = $1.

  const tokenPrefix = o.type.replaceAll(" ", "").slice(0, 6).toUpperCase();
  const tokenSymbol = `RWA-${tokenPrefix}-${seed % 99}`;

  const profile = stageProfileForOffering(o as any);
  const allocations = allocForType(o.type, seed);

  const vestingNotes =
    profile.lifecycleStage === "tokenization_in_progress"
      ? "Initial investor allocations are locked until token mint finalization. Vesting begins after DEX trading is enabled (mock)."
      : profile.lifecycleStage === "dex_live"
        ? "Post-DEX enablement, investor allocations vest linearly with a short cliff. Market liquidity is supported via dedicated liquidity allocation (mock)."
        : profile.lifecycleStage === "cex_review"
          ? "DEX trading continues while CEX review runs. Any CEX eligibility steps are reflected in disclosure + liquidity provisioning (mock)."
          : "DEX liquidity and CEX listing are coordinated. Remaining vesting/lockups end after CEX migration milestones (mock).";

  const marketMakingNotes =
    profile.dexStatus === "Live"
      ? "A market maker is expected to provide quotes and liquidity within predefined spread bands (mock)."
      : "DEX liquidity will be enabled via staged market making after token settlement and smart contract approval (mock).";

  return {
    ...(o as Offering),
    blockchainNetwork: network,
    tokenSymbol,
    tokenSupply,
    tokenStandard: "ERC-20",
    ...profile,
    ...allocations,
    vestingNotes,
    marketMakingNotes,
  };
});

export const offeringBySlug = (slug: string) =>
  offerings.find((o) => o.slug === slug);
 

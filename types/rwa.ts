 export type AssetType =
   | "Real Estate"
   | "Sukuk"
   | "Private Credit"
   | "Fund"
   | "Infrastructure";
 
 export type RiskLevel = "Low" | "Medium" | "High";
 
 export type OfferingStatus = "Active" | "Upcoming" | "Completed";
 
// Issuer-side issuance + market journey lifecycle (issuer operations perspective)
export type LifecycleStage =
  | "draft"
  | "under_review"
  | "compliance_approved"
  | "tokenization_in_progress"
  | "tokenized"
  | "ready_for_launchpad"
  | "launchpad_live"
  | "dex_live"
  | "cex_review"
  | "cex_listed"
  | "closed";

// Where the token is in the market-access timeline (trading perspective)
export type MarketStage =
  | "private_preparation"
  | "tokenization"
  | "launchpad"
  | "dex"
  | "cex";

export type TokenizationStatus =
  | "Not Started"
  | "In Progress"
  | "Approved"
  | "Tokenized";

export type LaunchpadStatus = "Not Started" | "Ready" | "Live" | "Closed";

export type DexStatus = "Not Started" | "In Setup" | "Live";

export type CexStatus =
  | "Not Started"
  | "In Review"
  | "Eligible"
  | "Listed"
  | "Closed";

 export type PayoutFrequency = "Monthly" | "Quarterly" | "Semi-Annual" | "Annual";
 
 export type PaymentMethod = "Cash Wallet" | "Stablecoin Wallet";
 
 export interface OfferingDocument {
   id: string;
   title: string;
   type: "PDF" | "Link";
   description: string;
   lastUpdated: string; // ISO
   size?: string;
   href: string;
 }
 
 export interface OfferingUpdate {
   id: string;
   title: string;
   date: string; // ISO
   body: string;
   tag?: "Disclosure" | "Operations" | "Construction" | "Distribution" | "General";
 }
 
 export interface TimelineMilestone {
   id: string;
   title: string;
   date: string; // ISO
   status: "Done" | "In Progress" | "Planned";
   description?: string;
 }
 
 export interface OfferingFinancials {
   payoutFrequency: PayoutFrequency;
   subscriptionFeeBps: number; // e.g. 100 = 1.00%
   projectedRoiAnnualPct: number;
   allocation: Array<{
     label: string;
     valuePct: number;
   }>;
   returnProjection: Array<{
     month: number;
     projectedValue: number;
   }>;
   fees: Array<{
     label: string;
     valuePct: number;
   }>;
 }
 
 export interface IssuerProfile {
   id: string;
   name: string;
   jurisdiction: string;
   aumUsd: number;
   yearsOperating: number;
   rating?: "A" | "BBB" | "BB";
   website?: string;
 }
 
 export interface Offering {
   id: string;
   slug: string;
   title: string;
   subtitle: string;
   type: AssetType;
   location: string;
   region: "GCC" | "MENA" | "EU" | "US" | "APAC";
   image: string;
   targetRaiseUsd: number;
   raisedAmountUsd: number;
   projectedRoiAnnualPct: number;
   durationMonths: number;
   minInvestmentUsd: number;
   riskLevel: RiskLevel;
   status: OfferingStatus;
   isShariahCompliant: boolean;
   launchDate: string; // ISO
   closeDate: string; // ISO

  // Tokenization + exchange lifecycle (primary issuance -> DEX -> CEX)
  tokenSymbol: string;
  tokenSupply: number;
  blockchainNetwork: string;
  tokenStandard?: string;

  lifecycleStage: LifecycleStage;
  marketStage: MarketStage;

  isTokenized: boolean;
  tokenizationStatus: TokenizationStatus;
  launchpadStatus: LaunchpadStatus;
  dexStatus: DexStatus;
  cexStatus: CexStatus;

  dexLaunchDate?: string; // ISO
  cexListingDate?: string; // ISO
  listingReadiness: number; // 0-100 (for CEX readiness)

  liquidityAllocationPercent: number; // 0-100
  treasuryAllocationPercent: number; // 0-100
  investorAllocationPercent: number; // 0-100
  vestingNotes: string;
  marketMakingNotes: string;

   description: string;
   highlights: string[];
   useOfProceeds: string[];
   issuer: IssuerProfile;
   documents: OfferingDocument[];
   timeline: TimelineMilestone[];
   updates: OfferingUpdate[];
   financials: OfferingFinancials;
 }
 
 export interface PortfolioHolding {
   id: string;
   offeringId: string;
   assetName: string;
   type: AssetType;
   investedUsd: number;
   currentValueUsd: number;
   roiPct: number;
   status: "Accruing" | "Distributing" | "Exited";
   nextPayoutDate: string; // ISO
 }
 
 export interface Transaction {
   id: string;
   date: string; // ISO
   type: "Subscription" | "Payout" | "Fee" | "Redemption";
   asset: string;
   amountUsd: number;
   status: "Settled" | "Pending" | "Failed";
 }
 
 export interface InvestorActivity {
   id: string;
   date: string; // ISO
   title: string;
   description: string;
   severity?: "Info" | "Success" | "Warning";
 }
 
 export type KycOverallStatus =
   | "Not Started"
   | "In Review"
   | "Approved"
   | "Rejected";
 
 export interface KycStepState {
   stepId:
     | "personal"
     | "id-document"
     | "selfie"
     | "address"
     | "risk"
     | "review";
   title: string;
   status: "Not Started" | "In Progress" | "Submitted" | "Needs Attention";
 }
 
 export interface IssuerProject {
   id: string;
   name: string;
   type: AssetType;
   status: "Draft" | "In Review" | "Active" | "Closed";
   targetRaiseUsd: number;
   raisedUsd: number;
   investors: number;
   launchDate: string; // ISO

  // Mirror offering lifecycle fields so the issuer can manage the journey.
  tokenSymbol: string;
  tokenSupply: number;
  blockchainNetwork: string;
  tokenStandard?: string;

  lifecycleStage: LifecycleStage;
  marketStage: MarketStage;

  isTokenized: boolean;
  tokenizationStatus: TokenizationStatus;
  launchpadStatus: LaunchpadStatus;
  dexStatus: DexStatus;
  cexStatus: CexStatus;

  dexLaunchDate?: string; // ISO
  cexListingDate?: string; // ISO
  listingReadiness: number; // 0-100 (for CEX readiness)

  liquidityAllocationPercent: number; // 0-100
  treasuryAllocationPercent: number; // 0-100
  investorAllocationPercent: number; // 0-100
  vestingNotes: string;
  marketMakingNotes: string;
 }
 

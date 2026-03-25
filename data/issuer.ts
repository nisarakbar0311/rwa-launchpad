import type {
  CexStatus,
  DexStatus,
  LaunchpadStatus,
  LifecycleStage,
  MarketStage,
  TokenizationStatus,
  IssuerProject,
} from "@/types/rwa";

const issuerProjectsBase = [
  {
    id: "prj_1",
    name: "Dubai Marina Income Suite",
    type: "Real Estate",
    status: "In Review" as const,
    targetRaiseUsd: 8_500_000,
    raisedUsd: 0,
    investors: 210,
    launchDate: "2026-03-01T00:00:00.000Z",
  },
  {
    id: "prj_2",
    name: "Riyadh Infrastructure Sukuk",
    type: "Sukuk",
    status: "Active" as const,
    targetRaiseUsd: 15_000_000,
    raisedUsd: 1_050_000,
    investors: 640,
    launchDate: "2026-02-20T00:00:00.000Z",
  },
  {
    id: "prj_3",
    name: "Paris Urban Renewal Fund",
    type: "Fund",
    status: "Active" as const,
    targetRaiseUsd: 18_000_000,
    raisedUsd: 6_750_000,
    investors: 1_120,
    launchDate: "2026-03-05T00:00:00.000Z",
  },
  {
    id: "prj_4",
    name: "Doha Prime Office (Tranche A)",
    type: "Real Estate",
    status: "Active" as const,
    targetRaiseUsd: 6_500_000,
    raisedUsd: 4_980_000,
    investors: 936,
    launchDate: "2026-03-10T00:00:00.000Z",
  },
  {
    id: "prj_5",
    name: "Oasis Solar Renewable Notes",
    type: "Infrastructure",
    status: "Active" as const,
    targetRaiseUsd: 9_750_000,
    raisedUsd: 9_420_000,
    investors: 1_260,
    launchDate: "2026-01-28T00:00:00.000Z",
  },
  {
    id: "prj_6",
    name: "Atlas Logistics Warehouse (Series B)",
    type: "Private Credit",
    status: "Closed" as const,
    targetRaiseUsd: 7_250_000,
    raisedUsd: 7_250_000,
    investors: 812,
    launchDate: "2025-12-18T00:00:00.000Z",
  },
];

function addDaysIso(iso: string, days: number) {
  const d = new Date(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString();
}

function networkForType(type: string) {
  switch (type) {
    case "Private Credit":
      return "Polygon";
    case "Fund":
      return "Arbitrum";
    case "Infrastructure":
      return "Base";
    case "Real Estate":
    case "Sukuk":
    default:
      return "Ethereum";
  }
}

function tokenSymbolForProject(p: (typeof issuerProjectsBase)[number], idx: number) {
  const typePrefix = p.type.replaceAll(" ", "").slice(0, 5).toUpperCase();
  return `RWA-${typePrefix}-${idx + 1}`;
}

function stageForIssuerProject(p: (typeof issuerProjectsBase)[number], idx: number) {
  const dexLaunchDate = addDaysIso(p.launchDate, 55);
  const cexListingDate = addDaysIso(p.launchDate, 150);

  switch (p.id) {
    case "prj_1":
      return {
        lifecycleStage: "under_review" as LifecycleStage,
        marketStage: "private_preparation" as MarketStage,
        isTokenized: false,
        tokenizationStatus: "Not Started" as TokenizationStatus,
        launchpadStatus: "Not Started" as LaunchpadStatus,
        dexStatus: "Not Started" as DexStatus,
        cexStatus: "Not Started" as CexStatus,
        dexLaunchDate,
        cexListingDate: undefined,
        listingReadiness: 0,
        vestingNotes:
          "No token minting yet. Investor allocations will be locked after token creation (mock).",
        marketMakingNotes:
          "Market-making configuration will be set after tokenization approval and smart-contract deployment (mock).",
      };
    case "prj_2":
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
        listingReadiness: 10,
        vestingNotes:
          "Token mint finalization is pending. Vesting begins after DEX enablement (mock).",
        marketMakingNotes:
          "Liquidity strategy is being prepared. Market maker will deploy liquidity after DEX activation (mock).",
      };
    case "prj_3":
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
        listingReadiness: 20,
        vestingNotes:
          "Tokenization completed. Investor allocations vest after token settlement and DEX enablement (mock).",
        marketMakingNotes:
          "DEX liquidity will be enabled using staged liquidity provisioning and market maker quotes (mock).",
      };
    case "prj_4":
      return {
        lifecycleStage: "dex_live" as LifecycleStage,
        marketStage: "dex" as MarketStage,
        isTokenized: true,
        tokenizationStatus: "Tokenized" as TokenizationStatus,
        launchpadStatus: "Closed" as LaunchpadStatus,
        dexStatus: "Live" as DexStatus,
        cexStatus: "In Review" as CexStatus,
        dexLaunchDate,
        cexListingDate,
        listingReadiness: 75,
        vestingNotes:
          "Tokens are tradable on DEX. A partial vesting schedule applies to investor allocation (mock).",
        marketMakingNotes:
          "Market maker is quoting within defined spread bands and maintaining liquidity depth (mock).",
      };
    case "prj_5":
      return {
        lifecycleStage: "cex_review" as LifecycleStage,
        marketStage: "cex" as MarketStage,
        isTokenized: true,
        tokenizationStatus: "Tokenized" as TokenizationStatus,
        launchpadStatus: "Closed" as LaunchpadStatus,
        dexStatus: "Live" as DexStatus,
        cexStatus: "Eligible" as CexStatus,
        dexLaunchDate,
        cexListingDate,
        listingReadiness: 80,
        vestingNotes:
          "DEX trading continues while CEX review runs. Listing eligibility is supported by liquidity + disclosures (mock).",
        marketMakingNotes:
          "Market-making will be extended across the DEX-to-CEX transition window (mock).",
      };
    case "prj_6":
    default:
      return {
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
        vestingNotes:
          "CEX listing completed. Remaining vesting ends after migration checkpoints (mock).",
        marketMakingNotes:
          "Post-listing market making with higher liquidity targets and tighter quote bands (mock).",
      };
  }
}

function allocForType(type: string, seed: number) {
  const treasuryAllocationPercent = type === "Sukuk" ? 47 : 45;
  const liquidityAllocationPercent =
    type === "Real Estate" ? 33 : type === "Infrastructure" ? 30 : 28 + (seed % 2);
  const investorAllocationPercent =
    100 - treasuryAllocationPercent - liquidityAllocationPercent;

  return {
    liquidityAllocationPercent,
    treasuryAllocationPercent,
    investorAllocationPercent,
  };
}

export const issuerProjects: IssuerProject[] = issuerProjectsBase.map((p, idx) => {
  const network = networkForType(p.type);
  const tokenSupply = p.targetRaiseUsd;
  const tokenSymbol = tokenSymbolForProject(p, idx);
  const profile = stageForIssuerProject(p, idx);
  const allocations = allocForType(p.type, idx);

  return {
    ...(p as any),
    tokenSymbol,
    tokenSupply,
    blockchainNetwork: network,
    tokenStandard: "ERC-20",
    ...profile,
    ...allocations,
  };
});
 

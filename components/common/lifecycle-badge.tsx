import * as React from "react";
import { Badge } from "@/components/ui/badge";
import type { CexStatus, DexStatus, LifecycleStage, MarketStage } from "@/types/rwa";
import { cn } from "@/lib/utils";

type Tone = "muted" | "indigo" | "blue" | "emerald" | "amber" | "gold";

function toneToClasses(tone: Tone) {
  switch (tone) {
    case "muted":
      return "bg-secondary text-foreground border-border/70";
    case "indigo":
      return "bg-primary/10 text-primary border-primary/25";
    case "blue":
      return "bg-[hsl(var(--royal))]/10 text-[hsl(var(--royal))] border-[hsl(var(--royal))]/30";
    case "emerald":
      return "bg-emerald-600/10 text-emerald-700 border-emerald-600/25";
    case "amber":
      return "bg-amber-500/15 text-amber-700 border-amber-500/25";
    case "gold":
      return "bg-[hsl(var(--gold))]/15 text-[hsl(var(--gold))] border-[hsl(var(--gold))]/30";
  }
}

function lifecycleLabel(stage: LifecycleStage) {
  switch (stage) {
    case "draft":
      return "Draft";
    case "under_review":
      return "Under Review";
    case "compliance_approved":
      return "Compliance Approved";
    case "tokenization_in_progress":
      return "Tokenization In Progress";
    case "tokenized":
      return "Tokenized";
    case "ready_for_launchpad":
      return "Ready for Launchpad";
    case "launchpad_live":
      return "Launchpad Live";
    case "dex_live":
      return "DEX Live";
    case "cex_review":
      return "CEX Review";
    case "cex_listed":
      return "CEX Listed";
    case "closed":
      return "Closed";
  }
}

function lifecycleTone(stage: LifecycleStage): Tone {
  switch (stage) {
    case "draft":
    case "under_review":
    case "compliance_approved":
      return "muted";
    case "tokenization_in_progress":
    case "tokenized":
    case "ready_for_launchpad":
      return "indigo";
    case "launchpad_live":
      return "blue";
    case "dex_live":
      return "emerald";
    case "cex_review":
      return "amber";
    case "cex_listed":
    case "closed":
      return "gold";
  }
}

export function LifecycleStageBadge({ stage, className }: { stage: LifecycleStage; className?: string }) {
  return (
    <Badge
      variant="secondary"
      className={cn("rounded-xl", toneToClasses(lifecycleTone(stage)), className)}
    >
      {lifecycleLabel(stage)}
    </Badge>
  );
}

function marketLabel(stage: MarketStage) {
  switch (stage) {
    case "private_preparation":
      return "Private Preparation";
    case "tokenization":
      return "Tokenization";
    case "launchpad":
      return "Launchpad";
    case "dex":
      return "DEX";
    case "cex":
      return "CEX";
  }
}

function marketTone(stage: MarketStage): Tone {
  switch (stage) {
    case "private_preparation":
      return "muted";
    case "tokenization":
      return "indigo";
    case "launchpad":
      return "blue";
    case "dex":
      return "emerald";
    case "cex":
      return "gold";
  }
}

export function MarketStageBadge({ stage, className }: { stage: MarketStage; className?: string }) {
  return (
    <Badge
      variant="secondary"
      className={cn("rounded-xl", toneToClasses(marketTone(stage)), className)}
    >
      {marketLabel(stage)}
    </Badge>
  );
}

export function VenueStatusBadges({
  tokenizationStatus,
  launchpadStatus,
  dexStatus,
  cexStatus,
  className,
}: {
  tokenizationStatus: string;
  launchpadStatus: string;
  dexStatus: DexStatus;
  cexStatus: CexStatus;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {tokenizationStatus === "Tokenized" ? (
        <Badge
          variant="secondary"
          className="rounded-xl bg-primary/10 text-primary border-primary/25"
        >
          Tokenized
        </Badge>
      ) : null}
      {launchpadStatus === "Live" ? (
        <Badge
          variant="secondary"
          className="rounded-xl bg-[hsl(var(--royal))]/10 text-[hsl(var(--royal))] border-[hsl(var(--royal))]/30"
        >
          Primary Launch Active
        </Badge>
      ) : null}
      {dexStatus === "Live" ? (
        <Badge
          variant="secondary"
          className="rounded-xl bg-emerald-600/10 text-emerald-700 border-emerald-600/25"
        >
          Trading Live on DEX
        </Badge>
      ) : null}
      {cexStatus === "In Review" ? (
        <Badge
          variant="secondary"
          className="rounded-xl bg-amber-500/15 text-amber-700 border-amber-500/25"
        >
          CEX Review
        </Badge>
      ) : null}
      {cexStatus === "Listed" ? (
        <Badge
          variant="secondary"
          className="rounded-xl bg-[hsl(var(--gold))]/15 text-[hsl(var(--gold))] border-[hsl(var(--gold))]/30"
        >
          Now Listed on CEX
        </Badge>
      ) : null}
    </div>
  );
}


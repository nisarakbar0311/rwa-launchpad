import * as React from "react";
import {
  CheckCircle2,
  Dot,
  FileText,
  Rocket,
  ShieldCheck,
  Activity,
  Building2,
} from "lucide-react";
import type { LifecycleStage } from "@/types/rwa";
import type { MarketStage } from "@/types/rwa";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";

type StepKey = "submission" | "review" | "tokenization" | "launchpad" | "dex" | "cex";

const steps: Array<{
  key: StepKey;
  title: string;
  description: string;
  icon: React.ReactNode;
}> = [
  {
    key: "submission",
    title: "Submitted",
    description: "Asset submission and initial documentation intake.",
    icon: <FileText className="size-4" />,
  },
  {
    key: "review",
    title: "Approved",
    description: "Due diligence, legal/compliance checks, and approvals.",
    icon: <ShieldCheck className="size-4" />,
  },
  {
    key: "tokenization",
    title: "Tokenized",
    description: "Token creation and tokenization approval setup.",
    icon: <Rocket className="size-4" />,
  },
  {
    key: "launchpad",
    title: "Launchpad Live",
    description: "Primary offering and fundraising workflow.",
    icon: <Building2 className="size-4" />,
  },
  {
    key: "dex",
    title: "DEX Live",
    description: "First trading venue (secondary liquidity begins on DEX).",
    icon: <Activity className="size-4" />,
  },
  {
    key: "cex",
    title: "CEX Listed",
    description: "Later exchange listing after readiness and approvals.",
    icon: <CheckCircle2 className="size-4" />,
  },
];

function lifecycleRank(stage: LifecycleStage) {
  // Ordered progression from issuer submission to exchange listing.
  const order: LifecycleStage[] = [
    "draft",
    "under_review",
    "compliance_approved",
    "tokenization_in_progress",
    "tokenized",
    "ready_for_launchpad",
    "launchpad_live",
    "dex_live",
    "cex_review",
    "cex_listed",
    "closed",
  ];
  return Math.max(0, order.indexOf(stage));
}

function stepDoneThresholds() {
  // Rank thresholds where each step becomes "done".
  // submission done when we move beyond under_review.
  // review done when tokenization starts.
  // tokenization done when ready_for_launchpad.
  // launchpad done when DEX starts being live.
  // dex done when CEX review begins.
  // cex done when CEX listing is completed.
  return {
    submission: 1,
    review: 3,
    tokenization: 5,
    launchpad: 7,
    dex: 8,
    cex: 9,
  } as const;
}

function currentStepIndex(stage: LifecycleStage) {
  // Determine which step is currently "active" using the business lifecycle rank.
  const r = lifecycleRank(stage);
  const thresholds = stepDoneThresholds();

  if (r < thresholds.submission) return 0;
  if (r < thresholds.review) return 1;
  if (r < thresholds.tokenization) return 2;
  if (r < thresholds.launchpad) return 3;
  if (r < thresholds.dex) return 4;
  if (r < thresholds.cex) return 5;
  return 5;
}

function stepVisuals(stepKey: StepKey, state: "done" | "current" | "upcoming") {
  const base =
    "grid size-9 place-items-center rounded-2xl border bg-card ring-1 ring-border/60";

  if (state === "done") return `${base} border-emerald-600/30 bg-emerald-600/10 text-emerald-700`;
  if (stepKey === "submission" || stepKey === "review") {
    return `${base} border-border bg-secondary/30 text-foreground`;
  }
  if (stepKey === "tokenization") return `${base} border-primary/25 bg-primary/5 text-primary`;
  if (stepKey === "launchpad")
    return `${base} border-[hsl(var(--royal))]/30 bg-[hsl(var(--royal))]/10 text-[hsl(var(--royal))]`;
  if (stepKey === "dex") return `${base} border-emerald-600/25 bg-emerald-600/10 text-emerald-700`;
  if (stepKey === "cex") return `${base} border-amber-500/25 bg-amber-500/10 text-amber-700`;
  return base;
}

export function AssetLifecycleStepper({
  lifecycleStage,
  marketStage,
  dexLaunchDate,
  cexListingDate,
  className,
}: {
  lifecycleStage: LifecycleStage;
  marketStage?: MarketStage;
  dexLaunchDate?: string;
  cexListingDate?: string;
  className?: string;
}) {
  const r = lifecycleRank(lifecycleStage);
  const thresholds = stepDoneThresholds();
  const activeIdx = currentStepIndex(lifecycleStage);

  return (
    <div className={cn("space-y-4", className)}>
      {steps.map((s, idx) => {
        const doneThreshold =
          s.key === "submission"
            ? thresholds.submission
            : s.key === "review"
              ? thresholds.review
              : s.key === "tokenization"
                ? thresholds.tokenization
                : s.key === "launchpad"
                  ? thresholds.launchpad
                  : s.key === "dex"
                    ? thresholds.dex
                    : thresholds.cex;

        const isDone = r >= doneThreshold && idx !== activeIdx;
        const isCurrent = idx === activeIdx;
        const state: "done" | "current" | "upcoming" = isDone
          ? "done"
          : isCurrent
            ? "current"
            : "upcoming";

        const dateLine =
          s.key === "dex" && dexLaunchDate
            ? `DEX enabled: ${formatDate(dexLaunchDate)}`
            : s.key === "cex" && cexListingDate
              ? `CEX listing: ${formatDate(cexListingDate)}`
              : s.key === "launchpad"
                ? "Primary issuance window"
                : undefined;

        return (
          <div key={s.key} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div className={stepVisuals(s.key, state)}>
                {state === "done" ? (
                  <CheckCircle2 className="size-4" />
                ) : state === "current" ? (
                  s.icon
                ) : (
                  <Dot className="size-5" />
                )}
              </div>
              {idx !== steps.length - 1 ? (
                <div className="mt-2 h-10 w-px bg-border/70" />
              ) : null}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className={cn("text-sm font-semibold", state === "upcoming" && "text-muted-foreground")}>
                  {s.title}
                </div>
                {state !== "upcoming" ? (
                  <div className="text-xs font-medium text-muted-foreground">
                    {state === "done" ? "Completed" : "In progress"}
                  </div>
                ) : null}
              </div>
              <div className={cn("mt-1 text-xs text-muted-foreground")}>{s.description}</div>
              {dateLine ? <div className="mt-1 text-xs text-muted-foreground">{dateLine}</div> : null}
              {marketStage && idx === activeIdx ? (
                <div className="mt-1 text-xs text-muted-foreground">
                  Market stage: <span className="font-medium text-foreground">{marketStage}</span>
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}


 import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  MoreHorizontal,
  ShieldCheck,
  Users,
} from "lucide-react";
 import { issuerProjects } from "@/data/issuer";
 import { formatDate, formatUsd } from "@/lib/format";
import {
  LifecycleStageBadge,
  MarketStageBadge,
  VenueStatusBadges,
} from "@/components/common/lifecycle-badge";
import { StatusPill } from "@/components/common/status-pill";
 import { StatCard } from "@/components/common/stat-card";
 import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
 import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
 import { Progress } from "@/components/ui/progress";
 import { Separator } from "@/components/ui/separator";
 import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
 } from "@/components/ui/table";
 
 export default function IssuerDashboardPage() {
   const totalRaised = issuerProjects.reduce((s, p) => s + p.raisedUsd, 0);
   const totalInvestors = issuerProjects.reduce((s, p) => s + p.investors, 0);
  const underReview = issuerProjects.filter(
    (p) => p.lifecycleStage === "under_review" || p.lifecycleStage === "compliance_approved",
  ).length;
  const inTokenization = issuerProjects.filter(
    (p) => p.lifecycleStage === "tokenization_in_progress",
  ).length;
  const liveOnLaunchpad = issuerProjects.filter(
    (p) => p.launchpadStatus === "Live" || p.lifecycleStage === "ready_for_launchpad",
  ).length;
  const liveOnDex = issuerProjects.filter((p) => p.dexStatus === "Live").length;
  const inCexReview = issuerProjects.filter(
    (p) => p.cexStatus === "In Review" || p.cexStatus === "Eligible",
  ).length;
  const cexListed = issuerProjects.filter((p) => p.cexStatus === "Listed").length;
  const pipelineTarget = issuerProjects.reduce((s, p) => s + p.targetRaiseUsd, 0);
  const pipelinePct = pipelineTarget ? Math.round((totalRaised / pipelineTarget) * 100) : 0;
 
   return (
     <div className="space-y-8">
       <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
         <div>
           <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
             Issuer dashboard
           </div>
           <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
             Sponsor overview
           </h1>
           <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
             Track fundraising, investors, and approvals across your active offerings.
           </p>
         </div>
         <Button asChild className="rounded-2xl">
           <Link href="/issuer/submit">
             Submit a new asset <ArrowRight className="ml-2 size-4" />
           </Link>
         </Button>
       </div>
 
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Under Review" value={underReview} icon={<Clock className="size-5" />} />
        <StatCard
          label="In Tokenization"
          value={inTokenization}
          icon={<FileText className="size-5" />}
        />
        <StatCard
          label="Live on Launchpad"
          value={liveOnLaunchpad}
          icon={<ArrowRight className="size-5" />}
        />
        <StatCard
          label="Live on DEX"
          value={liveOnDex}
          icon={<CheckCircle2 className="size-5" />}
        />
        <StatCard
          label="In CEX Review"
          value={inCexReview}
          icon={<ShieldCheck className="size-5" />}
        />
        <StatCard
          label="CEX Listed"
          value={cexListed}
          icon={<Users className="size-5" />}
        />
      </div>
 
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold">Asset lifecycle pipeline</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Track issuance and market-access milestones from tokenization to DEX and
                  eventual CEX listing readiness.
                </div>
              </div>
              <StatusPill tone={pipelinePct >= 70 ? "success" : "info"}>
                {pipelinePct}% funded
              </StatusPill>
            </div>
            <Separator className="my-4" />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">Under review</div>
                <div className="mt-2 text-sm font-semibold">{underReview}</div>
              </div>
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">In tokenization</div>
                <div className="mt-2 text-sm font-semibold">{inTokenization}</div>
              </div>
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">Launchpad live</div>
                <div className="mt-2 text-sm font-semibold">{liveOnLaunchpad}</div>
              </div>
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">DEX live</div>
                <div className="mt-2 text-sm font-semibold">{liveOnDex}</div>
              </div>
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">CEX review</div>
                <div className="mt-2 text-sm font-semibold">{inCexReview}</div>
              </div>
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">CEX listed</div>
                <div className="mt-2 text-sm font-semibold">{cexListed}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="text-sm font-semibold">Approvals queue</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Items requiring sponsor action.
            </div>
            <Separator className="my-4" />
            <div className="space-y-3 text-sm">
              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Upload trustee letter</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Required for sukuk data room completeness.
                    </div>
                  </div>
                  <StatusPill tone="warning">Due</StatusPill>
                </div>
              </div>
              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Confirm payout schedule</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Validate distribution dates for next quarter.
                    </div>
                  </div>
                  <StatusPill tone="info">Review</StatusPill>
                </div>
              </div>
              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Publish investor update</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Share latest disclosure notes in the updates tab.
                    </div>
                  </div>
                  <StatusPill tone="neutral">Optional</StatusPill>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

       <Card className="rounded-3xl shadow-sm">
         <CardContent className="p-6">
           <div className="text-sm font-semibold">Projects</div>
           <div className="mt-1 text-sm text-muted-foreground">
             Primary issuance status and fundraising progress.
           </div>
           <Separator className="my-4" />
 
           <div className="overflow-auto">
             <Table>
               <TableHeader>
                 <TableRow>
                   <TableHead>Project</TableHead>
                  <TableHead>Token</TableHead>
                  <TableHead>Lifecycle Stage</TableHead>
                  <TableHead>Market Stage</TableHead>
                   <TableHead className="text-right">Target</TableHead>
                   <TableHead className="text-right">Raised</TableHead>
                   <TableHead>Progress</TableHead>
                   <TableHead className="text-right">Investors</TableHead>
                   <TableHead>Launch</TableHead>
                  <TableHead className="w-[56px]" />
                 </TableRow>
               </TableHeader>
               <TableBody>
                 {issuerProjects.map((p) => {
                   const pct = p.targetRaiseUsd
                     ? Math.round((p.raisedUsd / p.targetRaiseUsd) * 100)
                     : 0;
                   return (
                    <TableRow key={p.id} className="hover:bg-secondary/30">
                      <TableCell className="min-w-[260px]">
                        <div className="font-medium">{p.name}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Offering ID: {p.id}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{p.tokenSymbol}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {p.blockchainNetwork}
                        </div>
                      </TableCell>
                      <TableCell>
                        <LifecycleStageBadge stage={p.lifecycleStage} />
                        <div className="mt-2 flex flex-wrap gap-2">
                          {p.isTokenized ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-primary/25 bg-primary/10 text-primary"
                            >
                              Tokenized
                            </Badge>
                          ) : null}
                          {p.dexStatus === "Live" ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-emerald-600/25 bg-emerald-600/10 text-emerald-700"
                            >
                              DEX Live
                            </Badge>
                          ) : null}
                          {p.cexStatus === "In Review" || p.cexStatus === "Eligible" ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-amber-500/25 bg-amber-500/15 text-amber-700"
                            >
                              CEX Review
                            </Badge>
                          ) : null}
                          {p.cexStatus === "Listed" ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-[hsl(var(--gold))]/30 bg-[hsl(var(--gold))]/15 text-[hsl(var(--gold))]"
                            >
                              CEX Listed
                            </Badge>
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell>
                        <MarketStageBadge stage={p.marketStage} />
                      </TableCell>
                       <TableCell className="text-right">
                         {formatUsd(p.targetRaiseUsd, { compact: true })}
                       </TableCell>
                       <TableCell className="text-right">
                         {formatUsd(p.raisedUsd, { compact: true })}
                       </TableCell>
                       <TableCell className="min-w-[220px]">
                         <div className="flex items-center gap-3">
                           <Progress value={pct} className="h-2 rounded-full" />
                           <div className="text-xs text-muted-foreground">{pct}%</div>
                         </div>
                       </TableCell>
                       <TableCell className="text-right">
                         {p.investors.toLocaleString()}
                       </TableCell>
                       <TableCell>{formatDate(p.launchDate)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-2xl">
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-52">
                            <DropdownMenuItem asChild>
                              <Link href={`/issuer/assets?project=${p.id}`}>
                                <FileText className="mr-2 size-4" />
                                View tokenization details
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/issuer/assets?project=${p.id}`}>
                                <ArrowRight className="mr-2 size-4" />
                                View launch setup
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/issuer/assets?project=${p.id}`}>
                                <CheckCircle2 className="mr-2 size-4" />
                                View DEX market
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <Link href={`/issuer/assets?project=${p.id}`}>
                                <ShieldCheck className="mr-2 size-4" />
                                View CEX readiness
                              </Link>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                     </TableRow>
                   );
                 })}
               </TableBody>
             </Table>
           </div>
         </CardContent>
       </Card>
 
       <div className="grid gap-5 md:grid-cols-2">
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
             <div className="text-sm font-semibold">Recent activity</div>
             <div className="mt-1 text-sm text-muted-foreground">
              Operational events (audit-log style).
             </div>
             <Separator className="my-4" />
             <div className="space-y-3 text-sm">
               <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Document refresh published</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Updated valuation annex uploaded for Dubai Marina.
                    </div>
                  </div>
                  <StatusPill tone="success">
                    <CheckCircle2 className="mr-2 size-3.5" />
                    Completed
                  </StatusPill>
                </div>
               </div>
               <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Compliance review started</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Paris Urban Renewal submitted for review queue.
                    </div>
                  </div>
                  <StatusPill tone="warning">In review</StatusPill>
                </div>
               </div>
               <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Distribution batch prepared</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Riyadh Sukuk payout batch ready for settlement (mock).
                    </div>
                  </div>
                  <StatusPill tone="info">Scheduled</StatusPill>
                </div>
               </div>
             </div>
           </CardContent>
         </Card>
 
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
            <div className="text-sm font-semibold">Compliance & controls</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Controls status for audits and evidence packs (mock).
            </div>
            <Separator className="my-4" />
            <div className="space-y-3 text-sm">
              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Document completeness</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Data room minimum set for active offerings.
                    </div>
                  </div>
                  <StatusPill tone="success">Pass</StatusPill>
                </div>
              </div>
              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Shariah oversight evidence</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Annual review scheduled for sukuk and compliant assets.
                    </div>
                  </div>
                  <StatusPill tone="info">Scheduled</StatusPill>
                </div>
              </div>
              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">Investor disclosures</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Latest disclosures published to investor updates tab.
                    </div>
                  </div>
                  <StatusPill tone="warning">Review</StatusPill>
                </div>
              </div>
            </div>
           </CardContent>
         </Card>
       </div>
     </div>
   );
 }
 

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  MoreHorizontal,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { issuerProjects } from "@/data/issuer";
import { formatDate, formatUsd } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  LifecycleStageBadge,
  MarketStageBadge,
  VenueStatusBadges,
} from "@/components/common/lifecycle-badge";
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
 
 export default function IssuerAssetsPage() {
   return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Issuer
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            My assets
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Manage offerings, data rooms, and fundraising status with an
            enterprise-grade workflow.
          </p>
        </div>
        <Button asChild className="rounded-2xl">
          <Link href="/issuer/submit">
            <Upload className="mr-2 size-4" />
            Submit new asset
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="text-xs font-medium text-muted-foreground">
              Offerings
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight">
              {issuerProjects.length}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Across active and in-review projects.
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="text-xs font-medium text-muted-foreground">
              Total raised
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight">
              {formatUsd(
                issuerProjects.reduce((s, p) => s + p.raisedUsd, 0),
                { compact: true },
              )}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Primary issuance volume (mock).
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="text-xs font-medium text-muted-foreground">
              Investor count
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight">
              {issuerProjects
                .reduce((s, p) => s + p.investors, 0)
                .toLocaleString()}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Total investors across offerings.
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-3xl shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-sm font-semibold">Offerings table</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Progress, investors, and operational actions.
              </div>
            </div>
            <Button asChild variant="secondary" className="rounded-2xl">
              <Link href="/issuer/submit">
                Create offering <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>

          <Separator className="my-4" />

          <div className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset / Project</TableHead>
                  <TableHead>Token</TableHead>
                  <TableHead>Lifecycle Stage</TableHead>
                  <TableHead>Market Stage</TableHead>
                  <TableHead className="text-right">Target</TableHead>
                  <TableHead className="text-right">Raised</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead className="text-right">Investors</TableHead>
                  <TableHead>Launch</TableHead>
                  <TableHead className="w-[64px]" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {issuerProjects.map((p) => {
                  const pct = p.targetRaiseUsd
                    ? Math.round((p.raisedUsd / p.targetRaiseUsd) * 100)
                    : 0;
                  return (
                    <TableRow key={p.id} className="hover:bg-secondary/30">
                      <TableCell className="min-w-[280px]">
                        <div className="font-medium">{p.name}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Data room, documents, and disclosures
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{p.tokenSymbol}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {p.blockchainNetwork}
                        </div>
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
                          {p.cexStatus === "Listed" ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-[hsl(var(--gold))]/30 bg-[hsl(var(--gold))]/15 text-[hsl(var(--gold))]"
                            >
                              CEX Listed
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
                        </div>
                      </TableCell>
                      <TableCell>
                        <LifecycleStageBadge stage={p.lifecycleStage} />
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
                      <TableCell className="min-w-[240px]">
                        <div className="flex items-center gap-3">
                          <Progress value={pct} className="h-2 rounded-full" />
                          <div className="text-xs text-muted-foreground">{pct}%</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        {p.investors.toLocaleString()}
                      </TableCell>
                      <TableCell className="min-w-[120px]">
                        {formatDate(p.launchDate)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="rounded-2xl"
                            >
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/issuer/submit?project=${p.id}&step=tokenization`}
                              >
                                <FileText className="mr-2 size-4" />
                                View tokenization details
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/issuer/submit?project=${p.id}&step=launchpad`}
                              >
                                <ArrowRight className="mr-2 size-4" />
                                View launch configuration
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/issuer/assets?project=${p.id}&view=dex`}
                              >
                                <CheckCircle2 className="mr-2 size-4" />
                                View DEX market
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/issuer/assets?project=${p.id}&view=cex`}
                              >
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
     </div>
   );
 }
 

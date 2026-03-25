import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Coins,
  MoreHorizontal,
  TrendingUp,
} from "lucide-react";
 import { portfolioHoldings, transactions } from "@/data/portfolio";
import { offerings } from "@/data/offerings";
 import { formatDate, formatUsd } from "@/lib/format";
 import { AllocationByTypeChart } from "@/components/charts/allocation-by-type";
 import { PortfolioPerformanceChart } from "@/components/charts/portfolio-performance";
import { StatusPill } from "@/components/common/status-pill";
 import { StatCard } from "@/components/common/stat-card";
 import { Badge } from "@/components/ui/badge";
 import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
 import { Separator } from "@/components/ui/separator";
 import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
 } from "@/components/ui/table";
 
 export default function PortfolioPage() {
   const invested = portfolioHoldings.reduce((s, h) => s + h.investedUsd, 0);
   const value = portfolioHoldings.reduce((s, h) => s + h.currentValueUsd, 0);
   const pnl = value - invested;
   const pnlPct = invested ? (pnl / invested) * 100 : 0;
   const yieldEarned = 1_245;
 
   const perf = [
     { label: "Oct", value: 71_200 },
     { label: "Nov", value: 72_050 },
     { label: "Dec", value: 73_480 },
     { label: "Jan", value: 74_210 },
     { label: "Feb", value: 75_980 },
     { label: "Mar", value: value },
   ];
 
   const byTypeMap = new Map<string, number>();
   portfolioHoldings.forEach((h) =>
     byTypeMap.set(h.type, (byTypeMap.get(h.type) ?? 0) + h.currentValueUsd),
   );
   const byType = Array.from(byTypeMap.entries()).map(([type, v]) => ({
     type,
     value: Math.round((v / value) * 100),
   }));
 
   return (
     <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Portfolio
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Overview & performance
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Track holdings, distributions, and allocation across real-world asset
            strategies.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="secondary" className="rounded-2xl">
            <Link href="/launchpad">Explore launches</Link>
          </Button>
        </div>
      </div>
 
       <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
         <StatCard label="Total portfolio value" value={formatUsd(value)} icon={<TrendingUp className="size-5" />} />
         <StatCard label="Invested capital" value={formatUsd(invested)} icon={<Coins className="size-5" />} />
         <StatCard
           label="Unrealized P/L"
           value={
             <span className={pnl >= 0 ? "text-emerald-600" : "text-destructive"}>
               {formatUsd(pnl)}
             </span>
           }
           hint={`${pnlPct.toFixed(2)}%`}
           icon={<ArrowUpRight className="size-5" />}
         />
         <StatCard label="Yield earned" value={formatUsd(yieldEarned)} icon={<Activity className="size-5" />} />
       </div>
 
      <div className="grid gap-6 lg:grid-cols-[1.55fr_0.85fr]">
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
             <div className="flex items-center justify-between gap-4">
               <div>
                 <div className="text-sm font-semibold">Portfolio performance</div>
                 <div className="mt-1 text-xs text-muted-foreground">
                  Net value trend (illustrative)
                 </div>
               </div>
               <Badge variant="secondary" className="rounded-xl">
                 Last 6 months
               </Badge>
             </div>
             <div className="mt-5">
               <PortfolioPerformanceChart data={perf} />
             </div>
            <Separator className="my-4" />
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">Invested</div>
                <div className="mt-2 text-sm font-semibold">{formatUsd(invested)}</div>
              </div>
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">Current value</div>
                <div className="mt-2 text-sm font-semibold">{formatUsd(value)}</div>
              </div>
              <div className="rounded-2xl border bg-secondary/30 p-4">
                <div className="text-xs text-muted-foreground">Unrealized P/L</div>
                <div className="mt-2 text-sm font-semibold">
                  <span className={pnl >= 0 ? "text-emerald-600" : "text-destructive"}>
                    {formatUsd(pnl)}
                  </span>
                </div>
              </div>
            </div>
           </CardContent>
         </Card>
 
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
             <div className="text-sm font-semibold">Allocation by asset type</div>
             <div className="mt-1 text-xs text-muted-foreground">
               Based on current value
             </div>
             <div className="mt-5">
               <AllocationByTypeChart data={byType} />
             </div>
             <div className="mt-4 grid gap-2 text-sm">
               {byType.map((t) => (
                 <div key={t.type} className="flex items-center justify-between">
                   <div className="text-muted-foreground">{t.type}</div>
                   <div className="font-semibold">{t.value}%</div>
                 </div>
               ))}
             </div>
           </CardContent>
         </Card>
       </div>
 
       <Card className="rounded-3xl shadow-sm">
         <CardContent className="p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-sm font-semibold">Holdings</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Current positions and upcoming distributions.
              </div>
            </div>
            <Badge variant="secondary" className="w-fit rounded-xl">
              {portfolioHoldings.length} positions
            </Badge>
          </div>
           <Separator className="my-4" />
 
           <div className="overflow-auto">
             <Table>
               <TableHeader>
                 <TableRow>
                   <TableHead>Asset</TableHead>
                   <TableHead>Type</TableHead>
                   <TableHead className="text-right">Invested</TableHead>
                   <TableHead className="text-right">Current value</TableHead>
                   <TableHead className="text-right">ROI</TableHead>
                   <TableHead>Status</TableHead>
                   <TableHead>Next payout</TableHead>
                  <TableHead className="w-[56px]" />
                 </TableRow>
               </TableHeader>
               <TableBody>
                {portfolioHoldings.map((h) => {
                  const offering = offerings.find((o) => o.id === h.offeringId);
                  return (
                    <TableRow key={h.id} className="hover:bg-secondary/30">
                    <TableCell className="min-w-[260px]">
                      <div className="font-medium">{h.assetName}</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Holding ID: {h.id}
                      </div>
                    </TableCell>
                     <TableCell>{h.type}</TableCell>
                     <TableCell className="text-right">{formatUsd(h.investedUsd)}</TableCell>
                     <TableCell className="text-right">{formatUsd(h.currentValueUsd)}</TableCell>
                     <TableCell className="text-right">
                       <span className={h.roiPct >= 0 ? "text-emerald-600" : "text-destructive"}>
                         {h.roiPct.toFixed(2)}%
                       </span>
                     </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusPill
                          tone={
                            h.status === "Distributing"
                              ? "success"
                              : h.status === "Accruing"
                                ? "info"
                                : "neutral"
                          }
                        >
                          {h.status}
                        </StatusPill>

                        {offering ? (
                          offering.cexStatus === "Listed" ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-[hsl(var(--gold))]/30 bg-[hsl(var(--gold))]/15 text-[hsl(var(--gold))]"
                            >
                              CEX Listed
                            </Badge>
                          ) : offering.cexStatus === "In Review" ||
                            offering.cexStatus === "Eligible" ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-amber-500/25 bg-amber-500/15 text-amber-700"
                            >
                              CEX Review
                            </Badge>
                          ) : offering.dexStatus === "Live" ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-emerald-600/25 bg-emerald-600/10 text-emerald-700"
                            >
                              DEX Trading
                            </Badge>
                          ) : offering.launchpadStatus === "Live" ? (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-[hsl(var(--royal))]/30 bg-[hsl(var(--royal))]/10 text-[hsl(var(--royal))]"
                            >
                              Primary Launch
                            </Badge>
                          ) : (
                            <Badge
                              variant="secondary"
                              className="rounded-xl border-primary/25 bg-primary/10 text-primary"
                            >
                              Tokenized
                            </Badge>
                          )
                        ) : null}
                      </div>
                    </TableCell>
                     <TableCell>{formatDate(h.nextPayoutDate)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-2xl">
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                          <DropdownMenuItem asChild>
                            <Link href="/launchpad">View asset</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>Download statement (mock)</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>Report issue (mock)</DropdownMenuItem>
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
 
       <Card className="rounded-3xl shadow-sm">
         <CardContent className="p-6">
           <div className="text-sm font-semibold">Recent activity</div>
           <div className="mt-1 text-sm text-muted-foreground">
             Subscriptions, payouts, and fee events.
           </div>
           <Separator className="my-4" />
           <div className="overflow-auto">
             <Table>
               <TableHeader>
                 <TableRow>
                   <TableHead>Date</TableHead>
                   <TableHead>Type</TableHead>
                   <TableHead>Asset</TableHead>
                   <TableHead className="text-right">Amount</TableHead>
                   <TableHead>Status</TableHead>
                 </TableRow>
               </TableHeader>
               <TableBody>
                 {transactions.map((t) => (
                  <TableRow key={t.id} className="hover:bg-secondary/30">
                     <TableCell>{formatDate(t.date)}</TableCell>
                     <TableCell>{t.type}</TableCell>
                     <TableCell className="font-medium">{t.asset}</TableCell>
                     <TableCell className="text-right">
                       <span className={t.amountUsd >= 0 ? "text-emerald-600" : "text-foreground"}>
                         {formatUsd(t.amountUsd)}
                       </span>
                     </TableCell>
                     <TableCell>
                      <StatusPill
                        tone={
                          t.status === "Settled"
                            ? "success"
                            : t.status === "Pending"
                              ? "warning"
                              : "danger"
                        }
                      >
                        {t.status}
                      </StatusPill>
                     </TableCell>
                   </TableRow>
                 ))}
               </TableBody>
             </Table>
           </div>
         </CardContent>
       </Card>
     </div>
   );
 }
 

import { AlertTriangle, Activity, CheckCircle2, Clock, FileSearch, Shield } from "lucide-react";
 import { offerings } from "@/data/offerings";
 import { transactions } from "@/data/portfolio";
 import { formatDate, formatUsd } from "@/lib/format";
 import { StatCard } from "@/components/common/stat-card";
 import { Badge } from "@/components/ui/badge";
 import { Card, CardContent } from "@/components/ui/card";
 import { Separator } from "@/components/ui/separator";
 import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
 } from "@/components/ui/table";
 
 export default function AdminOverviewPage() {
  const tokenizationQueue = offerings.filter(
    (o) => o.tokenizationStatus === "In Progress",
  ).length;
  const launchpadActivations = offerings.filter(
    (o) => o.launchpadStatus === "Live" || o.launchpadStatus === "Ready",
  ).length;
  const liveDexAssets = offerings.filter((o) => o.dexStatus === "Live").length;
  const cexReadinessReviews = offerings.filter(
    (o) => o.cexStatus === "In Review" || o.cexStatus === "Eligible",
  ).length;
  const cexListedAssets = offerings.filter((o) => o.cexStatus === "Listed").length;

  const complianceQueue = 17;
  const alerts = 2;
 
  const tokenizationItems = offerings
    .filter((o) => o.tokenizationStatus === "In Progress")
    .slice(0, 3);
  const liveDexItems = offerings.filter((o) => o.dexStatus === "Live").slice(0, 3);
  const cexReviewItems = offerings
    .filter((o) => o.cexStatus === "In Review" || o.cexStatus === "Eligible")
    .slice(0, 3);
  const cexListedItems = offerings
    .filter((o) => o.cexStatus === "Listed")
    .slice(0, 3);

   const recent = transactions.slice(0, 6);
 
   return (
     <div className="space-y-8">
       <div>
         <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
           Admin / operations
         </div>
         <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
           Platform overview
         </h1>
         <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
           Internal monitoring: compliance queue, issuer approvals, launches, and
           operational alerts.
         </p>
       </div>
 
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Tokenization queue"
          value={tokenizationQueue}
          icon={<FileSearch className="size-5" />}
        />
        <StatCard
          label="Launchpad activations"
          value={launchpadActivations}
          icon={<FileSearch className="size-5" />}
        />
        <StatCard
          label="Live DEX assets"
          value={liveDexAssets}
          icon={<Activity className="size-5" />}
        />
        <StatCard
          label="CEX readiness reviews"
          value={cexReadinessReviews}
          icon={<Shield className="size-5" />}
        />
        <StatCard
          label="CEX listed assets"
          value={cexListedAssets}
          icon={<CheckCircle2 className="size-5" />}
        />
        <StatCard
          label="Risk / alerts"
          value={
            <span className={alerts ? "text-destructive" : "text-emerald-600"}>
              {alerts}
            </span>
          }
          icon={<AlertTriangle className="size-5" />}
        />
      </div>
 
      <div className="grid gap-6 lg:grid-cols-3">
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
             <div className="text-sm font-semibold">Compliance queue</div>
             <div className="mt-1 text-sm text-muted-foreground">
               Investor onboarding and reviews (mock).
             </div>
             <Separator className="my-4" />
             <div className="space-y-3 text-sm">
               {[
                 {
                   name: "Investor #10421",
                   state: "Address verification",
                   status: "In Review",
                 },
                 { name: "Investor #22018", state: "Suitability", status: "Needs Info" },
                 { name: "Investor #9320", state: "ID verification", status: "In Review" },
               ].map((i) => (
                 <div key={i.name} className="rounded-2xl border bg-card p-4">
                   <div className="flex items-start justify-between gap-3">
                     <div>
                       <div className="font-medium">{i.name}</div>
                       <div className="mt-1 text-xs text-muted-foreground">{i.state}</div>
                     </div>
                     <Badge variant="secondary" className="rounded-xl">
                       {i.status}
                     </Badge>
                   </div>
                 </div>
               ))}
             </div>
           </CardContent>
         </Card>
 
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
            <div className="text-sm font-semibold">Tokenization queue</div>
             <div className="mt-1 text-sm text-muted-foreground">
              Assets waiting for smart-contract readiness and token creation approvals.
             </div>
             <Separator className="my-4" />
             <div className="space-y-3 text-sm">
              {tokenizationItems.length ? (
                tokenizationItems.map((p) => (
                  <div key={p.id} className="rounded-2xl border bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-medium">{p.title}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {p.issuer.name}
                        </div>
                      </div>
                      <Badge className="rounded-xl bg-primary text-primary-foreground hover:bg-primary">
                        In Tokenization
                      </Badge>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-sm text-muted-foreground">
                  No tokenization work in progress.
                </div>
              )}
             </div>
           </CardContent>
         </Card>

        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="text-sm font-semibold">DEX + CEX pipeline</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Track tradability enablement first on DEX, then broader distribution via CEX listing.
            </div>
            <Separator className="my-4" />
            <div className="space-y-3 text-sm">
              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">DEX live</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {liveDexItems[0] ? liveDexItems[0].title : "—"}
                    </div>
                  </div>
                  <Badge
                    className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-600"
                    variant="secondary"
                  >
                    {liveDexAssets}
                  </Badge>
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">CEX review</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {cexReviewItems[0] ? cexReviewItems[0].title : "—"}
                    </div>
                  </div>
                  <Badge
                    className="rounded-xl bg-amber-500/20 text-amber-800 hover:bg-amber-500/25"
                    variant="secondary"
                  >
                    {cexReadinessReviews}
                  </Badge>
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">CEX listed</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {cexListedItems[0] ? cexListedItems[0].title : "—"}
                    </div>
                  </div>
                  <Badge
                    className="rounded-xl bg-[hsl(var(--gold))]/20 text-[hsl(var(--gold))] hover:bg-[hsl(var(--gold))]/25"
                    variant="secondary"
                  >
                    {cexListedAssets}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
       </div>
 
       <Card className="rounded-3xl shadow-sm">
         <CardContent className="p-6">
           <div className="text-sm font-semibold">Recent transactions</div>
           <div className="mt-1 text-sm text-muted-foreground">
             Platform-level settlement events (mock).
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
                 {recent.map((t) => (
                   <TableRow key={t.id}>
                     <TableCell>{formatDate(t.date)}</TableCell>
                     <TableCell>{t.type}</TableCell>
                     <TableCell className="font-medium">{t.asset}</TableCell>
                     <TableCell className="text-right">
                       {formatUsd(t.amountUsd)}
                     </TableCell>
                     <TableCell>
                       <Badge
                         className={
                           t.status === "Settled"
                             ? "rounded-xl bg-emerald-600 text-white hover:bg-emerald-600"
                             : "rounded-xl"
                         }
                         variant="secondary"
                       >
                         {t.status === "Settled" ? (
                           <CheckCircle2 className="mr-2 size-3.5" />
                         ) : null}
                         {t.status}
                       </Badge>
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
 

 import Image from "next/image";
 import { notFound } from "next/navigation";
 import {
   BadgeCheck,
   Building2,
   CalendarClock,
   FileText,
  Landmark,
  ShieldCheck,
   Shield,
 } from "lucide-react";
 import { offeringBySlug } from "@/data/offerings";
 import { formatDate, formatPct, formatUsd } from "@/lib/format";
 import { AllocationPie } from "@/components/charts/allocation-pie";
 import { ReturnProjectionChart } from "@/components/charts/return-projection-chart";
 import { DocumentCard } from "@/components/asset/document-card";
 import { InvestmentPanel } from "@/components/asset/investment-panel";
 import { Timeline } from "@/components/asset/timeline";
import { AssetLifecycleStepper } from "@/components/lifecycle/asset-lifecycle-stepper";
 import { Fade } from "@/components/motion/fade";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { KV } from "@/components/common/kv";
import { ShariahBadge } from "@/components/common/shariah-badge";
import { VenueStatusBadges } from "@/components/common/lifecycle-badge";
 import { Badge } from "@/components/ui/badge";
 import { Card, CardContent } from "@/components/ui/card";
 import { Separator } from "@/components/ui/separator";
 import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
 
 export default function AssetDetailPage({
   params,
 }: {
   params: { slug: string };
 }) {
   const offering = offeringBySlug(params.slug);
   if (!offering) return notFound();
 
   const fundedPct = Math.min(
     100,
     Math.round((offering.raisedAmountUsd / offering.targetRaiseUsd) * 100),
   );
 
  const heroJourneyLabel =
    offering.cexStatus === "Listed"
      ? "CEX Listed"
      : offering.cexStatus === "In Review" || offering.cexStatus === "Eligible"
        ? "CEX Review"
        : offering.dexStatus === "Live"
          ? "Trading Live on DEX"
          : offering.launchpadStatus === "Live"
            ? "Primary Launch Active"
            : offering.tokenizationStatus === "Tokenized"
              ? "Tokenized Asset"
              : "Tokenization In Progress";

   return (
     <div className="space-y-8">
      <Breadcrumbs
        items={[
          { label: "Launchpad", href: "/launchpad" },
          { label: offering.type },
          { label: offering.title },
        ]}
        className="pt-1"
      />

       <Fade>
         <Card className="overflow-hidden rounded-3xl shadow-sm">
           <div className="relative aspect-[21/9] w-full bg-secondary">
             <Image
               src={offering.image}
               alt={offering.title}
               fill
               className="object-cover"
               priority
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/0" />
             <div className="absolute inset-x-6 bottom-6">
               <div className="flex flex-wrap items-center gap-2">
                 <Badge
                   className="rounded-xl bg-white/10 text-white ring-1 ring-white/20"
                   variant="secondary"
                 >
                   {heroJourneyLabel}
                 </Badge>
                 <Badge
                   className="rounded-xl bg-white/10 text-white ring-1 ring-white/20"
                   variant="secondary"
                 >
                   {offering.type}
                 </Badge>
                {offering.isShariahCompliant ? (
                  <ShariahBadge className="bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/10" />
                ) : null}
                 <Badge
                   className="rounded-xl bg-white/10 text-white ring-1 ring-white/20"
                   variant="secondary"
                 >
                   {offering.riskLevel} risk
                 </Badge>
               </div>
               <div className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                 {offering.title}
               </div>
               <div className="mt-1 text-sm text-white/85">
                 {offering.subtitle} · {offering.location}
               </div>
               <div className="mt-4 max-w-3xl text-sm text-white/80">
                 {offering.description}
               </div>
               <div className="mt-4 flex flex-wrap items-center gap-2">
                 <Badge
                   className="rounded-xl bg-white/10 text-white ring-1 ring-white/20"
                   variant="secondary"
                 >
                   Token: {offering.tokenSymbol}
                 </Badge>
                 <Badge
                   className="rounded-xl bg-white/10 text-white ring-1 ring-white/20"
                   variant="secondary"
                 >
                   Supply: {offering.tokenSupply.toLocaleString()}
                 </Badge>
                 <Badge
                   className="rounded-xl bg-white/10 text-white ring-1 ring-white/20"
                   variant="secondary"
                 >
                   Network: {offering.blockchainNetwork}
                 </Badge>
               </div>

               <div className="mt-3">
                 <VenueStatusBadges
                   tokenizationStatus={offering.tokenizationStatus}
                   launchpadStatus={offering.launchpadStatus}
                   dexStatus={offering.dexStatus}
                   cexStatus={offering.cexStatus}
                 />
               </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                  <div className="text-xs text-white/70">Raised</div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {formatUsd(offering.raisedAmountUsd, { compact: true })}
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                  <div className="text-xs text-white/70">Funding</div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {fundedPct}% of target
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                  <div className="text-xs text-white/70">Close date</div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {formatDate(offering.closeDate)}
                  </div>
                </div>
              </div>
               <div className="mt-3 h-2 w-full rounded-full bg-white/15">
                 <div
                   className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-sky-400"
                   style={{ width: `${fundedPct}%` }}
                 />
               </div>
             </div>
           </div>
         </Card>
       </Fade>
 
       <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
         <div className="space-y-6">
           <Fade delay={0.05}>
             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
               <Metric label="Target raise" value={formatUsd(offering.targetRaiseUsd)} icon={<Building2 className="size-5" />} />
               <Metric
                 label="Projected ROI"
                 value={<span className="text-emerald-600">{formatPct(offering.projectedRoiAnnualPct)}</span>}
                 icon={<BadgeCheck className="size-5" />}
               />
               <Metric label="Duration" value={`${offering.durationMonths} months`} icon={<CalendarClock className="size-5" />} />
               <Metric label="Minimum" value={formatUsd(offering.minInvestmentUsd)} icon={<Shield className="size-5" />} />
             </div>
           </Fade>
 
           <Fade delay={0.08}>
             <Tabs defaultValue="overview">
               <TabsList className="rounded-2xl">
                 <TabsTrigger value="overview" className="rounded-2xl">
                   Overview
                 </TabsTrigger>
                 <TabsTrigger value="financials" className="rounded-2xl">
                   Financials
                 </TabsTrigger>
                 <TabsTrigger value="documents" className="rounded-2xl">
                   Documents
                 </TabsTrigger>
                 <TabsTrigger value="timeline" className="rounded-2xl">
                   Timeline
                 </TabsTrigger>
                 <TabsTrigger value="updates" className="rounded-2xl">
                   Updates
                 </TabsTrigger>
               </TabsList>
 
              <TabsContent value="overview" className="mt-6 space-y-6">
                <Card className="rounded-3xl shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="text-sm font-semibold">Asset Lifecycle</div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          Submitted → Review → Tokenization → Launchpad → DEX → CEX
                        </div>
                      </div>
                      <Badge variant="secondary" className="w-fit rounded-xl">
                        Current: {offering.lifecycleStage.replaceAll("_", " ")}
                      </Badge>
                    </div>
                    <Separator className="my-5" />
                    <AssetLifecycleStepper
                      lifecycleStage={offering.lifecycleStage}
                      marketStage={offering.marketStage}
                      dexLaunchDate={offering.dexLaunchDate}
                      cexListingDate={offering.cexListingDate}
                    />
                    <div className="mt-4 text-xs text-muted-foreground">
                      Primary allocation happens on the Launchpad. Secondary trading starts on DEX first, and CEX listing is only enabled after readiness and approvals.
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="text-sm font-semibold">Key terms</div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          Snapshot of core subscription and payout mechanics.
                        </div>
                      </div>
                      <Badge variant="secondary" className="w-fit rounded-xl">
                        {offering.financials.payoutFrequency} payouts
                      </Badge>
                    </div>
                    <Separator className="my-5" />
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <KV
                        label="Lifecycle stage"
                        value={offering.lifecycleStage.replaceAll("_", " ")}
                      />
                      <KV label="Risk level" value={`${offering.riskLevel} risk`} />
                      <KV
                        label="Subscription fee"
                        value={formatPct(offering.financials.subscriptionFeeBps / 100, { digits: 2 })}
                        hint="Applied on subscription amount (illustrative)"
                      />
                      <KV label="Launch date" value={formatDate(offering.launchDate)} />
                      <KV label="Close date" value={formatDate(offering.closeDate)} />
                      <KV
                        label="Settlement"
                        value="T+5 business days"
                        hint="Mock settlement timeline"
                      />
                    </div>
                    <Separator className="my-5" />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border bg-secondary/30 p-4">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <ShieldCheck className="size-4" />
                          Compliance & disclosures
                        </div>
                        <div className="mt-2 text-sm text-muted-foreground">
                          Subscription subject to KYC, suitability, and final close
                          checks. Documentation available in the data room.
                        </div>
                      </div>
                      <div className="rounded-2xl border bg-secondary/30 p-4">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <Landmark className="size-4" />
                          Structure & custody (mock)
                        </div>
                        <div className="mt-2 text-sm text-muted-foreground">
                          SPV issuance with custody, reporting, and investor
                          statements designed for institutional operations.
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                 <Card className="rounded-3xl shadow-sm">
                   <CardContent className="p-6">
                     <div className="text-sm font-semibold">Summary</div>
                     <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                       {offering.description}
                     </p>
                     <Separator className="my-5" />
                     <div className="grid gap-6 md:grid-cols-2">
                       <div>
                         <div className="text-sm font-semibold">Highlights</div>
                         <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                           {offering.highlights.map((h, idx) => (
                             <li key={idx} className="flex items-start gap-3">
                               <span className="mt-2 size-1.5 rounded-full bg-emerald-500" />
                               {h}
                             </li>
                           ))}
                         </ul>
                       </div>
                       <div>
                         <div className="text-sm font-semibold">Use of proceeds</div>
                         <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                           {offering.useOfProceeds.map((h, idx) => (
                             <li key={idx} className="flex items-start gap-3">
                               <span className="mt-2 size-1.5 rounded-full bg-indigo-500" />
                               {h}
                             </li>
                           ))}
                         </ul>
                       </div>
                     </div>
                   </CardContent>
                 </Card>
 
                 <Card className="rounded-3xl shadow-sm">
                   <CardContent className="p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="text-sm font-semibold">Issuer / sponsor</div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          {offering.issuer.name} · {offering.issuer.jurisdiction}
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {offering.issuer.rating ? (
                            <Badge variant="secondary" className="rounded-xl">
                              Rating: {offering.issuer.rating}
                            </Badge>
                          ) : null}
                          {offering.isShariahCompliant ? <ShariahBadge subtle /> : null}
                        </div>
                      </div>
                      <div className="grid gap-2 rounded-2xl border bg-secondary/30 p-4 text-sm md:min-w-[260px]">
                        <Row
                          label="AUM"
                          value={`${formatUsd(offering.issuer.aumUsd, { compact: true })}`}
                        />
                        <Row
                          label="Track record"
                          value={`${offering.issuer.yearsOperating} years`}
                        />
                        <Row label="Jurisdiction" value={offering.issuer.jurisdiction} />
                      </div>
                    </div>
                  </CardContent>
                 </Card>
               </TabsContent>
 
               <TabsContent value="financials" className="mt-6 space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Metric
                    label="Projected ROI (annual)"
                    value={<span className="text-emerald-600">{formatPct(offering.financials.projectedRoiAnnualPct)}</span>}
                    icon={<BadgeCheck className="size-5" />}
                  />
                  <Metric
                    label="Payout frequency"
                    value={offering.financials.payoutFrequency}
                    icon={<CalendarClock className="size-5" />}
                  />
                  <Metric
                    label="Subscription fee"
                    value={formatPct(offering.financials.subscriptionFeeBps / 100, { digits: 2 })}
                    icon={<Shield className="size-5" />}
                  />
                  <Metric
                    label="Min investment"
                    value={formatUsd(offering.minInvestmentUsd)}
                    icon={<Building2 className="size-5" />}
                  />
                </div>
                 <div className="grid gap-6 lg:grid-cols-2">
                   <Card className="rounded-3xl shadow-sm">
                     <CardContent className="p-6">
                       <div className="flex items-center justify-between">
                         <div>
                           <div className="text-sm font-semibold">Allocation</div>
                           <div className="mt-1 text-xs text-muted-foreground">
                            Use of proceeds breakdown
                           </div>
                         </div>
                         <Badge variant="secondary" className="rounded-xl">
                           {offering.financials.payoutFrequency} payouts
                         </Badge>
                       </div>
                       <div className="mt-4">
                         <AllocationPie data={offering.financials.allocation} />
                       </div>
                       <div className="mt-4 grid gap-2 text-sm">
                         {offering.financials.allocation.map((a) => (
                           <div key={a.label} className="flex items-center justify-between">
                             <div className="text-muted-foreground">{a.label}</div>
                             <div className="font-semibold">{a.valuePct}%</div>
                           </div>
                         ))}
                       </div>
                     </CardContent>
                   </Card>
 
                   <Card className="rounded-3xl shadow-sm">
                     <CardContent className="p-6">
                       <div className="flex items-center justify-between">
                         <div>
                           <div className="text-sm font-semibold">Return projection</div>
                           <div className="mt-1 text-xs text-muted-foreground">
                            Illustrative modeled projection
                           </div>
                         </div>
                         <Badge className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-600">
                           {formatPct(offering.financials.projectedRoiAnnualPct)} ROI
                         </Badge>
                       </div>
                       <div className="mt-4">
                         <ReturnProjectionChart data={offering.financials.returnProjection} />
                       </div>
                     </CardContent>
                   </Card>
                 </div>
 
                 <Card className="rounded-3xl shadow-sm">
                   <CardContent className="p-6">
                     <div className="text-sm font-semibold">Fee summary</div>
                     <div className="mt-1 text-sm text-muted-foreground">
                       Simplified fees for the MVP (illustrative).
                     </div>
                     <Separator className="my-4" />
                     <div className="grid gap-3 sm:grid-cols-3">
                       {offering.financials.fees.map((f) => (
                         <div key={f.label} className="rounded-2xl border bg-card p-4">
                           <div className="text-xs text-muted-foreground">{f.label}</div>
                           <div className="mt-2 text-lg font-semibold">{f.valuePct}%</div>
                         </div>
                       ))}
                     </div>
                   </CardContent>
                 </Card>
               </TabsContent>
 
               <TabsContent value="documents" className="mt-6 space-y-4">
                 {offering.documents.map((d) => (
                   <DocumentCard key={d.id} doc={d} />
                 ))}
               </TabsContent>
 
               <TabsContent value="timeline" className="mt-6">
                 <Card className="rounded-3xl shadow-sm">
                   <CardContent className="p-6">
                     <div className="flex items-center gap-2 text-sm font-semibold">
                       <CalendarClock className="size-4" />
                       Issuance timeline
                     </div>
                     <div className="mt-5">
                       <Timeline items={offering.timeline} />
                     </div>
                   </CardContent>
                 </Card>
               </TabsContent>
 
               <TabsContent value="updates" className="mt-6 space-y-4">
                 {offering.updates.map((u) => (
                   <Card key={u.id} className="rounded-3xl shadow-sm">
                     <CardContent className="p-6">
                       <div className="flex flex-wrap items-start justify-between gap-3">
                         <div>
                           <div className="text-sm font-semibold">{u.title}</div>
                           <div className="mt-1 text-xs text-muted-foreground">
                             {formatDate(u.date)}
                           </div>
                         </div>
                         {u.tag ? (
                           <Badge variant="secondary" className="rounded-xl">
                             <FileText className="mr-2 size-3.5" />
                             {u.tag}
                           </Badge>
                         ) : null}
                       </div>
                       <div className="mt-3 text-sm leading-relaxed text-muted-foreground">
                         {u.body}
                       </div>
                     </CardContent>
                   </Card>
                 ))}
               </TabsContent>
             </Tabs>
           </Fade>
         </div>
 
         <Fade delay={0.08}>
           <InvestmentPanel offering={offering} />
         </Fade>
       </div>
     </div>
   );
 }
 
 function Metric({
   label,
   value,
   icon,
 }: {
   label: string;
   value: React.ReactNode;
   icon: React.ReactNode;
 }) {
   return (
     <Card className="rounded-3xl shadow-sm">
       <CardContent className="flex items-start justify-between gap-4 p-5">
         <div>
           <div className="text-xs font-medium text-muted-foreground">{label}</div>
           <div className="mt-1 text-lg font-semibold tracking-tight">{value}</div>
         </div>
         <div className="grid size-10 place-items-center rounded-2xl bg-secondary ring-1 ring-border">
           {icon}
         </div>
       </CardContent>
     </Card>
   );
 }
 
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-muted-foreground">{label}</div>
      <div className="font-semibold text-foreground">{value}</div>
    </div>
  );
}


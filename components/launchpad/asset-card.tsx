 import Image from "next/image";
 import Link from "next/link";
 import { AlarmClock, MapPin, Timer } from "lucide-react";
 import type { Offering } from "@/types/rwa";
 import { formatDate, formatPct, formatUsd } from "@/lib/format";
import { ShariahBadge } from "@/components/common/shariah-badge";
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent } from "@/components/ui/card";
 import { Progress } from "@/components/ui/progress";
import { LifecycleStageBadge } from "@/components/common/lifecycle-badge";
 
 export function AssetCard({ offering }: { offering: Offering }) {
   const fundedPct = Math.min(
     100,
     Math.round((offering.raisedAmountUsd / offering.targetRaiseUsd) * 100),
   );
 
  const statusLabel =
    offering.launchpadStatus === "Live"
      ? `Closes ${formatDate(offering.closeDate)}`
      : offering.dexStatus === "Live"
        ? `Trading live since ${formatDate(offering.dexLaunchDate ?? offering.closeDate)}`
        : offering.cexStatus === "Listed"
          ? `Listed ${formatDate(offering.cexListingDate ?? offering.closeDate)}`
          : offering.cexStatus === "In Review"
            ? "CEX review in progress"
            : offering.status === "Upcoming"
              ? `Tokenization underway · ${formatDate(offering.launchDate)} launch`
              : `Closed ${formatDate(offering.closeDate)}`;
 
   return (
     <Card className="group overflow-hidden rounded-3xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
       <div className="relative aspect-[16/9] w-full overflow-hidden bg-secondary">
         <Image
           src={offering.image}
           alt={offering.title}
           fill
           className="object-cover transition duration-500 group-hover:scale-[1.03]"
           priority={false}
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0" />
         <div className="absolute left-4 top-4 flex flex-wrap gap-2">
           <Badge variant="secondary" className="rounded-xl">
             {offering.type}
           </Badge>
          <LifecycleStageBadge stage={offering.lifecycleStage} className="rounded-xl" />
          {offering.isShariahCompliant ? (
            <ShariahBadge className="px-2 py-0.5 text-[11px]" />
          ) : null}
         </div>
         <div className="absolute bottom-4 left-4 right-4">
           <div className="flex items-center justify-between gap-3 text-white">
             <div className="text-sm font-semibold">{offering.title}</div>
            <Badge
              className="rounded-xl bg-white/10 text-white ring-1 ring-white/20"
              variant="secondary"
            >
              {offering.marketStage === "launchpad"
                ? "Primary"
                : offering.marketStage === "dex"
                  ? "DEX"
                  : offering.marketStage === "cex"
                    ? "CEX"
                    : "Tokenization"}
            </Badge>
           </div>
           <div className="mt-1 flex items-center gap-2 text-xs text-white/80">
             <MapPin className="size-3.5" />
             {offering.location}
           </div>
         </div>
       </div>
 
       <CardContent className="p-5">
         <div className="grid grid-cols-2 gap-3">
           <div>
             <div className="text-xs text-muted-foreground">Target raise</div>
             <div className="mt-1 text-sm font-semibold">
               {formatUsd(offering.targetRaiseUsd, { compact: true })}
             </div>
           </div>
           <div>
             <div className="text-xs text-muted-foreground">Projected ROI</div>
             <div className="mt-1 text-sm font-semibold text-emerald-600">
               {formatPct(offering.projectedRoiAnnualPct)}
             </div>
           </div>
           <div>
             <div className="text-xs text-muted-foreground">Min investment</div>
             <div className="mt-1 text-sm font-semibold">
               {formatUsd(offering.minInvestmentUsd)}
             </div>
           </div>
           <div>
             <div className="text-xs text-muted-foreground">Duration</div>
             <div className="mt-1 text-sm font-semibold">
               {offering.durationMonths} months
             </div>
           </div>
         </div>
 
         <div className="mt-4">
           <div className="flex items-center justify-between text-xs text-muted-foreground">
             <div>
               {formatUsd(offering.raisedAmountUsd, { compact: true })} raised
             </div>
             <div>{fundedPct}%</div>
           </div>
           <Progress value={fundedPct} className="mt-2 h-2 rounded-full" />
         </div>
 
         <div className="mt-4 flex items-center justify-between gap-2 text-xs text-muted-foreground">
           <div className="inline-flex items-center gap-2">
             {offering.status === "Upcoming" ? (
               <AlarmClock className="size-4" />
             ) : (
               <Timer className="size-4" />
             )}
             {statusLabel}
           </div>
           <Badge variant="secondary" className="rounded-xl">
             {offering.riskLevel} risk
           </Badge>
         </div>

         <div className="mt-3">
           <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
             Token
           </div>
           <div className="mt-1 text-sm font-medium">
             {offering.tokenSymbol} · {offering.blockchainNetwork}
           </div>
         </div>
 
         <div className="mt-5 flex gap-2">
           <Button asChild variant="secondary" className="w-full rounded-2xl">
             <Link href={`/launchpad/${offering.slug}`}>View details</Link>
           </Button>
           {offering.launchpadStatus === "Live" ? (
             <Button asChild className="w-full rounded-2xl">
               <Link href={`/launchpad/${offering.slug}`}>Invest now</Link>
             </Button>
           ) : null}
         </div>
       </CardContent>
     </Card>
   );
 }
 

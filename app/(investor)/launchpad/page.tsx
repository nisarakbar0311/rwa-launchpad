 "use client";
 
 import * as React from "react";
 import { LayoutGrid, TrendingUp } from "lucide-react";
 import { offerings } from "@/data/offerings";
 import { formatUsd } from "@/lib/format";
 import { AssetCard } from "@/components/launchpad/asset-card";
 import {
   FilterBar,
   type LaunchpadFilters,
 } from "@/components/launchpad/filter-bar";
 import { EmptyState } from "@/components/common/empty-state";
 import { StatCard } from "@/components/common/stat-card";
 import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
 
 export default function LaunchpadPage() {
   const [tab, setTab] = React.useState<"Active" | "Upcoming" | "Completed">(
     "Active",
   );
   const [filters, setFilters] = React.useState<LaunchpadFilters>({
     q: "",
     type: "All",
     region: "All",
     risk: "All",
     shariahOnly: false,
   });
 
   const filtered = React.useMemo(() => {
     const q = filters.q.trim().toLowerCase();
     return offerings
       .filter((o) => o.status === tab)
       .filter((o) => (filters.type === "All" ? true : o.type === filters.type))
       .filter((o) => (filters.region === "All" ? true : o.region === filters.region))
       .filter((o) => (filters.risk === "All" ? true : o.riskLevel === filters.risk))
       .filter((o) => (filters.shariahOnly ? o.isShariahCompliant : true))
       .filter((o) => {
         if (!q) return true;
         const hay = `${o.title} ${o.subtitle} ${o.location} ${o.issuer.name} ${o.type}`.toLowerCase();
         return hay.includes(q);
       });
   }, [filters, tab]);
 
   const totalInvested = 78_500;
   const activeInvestments = 4;
   const estAnnualReturn = 9_420;
 
   return (
     <div className="space-y-8">
       <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
         <div>
           <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
             Investor launchpad
           </div>
           <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
             Welcome back — discover RWA offerings
           </h1>
           <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
             Browse active and upcoming launches, review financials and documents,
             and invest using cash balance or stablecoin wallet.
           </p>
         </div>
 
         <div className="grid gap-3 sm:grid-cols-3">
           <StatCard
             label="Total invested"
             value={formatUsd(totalInvested)}
             hint="Across 5 holdings"
           />
           <StatCard label="Active investments" value={activeInvestments} />
           <StatCard
             label="Est. annual return"
             value={
               <span className="text-emerald-600">{formatUsd(estAnnualReturn)}</span>
             }
             hint="Modeled from projected ROI"
           />
         </div>
       </div>
 
       <div className="flex flex-col gap-4">
        <Tabs
          value={tab}
          onValueChange={(v) => {
            if (v === "Active" || v === "Upcoming" || v === "Completed") setTab(v);
          }}
        >
           <TabsList className="rounded-2xl">
             <TabsTrigger value="Active" className="rounded-2xl">
               Active
             </TabsTrigger>
             <TabsTrigger value="Upcoming" className="rounded-2xl">
               Upcoming
             </TabsTrigger>
             <TabsTrigger value="Completed" className="rounded-2xl">
               Completed
             </TabsTrigger>
           </TabsList>
         </Tabs>
 
         <FilterBar value={filters} onChange={setFilters} />
       </div>
 
       {filtered.length ? (
         <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
           {filtered.map((o) => (
             <AssetCard key={o.id} offering={o} />
           ))}
         </div>
       ) : (
         <EmptyState
           title="No offerings match your filters"
           description="Try removing filters or adjusting the search term to see available launches."
           icon={<LayoutGrid className="size-5" />}
           action={{
             label: "Reset filters",
             onClick: () =>
               setFilters({
                 q: "",
                 type: "All",
                 region: "All",
                 risk: "All",
                 shariahOnly: false,
               }),
           }}
         />
       )}
 
       <div className="grid gap-5 md:grid-cols-2">
         <EmptyState
           title="Issuer updates & disclosures"
           description="In the full product, this panel becomes a live feed from issuers and compliance."
           icon={<TrendingUp className="size-5" />}
         />
         <EmptyState
           title="Personalized recommendations"
           description="A suitability-driven recommender can surface launches aligned to your risk profile."
           icon={<TrendingUp className="size-5" />}
         />
       </div>
     </div>
   );
 }
 

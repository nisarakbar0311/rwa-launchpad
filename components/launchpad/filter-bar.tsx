 "use client";
 
 import * as React from "react";
 import { Search } from "lucide-react";
 import type { AssetType, RiskLevel } from "@/types/rwa";
 import { Badge } from "@/components/ui/badge";
 import { Input } from "@/components/ui/input";
 import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from "@/components/ui/select";
 import { Switch } from "@/components/ui/switch";
 
 export type LaunchpadFilters = {
   q: string;
   type: AssetType | "All";
   region: "All" | "GCC" | "MENA" | "EU" | "US" | "APAC";
   risk: RiskLevel | "All";
   shariahOnly: boolean;
 };
 
 export function FilterBar({
   value,
   onChange,
 }: {
   value: LaunchpadFilters;
   onChange: (next: LaunchpadFilters) => void;
 }) {
   return (
     <div className="rounded-3xl border bg-card p-4 shadow-sm">
       <div className="grid gap-3 md:grid-cols-[1.4fr_repeat(3,0.8fr)_auto] md:items-center">
         <div className="relative">
           <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
           <Input
             value={value.q}
             onChange={(e) => onChange({ ...value, q: e.target.value })}
             placeholder="Search by asset, issuer, or location…"
             className="h-11 rounded-2xl pl-9"
           />
         </div>
 
         <Select
           value={value.type}
          onValueChange={(v) =>
            onChange({ ...value, type: v as LaunchpadFilters["type"] })
          }
         >
           <SelectTrigger className="h-11 rounded-2xl">
             <SelectValue placeholder="Asset type" />
           </SelectTrigger>
           <SelectContent>
             <SelectItem value="All">All types</SelectItem>
             <SelectItem value="Real Estate">Real estate</SelectItem>
             <SelectItem value="Sukuk">Sukuk</SelectItem>
             <SelectItem value="Private Credit">Private credit</SelectItem>
             <SelectItem value="Fund">Fund</SelectItem>
             <SelectItem value="Infrastructure">Infrastructure</SelectItem>
           </SelectContent>
         </Select>
 
         <Select
           value={value.region}
          onValueChange={(v) =>
            onChange({ ...value, region: v as LaunchpadFilters["region"] })
          }
         >
           <SelectTrigger className="h-11 rounded-2xl">
             <SelectValue placeholder="Region" />
           </SelectTrigger>
           <SelectContent>
             <SelectItem value="All">All regions</SelectItem>
             <SelectItem value="GCC">GCC</SelectItem>
             <SelectItem value="MENA">MENA</SelectItem>
             <SelectItem value="EU">Europe</SelectItem>
             <SelectItem value="US">United States</SelectItem>
             <SelectItem value="APAC">APAC</SelectItem>
           </SelectContent>
         </Select>
 
         <Select
           value={value.risk}
          onValueChange={(v) =>
            onChange({ ...value, risk: v as LaunchpadFilters["risk"] })
          }
         >
           <SelectTrigger className="h-11 rounded-2xl">
             <SelectValue placeholder="Risk" />
           </SelectTrigger>
           <SelectContent>
             <SelectItem value="All">All risk</SelectItem>
             <SelectItem value="Low">Low</SelectItem>
             <SelectItem value="Medium">Medium</SelectItem>
             <SelectItem value="High">High</SelectItem>
           </SelectContent>
         </Select>
 
         <label className="flex items-center justify-between gap-3 rounded-2xl border bg-background px-4 py-3">
           <div className="flex items-center gap-2 text-sm">
             <Badge className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-600">
               Shariah
             </Badge>
             <span className="text-muted-foreground">Only</span>
           </div>
           <Switch
             checked={value.shariahOnly}
             onCheckedChange={(checked) =>
               onChange({ ...value, shariahOnly: checked })
             }
           />
         </label>
       </div>
     </div>
   );
 }
 

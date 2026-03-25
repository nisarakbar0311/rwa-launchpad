 import { BarChart3 } from "lucide-react";
 import { EmptyState } from "@/components/common/empty-state";
 
 export default function IssuerReportsPage() {
   return (
     <div className="space-y-6">
       <div>
         <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
           Issuer
         </div>
         <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
           Reports
         </h1>
       </div>
       <EmptyState
         title="Reporting dashboard"
         description="Future: NAV reporting, investor statements, payout batches, and issuer compliance evidence packs."
         icon={<BarChart3 className="size-5" />}
       />
     </div>
   );
 }
 

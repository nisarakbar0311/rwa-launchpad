 import { Users } from "lucide-react";
 import { EmptyState } from "@/components/common/empty-state";
 
 export default function IssuerInvestorsPage() {
   return (
     <div className="space-y-6">
       <div>
         <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
           Issuer
         </div>
         <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
           Investors
         </h1>
       </div>
       <EmptyState
         title="Investor roster (mock)"
         description="In a real platform this would include KYC-cleared investors, allocations, communications, and jurisdictional restrictions."
         icon={<Users className="size-5" />}
       />
     </div>
   );
 }
 

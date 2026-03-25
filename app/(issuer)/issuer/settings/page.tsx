 import { Settings } from "lucide-react";
 import { EmptyState } from "@/components/common/empty-state";
 
 export default function IssuerSettingsPage() {
   return (
     <div className="space-y-6">
       <div>
         <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
           Issuer
         </div>
         <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
           Settings
         </h1>
       </div>
       <EmptyState
         title="Issuer settings"
         description="Future: organization profile, bank accounts, on-chain settlement addresses, roles, and approval policies."
         icon={<Settings className="size-5" />}
       />
     </div>
   );
 }
 

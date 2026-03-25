 import * as React from "react";
 import { IssuerSidebar } from "@/components/shell/issuer-sidebar";
 
 export default function IssuerLayout({ children }: { children: React.ReactNode }) {
   return (
     <div className="min-h-dvh bg-background lg:grid lg:grid-cols-[280px_1fr]">
       <IssuerSidebar />
       <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:max-w-none lg:px-8">
         {children}
       </div>
     </div>
   );
 }
 

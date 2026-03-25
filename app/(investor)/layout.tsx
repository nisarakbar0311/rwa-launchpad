 import * as React from "react";
 import { InvestorNavbar } from "@/components/shell/investor-navbar";
 import { MobileBottomNav } from "@/components/shell/mobile-bottom-nav";
 
 export default function InvestorLayout({
   children,
 }: {
   children: React.ReactNode;
 }) {
   return (
     <div className="min-h-dvh bg-background">
       <InvestorNavbar />
       <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-8 sm:px-6 sm:pb-10 lg:px-8">
         {children}
       </div>
       <MobileBottomNav />
     </div>
   );
 }
 

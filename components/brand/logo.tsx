 import * as React from "react";
 import { cn } from "@/lib/utils";
 
 export function LogoMark({ className }: { className?: string }) {
   return (
     <div
       className={cn(
        "grid size-9 place-items-center rounded-2xl bg-[hsl(var(--ink))] text-white shadow-sm ring-1 ring-white/10",
         className,
       )}
       aria-hidden
     >
       <svg
         width="18"
         height="18"
         viewBox="0 0 24 24"
         fill="none"
         xmlns="http://www.w3.org/2000/svg"
       >
         <path
           d="M7 15.6c1.4 1.2 3.1 1.8 5 1.8 4.4 0 8-3.6 8-8V8.2"
           stroke="currentColor"
           strokeWidth="2"
           strokeLinecap="round"
         />
         <path
           d="M17 8.4c-1.4-1.2-3.1-1.8-5-1.8-4.4 0-8 3.6-8 8v1.2"
           stroke="currentColor"
           strokeWidth="2"
           strokeLinecap="round"
         />
         <path
           d="M9.5 12h5"
           stroke="currentColor"
           strokeWidth="2"
           strokeLinecap="round"
         />
       </svg>
     </div>
   );
 }
 
 export function Logo({
   className,
   showWordmark = true,
 }: {
   className?: string;
   showWordmark?: boolean;
 }) {
   return (
     <div className={cn("flex items-center gap-3", className)}>
       <LogoMark />
       {showWordmark ? (
         <div className="leading-tight">
          <div className="font-display text-[15px] font-semibold tracking-tight text-foreground">
             RWA Launchpad
           </div>
          <div className="text-xs text-muted-foreground">
            Institutional tokenization
           </div>
         </div>
       ) : null}
     </div>
   );
 }
 

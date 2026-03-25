 import * as React from "react";
 import { cn } from "@/lib/utils";
 
 export function KV({
   label,
   value,
   hint,
   className,
 }: {
   label: string;
   value: React.ReactNode;
   hint?: React.ReactNode;
   className?: string;
 }) {
   return (
     <div className={cn("space-y-1", className)}>
       <div className="text-xs font-medium text-muted-foreground">{label}</div>
       <div className="text-sm font-semibold tracking-tight text-foreground">
         {value}
       </div>
       {hint ? <div className="text-xs text-muted-foreground">{hint}</div> : null}
     </div>
   );
 }
 

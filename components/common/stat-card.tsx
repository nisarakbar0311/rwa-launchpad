 import * as React from "react";
 import { cn } from "@/lib/utils";
 import { Card, CardContent } from "@/components/ui/card";
 
 export function StatCard({
   label,
   value,
   hint,
   icon,
  tone = "light",
   className,
 }: {
   label: string;
   value: React.ReactNode;
   hint?: string;
   icon?: React.ReactNode;
  tone?: "light" | "dark";
   className?: string;
 }) {
  const labelToneClass =
    tone === "dark" ? "text-white/70" : "text-muted-foreground";
  const hintToneClass =
    tone === "dark" ? "text-white/70" : "text-xs text-muted-foreground";
  const iconBgClass =
    tone === "dark" ? "bg-white/10 ring-white/15" : "bg-secondary/60 ring-border/70";

  const cardBgClass =
    tone === "dark"
      ? "rounded-3xl bg-white/10 text-white ring-1 ring-white/15 shadow-sm backdrop-blur"
      : "surface rounded-3xl";

   return (
    <Card className={cn(cardBgClass, className)}>
      <CardContent className="flex items-start justify-between gap-4 p-6">
         <div>
          <div className={cn("text-[11px] font-semibold uppercase tracking-[0.12em]", labelToneClass)}>
            {label}
          </div>
          <div
            className={cn(
              "font-display mt-2 text-3xl font-semibold tracking-tight leading-[1.08]",
              tone === "dark" ? "text-white" : "text-foreground",
            )}
          >
            {value}
          </div>
           {hint ? (
            <div className={cn("mt-2", hintToneClass)}>{hint}</div>
           ) : null}
         </div>
         {icon ? (
          <div
            className={cn(
              "grid size-11 place-items-center rounded-2xl text-foreground ring-1",
              iconBgClass,
            )}
          >
             {icon}
           </div>
         ) : null}
       </CardContent>
     </Card>
   );
 }
 

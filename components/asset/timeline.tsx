 import { CheckCircle2, Circle, Dot } from "lucide-react";
 import type { TimelineMilestone } from "@/types/rwa";
 import { cn } from "@/lib/utils";
 import { formatDate } from "@/lib/format";
 
 export function Timeline({ items }: { items: TimelineMilestone[] }) {
   return (
     <div className="space-y-4">
       {items.map((m, idx) => {
         const isDone = m.status === "Done";
         const isInProgress = m.status === "In Progress";
         return (
           <div key={m.id} className="flex items-start gap-4">
             <div className="flex flex-col items-center">
               <div
                 className={cn(
                   "grid size-8 place-items-center rounded-2xl border bg-card",
                   isDone && "border-emerald-600/30 bg-emerald-600/10",
                   isInProgress && "border-primary/25 bg-primary/5",
                 )}
               >
                 {isDone ? (
                   <CheckCircle2 className="size-4 text-emerald-600" />
                 ) : isInProgress ? (
                   <Dot className="size-5 text-primary" />
                 ) : (
                   <Circle className="size-4 text-muted-foreground" />
                 )}
               </div>
               {idx !== items.length - 1 ? (
                 <div className="mt-2 h-10 w-px bg-border" />
               ) : null}
             </div>
 
             <div className="flex-1">
               <div className="flex flex-wrap items-center justify-between gap-2">
                 <div className="text-sm font-semibold">{m.title}</div>
                 <div className="text-xs text-muted-foreground">
                   {formatDate(m.date)}
                 </div>
               </div>
               {m.description ? (
                 <div className="mt-1 text-sm text-muted-foreground">
                   {m.description}
                 </div>
               ) : null}
               <div className="mt-2 text-xs text-muted-foreground">
                 Status:{" "}
                 <span
                   className={cn(
                     "font-medium",
                     isDone && "text-emerald-600",
                     isInProgress && "text-primary",
                   )}
                 >
                   {m.status}
                 </span>
               </div>
             </div>
           </div>
         );
       })}
     </div>
   );
 }
 

 import { CheckCircle2, Circle, Dot } from "lucide-react";
 import type { KycStepState } from "@/types/rwa";
 import { cn } from "@/lib/utils";
 
 export function KycStepper({
   steps,
   activeStepId,
   onSelect,
 }: {
   steps: KycStepState[];
   activeStepId: KycStepState["stepId"];
   onSelect: (stepId: KycStepState["stepId"]) => void;
 }) {
   return (
     <div className="space-y-2">
       {steps.map((s) => {
         const active = s.stepId === activeStepId;
         const done = s.status === "Submitted";
         const inProgress = s.status === "In Progress";
         return (
           <button
             key={s.stepId}
             type="button"
             onClick={() => onSelect(s.stepId)}
             className={cn(
               "flex w-full items-center justify-between gap-3 rounded-2xl border bg-card px-4 py-3 text-left transition hover:bg-secondary/40",
               active && "ring-1 ring-primary/25",
             )}
           >
             <div className="flex items-center gap-3">
               <div
                 className={cn(
                   "grid size-8 place-items-center rounded-2xl border bg-background",
                   done && "border-emerald-600/30 bg-emerald-600/10",
                   inProgress && "border-primary/25 bg-primary/5",
                 )}
               >
                 {done ? (
                   <CheckCircle2 className="size-4 text-emerald-600" />
                 ) : inProgress ? (
                   <Dot className="size-5 text-primary" />
                 ) : (
                   <Circle className="size-4 text-muted-foreground" />
                 )}
               </div>
               <div>
                 <div className="text-sm font-semibold">{s.title}</div>
                 <div className="mt-0.5 text-xs text-muted-foreground">
                   {s.status}
                 </div>
               </div>
             </div>
             <div className="text-xs text-muted-foreground">Edit</div>
           </button>
         );
       })}
     </div>
   );
 }
 

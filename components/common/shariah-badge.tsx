 import { Badge } from "@/components/ui/badge";
 
 export function ShariahBadge({
   className,
   subtle,
 }: {
   className?: string;
   subtle?: boolean;
 }) {
   return (
     <Badge
       className={[
         "rounded-xl",
         subtle
           ? "bg-emerald-600/10 text-emerald-700 ring-1 ring-emerald-600/20 hover:bg-emerald-600/10 dark:text-emerald-300"
           : "bg-emerald-600 text-white hover:bg-emerald-600",
         className ?? "",
       ].join(" ")}
     >
       Shariah-compliant
     </Badge>
   );
 }
 

 import { Badge } from "@/components/ui/badge";
 import { cn } from "@/lib/utils";
 
 export function StatusPill({
   children,
   tone = "neutral",
   className,
 }: {
   children: React.ReactNode;
   tone?: "neutral" | "success" | "warning" | "danger" | "info";
   className?: string;
 }) {
   const toneClass =
     tone === "success"
       ? "bg-emerald-600 text-white hover:bg-emerald-600"
       : tone === "warning"
         ? "bg-amber-500 text-white hover:bg-amber-500"
         : tone === "danger"
           ? "bg-destructive text-white hover:bg-destructive"
           : tone === "info"
             ? "bg-primary text-primary-foreground hover:bg-primary"
             : "bg-secondary text-foreground hover:bg-secondary";
 
   return <Badge className={cn("rounded-xl", toneClass, className)}>{children}</Badge>;
 }
 

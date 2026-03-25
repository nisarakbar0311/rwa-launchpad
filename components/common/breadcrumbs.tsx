 import Link from "next/link";
 import { ChevronRight } from "lucide-react";
 import { cn } from "@/lib/utils";
 
 export function Breadcrumbs({
   items,
   className,
 }: {
   items: Array<{ label: string; href?: string }>;
   className?: string;
 }) {
   return (
     <nav
       aria-label="Breadcrumb"
       className={cn("flex flex-wrap items-center gap-2 text-xs", className)}
     >
       {items.map((it, idx) => {
         const last = idx === items.length - 1;
         return (
           <div key={`${it.label}-${idx}`} className="flex items-center gap-2">
             {it.href && !last ? (
               <Link
                 href={it.href}
                 className="text-muted-foreground transition-colors hover:text-foreground"
               >
                 {it.label}
               </Link>
             ) : (
               <span className={last ? "text-foreground" : "text-muted-foreground"}>
                 {it.label}
               </span>
             )}
             {!last ? <ChevronRight className="size-3.5 text-muted-foreground" /> : null}
           </div>
         );
       })}
     </nav>
   );
 }
 

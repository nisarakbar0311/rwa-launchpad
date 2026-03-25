 "use client";
 
 import Link from "next/link";
 import { usePathname } from "next/navigation";
 import { CreditCard, LayoutGrid, ShieldCheck } from "lucide-react";
 import { cn } from "@/lib/utils";
 
 const items = [
   { href: "/launchpad", label: "Launchpad", icon: LayoutGrid },
   { href: "/portfolio", label: "Portfolio", icon: CreditCard },
   { href: "/kyc", label: "KYC", icon: ShieldCheck },
 ];
 
 export function MobileBottomNav() {
   const pathname = usePathname();
   return (
     <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 sm:hidden">
       <div className="mx-auto grid max-w-7xl grid-cols-3 px-4">
         {items.map((it) => {
           const active = pathname === it.href || pathname.startsWith(`${it.href}/`);
           return (
             <Link
               key={it.href}
               href={it.href}
               className={cn(
                 "flex flex-col items-center gap-1 py-3 text-xs text-muted-foreground",
                 active && "text-foreground",
               )}
             >
               <it.icon className={cn("size-5", active && "text-primary")} />
               {it.label}
             </Link>
           );
         })}
       </div>
     </div>
   );
 }
 

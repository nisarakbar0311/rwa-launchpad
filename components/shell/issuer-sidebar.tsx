 "use client";
 
 import Link from "next/link";
 import { usePathname } from "next/navigation";
 import {
   BarChart3,
   ClipboardList,
   LayoutDashboard,
   Settings,
   Upload,
   Users,
 } from "lucide-react";
 import { cn } from "@/lib/utils";
 import { LogoMark } from "@/components/brand/logo";
 import { ThemeToggle } from "@/components/common/theme-toggle";
 import { Button } from "@/components/ui/button";
 import { Separator } from "@/components/ui/separator";
 
 const items = [
   { href: "/issuer", label: "Dashboard", icon: LayoutDashboard },
   { href: "/issuer/submit", label: "Submit Asset", icon: Upload },
   { href: "/issuer/assets", label: "My Assets", icon: ClipboardList },
   { href: "/issuer/investors", label: "Investors", icon: Users },
   { href: "/issuer/reports", label: "Reports", icon: BarChart3 },
   { href: "/issuer/settings", label: "Settings", icon: Settings },
 ];
 
 export function IssuerSidebar() {
   const pathname = usePathname();
   return (
     <aside className="hidden h-dvh w-[280px] flex-col border-r bg-sidebar/80 backdrop-blur lg:flex">
       <div className="flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Go to home">
           <LogoMark />
           <div className="leading-tight">
             <div className="text-sm font-semibold tracking-tight">
               Issuer console
             </div>
             <div className="text-xs text-muted-foreground">
               Sponsor & operations
             </div>
           </div>
         </Link>
         <ThemeToggle />
       </div>
       <Separator />
       <nav className="flex-1 space-y-1 p-3">
         {items.map((it) => {
           const active =
             pathname === it.href || pathname.startsWith(`${it.href}/`);
           return (
             <Button
               key={it.href}
               asChild
               variant={active ? "secondary" : "ghost"}
               className={cn("w-full justify-start rounded-2xl", active && "text-foreground")}
             >
               <Link href={it.href}>
                 <it.icon className="mr-2 size-4" />
                 {it.label}
               </Link>
             </Button>
           );
         })}
       </nav>
       <div className="p-4 text-xs text-muted-foreground">
         <div className="rounded-2xl border bg-card p-3">
           This issuer area is mock data and UI only.
         </div>
       </div>
     </aside>
   );
 }
 

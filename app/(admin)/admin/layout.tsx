 import * as React from "react";
 import Link from "next/link";
 import { ShieldCheck } from "lucide-react";
 import { LogoMark } from "@/components/brand/logo";
 import { ThemeToggle } from "@/components/common/theme-toggle";
 import { Button } from "@/components/ui/button";
 import { Separator } from "@/components/ui/separator";
 
 export default function AdminLayout({ children }: { children: React.ReactNode }) {
   return (
     <div className="min-h-dvh bg-background">
       <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/55">
         <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Go to home">
             <LogoMark />
             <div className="leading-tight">
               <div className="text-sm font-semibold tracking-tight">Operations</div>
               <div className="text-xs text-muted-foreground">
                 Admin overview (mock)
               </div>
             </div>
           </Link>
           <div className="flex items-center gap-2">
             <ThemeToggle />
             <Separator orientation="vertical" className="h-8" />
             <Button asChild variant="secondary" className="rounded-2xl">
               <Link href="/launchpad">
                 <ShieldCheck className="mr-2 size-4" />
                 Investor view
               </Link>
             </Button>
           </div>
         </div>
       </header>
       <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
         {children}
       </div>
     </div>
   );
 }
 

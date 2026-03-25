 import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
 import { Logo } from "@/components/brand/logo";
 import { ThemeToggle } from "@/components/common/theme-toggle";
 import { Button } from "@/components/ui/button";
 import { Container } from "@/components/shell/container";
 
 export function MarketingNav() {
   return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/65 backdrop-blur-xl supports-[backdrop-filter]:bg-background/55">
      <Container className="flex h-[72px] items-center justify-between">
         <Link href="/" className="flex items-center gap-3">
           <Logo />
         </Link>
 
        <nav className="hidden items-center gap-7 text-[13px] font-medium text-muted-foreground md:flex">
          <Link
            href="/launchpad"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            Launches <ChevronDown className="size-4 opacity-60" />
          </Link>
          <Link
            href="/learn"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            Research <ChevronDown className="size-4 opacity-60" />
          </Link>
          <Link href="/issuer" className="transition-colors hover:text-foreground">
            Issuers
          </Link>
          <Link href="/admin" className="transition-colors hover:text-foreground">
            Operations
          </Link>
         </nav>
 
        <div className="flex items-center gap-2">
           <ThemeToggle />
          <Button
            asChild
            className="rounded-2xl bg-[hsl(var(--ink))] text-white shadow-sm ring-1 ring-black/10 hover:bg-[hsl(var(--ink))]/95"
          >
             <Link href="/launchpad">
               Explore <ArrowRight className="ml-2 size-4" />
             </Link>
           </Button>
         </div>
       </Container>
     </header>
   );
 }
 

 "use client";
 
 import Link from "next/link";
 import { usePathname } from "next/navigation";
 import {
   Bell,
   ChevronDown,
   CreditCard,
   LayoutGrid,
   ShieldCheck,
   Wallet,
 } from "lucide-react";
 import { mockInvestor } from "@/data/session";
 import { formatDateTime, formatUsd } from "@/lib/format";
 import { cn } from "@/lib/utils";
 import { LogoMark } from "@/components/brand/logo";
 import { ThemeToggle } from "@/components/common/theme-toggle";
 import { Avatar, AvatarFallback } from "@/components/ui/avatar";
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
 } from "@/components/ui/dropdown-menu";
 import { Separator } from "@/components/ui/separator";
 import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
 
 const nav = [
   { href: "/launchpad", label: "Launchpad", icon: LayoutGrid },
   { href: "/portfolio", label: "Portfolio", icon: CreditCard },
   { href: "/kyc", label: "Compliance", icon: ShieldCheck },
 ];
 
 export function InvestorNavbar() {
   const pathname = usePathname();
   const unread = mockInvestor.notifications.filter((n) => n.unread).length;
 
   return (
     <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/55">
       <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
         <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2" aria-label="Go to home">
             <LogoMark />
             <div className="hidden leading-tight sm:block">
               <div className="text-sm font-semibold tracking-tight">
                 RWA Launchpad
               </div>
               <div className="text-xs text-muted-foreground">
                 Investor portal
               </div>
             </div>
           </Link>
 
           <Separator orientation="vertical" className="mx-2 hidden h-8 sm:block" />
 
           <nav className="hidden items-center gap-1 sm:flex">
             {nav.map((n) => {
               const active = pathname === n.href || pathname.startsWith(`${n.href}/`);
               return (
                 <Button
                   key={n.href}
                   asChild
                   variant={active ? "secondary" : "ghost"}
                   className={cn("rounded-2xl", active && "text-foreground")}
                 >
                   <Link href={n.href}>
                     <n.icon className="mr-2 size-4" />
                     {n.label}
                   </Link>
                 </Button>
               );
             })}
           </nav>
         </div>
 
         <div className="ml-auto flex items-center gap-2">
           <DropdownMenu>
             <DropdownMenuTrigger asChild>
               <Button variant="secondary" className="rounded-2xl">
                 <Wallet className="mr-2 size-4" />
                 {formatUsd(mockInvestor.walletCashUsd, { compact: true })}
                 <ChevronDown className="ml-2 size-4 opacity-70" />
               </Button>
             </DropdownMenuTrigger>
             <DropdownMenuContent align="end" className="w-80">
               <DropdownMenuLabel>Wallet summary</DropdownMenuLabel>
               <div className="px-2 pb-2 text-sm">
                 <div className="rounded-2xl border bg-card p-3">
                   <div className="flex items-center justify-between">
                     <div className="text-xs text-muted-foreground">Cash wallet</div>
                     <div className="font-semibold">
                       {formatUsd(mockInvestor.walletCashUsd)}
                     </div>
                   </div>
                   <div className="mt-2 flex items-center justify-between">
                     <div className="text-xs text-muted-foreground">Stablecoins</div>
                     <div className="font-semibold">
                       {formatUsd(mockInvestor.stablecoinBalanceUsd)}
                     </div>
                   </div>
                 </div>
               </div>
               <DropdownMenuSeparator />
               <DropdownMenuItem>
                 <CreditCard className="mr-2 size-4" />
                 Add funds (mock)
               </DropdownMenuItem>
               <DropdownMenuItem>
                 <Wallet className="mr-2 size-4" />
                 Withdraw (mock)
               </DropdownMenuItem>
             </DropdownMenuContent>
           </DropdownMenu>
 
           <DropdownMenu>
             <DropdownMenuTrigger asChild>
               <Button variant="ghost" size="icon" className="relative rounded-2xl">
                 <Bell className="size-4" />
                 {unread ? (
                   <span className="absolute right-2 top-2 size-2 rounded-full bg-emerald-500" />
                 ) : null}
               </Button>
             </DropdownMenuTrigger>
             <DropdownMenuContent align="end" className="w-[360px]">
               <DropdownMenuLabel className="flex items-center justify-between">
                 Notifications
                 {unread ? (
                   <Badge className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-600">
                     {unread} new
                   </Badge>
                 ) : null}
               </DropdownMenuLabel>
               <DropdownMenuSeparator />
               <div className="max-h-[360px] overflow-auto p-1">
                 {mockInvestor.notifications.map((n) => (
                   <div
                     key={n.id}
                     className={cn(
                       "rounded-2xl border bg-card p-3",
                       n.unread && "ring-1 ring-emerald-500/30",
                     )}
                   >
                     <div className="flex items-start justify-between gap-3">
                       <div>
                         <div className="text-sm font-semibold">{n.title}</div>
                         <div className="mt-1 text-xs text-muted-foreground">
                           {n.body}
                         </div>
                       </div>
                       {n.unread ? (
                         <span className="mt-1 size-2 rounded-full bg-emerald-500" />
                       ) : null}
                     </div>
                     <div className="mt-2 text-[11px] text-muted-foreground">
                       {formatDateTime(n.date)}
                     </div>
                   </div>
                 ))}
               </div>
             </DropdownMenuContent>
           </DropdownMenu>
 
           <ThemeToggle />
 
           <DropdownMenu>
             <DropdownMenuTrigger asChild>
               <Button variant="ghost" className="rounded-2xl">
                 <Avatar className="mr-2 size-7">
                   <AvatarFallback className="text-xs font-semibold">
                     {mockInvestor.name
                       .split(" ")
                       .slice(0, 2)
                       .map((s) => s[0])
                       .join("")}
                   </AvatarFallback>
                 </Avatar>
                 <span className="hidden text-sm font-medium sm:block">
                   {mockInvestor.name}
                 </span>
                 <ChevronDown className="ml-2 size-4 opacity-70" />
               </Button>
             </DropdownMenuTrigger>
             <DropdownMenuContent align="end" className="w-56">
               <DropdownMenuLabel>Account</DropdownMenuLabel>
               <DropdownMenuSeparator />
               <DropdownMenuItem asChild>
                 <Link href="/kyc">
                   <ShieldCheck className="mr-2 size-4" />
                   Compliance
                 </Link>
               </DropdownMenuItem>
               <DropdownMenuItem asChild>
                 <Link href="/issuer">
                   <LayoutGrid className="mr-2 size-4" />
                   Issuer portal
                 </Link>
               </DropdownMenuItem>
               <DropdownMenuSeparator />
               <DropdownMenuItem>Sign out (mock)</DropdownMenuItem>
             </DropdownMenuContent>
           </DropdownMenu>
 
           <div className="sm:hidden">
             <Sheet>
               <SheetTrigger asChild>
                 <Button variant="secondary" className="rounded-2xl">
                   Menu
                   <ChevronDown className="ml-2 size-4 opacity-70" />
                 </Button>
               </SheetTrigger>
               <SheetContent side="right" className="w-[320px]">
                 <div className="text-sm font-semibold">Navigation</div>
                 <div className="mt-4 space-y-2">
                   {nav.map((n) => (
                     <Button
                       key={n.href}
                       asChild
                       variant="secondary"
                       className="w-full justify-start rounded-2xl"
                     >
                       <Link href={n.href}>
                         <n.icon className="mr-2 size-4" />
                         {n.label}
                       </Link>
                     </Button>
                   ))}
                 </div>
               </SheetContent>
             </Sheet>
           </div>
         </div>
       </div>
     </header>
   );
 }
 

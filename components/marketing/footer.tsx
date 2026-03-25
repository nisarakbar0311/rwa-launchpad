 import Link from "next/link";
 import { Container } from "@/components/shell/container";
 import { Logo } from "@/components/brand/logo";
 import { Separator } from "@/components/ui/separator";
 
 export function Footer() {
   return (
     <footer className="border-t bg-background">
       <Container className="py-12">
         <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
           <div className="max-w-sm">
            <Link href="/" className="inline-flex">
              <Logo />
            </Link>
             <p className="mt-4 text-sm text-muted-foreground">
               A premium launchpad for tokenized real-world assets with a
               compliance-first, institutional product experience.
             </p>
           </div>
 
           <div className="grid grid-cols-2 gap-10 text-sm md:grid-cols-3">
             <div className="space-y-3">
               <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                 Product
               </div>
               <div className="space-y-2">
                 <Link href="/launchpad" className="block hover:text-foreground">
                   Launchpad
                 </Link>
                 <Link href="/portfolio" className="block hover:text-foreground">
                   Portfolio
                 </Link>
                 <Link href="/kyc" className="block hover:text-foreground">
                   KYC
                 </Link>
               </div>
             </div>
             <div className="space-y-3">
               <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                 Company
               </div>
               <div className="space-y-2">
                 <Link href="/learn" className="block hover:text-foreground">
                   Learn
                 </Link>
                 <Link href="/issuer" className="block hover:text-foreground">
                   Issuers
                 </Link>
                 <Link href="/admin" className="block hover:text-foreground">
                   Operations
                 </Link>
               </div>
             </div>
             <div className="space-y-3">
               <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                 Compliance
               </div>
               <div className="space-y-2 text-muted-foreground">
                 <div>Regulated structure</div>
                 <div>Asset-backed</div>
                 <div>Secure custody</div>
               </div>
             </div>
           </div>
         </div>
 
         <Separator className="my-8" />
         <div className="flex flex-col gap-2 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
           <div>© {new Date().getFullYear()} RWA Launchpad. All rights reserved.</div>
           <div>
             This is a frontend MVP with mock data. Not investment advice.
           </div>
         </div>
       </Container>
     </footer>
   );
 }
 

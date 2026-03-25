 import { AlertTriangle, BookOpen, CheckCircle2, Shield } from "lucide-react";
 import { Footer } from "@/components/marketing/footer";
 import { MarketingNav } from "@/components/shell/marketing-nav";
 import { Container } from "@/components/shell/container";
 import { Card, CardContent } from "@/components/ui/card";
 import { Separator } from "@/components/ui/separator";
 
 export default function LearnPage() {
   return (
     <div className="min-h-dvh bg-background">
       <MarketingNav />
       <main>
         <Container className="py-14">
           <div className="max-w-3xl">
             <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
               Learn
             </div>
             <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
               Real-world assets, tokenized
             </h1>
             <p className="mt-4 text-base leading-relaxed text-muted-foreground">
               This educational page explains how tokenized investing can work for
               asset-backed products—without the noisy “crypto” vibe. Everything
               here is informational for the MVP.
             </p>
           </div>
 
           <div className="mt-10 grid gap-5 lg:grid-cols-3">
             <Card className="rounded-3xl shadow-sm">
               <CardContent className="p-6">
                 <div className="flex items-center gap-2 text-sm font-semibold">
                   <BookOpen className="size-4" /> What is tokenized investing?
                 </div>
                 <p className="mt-3 text-sm text-muted-foreground">
                   Tokenization represents economic rights to an asset (or a pool)
                   using digital tokens. In institutional settings, legal structure,
                   custody, and disclosures matter as much as the technology.
                 </p>
               </CardContent>
             </Card>
             <Card className="rounded-3xl shadow-sm">
               <CardContent className="p-6">
                 <div className="flex items-center gap-2 text-sm font-semibold">
                   <Shield className="size-4" /> How the launchpad works
                 </div>
                 <p className="mt-3 text-sm text-muted-foreground">
                   A launchpad is a primary issuance flow: investors complete KYC,
                   review documents, subscribe, and receive settlement + allocations
                   after close.
                 </p>
               </CardContent>
             </Card>
             <Card className="rounded-3xl shadow-sm">
               <CardContent className="p-6">
                 <div className="flex items-center gap-2 text-sm font-semibold">
                   <AlertTriangle className="size-4" /> Risks involved
                 </div>
                 <p className="mt-3 text-sm text-muted-foreground">
                   Market risk, credit risk, liquidity constraints, and operational
                   risk can apply. Projected ROI is illustrative, not guaranteed.
                 </p>
               </CardContent>
             </Card>
           </div>
 
           <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
             <Card className="rounded-3xl shadow-sm">
               <CardContent className="p-6">
                 <div className="text-sm font-semibold">Shariah-compliant investing</div>
                 <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                   Shariah-compliant offerings typically require specific structure,
                   governance, and ongoing oversight. The key is that cashflows,
                   contracts, and underlying activities meet defined criteria.
                 </p>
                 <Separator className="my-5" />
                 <ul className="space-y-3 text-sm text-muted-foreground">
                   {[
                     "Structure aligned with Shariah principles (e.g., sukuk, asset-backed SPV)",
                     "Defined use-of-proceeds and prohibited activity screens",
                     "Independent Shariah board supervision and periodic audit",
                     "Disclosure and ongoing monitoring for material changes",
                   ].map((x) => (
                     <li key={x} className="flex items-start gap-3">
                       <CheckCircle2 className="mt-0.5 size-4 text-emerald-600" />
                       {x}
                     </li>
                   ))}
                 </ul>
               </CardContent>
             </Card>
 
             <Card className="rounded-3xl shadow-sm">
               <CardContent className="p-6">
                 <div className="text-sm font-semibold">FAQs</div>
                 <Separator className="my-4" />
                 <div className="space-y-4 text-sm">
                   <div>
                     <div className="font-medium">Is this investment advice?</div>
                     <div className="mt-1 text-muted-foreground">
                       No. This is a UI MVP with mock data for demonstration.
                     </div>
                   </div>
                   <div>
                     <div className="font-medium">Can I invest with stablecoins?</div>
                     <div className="mt-1 text-muted-foreground">
                       The UI supports a stablecoin payment method selector as a mock.
                     </div>
                   </div>
                   <div>
                     <div className="font-medium">How are tokens priced?</div>
                     <div className="mt-1 text-muted-foreground">
                       This MVP assumes 1 token = $1 net subscription for simplicity.
                     </div>
                   </div>
                 </div>
               </CardContent>
             </Card>
           </div>
         </Container>
       </main>
       <Footer />
     </div>
   );
 }
 

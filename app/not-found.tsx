 import Link from "next/link";
 import { ArrowRight } from "lucide-react";
 import { MarketingNav } from "@/components/shell/marketing-nav";
 import { Footer } from "@/components/marketing/footer";
 import { Container } from "@/components/shell/container";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent } from "@/components/ui/card";
 
 export default function NotFound() {
   return (
     <div className="min-h-dvh bg-background">
       <MarketingNav />
       <main>
         <Container className="py-16">
           <Card className="rounded-3xl shadow-sm">
             <CardContent className="flex flex-col items-center p-12 text-center">
               <div className="text-sm font-semibold text-muted-foreground">
                 404
               </div>
               <div className="mt-2 text-2xl font-semibold tracking-tight">
                 Page not found
               </div>
               <div className="mt-3 max-w-md text-sm text-muted-foreground">
                 The page you’re looking for doesn’t exist. Use the launchpad to
                 browse offerings and explore the MVP.
               </div>
               <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                 <Button asChild className="rounded-2xl">
                   <Link href="/launchpad">
                     Go to Launchpad <ArrowRight className="ml-2 size-4" />
                   </Link>
                 </Button>
                 <Button asChild variant="secondary" className="rounded-2xl">
                   <Link href="/">Back to Landing</Link>
                 </Button>
               </div>
             </CardContent>
           </Card>
         </Container>
       </main>
       <Footer />
     </div>
   );
 }
 

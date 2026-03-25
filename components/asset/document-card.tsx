 import Link from "next/link";
 import { Download, FileText, Link2 } from "lucide-react";
 import type { OfferingDocument } from "@/types/rwa";
 import { formatDate } from "@/lib/format";
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent } from "@/components/ui/card";
 
 export function DocumentCard({ doc }: { doc: OfferingDocument }) {
   return (
     <Card className="rounded-3xl shadow-sm">
       <CardContent className="flex items-start justify-between gap-4 p-5">
         <div className="flex items-start gap-3">
           <div className="grid size-10 place-items-center rounded-2xl bg-secondary ring-1 ring-border">
             <FileText className="size-5" />
           </div>
           <div>
             <div className="flex flex-wrap items-center gap-2">
               <div className="text-sm font-semibold">{doc.title}</div>
               <Badge variant="secondary" className="rounded-xl">
                 {doc.type}
               </Badge>
               {doc.size ? (
                 <Badge variant="outline" className="rounded-xl">
                   {doc.size}
                 </Badge>
               ) : null}
             </div>
             <div className="mt-2 text-sm text-muted-foreground">
               {doc.description}
             </div>
             <div className="mt-3 text-xs text-muted-foreground">
               Updated {formatDate(doc.lastUpdated)}
             </div>
           </div>
         </div>
 
         <Button asChild variant="secondary" className="rounded-2xl">
           <Link href={doc.href}>
             {doc.type === "PDF" ? (
               <Download className="mr-2 size-4" />
             ) : (
               <Link2 className="mr-2 size-4" />
             )}
             {doc.type === "PDF" ? "Download" : "Open"}
           </Link>
         </Button>
       </CardContent>
     </Card>
   );
 }
 

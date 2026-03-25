 import * as React from "react";
 import { cn } from "@/lib/utils";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent } from "@/components/ui/card";
 
 export function EmptyState({
   title,
   description,
   icon,
   action,
   className,
 }: {
   title: string;
   description?: string;
   icon?: React.ReactNode;
   action?: { label: string; onClick: () => void };
   className?: string;
 }) {
   return (
     <Card className={cn("rounded-3xl shadow-sm", className)}>
       <CardContent className="flex flex-col items-center px-6 py-12 text-center">
         {icon ? (
           <div className="mb-4 grid size-12 place-items-center rounded-3xl bg-secondary ring-1 ring-border">
             {icon}
           </div>
         ) : null}
         <div className="text-base font-semibold">{title}</div>
         {description ? (
           <div className="mt-2 max-w-md text-sm text-muted-foreground">
             {description}
           </div>
         ) : null}
         {action ? (
           <Button
             className="mt-6 rounded-2xl"
             variant="secondary"
             onClick={action.onClick}
           >
             {action.label}
           </Button>
         ) : null}
       </CardContent>
     </Card>
   );
 }
 

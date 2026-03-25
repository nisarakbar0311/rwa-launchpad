 import { Skeleton } from "@/components/ui/skeleton";
 
 export default function LoadingLaunchpad() {
   return (
     <div className="space-y-8">
       <div className="space-y-3">
         <Skeleton className="h-4 w-28 rounded-full" />
         <Skeleton className="h-9 w-[420px] rounded-2xl" />
         <Skeleton className="h-4 w-[560px] rounded-full" />
       </div>
       <Skeleton className="h-16 w-full rounded-3xl" />
       <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
         {Array.from({ length: 6 }).map((_, i) => (
           <Skeleton key={i} className="h-[420px] w-full rounded-3xl" />
         ))}
       </div>
     </div>
   );
 }
 

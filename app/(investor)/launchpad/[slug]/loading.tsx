 import { Skeleton } from "@/components/ui/skeleton";
 
 export default function LoadingAssetDetail() {
   return (
     <div className="space-y-8">
       <Skeleton className="aspect-[21/9] w-full rounded-3xl" />
       <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
         <div className="space-y-6">
           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
             {Array.from({ length: 4 }).map((_, i) => (
               <Skeleton key={i} className="h-24 rounded-3xl" />
             ))}
           </div>
           <Skeleton className="h-12 w-[520px] rounded-2xl" />
           <Skeleton className="h-[520px] w-full rounded-3xl" />
         </div>
         <Skeleton className="h-[560px] w-full rounded-3xl" />
       </div>
     </div>
   );
 }
 

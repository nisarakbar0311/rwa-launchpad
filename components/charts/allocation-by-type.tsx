 "use client";
 
import * as React from "react";
 import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
 
 const COLORS = [
   "hsl(var(--chart-1))",
   "hsl(var(--chart-2))",
   "hsl(var(--chart-3))",
   "hsl(var(--chart-4))",
   "hsl(var(--chart-5))",
 ];
 
 export function AllocationByTypeChart({
   data,
 }: {
   data: Array<{ type: string; value: number }>;
 }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-[260px] w-full" />;
   return (
     <div className="h-[260px] w-full">
       <ResponsiveContainer width="100%" height="100%">
         <PieChart>
           <Tooltip
             contentStyle={{
               borderRadius: 16,
               border: "1px solid hsl(var(--border))",
               background: "hsl(var(--popover))",
             }}
             formatter={(value) => `${value}%`}
           />
           <Pie
             data={data}
             dataKey="value"
             nameKey="type"
             innerRadius={70}
             outerRadius={100}
             paddingAngle={2}
           >
             {data.map((_, idx) => (
               <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
             ))}
           </Pie>
         </PieChart>
       </ResponsiveContainer>
     </div>
   );
 }
 

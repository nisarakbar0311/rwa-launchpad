 "use client";
 
import * as React from "react";
 import {
   Area,
   AreaChart,
   CartesianGrid,
   ResponsiveContainer,
   Tooltip,
   XAxis,
   YAxis,
 } from "recharts";
 import { formatUsd } from "@/lib/format";
 
 export function ReturnProjectionChart({
   data,
 }: {
   data: Array<{ month: number; projectedValue: number }>;
 }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-[240px] w-full" />;
   return (
     <div className="h-[240px] w-full">
       <ResponsiveContainer width="100%" height="100%">
         <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
           <defs>
             <linearGradient id="fillPrimary" x1="0" y1="0" x2="0" y2="1">
               <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
               <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.03} />
             </linearGradient>
           </defs>
           <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
           <XAxis
             dataKey="month"
             tickLine={false}
             axisLine={false}
             fontSize={12}
             tickMargin={8}
           />
           <YAxis
             tickLine={false}
             axisLine={false}
             fontSize={12}
             tickMargin={8}
             tickFormatter={(v) => formatUsd(v, { compact: true })}
           />
           <Tooltip
             contentStyle={{
               borderRadius: 16,
               border: "1px solid hsl(var(--border))",
               background: "hsl(var(--popover))",
             }}
             formatter={(value) => formatUsd(Number(value))}
             labelFormatter={(label) => `Month ${label}`}
           />
           <Area
             type="monotone"
             dataKey="projectedValue"
             stroke="hsl(var(--primary))"
             strokeWidth={2}
             fill="url(#fillPrimary)"
           />
         </AreaChart>
       </ResponsiveContainer>
     </div>
   );
 }
 

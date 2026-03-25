 "use client";
 
import * as React from "react";
 import {
   CartesianGrid,
   Line,
   LineChart,
   ResponsiveContainer,
   Tooltip,
   XAxis,
   YAxis,
 } from "recharts";
 import { formatUsd } from "@/lib/format";
 
 export function PortfolioPerformanceChart({
   data,
 }: {
   data: Array<{ label: string; value: number }>;
 }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-[260px] w-full" />;
   return (
     <div className="h-[260px] w-full">
       <ResponsiveContainer width="100%" height="100%">
         <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
           <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
           <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
           <YAxis
             tickLine={false}
             axisLine={false}
             fontSize={12}
             tickFormatter={(v) => formatUsd(v, { compact: true })}
           />
           <Tooltip
             contentStyle={{
               borderRadius: 16,
               border: "1px solid hsl(var(--border))",
               background: "hsl(var(--popover))",
             }}
             formatter={(value) => formatUsd(Number(value))}
           />
           <Line
             type="monotone"
             dataKey="value"
             stroke="hsl(var(--primary))"
             strokeWidth={2.5}
             dot={false}
           />
         </LineChart>
       </ResponsiveContainer>
     </div>
   );
 }
 

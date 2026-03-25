 export function formatUsd(value: number, opts?: { compact?: boolean }) {
   const { compact } = opts ?? {};
   return new Intl.NumberFormat("en-US", {
     style: "currency",
     currency: "USD",
     notation: compact ? "compact" : "standard",
     maximumFractionDigits: compact ? 1 : 0,
   }).format(value);
 }
 
 export function formatPct(value: number, opts?: { digits?: number }) {
   const digits = opts?.digits ?? 1;
   return `${value.toFixed(digits)}%`;
 }
 
 export function formatDate(valueIso: string, opts?: Intl.DateTimeFormatOptions) {
   return new Intl.DateTimeFormat("en-US", {
     year: "numeric",
     month: "short",
     day: "2-digit",
     ...opts,
   }).format(new Date(valueIso));
 }
 
 export function formatDateTime(valueIso: string) {
   return new Intl.DateTimeFormat("en-US", {
     year: "numeric",
     month: "short",
     day: "2-digit",
     hour: "2-digit",
     minute: "2-digit",
   }).format(new Date(valueIso));
 }
 
 export function clamp(n: number, min: number, max: number) {
   return Math.max(min, Math.min(max, n));
 }
 

 "use client";
 
 import * as React from "react";
 import { ThemeProvider } from "@/components/theme-provider";
 import { TooltipProvider } from "@/components/ui/tooltip";
 import { Toaster } from "@/components/ui/sonner";
 
 export function Providers({ children }: { children: React.ReactNode }) {
   return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
       <TooltipProvider delayDuration={150}>
         {children}
         <Toaster richColors closeButton />
       </TooltipProvider>
     </ThemeProvider>
   );
 }
 

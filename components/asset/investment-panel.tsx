 "use client";
 
 import * as React from "react";
import { CheckCircle2, Info, Wallet } from "lucide-react";
 import type { Offering, PaymentMethod } from "@/types/rwa";
 import { clamp, formatPct, formatUsd } from "@/lib/format";
 import { cn } from "@/lib/utils";
import { mockInvestor } from "@/data/session";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent } from "@/components/ui/card";
 import { Checkbox } from "@/components/ui/checkbox";
 import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
 } from "@/components/ui/dialog";
 import { Input } from "@/components/ui/input";
 import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from "@/components/ui/select";
 import { Separator } from "@/components/ui/separator";
 
 export function InvestmentPanel({ offering }: { offering: Offering }) {
   const [amount, setAmount] = React.useState<number>(offering.minInvestmentUsd);
   const [method, setMethod] = React.useState<PaymentMethod>("Cash Wallet");
   const [acceptTerms, setAcceptTerms] = React.useState(false);
   const [ackRisk, setAckRisk] = React.useState(false);
   const [open, setOpen] = React.useState(false);
   const [success, setSuccess] = React.useState(false);
 
   const feePct = offering.financials.subscriptionFeeBps / 10_000;
   const feeUsd = Math.round(amount * feePct);
   const totalUsd = amount + feeUsd;
   const netUsd = amount - feeUsd;
   const estTokens = Math.floor(netUsd); // 1 token = $1 (mock)
 
   const canPreview =
     amount >= offering.minInvestmentUsd && acceptTerms && ackRisk;
  const available =
    method === "Cash Wallet"
      ? mockInvestor.walletCashUsd
      : mockInvestor.stablecoinBalanceUsd;
  const sufficientBalance = totalUsd <= available;
 
   return (
    <Card className="sticky top-20 rounded-3xl shadow-sm">
       <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold tracking-tight">Subscribe</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Place an allocation request during the offering window.
            </div>
          </div>
          <div className="rounded-2xl border bg-secondary/40 px-3 py-2 text-xs">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Wallet className="size-4" />
              Available
            </div>
            <div className="mt-1 font-semibold">{formatUsd(available)}</div>
          </div>
        </div>
 
         <div className="mt-5 space-y-4">
           <div>
             <div className="text-xs font-medium text-muted-foreground">
               Investment amount (USD)
             </div>
             <Input
               className="mt-2 h-11 rounded-2xl"
               inputMode="numeric"
               value={String(amount)}
               onChange={(e) => {
                 const n = Number(e.target.value.replaceAll(",", ""));
                 if (Number.isFinite(n)) setAmount(clamp(Math.floor(n), 0, 250_000));
               }}
             />
             <div className="mt-2 text-xs text-muted-foreground">
               Minimum {formatUsd(offering.minInvestmentUsd)} · Subscription fee{" "}
               {formatPct(offering.financials.subscriptionFeeBps / 100, {
                 digits: 2,
               })}
             </div>
           </div>
 
           <div>
             <div className="text-xs font-medium text-muted-foreground">
               Payment method
             </div>
            <Select
              value={method}
              onValueChange={(v) => setMethod(v as PaymentMethod)}
            >
               <SelectTrigger className="mt-2 h-11 rounded-2xl">
                 <SelectValue />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="Cash Wallet">Cash Wallet</SelectItem>
                 <SelectItem value="Stablecoin Wallet">Stablecoin Wallet</SelectItem>
               </SelectContent>
             </Select>
           </div>
 
           <div className="rounded-2xl border bg-secondary/40 p-4 text-sm">
             <div className="flex items-start justify-between gap-3">
               <div className="text-muted-foreground">Estimated allocation</div>
               <div className="font-semibold">{estTokens.toLocaleString()} tokens</div>
             </div>
             <Separator className="my-3" />
              <div className="flex items-center justify-between gap-3">
                <div className="text-muted-foreground">Amount</div>
                <div className="font-semibold">{formatUsd(amount)}</div>
              </div>
             <div className="flex items-center justify-between gap-3">
               <div className="text-muted-foreground">Subscription fee</div>
               <div className="font-semibold">{formatUsd(feeUsd)}</div>
             </div>
             <div className="mt-2 flex items-center justify-between gap-3">
               <div className="text-muted-foreground">Total</div>
               <div className="font-semibold">{formatUsd(totalUsd)}</div>
             </div>
           </div>
            {!sufficientBalance ? (
              <div className="rounded-2xl border border-destructive/25 bg-destructive/5 p-4 text-xs text-muted-foreground">
                Insufficient balance for the selected payment method. Switch wallet
                or reduce total subscription.
              </div>
            ) : null}
 
           <div className="space-y-3">
             <label className="flex items-start gap-3 rounded-2xl border bg-card p-4">
               <Checkbox
                 checked={acceptTerms}
                 onCheckedChange={(v) => setAcceptTerms(Boolean(v))}
                 className="mt-0.5"
               />
               <div className="text-sm">
                 <div className="font-medium">I accept the terms</div>
                 <div className="mt-1 text-xs text-muted-foreground">
                   I have reviewed the offering memorandum and disclosures.
                 </div>
               </div>
             </label>
 
             <label className="flex items-start gap-3 rounded-2xl border bg-card p-4">
               <Checkbox
                 checked={ackRisk}
                 onCheckedChange={(v) => setAckRisk(Boolean(v))}
                 className="mt-0.5"
               />
               <div className="text-sm">
                 <div className="flex items-center gap-2 font-medium">
                   Risk acknowledgement
                   <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                     <Info className="size-3.5" /> {offering.riskLevel} risk
                   </span>
                 </div>
                 <div className="mt-1 text-xs text-muted-foreground">
                   I understand capital is at risk and returns are not guaranteed.
                 </div>
               </div>
             </label>
           </div>
 
           <Dialog
             open={open}
             onOpenChange={(v) => {
               setOpen(v);
               if (!v) setSuccess(false);
             }}
           >
             <DialogTrigger asChild>
              <Button
                className="h-11 w-full rounded-2xl"
                disabled={!canPreview || !sufficientBalance}
              >
                 Preview investment
               </Button>
             </DialogTrigger>
             <DialogContent className="max-w-lg rounded-3xl">
               {!success ? (
                 <>
                   <DialogHeader>
                     <DialogTitle>Confirm subscription</DialogTitle>
                     <DialogDescription>
                       Review details before confirming. This is a mock flow (no
                       real transaction).
                     </DialogDescription>
                   </DialogHeader>
 
                   <div className="rounded-2xl border bg-card p-4">
                     <div className="text-sm font-semibold">{offering.title}</div>
                     <div className="mt-1 text-xs text-muted-foreground">
                       Payment method:{" "}
                       <span className="font-medium text-foreground">{method}</span>
                     </div>
                     <Separator className="my-3" />
                     <div className="grid gap-2 text-sm">
                       <Row label="Amount" value={formatUsd(amount)} />
                       <Row label="Subscription fee" value={formatUsd(feeUsd)} />
                       <Row label="Net amount" value={formatUsd(netUsd)} />
                       <Row
                         label="Estimated token allocation"
                         value={`${estTokens.toLocaleString()} tokens`}
                       />
                     </div>
                   </div>
 
                   <div className="rounded-2xl border bg-secondary/40 p-4 text-xs text-muted-foreground">
                     By confirming, you acknowledge risks and accept the offering
                     terms. Allocations are subject to final close and compliance.
                   </div>
 
                   <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
                     <Button
                       variant="secondary"
                       className="rounded-2xl"
                       onClick={() => setOpen(false)}
                     >
                       Cancel
                     </Button>
                     <Button
                       className="rounded-2xl"
                       onClick={() => setSuccess(true)}
                     >
                       Confirm investment
                     </Button>
                   </div>
                 </>
               ) : (
                 <div className="py-6 text-center">
                   <div className="mx-auto grid size-12 place-items-center rounded-3xl bg-emerald-600/10 ring-1 ring-emerald-600/20">
                     <CheckCircle2 className="size-6 text-emerald-600" />
                   </div>
                   <div className="mt-4 text-lg font-semibold">Subscription placed</div>
                   <div className="mt-2 text-sm text-muted-foreground">
                     Your order for <span className="font-medium">{formatUsd(amount)}</span>{" "}
                     has been created. Settlement and allocations will reflect
                     after launch close.
                   </div>
                   <div className="mt-6 flex justify-center">
                     <Button className="rounded-2xl" onClick={() => setOpen(false)}>
                       Done
                     </Button>
                   </div>
                 </div>
               )}
             </DialogContent>
           </Dialog>
          <Button
            variant="secondary"
            className={cn(
              "h-11 w-full rounded-2xl",
              (!canPreview || !sufficientBalance) && "opacity-70",
            )}
            disabled={!canPreview || !sufficientBalance}
            onClick={() => setOpen(true)}
          >
            Review & confirm
          </Button>
         </div>
       </CardContent>
     </Card>
   );
 }
 
 function Row({ label, value }: { label: string; value: string }) {
   return (
     <div className="flex items-center justify-between gap-3">
       <div className="text-muted-foreground">{label}</div>
       <div className="font-semibold">{value}</div>
     </div>
   );
 }
 

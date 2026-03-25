 "use client";
 
 import * as React from "react";
 import {
   ArrowRight,
   CheckCircle2,
   FileUp,
   Info,
   Save,
   ShieldCheck,
 } from "lucide-react";
 import { cn } from "@/lib/utils";
 import { formatUsd } from "@/lib/format";
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent } from "@/components/ui/card";
 import { Input } from "@/components/ui/input";
 import { Progress } from "@/components/ui/progress";
 import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from "@/components/ui/select";
 import { Separator } from "@/components/ui/separator";
 import { Switch } from "@/components/ui/switch";
 import { Textarea } from "@/components/ui/textarea";
 
type StepId =
  | "basic"
  | "financials"
  | "legal"
  | "tokenization"
  | "documents"
  | "review";
 
 const steps: Array<{ id: StepId; title: string; description: string }> = [
   {
     id: "basic",
     title: "Basic information",
     description: "Asset details and description.",
   },
   {
     id: "financials",
     title: "Financial setup",
     description: "Target raise, ROI, and investor terms.",
   },
   {
     id: "legal",
     title: "Legal & compliance",
     description: "Jurisdiction, SPV, and Shariah settings.",
   },
  {
    id: "tokenization",
    title: "Tokenization & listing strategy",
    description: "Tokenize first, launch via Launchpad, trade on DEX, and list on CEX after readiness.",
  },
   {
     id: "documents",
     title: "Upload documents",
     description: "Valuation, OM, and compliance files (mock).",
   },
   { id: "review", title: "Review & submit", description: "Final checks." },
 ];
 
type FormState = {
  name: string;
  type: string;
  location: string;
  shortDescription: string;
  targetRaiseUsd: number;
  minInvestmentUsd: number;
  roiPct: number;
  durationMonths: number;
  payoutFrequency: string;
  spvName: string;
  jurisdiction: string;
  offeringType: string;
  shariah: boolean;
  notes: string;

  tokenSymbol: string;
  tokenSupply: number;
  blockchainNetwork: string;
  tokenStandard: string;
  initialLaunchVenue: string;
  dexListingTarget: string;
  cexListingTarget: string;
  liquidityAllocationPercent: number;
  treasuryAllocationPercent: number;
  investorAllocationPercent: number;
  vestingNotes: string;
  marketMakingNotes: string;
};

 export default function SubmitAssetPage() {
   const [step, setStep] = React.useState<StepId>("basic");
   const [draftSaved, setDraftSaved] = React.useState(false);
   const [submitted, setSubmitted] = React.useState(false);
 
  const [form, setForm] = React.useState<FormState>({
     name: "Abu Dhabi Logistics Warehouse",
     type: "Real Estate",
     location: "Khalifa Industrial Zone, Abu Dhabi, UAE",
     shortDescription:
       "Stabilized warehouse asset with blue-chip tenants and inflation-linked leases.",
     targetRaiseUsd: 12_000_000,
     minInvestmentUsd: 2_000,
     roiPct: 10.6,
     durationMonths: 36,
     payoutFrequency: "Quarterly",
     spvName: "AD Logistics SPV Ltd.",
     jurisdiction: "ADGM, UAE",
     offeringType: "Asset-backed token",
     shariah: true,
     notes:
       "Structure includes reserve account and independent valuation; draft data room being prepared.",

    // Tokenization + exchange journey setup
    tokenSymbol: "RWA-ADL-01",
    tokenSupply: 12_000_000,
    blockchainNetwork: "Ethereum",
    tokenStandard: "ERC-20",
    initialLaunchVenue: "Launchpad (Primary Offering)",
    dexListingTarget: "2026-05-15",
    cexListingTarget: "2026-08-30",
    liquidityAllocationPercent: 35,
    treasuryAllocationPercent: 40,
    investorAllocationPercent: 25,
    vestingNotes:
      "Investor allocations are locked until token settlement. Vesting begins after DEX enablement (mock).",
    marketMakingNotes:
      "Liquidity and quote bands are staged: DEX activation first, then tighter CEX-ready liquidity (mock).",
   });
 
   const idx = steps.findIndex((s) => s.id === step);
   const progress = Math.round(((idx + 1) / steps.length) * 100);
 
   const errors = validate(step, form);
   const canContinue = errors.length === 0;
 
   return (
     <div className="space-y-8">
       <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
         <div>
           <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
             Submit asset
           </div>
           <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
             Create a new offering
           </h1>
           <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
             A clean wizard to capture terms, compliance settings, and documents.
           </p>
         </div>
         <div className="flex gap-2">
           <Button
             variant="secondary"
             className="rounded-2xl"
             onClick={() => {
               setDraftSaved(true);
               window.setTimeout(() => setDraftSaved(false), 1600);
             }}
           >
             <Save className="mr-2 size-4" />
             Save draft
           </Button>
           <Button
             className="rounded-2xl"
             disabled={step !== "review" || !canContinue}
             onClick={() => setSubmitted(true)}
           >
             Submit for review <ArrowRight className="ml-2 size-4" />
           </Button>
         </div>
       </div>
 
       {draftSaved ? (
         <div className="rounded-3xl border border-emerald-600/20 bg-emerald-600/5 px-5 py-4 text-sm">
           <div className="flex items-center gap-2 font-medium text-emerald-700 dark:text-emerald-400">
             <CheckCircle2 className="size-4" /> Draft saved (mock)
           </div>
         </div>
       ) : null}
 
       {submitted ? (
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-8">
             <div className="mx-auto max-w-2xl text-center">
               <div className="mx-auto grid size-12 place-items-center rounded-3xl bg-emerald-600/10 ring-1 ring-emerald-600/20">
                 <ShieldCheck className="size-6 text-emerald-600" />
               </div>
               <div className="mt-4 text-xl font-semibold">Submitted for review</div>
               <div className="mt-2 text-sm text-muted-foreground">
                 Your offering has been queued for compliance and operations review.
                 This is a frontend-only MVP; no backend workflow is executed.
               </div>
             </div>
           </CardContent>
         </Card>
       ) : null}
 
       <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
             <div className="flex items-center justify-between gap-4">
               <div>
                 <div className="text-sm font-semibold">{steps[idx].title}</div>
                 <div className="mt-1 text-xs text-muted-foreground">
                   {steps[idx].description}
                 </div>
               </div>
               <Badge variant="secondary" className="rounded-xl">
                 Step {idx + 1} / {steps.length}
               </Badge>
             </div>
 
             <div className="mt-5">
               <Progress value={progress} className="h-2 rounded-full" />
               <div className="mt-2 text-xs text-muted-foreground">
                 Progress: {progress}%
               </div>
             </div>
 
             {errors.length ? (
               <div className="mt-5 rounded-2xl border border-destructive/25 bg-destructive/5 p-4 text-sm text-muted-foreground">
                 <div className="flex items-center gap-2 font-medium text-destructive">
                   <Info className="size-4" /> Please fix the following:
                 </div>
                 <ul className="mt-3 list-disc space-y-1 pl-5">
                   {errors.map((e) => (
                     <li key={e}>{e}</li>
                   ))}
                 </ul>
               </div>
             ) : null}
 
             <Separator className="my-6" />
 
             {step === "basic" ? (
               <div className="grid gap-4 sm:grid-cols-2">
                 <Field label="Asset name">
                   <Input
                     className="h-11 rounded-2xl"
                     value={form.name}
                     onChange={(e) => setForm({ ...form, name: e.target.value })}
                   />
                 </Field>
                 <Field label="Type">
                   <Select
                     value={form.type}
                     onValueChange={(v) => setForm({ ...form, type: v })}
                   >
                     <SelectTrigger className="h-11 rounded-2xl">
                       <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                       <SelectItem value="Real Estate">Real estate</SelectItem>
                       <SelectItem value="Sukuk">Sukuk</SelectItem>
                       <SelectItem value="Private Credit">Private credit</SelectItem>
                       <SelectItem value="Fund">Fund</SelectItem>
                       <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                     </SelectContent>
                   </Select>
                 </Field>
                 <Field label="Location" className="sm:col-span-2">
                   <Input
                     className="h-11 rounded-2xl"
                     value={form.location}
                     onChange={(e) =>
                       setForm({ ...form, location: e.target.value })
                     }
                   />
                 </Field>
                 <Field label="Short description" className="sm:col-span-2">
                   <Textarea
                     className="rounded-2xl"
                     value={form.shortDescription}
                     onChange={(e) =>
                       setForm({ ...form, shortDescription: e.target.value })
                     }
                   />
                 </Field>
               </div>
             ) : null}
 
             {step === "financials" ? (
               <div className="grid gap-4 sm:grid-cols-2">
                 <Field label="Target raise (USD)">
                   <Input
                     className="h-11 rounded-2xl"
                     value={String(form.targetRaiseUsd)}
                     onChange={(e) =>
                       setForm({ ...form, targetRaiseUsd: Number(e.target.value) })
                     }
                   />
                 </Field>
                 <Field label="Minimum investment (USD)">
                   <Input
                     className="h-11 rounded-2xl"
                     value={String(form.minInvestmentUsd)}
                     onChange={(e) =>
                       setForm({
                         ...form,
                         minInvestmentUsd: Number(e.target.value),
                       })
                     }
                   />
                 </Field>
                 <Field label="Projected ROI (annual %)">
                   <Input
                     className="h-11 rounded-2xl"
                     value={String(form.roiPct)}
                     onChange={(e) =>
                       setForm({ ...form, roiPct: Number(e.target.value) })
                     }
                   />
                 </Field>
                 <Field label="Duration (months)">
                   <Input
                     className="h-11 rounded-2xl"
                     value={String(form.durationMonths)}
                     onChange={(e) =>
                       setForm({ ...form, durationMonths: Number(e.target.value) })
                     }
                   />
                 </Field>
                 <Field label="Payout frequency" className="sm:col-span-2">
                   <Select
                     value={form.payoutFrequency}
                     onValueChange={(v) => setForm({ ...form, payoutFrequency: v })}
                   >
                     <SelectTrigger className="h-11 rounded-2xl">
                       <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                       <SelectItem value="Monthly">Monthly</SelectItem>
                       <SelectItem value="Quarterly">Quarterly</SelectItem>
                       <SelectItem value="Semi-Annual">Semi-annual</SelectItem>
                       <SelectItem value="Annual">Annual</SelectItem>
                     </SelectContent>
                   </Select>
                 </Field>
               </div>
             ) : null}
 
             {step === "legal" ? (
               <div className="grid gap-4 sm:grid-cols-2">
                 <Field label="SPV name">
                   <Input
                     className="h-11 rounded-2xl"
                     value={form.spvName}
                     onChange={(e) => setForm({ ...form, spvName: e.target.value })}
                   />
                 </Field>
                 <Field label="Jurisdiction">
                   <Input
                     className="h-11 rounded-2xl"
                     value={form.jurisdiction}
                     onChange={(e) =>
                       setForm({ ...form, jurisdiction: e.target.value })
                     }
                   />
                 </Field>
                 <Field label="Offering type" className="sm:col-span-2">
                   <Input
                     className="h-11 rounded-2xl"
                     value={form.offeringType}
                     onChange={(e) =>
                       setForm({ ...form, offeringType: e.target.value })
                     }
                   />
                 </Field>
                 <div className="flex items-center justify-between rounded-2xl border bg-card px-4 py-3 sm:col-span-2">
                   <div>
                     <div className="text-sm font-semibold">Shariah compliant</div>
                     <div className="mt-1 text-xs text-muted-foreground">
                       Enable Shariah structuring and disclosures.
                     </div>
                   </div>
                   <Switch
                     checked={form.shariah}
                     onCheckedChange={(v) => setForm({ ...form, shariah: v })}
                   />
                 </div>
                 <Field label="Notes" className="sm:col-span-2">
                   <Textarea
                     className="rounded-2xl"
                     value={form.notes}
                     onChange={(e) => setForm({ ...form, notes: e.target.value })}
                   />
                 </Field>
               </div>
             ) : null}
 
            {step === "tokenization" ? (
              <div className="space-y-6">
                <div className="rounded-2xl border bg-secondary/30 p-4">
                  <div className="text-sm font-semibold">Tokenization-first lifecycle</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Asset will be tokenized first, launched via the Launchpad for primary allocation,
                    enabled for trading on DEX, and then moved toward CEX listing when readiness
                    approvals are complete.
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Token symbol">
                    <Input
                      className="h-11 rounded-2xl"
                      value={form.tokenSymbol}
                      onChange={(e) => setForm({ ...form, tokenSymbol: e.target.value })}
                    />
                  </Field>
                  <Field label="Total token supply (mock)">
                    <Input
                      className="h-11 rounded-2xl"
                      value={String(form.tokenSupply)}
                      onChange={(e) =>
                        setForm({ ...form, tokenSupply: Number(e.target.value) })
                      }
                    />
                  </Field>
                  <Field label="Blockchain / network">
                    <Input
                      className="h-11 rounded-2xl"
                      value={form.blockchainNetwork}
                      onChange={(e) =>
                        setForm({ ...form, blockchainNetwork: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Token standard">
                    <Input
                      className="h-11 rounded-2xl"
                      value={form.tokenStandard}
                      onChange={(e) =>
                        setForm({ ...form, tokenStandard: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Initial launch venue" className="sm:col-span-2">
                    <Input
                      className="h-11 rounded-2xl"
                      value={form.initialLaunchVenue}
                      onChange={(e) =>
                        setForm({ ...form, initialLaunchVenue: e.target.value })
                      }
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="DEX listing target (date)">
                    <Input
                      type="date"
                      className="h-11 rounded-2xl"
                      value={form.dexListingTarget}
                      onChange={(e) =>
                        setForm({ ...form, dexListingTarget: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Future CEX listing target (date)">
                    <Input
                      type="date"
                      className="h-11 rounded-2xl"
                      value={form.cexListingTarget}
                      onChange={(e) =>
                        setForm({ ...form, cexListingTarget: e.target.value })
                      }
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Liquidity allocation %">
                    <Input
                      className="h-11 rounded-2xl"
                      value={String(form.liquidityAllocationPercent)}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          liquidityAllocationPercent: Number(e.target.value),
                        })
                      }
                    />
                  </Field>
                  <Field label="Treasury allocation %">
                    <Input
                      className="h-11 rounded-2xl"
                      value={String(form.treasuryAllocationPercent)}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          treasuryAllocationPercent: Number(e.target.value),
                        })
                      }
                    />
                  </Field>
                  <Field label="Investor allocation %">
                    <Input
                      className="h-11 rounded-2xl"
                      value={String(form.investorAllocationPercent)}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          investorAllocationPercent: Number(e.target.value),
                        })
                      }
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Vesting / lockup notes">
                    <Textarea
                      className="rounded-2xl"
                      value={form.vestingNotes}
                      onChange={(e) =>
                        setForm({ ...form, vestingNotes: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Market-making / listing readiness notes">
                    <Textarea
                      className="rounded-2xl"
                      value={form.marketMakingNotes}
                      onChange={(e) =>
                        setForm({ ...form, marketMakingNotes: e.target.value })
                      }
                    />
                  </Field>
                </div>
              </div>
            ) : null}

             {step === "documents" ? (
               <div className="space-y-4">
                 <UploadCard title="Valuation report" />
                 <UploadCard title="Offering memorandum" />
                 <UploadCard title="Legal structure & compliance" />
               </div>
             ) : null}
 
             {step === "review" ? (
               <div className="space-y-4">
                 <div className="rounded-2xl border bg-secondary/40 p-4 text-sm text-muted-foreground">
                   Review the summary on the right. In a real product, this step
                   would run validations, create a draft offering, and submit to
                   an approval workflow.
                 </div>
               </div>
             ) : null}
 
             <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:justify-between">
               <Button
                 variant="secondary"
                 className="rounded-2xl"
                 onClick={() => setStep(steps[Math.max(0, idx - 1)].id)}
                 disabled={idx === 0}
               >
                 Back
               </Button>
               <Button
                 className="rounded-2xl"
                 onClick={() => setStep(steps[Math.min(steps.length - 1, idx + 1)].id)}
                 disabled={!canContinue || idx === steps.length - 1}
               >
                 Continue <ArrowRight className="ml-2 size-4" />
               </Button>
             </div>
           </CardContent>
         </Card>
 
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
             <div className="text-sm font-semibold">Summary</div>
             <div className="mt-1 text-sm text-muted-foreground">
               Snapshot of entered terms.
             </div>
             <Separator className="my-4" />
             <div className="space-y-3 text-sm">
               <SummaryRow label="Asset" value={form.name} />
               <SummaryRow label="Type" value={form.type} />
               <SummaryRow label="Location" value={form.location} />
               <Separator />
               <SummaryRow
                 label="Target raise"
                 value={formatUsd(form.targetRaiseUsd, { compact: true })}
               />
               <SummaryRow label="Min investment" value={formatUsd(form.minInvestmentUsd)} />
               <SummaryRow label="ROI (annual)" value={`${form.roiPct}%`} />
               <SummaryRow label="Duration" value={`${form.durationMonths} months`} />
               <SummaryRow label="Payouts" value={form.payoutFrequency} />
               <Separator />
               <SummaryRow label="SPV" value={form.spvName} />
               <SummaryRow label="Jurisdiction" value={form.jurisdiction} />
               <SummaryRow
                 label="Shariah"
                 value={
                   <Badge
                     className={cn(
                       "rounded-xl",
                       form.shariah
                         ? "bg-emerald-600 text-white hover:bg-emerald-600"
                         : "bg-secondary text-foreground hover:bg-secondary",
                     )}
                   >
                     {form.shariah ? "Enabled" : "No"}
                   </Badge>
                 }
               />
              <Separator />
              <SummaryRow
                label="Token"
                value={`${form.tokenSymbol} · ${form.tokenStandard}`}
              />
              <SummaryRow
                label="Token supply"
                value={`${form.tokenSupply.toLocaleString()} tokens`}
              />
              <SummaryRow label="Network" value={form.blockchainNetwork} />
              <SummaryRow
                label="Launch sequence"
                value="Launchpad (primary) → DEX (first trading) → CEX (later listing)"
              />
              <SummaryRow
                label="Allocation split"
                value={`${form.liquidityAllocationPercent}% liquidity · ${form.treasuryAllocationPercent}% treasury · ${form.investorAllocationPercent}% investor`}
              />
              <SummaryRow
                label="Target listing path"
                value={`DEX target: ${form.dexListingTarget} · CEX target: ${form.cexListingTarget}`}
              />
              <SummaryRow
                label="Vesting & market notes"
                value={
                  <>
                    <span className="block text-xs text-muted-foreground">
                      {form.vestingNotes.slice(0, 70)}
                      {form.vestingNotes.length > 70 ? "…" : ""}
                    </span>
                    <span className="block mt-1 text-xs text-muted-foreground">
                      {form.marketMakingNotes.slice(0, 70)}
                      {form.marketMakingNotes.length > 70 ? "…" : ""}
                    </span>
                  </>
                }
              />
             </div>
           </CardContent>
         </Card>
       </div>
     </div>
   );
 }
 
function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
   return (
    <div className={cn("space-y-2", className)}>
       <div className="text-xs font-medium text-muted-foreground">{label}</div>
       {children}
     </div>
   );
 }
 
 function SummaryRow({
   label,
   value,
 }: {
   label: string;
   value: React.ReactNode;
 }) {
   return (
     <div className="flex items-start justify-between gap-3">
       <div className="text-muted-foreground">{label}</div>
       <div className="text-right font-medium text-foreground">{value}</div>
     </div>
   );
 }
 
 function UploadCard({ title }: { title: string }) {
   return (
     <div className="rounded-3xl border bg-card p-6">
       <div className="flex items-center gap-3">
         <div className="grid size-10 place-items-center rounded-2xl bg-secondary ring-1 ring-border">
           <FileUp className="size-5" />
         </div>
         <div>
           <div className="text-sm font-semibold">{title}</div>
           <div className="mt-1 text-xs text-muted-foreground">
             Drag & drop or browse to upload (mock).
           </div>
         </div>
       </div>
       <div className="mt-5 rounded-2xl border border-dashed bg-secondary/30 p-6 text-center">
         <div className="text-sm font-medium">Upload area</div>
         <div className="mt-2 text-xs text-muted-foreground">
           Accepted: PDF, JPG, PNG up to 10MB
         </div>
       </div>
     </div>
   );
 }
 
function validate(step: StepId, form: FormState) {
   const errs: string[] = [];
   if (step === "basic") {
     if (!form.name?.trim()) errs.push("Asset name is required.");
     if (!form.location?.trim()) errs.push("Location is required.");
     if (!form.shortDescription?.trim()) errs.push("Short description is required.");
   }
   if (step === "financials") {
     if (!(form.targetRaiseUsd > 0)) errs.push("Target raise must be greater than 0.");
     if (!(form.minInvestmentUsd > 0))
       errs.push("Minimum investment must be greater than 0.");
     if (!(form.roiPct > 0 && form.roiPct < 40))
       errs.push("Projected ROI should be between 0% and 40%.");
     if (!(form.durationMonths >= 6 && form.durationMonths <= 120))
       errs.push("Duration should be between 6 and 120 months.");
   }
   if (step === "legal") {
     if (!form.spvName?.trim()) errs.push("SPV name is required.");
     if (!form.jurisdiction?.trim()) errs.push("Jurisdiction is required.");
     if (!form.offeringType?.trim()) errs.push("Offering type is required.");
   }
  if (step === "tokenization") {
    if (!form.tokenSymbol?.trim()) errs.push("Token symbol is required.");
    if (!(form.tokenSupply > 0)) errs.push("Token supply must be greater than 0.");
    if (!form.blockchainNetwork?.trim())
      errs.push("Blockchain / network is required.");
    if (!form.tokenStandard?.trim()) errs.push("Token standard is required.");
    if (!form.dexListingTarget?.trim())
      errs.push("DEX listing target date is required.");
    if (!form.cexListingTarget?.trim())
      errs.push("CEX listing target date is required.");

    const sum =
      form.liquidityAllocationPercent +
      form.treasuryAllocationPercent +
      form.investorAllocationPercent;
    if (sum !== 100)
      errs.push("Allocation split must add up to 100%.");
  }
   return errs;
 }
 

 "use client";
 
 import * as React from "react";
 import {
   AlertTriangle,
   BadgeCheck,
   FileUp,
   IdCard,
   MapPin,
   ScanFace,
   Shield,
 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
 import { kycOverallStatus, kycSteps as kycStepsSeed } from "@/data/kyc";
 import type { KycStepState } from "@/types/rwa";
 import { cn } from "@/lib/utils";
 import { KycStepper } from "@/components/kyc/kyc-stepper";
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent } from "@/components/ui/card";
 import { Input } from "@/components/ui/input";
 import { Separator } from "@/components/ui/separator";
 import { Textarea } from "@/components/ui/textarea";
 
const stepMeta: Record<
  KycStepState["stepId"],
  { icon: LucideIcon; title: string }
> = {
   personal: { icon: Shield, title: "Personal details" },
   "id-document": { icon: IdCard, title: "Identity document upload" },
   selfie: { icon: ScanFace, title: "Selfie verification" },
   address: { icon: MapPin, title: "Address verification" },
   risk: { icon: AlertTriangle, title: "Risk profile & suitability" },
   review: { icon: BadgeCheck, title: "Review & submit" },
 };
 
 export default function KycPage() {
   const [steps, setSteps] = React.useState<KycStepState[]>(kycStepsSeed);
   const [active, setActive] = React.useState<KycStepState["stepId"]>("address");
 
   const activeStep = steps.find((s) => s.stepId === active)!;
   const Icon = stepMeta[active].icon;
 
   function markSubmitted(stepId: KycStepState["stepId"]) {
     setSteps((prev) =>
       prev.map((s) =>
         s.stepId === stepId
           ? { ...s, status: "Submitted" }
           : s.status === "Not Started" && s.stepId !== "review"
             ? s
             : s,
       ),
     );
   }
 
   const statusColor =
     kycOverallStatus === "Approved"
       ? "bg-emerald-600 text-white hover:bg-emerald-600"
       : kycOverallStatus === "Rejected"
         ? "bg-destructive text-white hover:bg-destructive"
         : "bg-primary text-primary-foreground hover:bg-primary";
 
   return (
     <div className="space-y-8">
       <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
         <div>
           <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
             Compliance
           </div>
           <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
             KYC & investor suitability
           </h1>
           <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
             Complete onboarding to access allocations and participate in launches.
           </p>
         </div>
         <Badge className={cn("rounded-2xl px-3 py-1", statusColor)}>
           Overall status: {kycOverallStatus}
         </Badge>
       </div>
 
       <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
         <div className="space-y-4">
           <Card className="rounded-3xl shadow-sm">
             <CardContent className="p-6">
               <div className="text-sm font-semibold">Progress</div>
               <div className="mt-1 text-sm text-muted-foreground">
                 Steps required before investing.
               </div>
               <Separator className="my-4" />
               <KycStepper steps={steps} activeStepId={active} onSelect={setActive} />
             </CardContent>
           </Card>
 
           <Card className="rounded-3xl border-emerald-600/15 bg-emerald-600/5 shadow-sm">
             <CardContent className="p-6">
               <div className="flex items-center gap-2 text-sm font-semibold">
                 <Shield className="size-4 text-emerald-600" />
                 Compliance note
               </div>
               <div className="mt-2 text-sm text-muted-foreground">
                 This MVP mirrors a regulated onboarding flow: identity checks,
                 suitability, and required disclosures before allocation.
               </div>
             </CardContent>
           </Card>
         </div>
 
         <Card className="rounded-3xl shadow-sm">
           <CardContent className="p-6">
             <div className="flex items-center gap-3">
               <div className="grid size-10 place-items-center rounded-2xl bg-secondary ring-1 ring-border">
                 <Icon className="size-5" />
               </div>
               <div>
                 <div className="text-sm font-semibold">{stepMeta[active].title}</div>
                 <div className="mt-0.5 text-xs text-muted-foreground">
                   Status: {activeStep.status}
                 </div>
               </div>
             </div>
 
             <Separator className="my-5" />
 
             {active === "personal" ? (
               <div className="grid gap-4 sm:grid-cols-2">
                 <Field label="Legal first name">
                   <Input className="h-11 rounded-2xl" placeholder="Nisara" />
                 </Field>
                 <Field label="Legal last name">
                   <Input className="h-11 rounded-2xl" placeholder="Akbar" />
                 </Field>
                 <Field label="Date of birth">
                   <Input className="h-11 rounded-2xl" placeholder="YYYY-MM-DD" />
                 </Field>
                 <Field label="Nationality">
                   <Input className="h-11 rounded-2xl" placeholder="UAE" />
                 </Field>
                 <Field label="Email" className="sm:col-span-2">
                   <Input className="h-11 rounded-2xl" placeholder="you@company.com" />
                 </Field>
               </div>
             ) : null}
 
             {active === "id-document" ? (
               <UploadStep
                 title="Upload passport or national ID"
                 description="We accept JPG/PNG/PDF up to 10MB (mock)."
               />
             ) : null}
 
             {active === "selfie" ? (
               <UploadStep
                 title="Selfie verification"
                 description="Capture a selfie for liveness checks (mock)."
                 hint="Tip: Use a well-lit environment."
               />
             ) : null}
 
             {active === "address" ? (
               <div className="space-y-4">
                 <UploadStep
                   title="Proof of address"
                   description="Utility bill / bank statement dated within 90 days (mock)."
                 />
                 <div className="grid gap-4 sm:grid-cols-2">
                   <Field label="Address line 1">
                     <Input className="h-11 rounded-2xl" placeholder="Street / building" />
                   </Field>
                   <Field label="City">
                     <Input className="h-11 rounded-2xl" placeholder="Dubai" />
                   </Field>
                   <Field label="Postal code">
                     <Input className="h-11 rounded-2xl" placeholder="00000" />
                   </Field>
                   <Field label="Country">
                     <Input className="h-11 rounded-2xl" placeholder="United Arab Emirates" />
                   </Field>
                 </div>
               </div>
             ) : null}
 
             {active === "risk" ? (
               <div className="space-y-4">
                 <Field label="Investment objective">
                   <Input className="h-11 rounded-2xl" placeholder="Income + moderate growth" />
                 </Field>
                 <Field label="Risk tolerance">
                   <Input className="h-11 rounded-2xl" placeholder="Medium" />
                 </Field>
                 <Field label="Experience with alternative assets">
                   <Textarea className="rounded-2xl" placeholder="Briefly describe your experience…" />
                 </Field>
               </div>
             ) : null}
 
             {active === "review" ? (
               <div className="rounded-2xl border bg-secondary/40 p-4 text-sm text-muted-foreground">
                 Review all details and submit for compliance approval. In a real
                 product, this would trigger verification checks and a review SLA.
               </div>
             ) : null}
 
             <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
               <Button
                 variant="secondary"
                 className="rounded-2xl"
                 onClick={() => {
                   const idx = steps.findIndex((s) => s.stepId === active);
                   if (idx > 0) setActive(steps[idx - 1].stepId);
                 }}
               >
                 Back
               </Button>
               <Button
                 className="rounded-2xl"
                 onClick={() => {
                   markSubmitted(active);
                   const idx = steps.findIndex((s) => s.stepId === active);
                   if (idx < steps.length - 1) setActive(steps[idx + 1].stepId);
                 }}
               >
                 Save & continue
               </Button>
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
 
 function UploadStep({
   title,
   description,
   hint,
 }: {
   title: string;
   description: string;
   hint?: string;
 }) {
   return (
     <div className="space-y-4">
       <div className="rounded-3xl border bg-card p-6">
         <div className="flex items-center gap-3">
           <div className="grid size-10 place-items-center rounded-2xl bg-secondary ring-1 ring-border">
             <FileUp className="size-5" />
           </div>
           <div>
             <div className="text-sm font-semibold">{title}</div>
             <div className="mt-1 text-xs text-muted-foreground">{description}</div>
           </div>
         </div>
         <div className="mt-5 rounded-2xl border border-dashed bg-secondary/30 p-6 text-center">
           <div className="text-sm font-medium">Drag & drop to upload</div>
           <div className="mt-2 text-xs text-muted-foreground">
             or click to browse (mock)
           </div>
         </div>
         {hint ? (
           <div className="mt-3 text-xs text-muted-foreground">{hint}</div>
         ) : null}
       </div>
     </div>
   );
 }
 

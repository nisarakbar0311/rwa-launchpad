 import type { KycOverallStatus, KycStepState } from "@/types/rwa";
 
 export const kycOverallStatus: KycOverallStatus = "In Review";
 
 export const kycSteps: KycStepState[] = [
   { stepId: "personal", title: "Personal details", status: "Submitted" },
   { stepId: "id-document", title: "Identity document", status: "Submitted" },
   { stepId: "selfie", title: "Selfie verification", status: "Submitted" },
   { stepId: "address", title: "Address verification", status: "In Progress" },
   { stepId: "risk", title: "Risk profile", status: "Not Started" },
   { stepId: "review", title: "Review & submit", status: "Not Started" },
 ];
 

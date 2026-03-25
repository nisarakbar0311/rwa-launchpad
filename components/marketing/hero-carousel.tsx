 "use client";
 
 import * as React from "react";
 import Image from "next/image";
 import Link from "next/link";
 import { motion } from "framer-motion";
 import { ArrowRight, MapPin } from "lucide-react";
 import type { Offering } from "@/types/rwa";
 import { formatPct, formatUsd } from "@/lib/format";
 import { ShariahBadge } from "@/components/common/shariah-badge";
 import { Button } from "@/components/ui/button";
 import { Progress } from "@/components/ui/progress";
 import {
   Carousel,
   CarouselApi,
   CarouselContent,
   CarouselItem,
 } from "@/components/ui/carousel";
 
 export function HeroCarousel({ items }: { items: Offering[] }) {
  const [mounted, setMounted] = React.useState(false);
   const [api, setApi] = React.useState<CarouselApi>();
   const [index, setIndex] = React.useState(0);
 
  React.useEffect(() => setMounted(true), []);

   React.useEffect(() => {
     if (!api) return;
     const onSelect = () => setIndex(api.selectedScrollSnap());
     onSelect();
     api.on("select", onSelect);
     api.on("reInit", onSelect);
     return () => {
       api.off("select", onSelect);
     };
   }, [api]);
 
   React.useEffect(() => {
     if (!api) return;
     const id = window.setInterval(() => {
       if (document.visibilityState !== "visible") return;
       api.scrollNext();
     }, 7000);
     return () => window.clearInterval(id);
   }, [api]);
 
   return (
     <div className="relative">
      {!mounted ? (
        // SSR-safe placeholder: avoids hydration mismatches from carousel/formatting/Embla.
        <div className="h-[520px] w-full rounded-[28px] bg-secondary/40 ring-1 ring-border/70 p-4" />
      ) : (
        <>
          <Carousel
            setApi={setApi}
            opts={{ loop: true, align: "start" }}
            className="rounded-[28px]"
          >
            <CarouselContent className="-ml-4">
              {items.map((o) => {
                const stageLabel =
                  o.cexStatus === "Listed"
                    ? "CEX Listed"
                    : o.cexStatus === "In Review" || o.cexStatus === "Eligible"
                      ? "CEX Review"
                      : o.dexStatus === "Live"
                        ? "DEX Live"
                        : o.launchpadStatus === "Live"
                          ? "Launchpad Live"
                          : o.tokenizationStatus === "Tokenized"
                            ? "Tokenized"
                            : "Tokenization In Progress";
                const funded = Math.round(
                  (o.raisedAmountUsd / o.targetRaiseUsd) * 100,
                );
                return (
                  <CarouselItem key={o.id} className="pl-4">
                    <div className="surface overflow-hidden rounded-[28px]">
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={o.image}
                          alt={o.title}
                          fill
                          className="object-cover object-[center_72%]"
                          priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/0" />
                        <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-wide text-white ring-1 ring-white/20">
                            Featured offering
                          </span>
                          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-wide text-white ring-1 ring-white/20">
                            {stageLabel}
                          </span>
                          {o.isShariahCompliant ? (
                            <ShariahBadge className="h-auto bg-emerald-400/10 px-3 py-1 text-[10px] text-emerald-100 ring-1 ring-emerald-200/30 hover:bg-emerald-400/10" />
                          ) : null}
                        </div>

                        <div className="absolute inset-x-5 bottom-5">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="font-display text-2xl font-semibold tracking-tight text-white">
                                {o.title}
                              </div>
                              <div className="mt-1 flex items-center gap-2 text-xs text-white/80">
                                <MapPin className="size-3.5" />
                                {o.location} · {o.type}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-semibold text-white">
                                {formatPct(o.projectedRoiAnnualPct)}
                              </div>
                              <div className="text-[11px] text-white/70">
                                Projected ROI
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                            <div className="grid gap-3 sm:grid-cols-3">
                              <KV
                                label="Target"
                                value={formatUsd(o.targetRaiseUsd, {
                                  compact: true,
                                })}
                              />
                              <KV
                                label="Raised"
                                value={formatUsd(o.raisedAmountUsd, {
                                  compact: true,
                                })}
                              />
                              <KV
                                label="Duration"
                                value={`${o.durationMonths} months`}
                              />
                            </div>
                            <div className="mt-3 flex items-center justify-between text-[11px] text-white/70">
                              <div>{funded}% funded</div>
                              <div>Min {formatUsd(o.minInvestmentUsd)}</div>
                            </div>
                            <Progress
                              value={funded}
                              className="mt-2 h-2 rounded-full"
                            />
                            <div className="mt-4 flex items-center justify-between gap-3">
                              <div className="text-[11px] text-white/70">
                                Institutional disclosures · custody-ready workflows
                              </div>
                              <Button
                                asChild
                                size="sm"
                                className="rounded-2xl bg-white text-[hsl(var(--ink))] hover:bg-white/90"
                              >
                                <Link href={`/launchpad/${o.slug}`}>
                                  View offering{" "}
                                  <ArrowRight className="ml-2 size-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>

          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => api?.scrollTo(i)}
                  className="group inline-flex items-center"
                  aria-label={`Go to slide ${i + 1}`}
                >
                  <motion.span
                    className="h-1.5 rounded-full bg-white/30"
                    animate={{
                      width: i === index ? 28 : 12,
                      opacity: i === index ? 1 : 0.6,
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10"
                onClick={() => api?.scrollPrev()}
                aria-label="Previous"
              >
                ‹
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10"
                onClick={() => api?.scrollNext()}
                aria-label="Next"
              >
                ›
              </Button>
            </div>
          </div>
        </>
      )}
     </div>
   );
 }
 
 function KV({ label, value }: { label: string; value: string }) {
   return (
     <div>
       <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
         {label}
       </div>
       <div className="mt-1 text-sm font-semibold text-white">{value}</div>
     </div>
   );
 }
 

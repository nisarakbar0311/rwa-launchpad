import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  FileSearch,
  Landmark,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { offerings } from "@/data/offerings";
import { Fade } from "@/components/motion/fade";
import { Footer } from "@/components/marketing/footer";
import { MarketingNav } from "@/components/shell/marketing-nav";
import { Container } from "@/components/shell/container";
import { HeroCarousel } from "@/components/marketing/hero-carousel";
import { StatCard } from "@/components/common/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatUsd, formatPct } from "@/lib/format";

export default function Home() {
  const featured = offerings.filter((o) => o.status === "Active").slice(0, 4);
  return (
    <div className="min-h-dvh bg-background">
      <MarketingNav />

      <main>
        {/* HERO (cinematic) */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[hsl(var(--ivory))]">
            <Image
              src="/images/hero-premium.svg"
              alt=""
              fill
              className="object-cover opacity-[0.16]"
              priority
            />
            {/* Light hero with premium vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--ivory))] via-[hsl(var(--ivory))] to-background" />
            <div className="absolute -left-40 top-[-180px] h-[520px] w-[520px] rounded-full bg-[#0B1F3A]/10 blur-3xl" />
            <div className="absolute right-[-180px] top-[120px] h-[520px] w-[520px] rounded-full bg-[#1D4ED8]/10 blur-3xl" />
            <div className="absolute inset-0 grain" />
          </div>

          <Container className="py-12 sm:py-16 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div className="pt-2">
                <Fade>
                  <Badge
                    className="rounded-2xl border border-border/70 bg-white/60 px-3 py-1.5 text-foreground"
                    variant="outline"
                  >
                    <Sparkles className="mr-2 size-3.5" />
                    Institutional access to tokenized RWAs
                  </Badge>
                </Fade>

                <Fade delay={0.05}>
                  <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-[#0B1F3A] sm:text-5xl">
                    Invest TEST{" "}
                    <span className="text-[#C8A96B]">real-world assets</span>{" "}
                    with on-chain settlement.
                  </h1>
                </Fade>
                <Fade delay={0.1}>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    A premium launchpad for tokenized real estate, sukuk, private
                    credit, and funds—built for regulated platforms, wealth
                    networks, and institutional diligence.
                  </p>
                </Fade>

                <Fade delay={0.15}>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button
                      asChild
                      size="lg"
                      className="rounded-2xl bg-[#0B1F3A] text-white shadow-sm ring-1 ring-black/10 hover:bg-[#0B1F3A]/95"
                    >
                      <Link href="/launchpad">
                        Explore launches <ArrowRight className="ml-2 size-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="rounded-2xl border-border/70 bg-white/60 text-foreground hover:bg-white/80"
                    >
                      <Link href="/issuer">Become an issuer</Link>
                    </Button>
                  </div>
                </Fade>

                <Fade delay={0.2}>
                  <div className="mt-10 grid gap-3 sm:grid-cols-3">
                    <StatCard
                      label="Total assets tokenized"
                      value={formatUsd(1_240_000_000, { compact: true })}
                      hint="Real estate · sukuk · credit"
                      icon={<Landmark className="size-5" />}
                      tone="light"
                    />
                    <StatCard
                      label="Active investors"
                      value="48,210"
                      hint="KYC-approved"
                      icon={<ShieldCheck className="size-5" />}
                      tone="light"
                    />
                    <StatCard
                      label="Funds raised"
                      value={formatUsd(392_500_000, { compact: true })}
                      hint="Primary issuance"
                      icon={<FileSearch className="size-5" />}
                      tone="light"
                    />
                  </div>
                </Fade>
              </div>

              <Fade delay={0.08}>
                <HeroCarousel items={featured} />
              </Fade>
            </div>
          </Container>
        </section>

        {/* FEATURED OFFERINGS (visual) */}
        <section className="relative">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/50" />
          </div>
          <Container className="py-16">
            <Fade>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Featured launches
                  </div>
                  <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight">
                    Premium offerings, structured for diligence
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                    Each launch includes documents, financial breakdowns, timelines,
                    and subscription workflows designed for institutional operations.
                  </p>
                </div>
                <Button asChild variant="secondary" className="w-fit rounded-2xl">
                  <Link href="/launchpad">View all launches</Link>
                </Button>
              </div>
            </Fade>

            <Fade delay={0.05}>
              <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {offerings
                  .filter((o) => o.status !== "Completed")
                  .slice(0, 6)
                  .map((o) => {
                    const fundedPct = Math.round(
                      (o.raisedAmountUsd / o.targetRaiseUsd) * 100,
                    );
                    return (
                      <Link key={o.id} href={`/launchpad/${o.slug}`} className="block">
                        <div className="surface group flex h-full flex-col overflow-hidden rounded-[28px] transition hover:-translate-y-0.5 hover:shadow-md">
                          <div className="relative h-[182px] bg-secondary">
                            <Image
                              src={o.image}
                              alt={o.title}
                              fill
                              className="object-cover object-[center_72%] transition duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--ink))]/65 via-transparent to-transparent" />
                            <div className="absolute left-5 top-5 flex items-center gap-2">
                              <Badge className="h-auto rounded-xl bg-white/10 px-2.5 py-1 text-[10px] text-white ring-1 ring-white/20">
                                {o.type}
                              </Badge>
                              <Badge className="h-auto rounded-xl bg-white/10 px-2.5 py-1 text-[10px] text-white ring-1 ring-white/20">
                                {o.cexStatus === "Listed"
                                  ? "CEX Listed"
                                  : o.cexStatus === "In Review" || o.cexStatus === "Eligible"
                                    ? "CEX Review"
                                    : o.dexStatus === "Live"
                                      ? "DEX Live"
                                      : o.launchpadStatus === "Live"
                                        ? "Launchpad Live"
                                        : o.tokenizationStatus === "Tokenized"
                                          ? "Tokenized"
                                          : "Tokenization"}
                              </Badge>
                              {o.isShariahCompliant ? (
                                <Badge className="h-auto rounded-xl bg-[hsl(var(--gold))] px-2.5 py-1 text-[10px] text-[hsl(var(--ink))] hover:bg-[hsl(var(--gold))]/90">
                                  Shariah
                                </Badge>
                              ) : null}
                            </div>
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <div className="font-display text-xl font-semibold tracking-tight">
                                  {o.title}
                                </div>
                                <div className="mt-2 text-xs text-muted-foreground">
                                  {o.location}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-semibold text-emerald-700">
                                  {formatPct(o.projectedRoiAnnualPct)}
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                  Projected ROI
                                </div>
                              </div>
                            </div>
                            <Separator className="my-4" />
                            <div className="grid grid-cols-3 gap-3">
                              <div>
                                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                  Target
                                </div>
                                <div className="mt-1 text-sm font-semibold">
                                  {formatUsd(o.targetRaiseUsd, { compact: true })}
                                </div>
                              </div>
                              <div>
                                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                  Min
                                </div>
                                <div className="mt-1 text-sm font-semibold">
                                  {formatUsd(o.minInvestmentUsd)}
                                </div>
                              </div>
                              <div>
                                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                  Duration
                                </div>
                                <div className="mt-1 text-sm font-semibold">
                                  {o.durationMonths} mo
                                </div>
                              </div>
                            </div>
                            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                              <div>
                                {formatUsd(o.raisedAmountUsd, { compact: true })} raised
                              </div>
                              <div>{fundedPct}%</div>
                            </div>
                            <div className="mt-2 h-2 rounded-full bg-secondary">
                              <div
                                className="h-2 rounded-full bg-gradient-to-r from-[hsl(var(--royal))] to-[hsl(var(--gold))]"
                                style={{ width: `${Math.min(100, fundedPct)}%` }}
                              />
                            </div>
                            <div className="mt-5 inline-flex items-center text-sm font-medium text-[hsl(var(--ink))]">
                              View offering <ArrowRight className="ml-2 size-4" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            </Fade>
          </Container>
        </section>

        <section>
          <Container className="py-16">
            <Fade>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    How it works
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    Built for an institutional investing journey
                  </h2>
                </div>
              </div>
            </Fade>
            <Fade delay={0.05}>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <Card className="rounded-3xl shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-sm font-semibold">Issuer flow</div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          Tokenize first, then launch, then enable DEX trading, and finally scale toward CEX listing.
                        </div>
                      </div>
                    </div>
                    <Separator className="my-5" />
                    <ol className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          1
                        </span>
                        <span>
                          Submit asset for due diligence and structuring.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          2
                        </span>
                        <span>
                          Complete compliance and legal review.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          3
                        </span>
                        <span>
                          Tokenize asset and finalize token setup approvals.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          4
                        </span>
                        <span>
                          Launch via primary offering (Launchpad).
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          5
                        </span>
                        <span>
                          Enable DEX trading; maintain market liquidity.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          6
                        </span>
                        <span>
                          Scale toward CEX listing once readiness and approvals complete.
                        </span>
                      </li>
                    </ol>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-sm font-semibold">Investor flow</div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          Participate in primary launch, then track secondary-market access as the token matures.
                        </div>
                      </div>
                    </div>
                    <Separator className="my-5" />
                    <ol className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          1
                        </span>
                        <span>Discover tokenized opportunities by stage.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          2
                        </span>
                        <span>Participate in primary Launchpad allocation.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          3
                        </span>
                        <span>Receive token allocation after close + compliance checks.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          4
                        </span>
                        <span>Monitor DEX market access and trading enablement.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-6 items-center justify-center rounded-2xl bg-secondary text-foreground text-xs font-semibold">
                          5
                        </span>
                        <span>Benefit from broader liquidity as assets mature toward CEX listing.</span>
                      </li>
                    </ol>
                  </CardContent>
                </Card>
              </div>
            </Fade>
          </Container>
        </section>

        <section className="bg-secondary/40">
          <Container className="py-16">
            <Fade>
              <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Trust & structure
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    Compliance, custody, and disclosure by design
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    We built this MVP to mirror how an institutional RWA platform
                    feels: clear terms, auditable docs, and structured workflows
                    that scale to real operations later.
                  </p>
                </div>
                <Card className="surface rounded-3xl">
                  <CardContent className="p-6">
                    <div className="text-sm font-semibold">Compliance highlights</div>
                    <Separator className="my-4" />
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="mt-1 size-1.5 rounded-full bg-emerald-500" />
                        Regulated structure and investor onboarding workflows
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 size-1.5 rounded-full bg-emerald-500" />
                        Asset-backed documentation and independent reports
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 size-1.5 rounded-full bg-emerald-500" />
                        Secure custody primitives and clear settlement states
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 size-1.5 rounded-full bg-emerald-500" />
                        Shariah-compliant options where applicable
                      </li>
                    </ul>
                    <div className="mt-6">
                      <Button asChild variant="secondary" className="rounded-2xl">
                        <Link href="/learn">Learn about RWAs</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Fade>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}

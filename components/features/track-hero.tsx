import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Lightbulb, Phone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Track } from "@/lib/data/tracks";
import { registerAction } from "@/lib/event-phase";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { CyberGraphic } from "./graphics/cyber-graphic";
import { IoTGraphic } from "./graphics/iot-graphic";

export function TrackHero({ track }: { track: Track }) {
  const isIoT = track.accent === "iot";
  const Graphic = isIoT ? IoTGraphic : CyberGraphic;
  const cta = registerAction(`Register for ${track.short}`, `/register?track=${track.slug}`);

  return (
    <section className="relative isolate overflow-hidden border-b border-border/60">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:36px_36px]" />
      <div aria-hidden className={cn("absolute -top-32 left-1/3 -z-10 size-[36rem] rounded-full blur-3xl", isIoT ? "bg-iot/20" : "bg-cyber/20")} />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:py-20">
        <div className="flex flex-col gap-5">
          <Link href="/tracks" className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden /> All tracks
          </Link>
          <Badge variant={track.accent}>Track {track.number} · Lead: {track.leadPartner}</Badge>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">{track.name}</h1>
          {track.subtitle && <p className="max-w-xl text-lg font-medium text-balance">{track.subtitle}</p>}
          <p className={cn("text-xl font-medium", isIoT ? "text-iot" : "text-cyber")}>{track.tagline}</p>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">{track.description}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="gradient" size="lg">
              <Link href={cta.href}>
                {cta.label} <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#rules">Read the track rules</a>
            </Button>
          </div>
          {track.infoLine && (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className={cn("size-4 shrink-0", isIoT ? "text-iot" : "text-cyber")} aria-hidden />
              {track.infoLine}
            </p>
          )}
          {track.contact && (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className={cn("size-4 shrink-0", isIoT ? "text-iot" : "text-cyber")} aria-hidden />
              Track contact:{" "}
              <a href={`tel:+91${track.contact.phone}`} className="font-medium text-foreground hover:underline">
                {track.contact.name} · {track.contact.phone}
              </a>
            </p>
          )}
          <p className={cn("flex w-fit items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium", isIoT ? "border-iot/30 bg-iot-soft" : "border-cyber/30 bg-cyber-soft")}>
            <Lightbulb className={cn("size-4 shrink-0", isIoT ? "text-iot" : "text-cyber")} aria-hidden />
            {isIoT ? (
              <a href="#problem-statements" className="underline-offset-4 hover:underline">View the four Edge IoT problem statements ↓</a>
            ) : (
              siteConfig.problemStatementNote
            )}
          </p>
        </div>
        <div className="mx-auto w-full max-w-md">
          <Graphic />
        </div>
      </div>
    </section>
  );
}

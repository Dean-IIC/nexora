import { CheckCircle2 } from "lucide-react";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import type { Track } from "@/lib/data/tracks";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

export function FocusAreas({ track }: { track: Track }) {
  if (track.focusAreas.length === 0) return null;
  return (
    <section aria-labelledby="focus" className="space-y-8">
      <SectionHeading eyebrow="Focus areas" title={<span id="focus">What you can build</span>} align="left" />
      <div className="grid gap-4 sm:grid-cols-2">
        {track.focusAreas.map((f, i) => (
          <Card key={f.title} className="gap-2">
            <span className={cn("font-mono text-xs", track.accent === "iot" ? "text-iot" : "text-cyber")}>0{i + 1}</span>
            <CardTitle>{f.title}</CardTitle>
            <CardDescription>{f.text}</CardDescription>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function JudgingAndStack({ track }: { track: Track }) {
  const bar = track.accent === "iot" ? "bg-iot" : "bg-cyber";
  const iconColour = track.accent === "iot" ? "text-iot" : "text-cyber";
  const detailed = track.judging.some((j) => j.focus);
  const max = Math.max(1, ...track.judging.map((j) => j.weight));
  const showJudging = track.judging.length > 0;
  const showStack = track.stack.length > 0 || (track.stackGroups?.length ?? 0) > 0;
  const onlyChecklist = !showJudging && !showStack;
  if (!showJudging && !showStack && track.deliverables.length === 0) return null;
  const showChecklist = track.deliverables.length > 0;

  return (
    <section className={cn("grid gap-6", !onlyChecklist && (detailed ? "lg:grid-cols-2" : "lg:grid-cols-3"))}>
      {showJudging && (
        <Card className={cn(detailed && "lg:col-span-2")}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <CardTitle>Judging criteria</CardTitle>
            {detailed && <span className="font-mono text-xs text-muted-foreground">Common rubric · 100 marks</span>}
          </div>
          <ul className={cn(detailed ? "grid gap-x-8 gap-y-5 md:grid-cols-2" : "space-y-4")}>
            {track.judging.map((j) => (
              <li key={j.criterion}>
                <div className="mb-1.5 flex justify-between gap-3 text-sm">
                  <span className={cn(detailed && "font-medium")}>{j.criterion}</span>
                  <span className="font-mono text-muted-foreground">{j.weight}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted" role="presentation">
                  <div className={cn("h-full rounded-full", bar)} style={{ width: `${(j.weight / max) * 100}%` }} />
                </div>
                {j.focus && <p className="mt-2 text-xs text-muted-foreground">{j.focus}</p>}
              </li>
            ))}
          </ul>
        </Card>
      )}
      {showStack && (
        <Card>
          <CardTitle>Suggested stack</CardTitle>
          <CardDescription>
            {track.stackGroups
              ? "The suggested stack is not restrictive. Teams may use equivalent tools and components."
              : "Use anything you like — these are well supported by mentors."}
          </CardDescription>
          {track.stackGroups ? (
            <dl className="space-y-3">
              {track.stackGroups.map((g) => (
                <div key={g.area}>
                  <dt className="mb-1.5 text-xs font-medium">{g.area}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-md border bg-background/50 px-2 py-0.5 font-mono text-[11px]">{s}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {track.stack.map((s) => (
                <li key={s} className="rounded-md border bg-background/50 px-2.5 py-1 font-mono text-xs">{s}</li>
              ))}
            </ul>
          )}
        </Card>
      )}
      {showChecklist && (
      <Card>
        <CardTitle>{detailed || onlyChecklist ? "Mandatory submission checklist" : "Submission checklist"}</CardTitle>
        <ul className={cn("text-sm", onlyChecklist ? "grid gap-3 md:grid-cols-2 md:gap-x-8" : "space-y-3")}>
          {track.deliverables.map((d) => (
            <li key={d} className="flex gap-2">
              <CheckCircle2 className={cn("mt-0.5 size-4 shrink-0", iconColour)} aria-hidden />
              {d}
            </li>
          ))}
        </ul>
      </Card>
      )}
    </section>
  );
}

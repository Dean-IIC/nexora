import { CalendarDays, CheckCircle2, ClipboardCheck, GraduationCap, IndianRupee, MapPin, Phone, ShieldAlert, Timer, Trophy, Users } from "lucide-react";

import { Card } from "@/components/ui/card";
import {
  edgeIotExpectations,
  edgeIotKeyDetails,
  edgeIotOverview,
  edgeIotRules,
  edgeIotSafety,
  edgeIotWhyJoin,
  type KeyDetail,
} from "@/lib/data/edge-iot";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

const whyIcons = { trophy: Trophy, graduation: GraduationCap } as const;
const detailIcons = [CalendarDays, MapPin, Users, IndianRupee, Timer, Phone];

/** "Why join" — two cards for the Edge IoT track. */
export function EdgeIotWhyJoin() {
  return (
    <section aria-labelledby="why-join-title" className="space-y-8">
      <SectionHeading eyebrow={edgeIotWhyJoin.eyebrow} title={<span id="why-join-title">{edgeIotWhyJoin.title}</span>} />
      <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
        {edgeIotWhyJoin.cards.map((c) => {
          const Icon = whyIcons[c.icon];
          return (
            <Card key={c.label} className="relative isolate overflow-hidden">
              <div aria-hidden className="absolute -top-16 -right-16 -z-10 size-40 rounded-full bg-iot/15 blur-3xl" />
              <span className="grid size-12 place-items-center rounded-2xl border border-iot/30 bg-iot-soft text-iot">
                <Icon className="size-6" aria-hidden />
              </span>
              <p className="font-mono text-xs tracking-[0.2em] text-iot uppercase">{c.label}</p>
              <p className="text-2xl font-semibold tracking-tight">{c.headline}</p>
              <p className="text-sm text-muted-foreground">{c.text}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

/** Key details strip — dates, venue, team size, fee, deadline, contact. */
export function EdgeIotKeyDetails({ details = edgeIotKeyDetails }: { details?: KeyDetail[] }) {
  return (
    <section aria-labelledby="key-details-title" className="space-y-6">
      <h2 id="key-details-title" className="sr-only">Key details</h2>
      <dl className="grid gap-3 rounded-2xl border bg-card/60 p-4 backdrop-blur sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {details.map((d, i) => {
          const Icon = detailIcons[i] ?? CalendarDays;
          return (
            <div key={d.label} className="flex items-start gap-3 rounded-xl border bg-background/50 p-4">
              <Icon className="mt-0.5 size-5 shrink-0 text-iot" aria-hidden />
              <div>
                <dt className="text-xs text-muted-foreground">{d.label}</dt>
                <dd className="font-semibold">{d.value}</dd>
                {d.note &&
                  (d.href ? (
                    <dd>
                      <a href={d.href} className="text-sm text-iot hover:underline">{d.note}</a>
                    </dd>
                  ) : (
                    <dd className="text-sm text-muted-foreground">{d.note}</dd>
                  ))}
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

/** Rules & guidelines for Edge IoT, numbered continuously across groups. */
export function EdgeIotRules() {
  let n = 0;
  return (
    <section id="rules" aria-labelledby="edge-rules-title" className="scroll-mt-24 space-y-8">
      <SectionHeading eyebrow="Rules & guidelines" title={<span id="edge-rules-title">Rules for the Edge IoT track</span>} align="left" />
      <div className="grid gap-4 md:grid-cols-2">
        {edgeIotRules.map((g, gi) => (
          // The long "During the hackathon" group fills the right column; the others stack on the left.
          <Card key={g.title} className={cn("gap-3", gi === 1 && "md:col-start-2 md:row-span-3 md:row-start-1")}>
            <h3 className="font-semibold">{g.title}</h3>
            <ol className="space-y-2 text-sm text-muted-foreground">
              {g.items.map((item) => {
                n += 1;
                return (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 font-mono text-xs text-iot">{String(n).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                );
              })}
            </ol>
          </Card>
        ))}
      </div>
    </section>
  );
}

/** Track overview table and "How to participate". */
export function EdgeIotOverview() {
  return (
    <section aria-labelledby="overview-title" className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-5">
        <SectionHeading eyebrow="Track overview" title={<span id="overview-title">About Track 1</span>} align="left" />
        <p className="text-muted-foreground">{edgeIotOverview.intro}</p>
        <dl className="divide-y overflow-hidden rounded-xl border bg-card/60 backdrop-blur">
          {edgeIotOverview.features.map((f) => (
            <div key={f.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd className="text-sm font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Card className="self-start">
        <h3 className="font-semibold">How to participate</h3>
        <ul className="space-y-3 text-sm text-muted-foreground">
          {edgeIotOverview.howToParticipate.map((t) => (
            <li key={t} className="flex gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-iot" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}

/** Common expectations and hardware preparation & safety requirements. */
export function EdgeIotExpectations() {
  const groups = [
    { title: "Common expectations and technical constraints", Icon: ClipboardCheck, items: edgeIotExpectations },
    { title: "Hardware preparation and safety requirements", Icon: ShieldAlert, items: edgeIotSafety },
  ];
  return (
    <section aria-label="Expectations and safety" className="grid gap-4 md:grid-cols-2">
      {groups.map(({ title, Icon, items }) => (
        <Card key={title} className="gap-3">
          <div className="flex items-center gap-2">
            <Icon className="size-5 text-iot" aria-hidden />
            <h3 className="font-semibold">{title}</h3>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-iot">
            {items.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Card>
      ))}
    </section>
  );
}

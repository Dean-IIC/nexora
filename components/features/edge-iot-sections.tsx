import { CalendarDays, GraduationCap, IndianRupee, MapPin, Phone, Timer, Trophy, Users } from "lucide-react";

import { Card } from "@/components/ui/card";
import { edgeIotKeyDetails, edgeIotRules, edgeIotWhyJoin } from "@/lib/data/edge-iot";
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
export function EdgeIotKeyDetails() {
  return (
    <section aria-labelledby="key-details-title" className="space-y-6">
      <h2 id="key-details-title" className="sr-only">Key details</h2>
      <dl className="grid gap-3 rounded-2xl border bg-card/60 p-4 backdrop-blur sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {edgeIotKeyDetails.map((d, i) => {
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

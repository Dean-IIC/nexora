import { ChevronDown, Code2, Cpu } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { edgeIotProblems } from "@/lib/data/edge-iot";
import { SectionHeading } from "./section-heading";

/** Compact Edge IoT problem statements; each card expands to its full brief (native <details>, no JS). */
export function EdgeIotProblems() {
  return (
    <section id="problem-statements" aria-labelledby="ps-title" className="scroll-mt-24 space-y-8">
      <SectionHeading
        eyebrow="Problem statements"
        title={<span id="ps-title">Four challenges. Choose one.</span>}
        description="Three hardware challenges and one software challenge. Equivalent components and tools may be used if they meet the stated requirements."
        align="left"
      />
      <ul className="grid items-start gap-4 md:grid-cols-2">
        {edgeIotProblems.map((p) => {
          const Icon = p.kind === "Hardware" ? Cpu : Code2;
          return (
            <li key={p.id}>
              <details className="group rounded-xl border bg-card p-5 backdrop-blur transition-colors open:border-iot/40 hover:border-iot/40">
                <summary className="flex cursor-pointer list-none flex-col gap-3 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="iot">{p.id}</Badge>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Icon className="size-3.5 text-iot" aria-hidden /> {p.kind}
                    </span>
                  </div>
                  <h3 className="font-semibold leading-snug">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.challenge}</p>
                  <span className="flex items-center gap-1 text-sm font-medium text-iot">
                    <span className="group-open:hidden">View full brief</span>
                    <span className="hidden group-open:inline">Hide brief</span>
                    <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                  </span>
                </summary>
                <div className="mt-5 space-y-4 border-t pt-4 text-sm">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Domain:</span> {p.kind} | {p.domain}
                    <br />
                    <span className="font-medium text-foreground">Sustainability alignment:</span> {p.sdgs}
                  </p>
                  <div>
                    <h4 className="mb-1 font-medium">Problem scenario</h4>
                    <p className="text-muted-foreground">{p.scenario}</p>
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium">Mandatory technical requirements</h4>
                    <ul className="list-disc space-y-1 pl-5 text-muted-foreground marker:text-iot">
                      {p.requirements.map((r) => <li key={r}>{r}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium">{p.toolsLabel}</h4>
                    <p className="text-muted-foreground">{p.tools}</p>
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium">Minimum demonstration expected within 24 hours</h4>
                    <p className="text-muted-foreground">{p.minimumDemo}</p>
                  </div>
                  <p className="rounded-lg border border-iot/30 bg-iot-soft px-3 py-2 text-muted-foreground">
                    <span className="font-medium text-foreground">Optional extension:</span> {p.extension}
                  </p>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

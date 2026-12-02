import { Card } from "@/components/ui/card";
import { trackRules } from "@/lib/data/content";
import { SectionHeading } from "./section-heading";

/** The Cyber Security (CTF) rules, shown on the track page. */
export function CyberRules() {
  const rules = trackRules.find((t) => t.track === "cyber-security");
  if (!rules) return null;
  return (
    <section id="rules" aria-labelledby="cyber-rules-title" className="scroll-mt-24 space-y-8">
      <SectionHeading eyebrow="Rules & guidelines" title={<span id="cyber-rules-title">Rules for the Cyber Security track</span>} align="left" />
      <div className="grid gap-4 md:grid-cols-2">
        {rules.sections.map((g) => (
          <Card key={g.title} className="gap-3">
            <h3 className="font-semibold">{g.title}</h3>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground marker:font-mono marker:text-cyber">
              {g.items.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </Card>
        ))}
      </div>
    </section>
  );
}

import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading } from "./section-heading";

/** Shown on the home page once the event is over. */
export function Highlights() {
  return (
    <section id="highlights" aria-labelledby="highlights-title" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Highlights"
        title={<span id="highlights-title">Highlights from Nexora 2.0</span>}
        description="Thank you to every team, mentor, volunteer and partner who made the two days happen. Photos, winners and moments are coming soon."
      />
      <div className="flex justify-center">
        <Button asChild variant="outline" size="lg">
          <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer">
            Follow @nexorahackathon2.0 <ExternalLink aria-hidden />
          </a>
        </Button>
      </div>
    </section>
  );
}

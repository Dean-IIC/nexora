import type { Metadata } from "next";
import { CalendarClock, ExternalLink, Users, Wallet } from "lucide-react";

import { PageShell, SectionHeading } from "@/components/features/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { isEventOver } from "@/lib/event-phase";
import { siteConfig } from "@/lib/site-config";

// Re-render hourly so the page closes itself after the deadline.
export const revalidate = 3600;

export const metadata: Metadata = { title: "Register", description: "Register your team for Nexora 2.0." };

export default function RegisterPage() {
  const closed = isEventOver() || Date.now() > new Date(siteConfig.registrationDeadline).getTime();
  const formUrl = siteConfig.registrationFormUrl;

  const facts = [
    { Icon: Users, label: "Team size", value: `${siteConfig.teamSize.min}–${siteConfig.teamSize.max} members` },
    { Icon: CalendarClock, label: "Deadline", value: siteConfig.registrationDeadlineLabel },
    { Icon: Wallet, label: "Registration fee", value: siteConfig.fee },
  ];

  return (
    <PageShell className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
      <div className="space-y-8">
        <SectionHeading
          as="h1"
          eyebrow="Register"
          align="left"
          title="Claim your spot"
          description="Register through the official Nexora 2.0 Google Form — one form per team, filled in by the team lead."
        />
        <ul className="space-y-3">
          {facts.map(({ Icon, label, value }) => (
            <li key={label} className="flex items-center gap-3 rounded-lg border bg-card p-4 backdrop-blur">
              <Icon className="size-5 text-primary" aria-hidden />
              <span className="text-sm text-muted-foreground">{label}</span>
              <span className="ml-auto text-sm font-medium">{value}</span>
            </li>
          ))}
        </ul>
        {!closed && (
          <Button asChild variant="gradient" size="lg" className="w-full">
            <a href={formUrl} target="_blank" rel="noopener noreferrer">
              Open the registration form <ExternalLink aria-hidden />
            </a>
          </Button>
        )}
      </div>
      <Card className="overflow-hidden p-0">
        {closed ? (
          <p role="status" className="p-8 text-center text-muted-foreground">Registrations are closed. See you at the event!</p>
        ) : (
          <iframe
            src={`${formUrl}?embedded=true`}
            title="Nexora 2.0 registration form"
            loading="lazy"
            className="h-[75vh] min-h-[640px] w-full bg-white"
          >
            Loading the registration form…
          </iframe>
        )}
      </Card>
    </PageShell>
  );
}

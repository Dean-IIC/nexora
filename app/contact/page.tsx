import type { Metadata } from "next";
import { Mail, MapPin, Phone, Send } from "lucide-react";

import { PageShell, SectionHeading } from "@/components/features/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with the Nexora 2.0 organising team." };

export default function ContactPage() {
  const channels = [
    { Icon: Mail, label: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
    { Icon: Phone, label: "Phone", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}` },
    { Icon: Phone, label: "Edge IoT track — Mr. Mohammed Afnan", value: "+91 8431258970", href: "tel:+918431258970" },
    { Icon: Phone, label: "Cyber Security track — Mr. Mateenullah", value: "+91 8088184930", href: "tel:+918088184930" },
    { Icon: MapPin, label: "Venue", value: siteConfig.venue },
  ];

  return (
    <PageShell className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
      <div className="space-y-8">
        <SectionHeading as="h1" eyebrow="Contact" align="left" title="Talk to the organisers" description="Questions about tracks, sponsorship or logistics? We usually reply within 48 hours." />
        <ul className="space-y-3">
          {channels.map(({ Icon, label, value, href }) => (
            <li key={label} className="flex items-center gap-3 rounded-lg border bg-card p-4 backdrop-blur">
              <Icon className="size-5 text-primary" aria-hidden />
              <span className="text-sm text-muted-foreground">{label}</span>
              {href ? (
                <a href={href} className="ml-auto text-sm font-medium hover:text-primary">{value}</a>
              ) : (
                <span className="ml-auto text-sm font-medium">{value}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <Card className="relative isolate items-center justify-center gap-5 overflow-hidden p-8 text-center sm:p-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-iot/15 via-transparent to-cyber/20" />
        <span className="grid size-16 place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
          <Mail className="size-8" aria-hidden />
        </span>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Write to us</h2>
        <p className="max-w-md text-muted-foreground">
          Email the organising team with your question, and include your name and institution so we can help faster.
        </p>
        <Button asChild variant="gradient" size="lg">
          <a href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Nexora 2.0 enquiry")}`}>
            <Send aria-hidden /> Email {siteConfig.contact.email}
          </a>
        </Button>
        <p className="text-xs text-muted-foreground">Opens your email app. We usually reply within 48 hours.</p>
      </Card>
    </PageShell>
  );
}

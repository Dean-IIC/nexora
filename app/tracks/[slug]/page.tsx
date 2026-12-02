import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { CtaBand } from "@/components/features/cta-band";
import { PageShell } from "@/components/features/section-heading";
import { CyberRules } from "@/components/features/cyber-sections";
import { cyberKeyDetails } from "@/lib/data/cyber";
import { EdgeIotProblems } from "@/components/features/edge-iot-problems";
import { EdgeIotExpectations, EdgeIotKeyDetails, EdgeIotOverview, EdgeIotRules, EdgeIotWhyJoin } from "@/components/features/edge-iot-sections";
import { FocusAreas, JudgingAndStack } from "@/components/features/track-details";
import { TrackHero } from "@/components/features/track-hero";
import { getTrack, tracks } from "@/lib/data/tracks";

export const dynamicParams = false;

export function generateStaticParams() {
  return tracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const track = getTrack((await params).slug);
  if (!track) return {};
  return { title: `Track ${track.number}: ${track.name}`, description: track.description };
}

export default async function TrackPage({ params }: { params: Promise<{ slug: string }> }) {
  const track = getTrack((await params).slug);
  if (!track) notFound();
  const other = tracks.find((t) => t.slug !== track.slug);

  return (
    <>
      <TrackHero track={track} />
      <PageShell className="space-y-20">
        {track.slug === "edge-iot" && (
          <>
            <EdgeIotWhyJoin />
            <EdgeIotOverview />
          </>
        )}
        <FocusAreas track={track} />
        {track.slug === "edge-iot" && <EdgeIotProblems />}
        <JudgingAndStack track={track} />
        {track.slug === "cyber-security" && (
          <>
            <EdgeIotKeyDetails details={cyberKeyDetails} />
            <CyberRules />
          </>
        )}
        {track.slug === "edge-iot" && (
          <>
            <EdgeIotExpectations />
            <EdgeIotKeyDetails />
            <EdgeIotRules />
          </>
        )}
        {other && (
          <Link
            href={`/tracks/${other.slug}`}
            className="group flex items-center justify-between rounded-2xl border bg-card p-6 backdrop-blur transition-colors hover:border-primary/50"
          >
            <span>
              <span className="block font-mono text-xs text-muted-foreground">Other track</span>
              <span className="text-xl font-semibold">Track {other.number} — {other.name}</span>
            </span>
            <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        )}
      </PageShell>
      <CtaBand />
    </>
  );
}

import Link from "next/link";

const terms = [
  "The registration fee is non-refundable and registrations cannot be cancelled. A team that cannot attend may ask another team to take its place.",
  "Unethical behaviour of any kind will result in disqualification.",
];

/** Short terms and conditions note at the foot of the home page. */
export function TermsNote() {
  return (
    <section aria-labelledby="terms-heading" className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
      <div className="rounded-2xl border bg-card/60 px-6 py-6 backdrop-blur sm:px-8">
        <h2 id="terms-heading" className="font-mono text-xs tracking-[0.25em] text-primary uppercase">Terms &amp; conditions</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground marker:text-primary">
          {terms.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          See the full <Link href="/rules" className="font-medium text-primary hover:underline">rules &amp; code of conduct</Link>.
        </p>
      </div>
    </section>
  );
}

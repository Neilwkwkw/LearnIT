import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-16 bg-slate-50 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Proposed plans"
          title="Choose a pace that fits you"
          description="Plan details below are prototype information only. No payment or subscription is processed."
          align="center"
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          <article className="rounded-lg border border-slate-200 bg-white p-7">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Free Trial</p>
            <p className="mt-5 text-4xl font-bold text-slate-950">₱0</p>
            <p className="mt-2 text-sm text-slate-500">One week free trial</p>
            <ul className="mt-7 space-y-3 text-sm text-slate-700">
              {["7-day access to selected beginner lessons", "Basic coding exercises", "Limited learning activities", "Basic progress tracking"].map((item) => (
                <li key={item} className="flex gap-3">
                  <svg viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m4 10 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/dashboard" variant="secondary" className="mt-8 w-full">
              View Trial Prototype
            </ButtonLink>
          </article>

          <article className="relative rounded-lg border-2 border-blue-700 bg-white p-7">
            <span className="absolute right-5 top-5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">
              Proposed
            </span>
            <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Paid Access</p>
            <p className="mt-5 text-4xl font-bold text-slate-950">₱50</p>
            <p className="mt-2 text-sm text-slate-500">Owner-issued activation key</p>
            <ul className="mt-7 space-y-3 text-sm text-slate-700">
              {["Access through a provided activation key", "Course access defined by the issued key", "No payment processing", "No self-generated keys"].map((item) => (
                <li key={item} className="flex gap-3">
                  <svg viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m4 10 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/dashboard" className="mt-8 w-full">
              View Access Prototype
            </ButtonLink>
          </article>
        </div>
      </Container>
    </section>
  );
}

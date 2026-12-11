import { benefits } from "@/data/landing-page";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BenefitsSection() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Why LearnIT"
          title="A learning system built for understanding"
          description="Practical structure without the pressure—so beginners can learn, test ideas, and improve."
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit, index) => (
            <article key={benefit.title} className="min-h-52 bg-white p-6">
              <span className="text-sm font-bold text-blue-700">0{index + 1}</span>
              <h3 className="mt-5 font-bold text-slate-950">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{benefit.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

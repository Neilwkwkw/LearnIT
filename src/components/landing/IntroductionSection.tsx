import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IntroductionSection() {
  return (
    <section id="about" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <SectionHeading
            eyebrow="About LearnIT"
            title="Programming made understandable"
            description="LearnIT helps beginners understand programming through a clear progression—from one concept to a working solution."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["Beginner-friendly", "Plain explanations that introduce concepts before complex details."],
              ["Step-by-step", "A structured path that builds confidence one lesson at a time."],
              ["Practical", "Exercises that turn examples into real programming habits."],
              ["At your pace", "Revisit lessons and practice when it works for your schedule."],
            ].map(([title, description]) => (
              <div key={title} className="border-l-2 border-blue-200 pl-5">
                <h3 className="font-bold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

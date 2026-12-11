import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  ["Choose Your Course", "Select a learning path that matches your goal."],
  ["Learn the Concepts", "Read clear explanations with practical examples."],
  ["Practice Writing Code", "Apply the concept through guided exercises."],
  ["Complete Challenges", "Solve problems and strengthen your understanding."],
  ["Track Your Progress", "Review completed topics and plan what comes next."],
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-16 bg-slate-950 py-16 text-white sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="How LearnIT works"
          title="A clear path from concept to confidence"
          description="Each stage builds on the previous one, keeping learning focused and achievable."
        />
        <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-slate-800 bg-slate-800 md:grid-cols-5">
          {steps.map(([title, description], index) => (
            <li key={title} className="min-h-52 bg-slate-950 p-6">
              <span className="grid size-9 place-items-center rounded-full border border-blue-500 text-sm font-bold text-blue-300">
                {index + 1}
              </span>
              <h3 className="mt-6 font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

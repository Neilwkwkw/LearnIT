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
    <section id="how-it-works" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-md backdrop-blur-xl sm:p-8 lg:p-10">
          <SectionHeading
            eyebrow="How LearnIT works"
            title="A clear path from concept to confidence"
            description="Each stage builds on the previous one, keeping learning focused and achievable."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {steps.map(([title, description], index) => (
              <li
                key={title}
                className="min-h-48 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="grid size-9 place-items-center rounded-full border border-slate-300 bg-slate-50 text-sm font-bold text-slate-900">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

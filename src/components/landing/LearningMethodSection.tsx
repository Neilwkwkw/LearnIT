import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const methods = [
  ["01", "Concept explanations", "Learn the purpose behind the syntax before moving to examples."],
  ["02", "Code examples", "Study readable examples that connect a concept to a result."],
  ["03", "Guided practice", "Follow prompts that help you apply one idea at a time."],
  ["04", "Independent exercises", "Practice solving problems without relying on every hint."],
  ["05", "Debugging", "Learn to read errors, locate mistakes, and test corrections."],
  ["06", "Practical application", "Combine skills into small projects and useful solutions."],
];

export function LearningMethodSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
          <SectionHeading
            eyebrow="Learning methodology"
            title="Learn it. Try it. Understand it."
            description="LearnIT is designed to help students understand and apply programming concepts—not just memorize syntax."
          />
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {methods.map(([number, title, description]) => (
              <article key={number} className="border-t border-slate-200 pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-bold text-blue-700">{number}</span>
                  <h3 className="font-bold text-slate-950">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CTASection() {
  return (
    <section className="bg-blue-700 py-16 text-white sm:py-20">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Your Programming Journey Starts Here.</h2>
            <p className="mt-4 text-lg leading-7 text-blue-100">
              Build your programming foundation one lesson at a time. Start learning with LearnIT.
            </p>
          </div>
          <ButtonLink href="/register" variant="secondary" className="shrink-0">
            Get Started
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

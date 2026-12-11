import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroIllustration } from "@/components/landing/HeroIllustration";

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-16 overflow-hidden border-b border-slate-200 bg-white pt-28 pb-16 sm:pt-32 sm:pb-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-semibold text-green-800">
              Coding education for Filipino beginners
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Learn to Code. Build Your Future.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Start your programming journey with structured lessons, practical coding exercises, and beginner-friendly
              explanations designed for Filipino learners.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#courses">Start Learning</ButtonLink>
              <ButtonLink href="#courses" variant="secondary">Explore Courses</ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl rounded-3xl border border-slate-200 bg-[#eef4ef] p-3 shadow-[0_24px_60px_-38px_rgba(23,107,69,.42)]">
            <HeroIllustration />
          </div>
        </div>
      </Container>
    </section>
  );
}

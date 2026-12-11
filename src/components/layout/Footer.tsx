import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="brand-mark rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              aria-label="LearnIT home"
            >
              <Image
                src="/LearnIT.png"
                alt=""
                width={90}
                height={90}
                className="h-14 w-14"
              />
            </a>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
              A learning platform that helps beginners build programming skills
              through structured lessons and practical exercises.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a className="hover:text-white" href="#home">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#courses">
                  Courses
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#how-it-works">
                  How It Works
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#pricing">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Information</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span>Contact details coming soon</span>
              </li>
              <li>
                <span>Privacy policy coming soon</span>
              </li>
              <li>
                <span>Terms of service coming soon</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-sm text-slate-500">
          © 2026 LearnIT. Learning platform preview.
        </div>
      </Container>
    </footer>
  );
}

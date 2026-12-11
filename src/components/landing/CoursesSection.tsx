"use client";

import { useState } from "react";
import { courses } from "@/data/landing-page";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function CoursesSection() {
  const [activeCourse, setActiveCourse] = useState<string | null>(null);

  return (
    <section id="courses" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Available courses"
            title="Start with a strong foundation"
            description="Explore the course areas proposed for LearnIT. Course availability is clearly marked."
          />
          <span className="w-fit rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
            Prototype course catalog
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {courses.map((course) => {
            const isActive = activeCourse === course.title;
            return (
              <article key={course.title} className="rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-blue-700">{course.category}</p>
                    <h3 className="mt-2 text-xl font-bold text-slate-950">{course.title}</h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {course.availability}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{course.description}</p>
                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 text-sm">
                  <div>
                    <dt className="text-slate-500">Difficulty</dt>
                    <dd className="mt-1 font-semibold text-slate-900">{course.difficulty}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Learning outcome</dt>
                    <dd className="mt-1 font-semibold text-slate-900">{course.outcome}</dd>
                  </div>
                </dl>
                {isActive ? (
                  <p className="mt-5 rounded-md bg-blue-50 px-4 py-3 text-sm text-blue-900" role="status">
                    Course preview: {course.title} is not yet available for enrollment in this prototype.
                  </p>
                ) : null}
                <Button
                  variant="secondary"
                  className="mt-5 w-full sm:w-auto"
                  aria-expanded={isActive}
                  onClick={() => setActiveCourse(isActive ? null : course.title)}
                >
                  {isActive ? "Hide preview" : "View course preview"}
                </Button>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import type { LessonSection } from "@/types";
import { CopyCodeButton } from "@/components/courses/CopyCodeButton";

export function LessonContent({ section }: { section: LessonSection }) {
  if (section.type === "text") {
    return (
      <section id={section.id} className="scroll-mt-28">
        {section.title ? (
          <h2 className="text-2xl font-bold text-slate-950">{section.title}</h2>
        ) : null}
        <p className="mt-3 leading-8 text-slate-700">{section.content}</p>
      </section>
    );
  }

  if (section.type === "code") {
    return (
      <section id={section.id} className="scroll-mt-28">
        {section.title ? (
          <h2 className="text-2xl font-bold text-slate-950">{section.title}</h2>
        ) : null}
        <div className="mt-4 overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
          <div className="flex min-h-12 items-center justify-between border-b border-slate-800 px-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {section.language}
            </span>
            <CopyCodeButton code={section.code} />
          </div>
          <pre className="max-w-full overflow-x-auto p-5 text-sm leading-7 text-slate-100">
            <code>{section.code}</code>
          </pre>
        </div>
        {section.explanation ? (
          <p className="mt-3 leading-7 text-slate-600">{section.explanation}</p>
        ) : null}
      </section>
    );
  }

  if (section.type === "note") {
    return (
      <aside id={section.id} className="scroll-mt-28 rounded-lg border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-bold text-amber-950">{section.title ?? "Note"}</h2>
        <p className="mt-2 leading-7 text-amber-900">{section.content}</p>
      </aside>
    );
  }

  if (section.type === "tip") {
    return (
      <aside id={section.id} className="scroll-mt-28 rounded-lg border border-blue-200 bg-blue-50 p-5">
        <h2 className="font-bold text-blue-950">{section.title ?? "Tip"}</h2>
        <p className="mt-2 leading-7 text-blue-900">{section.content}</p>
      </aside>
    );
  }

  if (section.type === "example") {
    return (
      <section id={section.id} className="scroll-mt-28 rounded-lg border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-xl font-bold text-slate-950">{section.title}</h2>
        <p className="mt-3 leading-7 text-slate-700">{section.content}</p>
      </section>
    );
  }

  return (
    <aside
      className="scroll-mt-28 rounded-lg border border-red-200 bg-red-50 p-5"
    >
      <h2 className="font-bold text-red-950">Unsupported content block</h2>
      <p className="mt-2 leading-7 text-red-900">
        This lesson section uses an unsupported content type and cannot be rendered safely.
      </p>
    </aside>
  );
}

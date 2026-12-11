"use client";

import { useMemo, useState } from "react";
import {
  playgroundLanguages,
  playgroundSamples,
  type PlaygroundLanguage,
} from "@/data/playground-mock";

type OutputState = "empty" | "simulated" | "error";

export function PlaygroundWorkspace() {
  const [language, setLanguage] = useState<PlaygroundLanguage>("JavaScript");
  const [code, setCode] = useState(playgroundSamples.JavaScript);
  const [outputState, setOutputState] = useState<OutputState>("empty");
  const [announcement, setAnnouncement] = useState(
    "Choose a language or edit the sample code.",
  );

  const lineNumbers = useMemo(
    () =>
      code
        .split("\n")
        .map((_, index) => index + 1)
        .join("\n"),
    [code],
  );

  const changeLanguage = (nextLanguage: PlaygroundLanguage) => {
    setLanguage(nextLanguage);
    setCode(playgroundSamples[nextLanguage]);
    setOutputState("empty");
    setAnnouncement(
      `${nextLanguage} sample loaded. The Run button only displays a prototype simulation.`,
    );
  };

  const resetCode = () => {
    setCode(playgroundSamples[language]);
    setOutputState("empty");
    setAnnouncement(
      `${language} sample restored. Demo output was cleared.`,
    );
  };

  const clearOutput = () => {
    setOutputState("empty");
    setAnnouncement("Demo output cleared.");
  };

  const runDemo = () => {
    if (!code.trim()) {
      setOutputState("error");
      setAnnouncement(
        "The editor is empty. Add sample code before using the prototype Run control.",
      );
      return;
    }

    setOutputState("simulated");
    setAnnouncement(
      "Demo Run activated. This is a simulated interface state, not actual code execution.",
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-700">
            Learning workspace
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Coding Playground
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Edit a sample and explore the interface. Code execution is not available in this prototype.
          </p>
        </div>
        <div className="w-full sm:w-auto">
          <label htmlFor="playground-language" className="block text-sm font-semibold text-slate-900">
            Programming language
          </label>
          <select
            id="playground-language"
            value={language}
            onChange={(event) =>
              changeLanguage(event.target.value as PlaygroundLanguage)
            }
            className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100 sm:w-44"
          >
            {playgroundLanguages.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-green-700" aria-hidden="true" />
          <p className="text-sm font-semibold text-slate-700">
            {language} workspace
          </p>
        </div>
        <div className="flex w-full gap-3 sm:w-auto">
          <button
            type="button"
            onClick={resetCode}
            className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 sm:flex-none"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={runDemo}
            className="min-h-11 flex-1 rounded-lg bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 sm:flex-none"
          >
            Run Demo
          </button>
        </div>
      </div>

      <p
        className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-900"
        role="status"
        aria-live="polite"
      >
        {announcement}
      </p>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
        <section aria-labelledby="editor-heading">
          <div className="flex min-h-12 items-center justify-between border border-slate-300 border-b-0 rounded-t-xl bg-white px-4">
            <h2 id="editor-heading" className="text-sm font-bold text-slate-900">
              Code Editor
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              {language}
            </span>
          </div>
          <div className="grid min-h-[360px] grid-cols-[48px_minmax(0,1fr)] overflow-hidden rounded-b-xl border border-slate-300 bg-[#10261a]">
            <pre
              aria-hidden="true"
              className="select-none overflow-hidden border-r border-white/10 px-2 py-4 text-right font-mono text-sm leading-6 text-green-100/50"
            >
              {lineNumbers}
            </pre>
            <label htmlFor="playground-code" className="sr-only">
              Editable {language} sample code
            </label>
            <textarea
              id="playground-code"
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                if (outputState !== "empty") setOutputState("empty");
                setAnnouncement("Code changed. The previous demo state was cleared.");
              }}
              spellCheck={false}
              wrap="off"
              className="min-h-[360px] w-full resize-none overflow-auto border-0 bg-transparent px-4 py-4 font-mono text-sm leading-6 text-slate-100 outline-none focus:ring-2 focus:ring-inset focus:ring-green-400"
            />
          </div>
        </section>

        <section aria-labelledby="output-heading">
          <div className="flex min-h-12 items-center justify-between border border-slate-300 border-b-0 rounded-t-xl bg-white px-4">
            <h2 id="output-heading" className="text-sm font-bold text-slate-900">
              Prototype Console
            </h2>
            <button
              type="button"
              onClick={clearOutput}
              disabled={outputState === "empty"}
              className="min-h-10 px-2 text-xs font-bold text-slate-600 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
            >
              Clear
            </button>
          </div>
          <div className="min-h-[360px] rounded-b-xl border border-slate-300 bg-slate-950 p-5 text-sm text-slate-100">
            {outputState === "empty" ? (
              <div className="flex min-h-[320px] items-center justify-center text-center">
                <div>
                  <p className="font-semibold text-slate-300">No demo output yet</p>
                  <p className="mt-2 max-w-xs leading-6 text-slate-500">
                    Edit the code and select Run Demo to show a prototype state.
                  </p>
                </div>
              </div>
            ) : outputState === "error" ? (
              <div>
                <p className="font-mono text-amber-300">Prototype check</p>
                <p className="mt-3 leading-6 text-slate-300">
                  The editor is empty. Add sample code before using Run Demo.
                </p>
              </div>
            ) : (
              <div>
                <p className="font-mono text-green-300">Demo mode enabled</p>
                <p className="mt-3 leading-6 text-slate-300">
                  This output is simulated. Your code was not executed.
                </p>
                <p className="mt-4 border-t border-slate-800 pt-4 text-xs leading-6 text-slate-500">
                  Selected language: {language}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

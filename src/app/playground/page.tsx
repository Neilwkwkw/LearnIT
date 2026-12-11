import type { Metadata } from "next";
import { PlaygroundWorkspace } from "@/components/playground/PlaygroundWorkspace";

export const metadata: Metadata = {
  title: "Coding Playground | LearnIT",
  description:
    "Prototype coding workspace for learning and understanding sample code.",
};

export default function PlaygroundPage() {
  return <PlaygroundWorkspace />;
}

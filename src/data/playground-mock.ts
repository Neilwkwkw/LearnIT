export type PlaygroundLanguage =
  | "HTML"
  | "CSS"
  | "JavaScript"
  | "Python"
  | "Java"
  | "C"
  | "C++"
  | "SQL";

export const playgroundSamples: Record<PlaygroundLanguage, string> = {
  HTML: `<main>\n  <h1>Hello, LearnIT</h1>\n  <p>Edit this HTML and prepare a preview.</p>\n</main>`,
  CSS: `.card {\n  color: #176b45;\n  padding: 16px;\n}`,
  JavaScript: `const learner = "Maria";\nconsole.log("Hello, " + learner);`,
  Python: `learner = "Maria"\nprint("Hello, " + learner)`,
  Java: `String learner = "Maria";\nSystem.out.println("Hello, " + learner);`,
  C: `#include <stdio.h>\n\nint main(void) {\n  printf("Hello, LearnIT");\n  return 0;\n}`,
  "C++": `#include <iostream>\n\nint main() {\n  std::cout << "Hello, LearnIT";\n}`,
  SQL: `SELECT title\nFROM courses\nWHERE difficulty = 'Beginner';`,
};

export const playgroundLanguages = Object.keys(
  playgroundSamples,
) as PlaygroundLanguage[];

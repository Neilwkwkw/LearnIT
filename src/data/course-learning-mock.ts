import type {
  CourseLearningRecord,
  CourseLesson,
  CourseModule,
  LessonSection,
} from "@/types";

const text = (id: string, content: string, title?: string): LessonSection => ({
  type: "text",
  id,
  title,
  content,
});

const code = (
  id: string,
  language: string,
  codeText: string,
  explanation: string,
  title?: string,
): LessonSection => ({
  type: "code",
  id,
  title,
  language,
  code: codeText,
  explanation,
});

const note = (id: string, content: string, title = "Remember"): LessonSection => ({
  type: "note",
  id,
  title,
  content,
});

const tip = (id: string, content: string, title = "Study tip"): LessonSection => ({
  type: "tip",
  id,
  title,
  content,
});

const example = (
  id: string,
  title: string,
  content: string,
): LessonSection => ({
  type: "example",
  id,
  title,
  content,
});

function createLesson(
  courseSlug: string,
  moduleOrder: number,
  lessonOrder: number,
  slug: string,
  title: string,
  description: string,
  language: string,
  codeText: string,
  explanation: string,
): CourseLesson {
  const base = `${courseSlug}-m${moduleOrder}-l${lessonOrder}`;
  return {
    id: base,
    slug,
    title,
    description,
    order: lessonOrder,
    availability: "available",
    sections: [
      text(`${base}-intro`, `${description} Sa lesyong ito, unahin muna natin ang pangunahing idea bago tayo lumipat sa syntax.`),
      code(`${base}-code`, language, codeText, explanation, "Example"),
      note(`${base}-note`, "Basahin muna ang code line by line. I-identify ang purpose ng bawat part bago subukang i-modify."),
      tip(`${base}-tip`, "Gamitin ang example bilang starting point, pagkatapos ay baguhin ang values para mas maintindihan ang resulta."),
      example(`${base}-practice`, "Try it yourself", `Subukan: baguhin ang sample value at sabihin kung ano ang inaasahang resulta.`),
    ],
  };
}

function createCourse(
  course: Omit<
    CourseLearningRecord,
    "modules"
  >,
  modules: CourseModule[],
): CourseLearningRecord {
  return { ...course, modules };
}

const lessonPairs: Record<
  string,
  {
    language: string;
    code: string;
    modules: [string, string, string, string];
  }
> = {
  "html-fundamentals": {
    language: "html",
    code: "<main>\n  <h1>My First Page</h1>\n  <p>Welcome to HTML.</p>\n</main>",
    modules: ["HTML Basics", "Page Structure", "Introduction to HTML", "Using Semantic Elements"],
  },
  "css-fundamentals": {
    language: "css",
    code: ".card {\n  color: #0f172a;\n  padding: 1rem;\n}",
    modules: ["CSS Foundations", "Layouts and Styling", "CSS Selectors", "Responsive Layout Basics"],
  },
  "javascript-fundamentals": {
    language: "javascript",
    code: "const name = \"Maria\";\nconsole.log(`Hello, ${name}`);",
    modules: ["JavaScript Foundations", "Program Logic", "Variables and Values", "Conditions and Functions"],
  },
  "python-fundamentals": {
    language: "python",
    code: "name = \"Maria\"\nprint(f\"Hello, {name}\")",
    modules: ["Python Foundations", "Data and Logic", "Variables and Values", "Lists and Conditions"],
  },
  "java-fundamentals": {
    language: "java",
    code: "String name = \"Maria\";\nSystem.out.println(\"Hello, \" + name);",
    modules: ["Java Foundations", "Core Syntax", "Variables and Types", "Methods and Basic Logic"],
  },
  "c-programming": {
    language: "c",
    code: "#include <stdio.h>\n\nint main(void) {\n  printf(\"Hello, C!\");\n  return 0;\n}",
    modules: ["C Foundations", "Program Structure", "Variables and Types", "Functions and Flow"],
  },
  "cpp-fundamentals": {
    language: "cpp",
    code: "#include <iostream>\n\nint main() {\n  std::cout << \"Hello, C++!\";\n}",
    modules: ["C++ Foundations", "Core Concepts", "Variables and Types", "Functions and Classes"],
  },
  "sql-fundamentals": {
    language: "sql",
    code: "SELECT title\nFROM courses\nWHERE difficulty = 'Beginner';",
    modules: ["Database Foundations", "Working with Tables", "Basic Queries", "Filtering and Relationships"],
  },
};

function createModules(courseSlug: string): CourseModule[] {
  const pair = lessonPairs[courseSlug];
  const courseLanguage = pair.language;
  const lessons = [
    createLesson(
      courseSlug,
      1,
      1,
      `${courseSlug}-basics`,
      pair.modules[2],
      `Learn the foundational concepts for ${courseSlug.replaceAll("-", " ")}.`,
      courseLanguage,
      pair.code,
      "Study how the sample expresses the main concept and what each part contributes.",
    ),
    createLesson(
      courseSlug,
      1,
      2,
      `${courseSlug}-practice`,
      `Practice ${pair.modules[2]}`,
      `Apply the first concept through a small guided example.`,
      courseLanguage,
      pair.code,
      "This example repeats the concept in a slightly different context.",
    ),
  ];
  const secondLessons = [
    createLesson(
      courseSlug,
      2,
      1,
      `${courseSlug}-logic`,
      pair.modules[3],
      `Continue to the next core idea in ${courseSlug.replaceAll("-", " ")}.`,
      courseLanguage,
      pair.code,
      "Use the example to identify the connection between the main idea and the complete result.",
    ),
  ];
  return [
    {
      id: `${courseSlug}-module-1`,
      title: pair.modules[0],
      description: "Start with the fundamental concepts and simple examples.",
      order: 1,
      lessons,
    },
    {
      id: `${courseSlug}-module-2`,
      title: pair.modules[1],
      description: "Apply the foundation through guided reading and practice.",
      order: 2,
      lessons: secondLessons,
    },
  ];
}

export const courseLearningMock: CourseLearningRecord[] = [
  createCourse(
    {
      id: "html-fundamentals",
      slug: "html-fundamentals",
      title: "HTML Fundamentals",
      description: "Learn how to structure clear, meaningful web pages with semantic HTML.",
      category: "web-development",
      difficulty: "beginner",
      estimatedDuration: "6 hours",
      introduction: "HTML is the starting point for building web pages. Sa course na ito, matututuhan mong gamitin ang elements na nagbibigay ng structure at meaning sa content.",
      objectives: ["Identify the purpose of basic HTML elements.", "Build a structured webpage.", "Use semantic elements appropriately.", "Prepare content for CSS and JavaScript."],
      availability: "trial",
    },
    createModules("html-fundamentals"),
  ),
  createCourse(
    {
      id: "css-fundamentals",
      slug: "css-fundamentals",
      title: "CSS Fundamentals",
      description: "Learn to style and organize responsive web layouts.",
      category: "web-development",
      difficulty: "beginner",
      estimatedDuration: "8 hours",
      introduction: "CSS turns structured HTML into readable, organized, and responsive designs.",
      objectives: ["Understand CSS rules and selectors.", "Apply spacing and typography.", "Use basic layout techniques.", "Create a simple responsive layout."],
      availability: "trial",
    },
    createModules("css-fundamentals"),
  ),
  createCourse(
    {
      id: "javascript-fundamentals",
      slug: "javascript-fundamentals",
      title: "JavaScript Fundamentals",
      description: "Learn variables, functions, conditions, and browser interactions.",
      category: "web-development",
      difficulty: "beginner",
      estimatedDuration: "10 hours",
      introduction: "JavaScript makes web pages interactive. Sa course na ito, bubuuin natin ang foundation mula sa variables hanggang sa basic functions.",
      objectives: ["Declare values correctly.", "Understand conditions and functions.", "Read browser program flow.", "Write small JavaScript examples."],
      availability: "paid",
    },
    createModules("javascript-fundamentals"),
  ),
  createCourse(
    {
      id: "python-fundamentals",
      slug: "python-fundamentals",
      title: "Python Fundamentals",
      description: "Learn Python syntax and everyday problem-solving basics.",
      category: "programming",
      difficulty: "beginner",
      estimatedDuration: "9 hours",
      introduction: "Python is a beginner-friendly language that is commonly used for data, automation, web systems, and general programming.",
      objectives: ["Use variables and basic types.", "Write conditions and loops.", "Work with simple collections.", "Create small Python programs."],
      availability: "paid",
    },
    createModules("python-fundamentals"),
  ),
  createCourse(
    {
      id: "java-fundamentals",
      slug: "java-fundamentals",
      title: "Java Fundamentals",
      description: "Learn Java syntax and basic object-oriented programming concepts.",
      category: "programming",
      difficulty: "beginner",
      estimatedDuration: "12 hours",
      introduction: "Java is a structured language used for application development. Dito sisimulan natin ang basic syntax at problem-solving approach.",
      objectives: ["Declare Java variables and types.", "Understand methods and classes.", "Use conditions and basic logic.", "Read a complete Java program."],
      availability: "trial",
    },
    createModules("java-fundamentals"),
  ),
  createCourse(
    {
      id: "c-programming",
      slug: "c-programming",
      title: "C Programming",
      description: "Learn foundational C syntax and program structure.",
      category: "programming",
      difficulty: "beginner",
      estimatedDuration: "11 hours",
      introduction: "C provides a strong foundation for understanding program structure, memory, and low-level execution.",
      objectives: ["Understand C program structure.", "Use variables and types.", "Write functions.", "Trace basic control flow."],
      availability: "locked",
    },
    createModules("c-programming"),
  ),
  createCourse(
    {
      id: "cpp-fundamentals",
      slug: "cpp-fundamentals",
      title: "C++ Fundamentals",
      description: "Explore C++ syntax and foundational object-oriented concepts.",
      category: "programming",
      difficulty: "beginner",
      estimatedDuration: "Prototype content",
      introduction: "C++ extends C programming with stronger abstractions and object-oriented features.",
      objectives: ["Recognize C++ program structure.", "Understand core types.", "Read basic functions.", "Identify simple class concepts."],
      availability: "coming-soon",
    },
    createModules("cpp-fundamentals"),
  ),
  createCourse(
    {
      id: "sql-fundamentals",
      slug: "sql-fundamentals",
      title: "SQL Fundamentals",
      description: "Learn to retrieve and organize information from relational databases.",
      category: "database",
      difficulty: "beginner",
      estimatedDuration: "7 hours",
      introduction: "SQL is used to read and manage structured data. Sa course na ito, matututuhan mo ang basic querying at table relationships.",
      objectives: ["Use SELECT statements.", "Filter records.", "Understand table relationships.", "Read and write basic SQL queries."],
      availability: "paid",
    },
    createModules("sql-fundamentals"),
  ),
];

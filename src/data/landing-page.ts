import type { Benefit, Course, FAQItem } from "@/types";

export const benefits: Benefit[] = [
  {
    title: "Structured Learning",
    description:
      "Learn programming concepts through organized, step-by-step lessons.",
  },
  {
    title: "Hands-on Practice",
    description:
      "Apply each lesson through coding exercises designed for beginners.",
  },
  {
    title: "Understand Your Mistakes",
    description:
      "Build debugging habits by learning how to identify and correct errors.",
  },
  {
    title: "Track Your Progress",
    description:
      "Follow a clear learning path and see which concepts you have practiced.",
  },
  {
    title: "Beginner-Friendly Explanations",
    description:
      "Understand code through Filipino/Taglish explanations and familiar examples.",
  },
];

export const courses: Course[] = [
  {
    title: "HTML Fundamentals",
    description:
      "Build accessible, meaningful web pages using the foundations of HTML.",
    difficulty: "Beginner",
    category: "Web Development",
    outcome: "Create a structured webpage with semantic elements.",
    availability: "Prototype",
  },
  {
    title: "CSS Fundamentals",
    description:
      "Learn to style responsive layouts and present information clearly.",
    difficulty: "Beginner",
    category: "Web Development",
    outcome: "Style a polished, responsive layout from a design brief.",
    availability: "Prototype",
  },
  {
    title: "JavaScript Fundamentals",
    description:
      "Understand variables, functions, conditions, and browser interactions.",
    difficulty: "Beginner",
    category: "Programming",
    outcome: "Build simple interactive behaviors for a web page.",
    availability: "Planned",
  },
  {
    title: "Python Fundamentals",
    description:
      "Start with Python syntax, logic, collections, and problem-solving basics.",
    difficulty: "Beginner",
    category: "Programming",
    outcome: "Write small Python programs that solve everyday problems.",
    availability: "Planned",
  },
];

export const faqs: FAQItem[] = [
  {
    question: "What is LearnIT?",
    answer:
      "LearnIT is a proposed online coding education platform for beginners. It combines structured lessons, practical exercises, and Filipino/Taglish explanations.",
  },
  {
    question: "Is LearnIT suitable for complete beginners?",
    answer:
      "Yes. The proposed learning paths begin with foundational concepts and explain technical terms in approachable language.",
  },
  {
    question: "Do I need prior programming experience?",
    answer:
      "No prior experience is required for beginner courses. A basic understanding of how to use a computer is enough to start.",
  },
  {
    question: "What programming languages can I learn?",
    answer:
      "The prototype showcases HTML, CSS, JavaScript, and Python learning paths. The complete course catalog will expand over time.",
  },
  {
    question: "Is LearnIT free?",
    answer:
      "A 7-day free trial is proposed for selected beginner lessons and limited learning activities. This prototype does not activate trials or process subscriptions.",
  },
  {
    question: "How much does paid access cost?",
    answer:
      "Paid access is proposed at ₱50. The owner personally provides an activation key after purchase; this prototype does not process payments or validate keys.",
  },
  {
    question: "Can I learn at my own pace?",
    answer:
      "Yes. The proposed model is designed for flexible, independent study, so learners can revisit concepts as needed.",
  },
];

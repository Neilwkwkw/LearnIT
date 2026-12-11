import type {
  DailyChallenge,
  EnrolledCourse,
  LearningStat,
  QuizResult,
  RecentActivity,
  StudentProfile,
  WeeklyLearningDay,
  CourseProgress,
} from "@/types";

export const mockDashboardDate = "Friday, December 11, 2026";
export const mockDashboardDateLabel = "Mock learning context";

export const mockStudent: StudentProfile = {
  name: "Maria",
  learningStatus: "Ready to continue your Java learning path",
  username: "maria.learns",
  learningGoal: "Build a strong programming foundation",
  preferredCourse: "java-fundamentals",
  learningLevel: "beginner",
};

export const learningStats: LearningStat[] = [
  { label: "Enrolled Courses", value: "3" },
  { label: "Completed Lessons", value: "18" },
  { label: "Learning Hours", value: "24.5" },
  { label: "Current Streak", value: "7 days" },
];

export const continueLearning = {
  courseTitle: "Introduction to Java Programming",
  description: "Build a strong foundation in Java syntax, variables, and basic program structure.",
  module: "Basic Programming Concepts",
  lesson: "Understanding Variables",
  progress: 45,
};

export const enrolledCourses: EnrolledCourse[] = [
  {
    id: "java",
    title: "Introduction to Java Programming",
    description: "Learn Java fundamentals and core programming concepts.",
    difficulty: "Beginner",
    progress: 45,
    completedLessons: 9,
    totalLessons: 20,
  },
  {
    id: "html-css",
    title: "HTML and CSS Fundamentals",
    description: "Create structured and responsive web pages.",
    difficulty: "Beginner",
    progress: 72,
    completedLessons: 13,
    totalLessons: 18,
  },
  {
    id: "python",
    title: "Python Programming Basics",
    description: "Start with Python syntax and problem-solving basics.",
    difficulty: "Beginner",
    progress: 28,
    completedLessons: 5,
    totalLessons: 18,
  },
];

export const courseProgress: CourseProgress[] = [
  {
    courseName: "Introduction to Java Programming",
    completion: 45,
    completedLessons: 9,
    remainingLessons: 11,
  },
  {
    courseName: "HTML and CSS Fundamentals",
    completion: 72,
    completedLessons: 13,
    remainingLessons: 5,
  },
];

export const recentActivities: RecentActivity[] = [
  {
    description: "Completed the Variables and Data Types lesson",
    courseName: "Introduction to Java Programming",
    relativeTime: "2 hours ago",
    type: "lesson",
  },
  {
    description: "Scored 90% on the Variables quiz",
    courseName: "Introduction to Java Programming",
    relativeTime: "Yesterday",
    type: "quiz",
  },
  {
    description: "Attempted a Java conditional exercise",
    courseName: "Introduction to Java Programming",
    relativeTime: "2 days ago",
    type: "exercise",
  },
  {
    description: "Updated progress in HTML and CSS",
    courseName: "HTML and CSS Fundamentals",
    relativeTime: "3 days ago",
    type: "progress",
  },
];

export const quizResults: QuizResult[] = [
  { title: "Variables and Data Types", score: 90 },
  { title: "Introduction to HTML", score: 85 },
  { title: "Basic Python Syntax", score: 78 },
];

export const dailyChallenge: DailyChallenge = {
  title: "Find the Largest Number",
  description:
    "Practice basic conditional statements by identifying the largest value among three numbers.",
  difficulty: "Beginner",
  estimatedTime: "10 minutes",
};

export const weeklyLearning: WeeklyLearningDay[] = [
  { day: "Mon", minutes: 35 },
  { day: "Tue", minutes: 55 },
  { day: "Wed", minutes: 30 },
  { day: "Thu", minutes: 70 },
  { day: "Fri", minutes: 45 },
  { day: "Sat", minutes: 80 },
  { day: "Sun", minutes: 25 },
];

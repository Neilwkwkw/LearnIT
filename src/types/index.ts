export type Course = {
  title: string;
  description: string;
  difficulty: string;
  category: string;
  outcome: string;
  availability: "Prototype" | "Planned";
};

export type Benefit = {
  title: string;
  description: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type AccessType = "trial" | "paid";
export type AccessStatus = "active" | "expiring" | "expired" | "inactive";

export type AccessRecord = {
  accessType: AccessType;
  accessStatus: AccessStatus;
  trialStartDate: string | null;
  trialExpirationDate: string | null;
  trialRemainingDays: number | null;
  paidAccessStatus: "active" | "inactive";
  paidAccessExpirationDate: string | null;
};

export type AccessNotification = {
  title: string;
  message: string;
  tone: "warning" | "info";
};

export type StudentProfile = {
  name: string;
  learningStatus: string;
  username: string;
  learningGoal: string;
  preferredCourse: string;
  learningLevel: "beginner" | "intermediate" | "advanced";
};

export type LearningStat = {
  label: string;
  value: string;
};

export type EnrolledCourse = {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate";
  progress: number;
  completedLessons: number;
  totalLessons: number;
};

export type CourseProgress = {
  courseName: string;
  completion: number;
  completedLessons: number;
  remainingLessons: number;
};

export type RecentActivity = {
  description: string;
  courseName: string;
  relativeTime: string;
  type: "lesson" | "quiz" | "exercise" | "progress";
};

export type QuizResult = {
  title: string;
  score: number;
};

export type DailyChallenge = {
  title: string;
  description: string;
  difficulty: "Beginner";
  estimatedTime: string;
};

export type WeeklyLearningDay = {
  day: string;
  minutes: number;
};

export type CourseCategory =
  | "web-development"
  | "programming"
  | "database"
  | "development-tools";

export type CourseDifficulty = "beginner" | "intermediate" | "advanced";

export type CourseAvailability =
  | "trial"
  | "paid"
  | "coming-soon"
  | "locked";

export type CourseCatalogRecord = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: CourseCategory;
  language: string;
  difficulty: CourseDifficulty;
  lessonCount: number | null;
  estimatedHours: number | null;
  availability: CourseAvailability;
  createdAt: string;
  recommendedOrder: number;
};

export type LoginMode = "trial" | "paid";

export type AuthFieldErrors = Record<string, string>;

export type LessonAvailability = "available" | "coming-soon" | "unavailable";

export type LessonSection =
  | {
      type: "text";
      id: string;
      title?: string;
      content: string;
    }
  | {
      type: "code";
      id: string;
      title?: string;
      language: string;
      code: string;
      explanation?: string;
    }
  | {
      type: "note";
      id: string;
      title?: string;
      content: string;
    }
  | {
      type: "tip";
      id: string;
      title?: string;
      content: string;
    }
  | {
      type: "example";
      id: string;
      title: string;
      content: string;
    };

export type CourseLesson = {
  id: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  availability: LessonAvailability;
  sections: LessonSection[];
};

export type CourseModule = {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: CourseLesson[];
};

export type CourseLearningRecord = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: CourseCategory;
  difficulty: CourseDifficulty;
  estimatedDuration: string;
  introduction: string;
  objectives: string[];
  availability: CourseAvailability;
  modules: CourseModule[];
};

export type ExerciseType =
  | "code-reading"
  | "predict-output"
  | "find-error"
  | "knowledge-check"
  | "code-response";

export type ExerciseAvailability = "available" | "locked" | "coming-soon";

export type ExerciseRecord = {
  id: string;
  slug: string;
  title: string;
  description: string;
  courseSlug: string;
  courseTitle: string;
  topic: string;
  difficulty: CourseDifficulty;
  estimatedMinutes: number;
  availability: ExerciseAvailability;
  type: ExerciseType;
  objective: string;
  instructions: string;
  reference?: string;
  codeSnippet?: string;
  choices?: string[];
  answerKey?: string;
  feedback?: string;
};

export type QuizChoice = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: QuizChoice[];
  correctChoiceId: string;
  explanation: string;
};

export type QuizAvailability = "available" | "locked" | "coming-soon";

export type QuizRecord = {
  id: string;
  slug: string;
  title: string;
  description: string;
  courseSlug: string;
  courseTitle: string;
  topic: string;
  difficulty: CourseDifficulty;
  estimatedMinutes: number;
  availability: QuizAvailability;
  questions: QuizQuestion[];
};

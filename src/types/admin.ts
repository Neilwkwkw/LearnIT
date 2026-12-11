import type {
  CourseCatalogRecord,
  CourseLearningRecord,
  ExerciseRecord,
  QuizRecord,
} from "@/types";

export type AdminPublicationState = "draft" | "published";

export type AdminCourse = CourseCatalogRecord & {
  publicationState: AdminPublicationState;
  updatedAt: string;
};

export type AdminLessonDraft = {
  courseSlug: string;
  moduleId: string;
  lessonId: string;
  lessonSlug: string;
  title: string;
  description: string;
  availability: "available" | "coming-soon" | "unavailable";
};

export type AdminStudentAccountStatus =
  | "active"
  | "trial"
  | "expired"
  | "inactive";

export type AdminStudentAccessStatus = "trial" | "paid" | "expired";

export type AdminStudent = {
  id: string;
  name: string;
  username: string;
  email: string;
  enrollmentDate: string;
  accountStatus: AdminStudentAccountStatus;
  accessStatus: AdminStudentAccessStatus;
  enrolledCourseSlugs: string[];
  demonstrationProgress: Record<string, number>;
  mockQuizScores: Record<string, number>;
};

export type AdminActivationStatus =
  | "active"
  | "redeemed"
  | "expired"
  | "cancelled";

export type AdminActivationRecord = {
  id: string;
  studentId: string;
  maskedIdentifier: string;
  accessType: "trial" | "paid";
  issuedDate: string;
  issuedBy: "Owner" | "Admin";
  redemptionDate: string | null;
  expirationDate: string | null;
  status: AdminActivationStatus;
};

export type AdminActivityType =
  | "course"
  | "lesson"
  | "exercise"
  | "quiz"
  | "student"
  | "access";

export type AdminActivity = {
  id: string;
  type: AdminActivityType;
  administrator: "Owner" | "Admin";
  action: string;
  target: string;
  date: string;
  details: string;
};

export type AdminState = {
  courses: AdminCourse[];
  learningCourses: CourseLearningRecord[];
  exercises: ExerciseRecord[];
  quizzes: QuizRecord[];
  students: AdminStudent[];
  activations: AdminActivationRecord[];
  activities: AdminActivity[];
};

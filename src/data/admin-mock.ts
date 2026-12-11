import type {
  AdminActivity,
  AdminActivationRecord,
  AdminCourse,
  AdminStudent,
} from "@/types/admin";
import { courseCatalogMock } from "@/data/course-catalog-mock";
import { courseLearningMock } from "@/data/course-learning-mock";
import { exerciseMock } from "@/data/exercise-mock";
import { quizMock } from "@/data/quiz-mock";

export const initialAdminCourses: AdminCourse[] = courseCatalogMock.map(
  (course) => ({
    ...course,
    publicationState:
      course.availability === "coming-soon" ||
      course.availability === "locked"
        ? "draft"
        : "published",
    updatedAt: "2026-12-11",
  }),
);

export const initialAdminLearningCourses = courseLearningMock.map(
  (course) => ({
    ...course,
    modules: course.modules.map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) => ({
        ...lesson,
        sections: lesson.sections.map((section) => ({ ...section })),
      })),
    })),
  }),
);

export const initialAdminExercises = exerciseMock.map((exercise) => ({
  ...exercise,
  choices: exercise.choices ? [...exercise.choices] : undefined,
}));

export const initialAdminQuizzes = quizMock.map((quiz) => ({
  ...quiz,
  questions: quiz.questions.map((question) => ({
    ...question,
    choices: question.choices.map((choice) => ({ ...choice })),
  })),
}));

const names = [
  ["Maria Santos", "maria.santos"],
  ["Juan Dela Cruz", "juan.dc"],
  ["Ana Reyes", "ana.reyes"],
  ["Miguel Ramos", "miguel.r"],
  ["Sophia Garcia", "sophia.g"],
  ["Liam Mendoza", "liam.m"],
  ["Isabella Cruz", "isabella.c"],
  ["Noah Villanueva", "noah.v"],
  ["Camille Torres", "camille.t"],
  ["Gabriel Lopez", "gabriel.l"],
  ["Chloe Navarro", "chloe.n"],
  ["Ethan Flores", "ethan.f"],
];

export const initialAdminStudents: AdminStudent[] = names.map(
  ([name, username], index) => {
    const number = index + 1;
    const accessStatus: AdminStudent["accessStatus"] =
      number % 5 === 0
        ? "expired"
        : number % 3 === 0
          ? "paid"
          : "trial";
    const accountStatus: AdminStudent["accountStatus"] =
      accessStatus === "expired"
        ? "expired"
        : accessStatus === "paid"
          ? "active"
          : "trial";
    const demonstrationProgress: Record<string, number> =
      number % 2 === 0
        ? {
            "html-fundamentals": 72,
            "css-fundamentals": 54,
          }
        : {
            "html-fundamentals": 45,
            "javascript-fundamentals": 28,
          };
    const mockQuizScores: Record<string, number> =
      number % 3 === 0
        ? {
            "html-basics-quiz": 85,
            "css-basics-quiz": 78,
          }
        : { "html-basics-quiz": 72 + (number % 4) * 5 };

    return {
      id: `student-${String(number).padStart(3, "0")}`,
      name,
      username,
      email: `${username}@example.ph`,
      enrollmentDate: `2026-${String((number % 8) + 1).padStart(2, "0")}-${String((number % 20) + 5).padStart(2, "0")}`,
      accountStatus,
      accessStatus,
      enrolledCourseSlugs:
        number % 2 === 0
          ? ["html-fundamentals", "css-fundamentals"]
          : ["html-fundamentals", "javascript-fundamentals"],
      demonstrationProgress,
      mockQuizScores,
    };
  },
);

export const initialAdminActivations: AdminActivationRecord[] =
  initialAdminStudents.slice(0, 8).map((student, index) => ({
    id: `activation-${String(index + 1).padStart(3, "0")}`,
    studentId: student.id,
    maskedIdentifier: `LEARN-${String(index + 1).padStart(4, "0")}-••••`,
    accessType: student.accessStatus === "paid" ? "paid" : "trial",
    issuedDate: `2026-12-${String(index + 1).padStart(2, "0")}`,
    issuedBy: index % 3 === 0 ? "Owner" : "Admin",
    redemptionDate: student.accessStatus === "expired" ? null : `2026-12-${String(index + 1).padStart(2, "0")}`,
    expirationDate:
      student.accessStatus === "paid"
        ? "2027-01-31"
        : `2026-12-${String(index + 8).padStart(2, "0")}`,
    status:
      student.accessStatus === "expired"
        ? "expired"
        : student.accessStatus === "paid"
          ? "active"
          : "redeemed",
  }));

export const initialAdminActivities: AdminActivity[] = [
  {
    id: "activity-001",
    type: "course",
    administrator: "Owner",
    action: "Updated availability",
    target: "JavaScript Fundamentals",
    date: "2026-12-11T09:30:00",
    details: "Demonstration update to course availability.",
  },
  {
    id: "activity-002",
    type: "lesson",
    administrator: "Admin",
    action: "Edited lesson",
    target: "Practice Introduction to HTML",
    date: "2026-12-10T15:20:00",
    details: "Demonstration lesson content edit.",
  },
  {
    id: "activity-003",
    type: "access",
    administrator: "Owner",
    action: "Issued activation record",
    target: "student-001",
    date: "2026-12-09T11:15:00",
    details: "Masked demonstration access record issued.",
  },
  {
    id: "activity-004",
    type: "quiz",
    administrator: "Admin",
    action: "Updated quiz",
    target: "CSS Basics Quiz",
    date: "2026-12-08T14:05:00",
    details: "Demonstration question edit.",
  },
  {
    id: "activity-005",
    type: "student",
    administrator: "Admin",
    action: "Viewed student profile",
    target: "student-006",
    date: "2026-12-07T10:40:00",
    details: "Demonstration profile review.",
  },
];

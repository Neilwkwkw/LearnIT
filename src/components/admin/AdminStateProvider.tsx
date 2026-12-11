"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type {
  AdminActivity,
  AdminActivationRecord,
  AdminCourse,
  AdminStudent,
  AdminState,
} from "@/types/admin";
import type {
  CourseLearningRecord,
  ExerciseRecord,
  QuizRecord,
  CourseLesson,
} from "@/types";
import {
  initialAdminActivations,
  initialAdminActivities,
  initialAdminCourses,
  initialAdminExercises,
  initialAdminLearningCourses,
  initialAdminQuizzes,
  initialAdminStudents,
} from "@/data/admin-mock";

type AdminContextValue = AdminState & {
  addCourse: (course: AdminCourse) => void;
  updateCourse: (slug: string, updates: Partial<AdminCourse>) => void;
  deleteCourse: (slug: string) => void;
  updateLearningCourse: (
    slug: string,
    updater: (course: CourseLearningRecord) => CourseLearningRecord,
  ) => void;
  addLesson: (
    courseSlug: string,
    moduleId: string,
    lesson: CourseLesson,
  ) => void;
  updateLesson: (
    courseSlug: string,
    lessonSlug: string,
    updates: Partial<CourseLesson>,
  ) => void;
  deleteLesson: (courseSlug: string, lessonSlug: string) => void;
  reorderLessons: (
    courseSlug: string,
    moduleId: string,
    lessonSlugs: string[],
  ) => void;
  addExercise: (exercise: ExerciseRecord) => void;
  updateExercise: (slug: string, updates: Partial<ExerciseRecord>) => void;
  deleteExercise: (slug: string) => void;
  addQuiz: (quiz: QuizRecord) => void;
  updateQuiz: (slug: string, updates: Partial<QuizRecord>) => void;
  deleteQuiz: (slug: string) => void;
  updateStudent: (id: string, updates: Partial<AdminStudent>) => void;
  addActivation: (record: AdminActivationRecord) => void;
  updateActivation: (
    id: string,
    updates: Partial<AdminActivationRecord>,
  ) => void;
  addActivity: (activity: AdminActivity) => void;
};

const AdminStateContext = createContext<AdminContextValue | null>(null);

export function AdminStateProvider({ children }: { children: ReactNode }) {
  const [courses, setCourses] = useState(initialAdminCourses);
  const [learningCourses, setLearningCourses] = useState(
    initialAdminLearningCourses,
  );
  const [exercises, setExercises] =
    useState<ExerciseRecord[]>(initialAdminExercises);
  const [quizzes, setQuizzes] = useState(initialAdminQuizzes);
  const [students, setStudents] = useState(initialAdminStudents);
  const [activations, setActivations] = useState(initialAdminActivations);
  const [activities, setActivities] = useState(initialAdminActivities);

  const addActivity = (activity: AdminActivity) =>
    setActivities((current) => [activity, ...current]);

  const addCourse = (course: AdminCourse) => {
    setCourses((current) => [...current, course]);
    setLearningCourses((current) => [
      ...current,
      {
        id: course.id,
        slug: course.slug,
        title: course.title,
        description: course.description,
        category: course.category,
        difficulty: course.difficulty,
        estimatedDuration: "Prototype content",
        introduction: "Temporary demonstration course introduction.",
        objectives: [],
        availability: course.availability,
        modules: [],
      },
    ]);
  };

  const updateCourse = (slug: string, updates: Partial<AdminCourse>) => {
    setCourses((current) =>
      current.map((course) =>
        course.slug === slug ? { ...course, ...updates } : course,
      ),
    );
  };

  const deleteCourse = (slug: string) => {
    setCourses((current) => current.filter((course) => course.slug !== slug));
    setLearningCourses((current) =>
      current.filter((course) => course.slug !== slug),
    );
  };

  const updateLearningCourse = (
    slug: string,
    updater: (course: CourseLearningRecord) => CourseLearningRecord,
  ) => {
    setLearningCourses((current) =>
      current.map((course) => (course.slug === slug ? updater(course) : course)),
    );
  };

  const addLesson = (
    courseSlug: string,
    moduleId: string,
    lesson: CourseLesson,
  ) => {
    setLearningCourses((current) =>
      current.map((course) =>
        course.slug === courseSlug
          ? {
              ...course,
              modules: course.modules.map((module) =>
                module.id === moduleId
                  ? {
                      ...module,
                      lessons: [...module.lessons, lesson].map(
                        (item, index) => ({ ...item, order: index + 1 }),
                      ),
                    }
                  : module,
              ),
            }
          : course,
      ),
    );
  };

  const updateLesson = (
    courseSlug: string,
    lessonSlug: string,
    updates: Partial<CourseLesson>,
  ) => {
    setLearningCourses((current) =>
      current.map((course) =>
        course.slug === courseSlug
          ? {
              ...course,
              modules: course.modules.map((module) => ({
                ...module,
                lessons: module.lessons.map((lesson) =>
                  lesson.slug === lessonSlug
                    ? { ...lesson, ...updates }
                    : lesson,
                ),
              })),
            }
          : course,
      ),
    );
  };

  const deleteLesson = (courseSlug: string, lessonSlug: string) => {
    setLearningCourses((current) =>
      current.map((course) =>
        course.slug === courseSlug
          ? {
              ...course,
              modules: course.modules.map((module) => ({
                ...module,
                lessons: module.lessons
                  .filter((lesson) => lesson.slug !== lessonSlug)
                  .map((lesson, index) => ({ ...lesson, order: index + 1 })),
              })),
            }
          : course,
      ),
    );
  };

  const reorderLessons = (
    courseSlug: string,
    moduleId: string,
    lessonSlugs: string[],
  ) => {
    setLearningCourses((current) =>
      current.map((course) =>
        course.slug === courseSlug
          ? {
              ...course,
              modules: course.modules.map((module) =>
                module.id === moduleId
                  ? {
                      ...module,
                      lessons: lessonSlugs
                        .map((slug) =>
                          module.lessons.find(
                            (lesson) => lesson.slug === slug,
                          ),
                        )
                        .filter(
                          (lesson): lesson is CourseLesson =>
                            lesson !== undefined,
                        )
                        .map((lesson, index) => ({
                          ...lesson,
                          order: index + 1,
                        })),
                    }
                  : module,
              ),
            }
          : course,
      ),
    );
  };

  const addExercise = (exercise: ExerciseRecord) =>
    setExercises((current) => [...current, exercise]);
  const updateExercise = (slug: string, updates: Partial<ExerciseRecord>) =>
    setExercises((current) =>
      current.map((exercise) =>
        exercise.slug === slug ? { ...exercise, ...updates } : exercise,
      ),
    );
  const deleteExercise = (slug: string) =>
    setExercises((current) =>
      current.filter((exercise) => exercise.slug !== slug),
    );

  const addQuiz = (quiz: QuizRecord) =>
    setQuizzes((current) => [...current, quiz]);
  const updateQuiz = (slug: string, updates: Partial<QuizRecord>) =>
    setQuizzes((current) =>
      current.map((quiz) =>
        quiz.slug === slug ? { ...quiz, ...updates } : quiz,
      ),
    );
  const deleteQuiz = (slug: string) =>
    setQuizzes((current) => current.filter((quiz) => quiz.slug !== slug));

  const updateStudent = (id: string, updates: Partial<AdminStudent>) =>
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, ...updates } : student,
      ),
    );

  const addActivation = (record: AdminActivationRecord) =>
    setActivations((current) => [record, ...current]);
  const updateActivation = (
    id: string,
    updates: Partial<AdminActivationRecord>,
  ) =>
    setActivations((current) =>
      current.map((record) =>
        record.id === id ? { ...record, ...updates } : record,
      ),
    );

  return (
    <AdminStateContext.Provider
      value={{
        courses,
        learningCourses,
        exercises,
        quizzes,
        students,
        activations,
        activities,
        addCourse,
        updateCourse,
        deleteCourse,
        updateLearningCourse,
        addLesson,
        updateLesson,
        deleteLesson,
        reorderLessons,
        addExercise,
        updateExercise,
        deleteExercise,
        addQuiz,
        updateQuiz,
        deleteQuiz,
        updateStudent,
        addActivation,
        updateActivation,
        addActivity,
      }}
    >
      {children}
    </AdminStateContext.Provider>
  );
}

export function useAdminState() {
  const context = useContext(AdminStateContext);
  if (!context) {
    throw new Error("useAdminState must be used inside AdminStateProvider");
  }
  return context;
}

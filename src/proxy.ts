import { NextResponse, type NextRequest } from "next/server";
import { courseLearningMock } from "@/data/course-learning-mock";
import { exerciseMock } from "@/data/exercise-mock";
import { quizMock } from "@/data/quiz-mock";
import { flattenCourseLessons } from "@/lib/course-learning";
import { refreshSupabaseSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] === "exercises") {
    if (segments.length === 1) return NextResponse.next();
    if (segments.length === 2 &&
      exerciseMock.some((exercise) => exercise.slug === segments[1])) {
      return NextResponse.next();
    }
    return new NextResponse("Not Found", { status: 404 });
  }

  if (segments[0] === "quizzes") {
    if (segments.length === 1) return NextResponse.next();
    if (
      segments.length === 2 &&
      quizMock.some((quiz) => quiz.slug === segments[1])
    ) {
      return NextResponse.next();
    }
    if (
      segments.length === 3 &&
      segments[2] === "results" &&
      quizMock.some((quiz) => quiz.slug === segments[1])
    ) {
      return NextResponse.next();
    }
    return new NextResponse("Not Found", { status: 404 });
  }

  if (segments[0] !== "courses") {
    return NextResponse.next();
  }

  if (segments.length === 1) {
    return refreshSupabaseSession(request);
  }

  const courseSlug = segments[1];
  const course = courseLearningMock.find((item) => item.slug === courseSlug);

  if (!course) {
    return new NextResponse("Not Found", { status: 404 });
  }

  if (segments.length === 2) {
    return refreshSupabaseSession(request);
  }

  if (
    segments.length === 4 &&
    segments[2] === "learn"
  ) {
    const lessonSlug = segments[3];
    const lessonExists = flattenCourseLessons(course).some(
      ({ lesson }) => lesson.slug === lessonSlug,
    );
    if (lessonExists) {
      return refreshSupabaseSession(request);
    }
  }

  return new NextResponse("Not Found", { status: 404 });
}

export const config = {
  matcher: ["/courses/:path*", "/exercises/:path*", "/quizzes/:path*"],
};

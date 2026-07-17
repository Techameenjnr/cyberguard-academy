import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { courses, modules, lessons, labs, userProgress } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const session = await getSession();

    const [course] = await db
      .select()
      .from(courses)
      .where(eq(courses.slug, slug))
      .limit(1);

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    const courseModules = await db
      .select()
      .from(modules)
      .where(eq(modules.courseId, course.id))
      .orderBy(modules.order);

    const modulesWithLessons = await Promise.all(
      courseModules.map(async (mod) => {
        const moduleLessons = await db
          .select()
          .from(lessons)
          .where(eq(lessons.moduleId, mod.id))
          .orderBy(lessons.order);

        return {
          ...mod,
          lessons: moduleLessons,
        };
      })
    );

    const courseLabs = await db
      .select()
      .from(labs)
      .where(eq(labs.courseId, course.id))
      .orderBy(labs.order);

    let progress: { labId: number | null; completed: boolean }[] = [];
    if (session) {
      progress = await db
        .select({
          labId: userProgress.labId,
          completed: userProgress.completed,
        })
        .from(userProgress)
        .where(
          sql`${userProgress.userId} = ${session.userId} AND ${userProgress.courseId} = ${course.id}`
        );
    }

    return NextResponse.json({
      course,
      modules: modulesWithLessons,
      labs: courseLabs,
      progress,
    });
  } catch (error) {
    console.error("Course detail error:", error);
    return NextResponse.json(
      { error: "Failed to fetch course" },
      { status: 500 }
    );
  }
}

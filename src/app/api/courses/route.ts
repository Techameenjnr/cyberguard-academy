import { NextResponse } from "next/server";
import { db } from "@/db";
import { courses, labs, modules, userProgress } from "@/db/schema";
import { eq, count, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();

    const allCourses = await db
      .select({
        id: courses.id,
        title: courses.title,
        slug: courses.slug,
        description: courses.description,
        icon: courses.icon,
        difficulty: courses.difficulty,
        category: courses.category,
        estimatedHours: courses.estimatedHours,
        labPercentage: courses.labPercentage,
        prerequisites: courses.prerequisites,
        order: courses.order,
      })
      .from(courses)
      .where(eq(courses.published, true))
      .orderBy(courses.order);

    const coursesWithCounts = await Promise.all(
      allCourses.map(async (course) => {
        const [labCount] = await db
          .select({ count: count() })
          .from(labs)
          .where(eq(labs.courseId, course.id));

        const [moduleCount] = await db
          .select({ count: count() })
          .from(modules)
          .where(eq(modules.courseId, course.id));

        let progressPercent = 0;
        if (session) {
          const totalItems = labCount.count;
          if (totalItems > 0) {
            const [completed] = await db
              .select({ count: count() })
              .from(userProgress)
              .where(
                sql`${userProgress.userId} = ${session.userId} AND ${userProgress.courseId} = ${course.id} AND ${userProgress.completed} = true`
              );
            progressPercent = Math.round(
              (completed.count / totalItems) * 100
            );
          }
        }

        return {
          ...course,
          labCount: labCount.count,
          moduleCount: moduleCount.count,
          progress: progressPercent,
        };
      })
    );

    return NextResponse.json({ courses: coursesWithCounts });
  } catch (error) {
    console.error("Courses error:", error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { db } from "@/db";
import { labs, courses, userProgress } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();

    const allLabs = await db
      .select({
        id: labs.id,
        title: labs.title,
        slug: labs.slug,
        description: labs.description,
        labType: labs.labType,
        difficulty: labs.difficulty,
        xpReward: labs.xpReward,
        estimatedMinutes: labs.estimatedMinutes,
        tools: labs.tools,
        courseId: labs.courseId,
        courseTitle: courses.title,
        courseSlug: courses.slug,
      })
      .from(labs)
      .innerJoin(courses, eq(labs.courseId, courses.id))
      .where(eq(labs.published, true))
      .orderBy(labs.order);

    const labsWithProgress = await Promise.all(
      allLabs.map(async (lab) => {
        let completed = false;
        if (session) {
          const [prog] = await db
            .select({ completed: userProgress.completed })
            .from(userProgress)
            .where(
              sql`${userProgress.userId} = ${session.userId} AND ${userProgress.labId} = ${lab.id} AND ${userProgress.completed} = true`
            )
            .limit(1);
          completed = !!prog;
        }
        return { ...lab, completed };
      })
    );

    return NextResponse.json({ labs: labsWithProgress });
  } catch (error) {
    console.error("Labs error:", error);
    return NextResponse.json(
      { error: "Failed to fetch labs" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { labs, courses, userProgress, labSubmissions } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const session = await getSession();

    const [lab] = await db
      .select({
        id: labs.id,
        title: labs.title,
        slug: labs.slug,
        description: labs.description,
        instructions: labs.instructions,
        labType: labs.labType,
        difficulty: labs.difficulty,
        xpReward: labs.xpReward,
        estimatedMinutes: labs.estimatedMinutes,
        hints: labs.hints,
        objectives: labs.objectives,
        tools: labs.tools,
        flag: labs.flag,
        courseId: labs.courseId,
        courseTitle: courses.title,
        courseSlug: courses.slug,
      })
      .from(labs)
      .innerJoin(courses, eq(labs.courseId, courses.id))
      .where(eq(labs.slug, slug))
      .limit(1);

    if (!lab) {
      return NextResponse.json({ error: "Lab not found" }, { status: 404 });
    }

    let progress = null;
    let submissions: { id: number; answer: string | null; correct: boolean; xpAwarded: number; submittedAt: Date }[] = [];
    if (session) {
      const [prog] = await db
        .select()
        .from(userProgress)
        .where(
          sql`${userProgress.userId} = ${session.userId} AND ${userProgress.labId} = ${lab.id}`
        )
        .limit(1);
      progress = prog || null;

      submissions = await db
        .select()
        .from(labSubmissions)
        .where(
          sql`${labSubmissions.userId} = ${session.userId} AND ${labSubmissions.labId} = ${lab.id}`
        )
        .orderBy(labSubmissions.submittedAt);
    }

    // Don't expose the flag to the client
    const labData = { ...lab, flag: lab.flag ? true : false };

    return NextResponse.json({ lab: labData, progress, submissions });
  } catch (error) {
    console.error("Lab detail error:", error);
    return NextResponse.json(
      { error: "Failed to fetch lab" },
      { status: 500 }
    );
  }
}

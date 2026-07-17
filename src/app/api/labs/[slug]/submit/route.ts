import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { labs, labSubmissions, userProgress, users } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await params;
    const { answer } = await req.json();

    const [lab] = await db
      .select()
      .from(labs)
      .where(eq(labs.slug, slug))
      .limit(1);

    if (!lab) {
      return NextResponse.json({ error: "Lab not found" }, { status: 404 });
    }

    let correct = false;
    if (lab.flag) {
      correct = answer?.trim() === lab.flag;
    } else {
      // Non-CTF labs are marked complete on submission
      correct = true;
    }

    const xpAwarded = correct ? lab.xpReward : 0;

    await db.insert(labSubmissions).values({
      userId: session.userId,
      labId: lab.id,
      answer: answer || "Completed",
      correct,
      xpAwarded,
    });

    if (correct) {
      // Check if progress record exists
      const [existing] = await db
        .select()
        .from(userProgress)
        .where(
          sql`${userProgress.userId} = ${session.userId} AND ${userProgress.labId} = ${lab.id}`
        )
        .limit(1);

      if (existing) {
        await db
          .update(userProgress)
          .set({ completed: true, completedAt: new Date() })
          .where(eq(userProgress.id, existing.id));
      } else {
        await db.insert(userProgress).values({
          userId: session.userId,
          courseId: lab.courseId,
          labId: lab.id,
          completed: true,
          completedAt: new Date(),
        });
      }

      // Award XP
      await db
        .update(users)
        .set({ xp: sql`${users.xp} + ${xpAwarded}` })
        .where(eq(users.id, session.userId));
    }

    return NextResponse.json({ correct, xpAwarded });
  } catch (error) {
    console.error("Submission error:", error);
    return NextResponse.json(
      { error: "Submission failed" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  users,
  courses,
  labs,
  userProgress,
  labSubmissions,
  achievements,
  userAchievements,
} from "@/db/schema";
import { eq, count, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, session.userId))
      .limit(1);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Total courses
    const [totalCourses] = await db
      .select({ count: count() })
      .from(courses)
      .where(eq(courses.published, true));

    // Total labs
    const [totalLabs] = await db
      .select({ count: count() })
      .from(labs)
      .where(eq(labs.published, true));

    // Completed labs
    const [completedLabs] = await db
      .select({ count: count() })
      .from(userProgress)
      .where(
        sql`${userProgress.userId} = ${session.userId} AND ${userProgress.completed} = true AND ${userProgress.labId} IS NOT NULL`
      );

    // Total submissions
    const [totalSubmissions] = await db
      .select({ count: count() })
      .from(labSubmissions)
      .where(eq(labSubmissions.userId, session.userId));

    // Recent progress
    const recentProgress = await db
      .select({
        id: userProgress.id,
        courseId: userProgress.courseId,
        labId: userProgress.labId,
        completed: userProgress.completed,
        completedAt: userProgress.completedAt,
        courseTitle: courses.title,
        courseSlug: courses.slug,
      })
      .from(userProgress)
      .innerJoin(courses, eq(userProgress.courseId, courses.id))
      .where(eq(userProgress.userId, session.userId))
      .orderBy(sql`${userProgress.createdAt} DESC`)
      .limit(5);

    // Enrich with lab info
    const enrichedProgress = await Promise.all(
      recentProgress.map(async (p) => {
        let labTitle = null;
        let labSlug = null;
        if (p.labId) {
          const [lab] = await db
            .select({ title: labs.title, slug: labs.slug })
            .from(labs)
            .where(eq(labs.id, p.labId))
            .limit(1);
          labTitle = lab?.title || null;
          labSlug = lab?.slug || null;
        }
        return { ...p, labTitle, labSlug };
      })
    );

    // Earned achievements
    const earnedAchievements = await db
      .select({
        id: achievements.id,
        title: achievements.title,
        description: achievements.description,
        icon: achievements.icon,
        xpReward: achievements.xpReward,
        earnedAt: userAchievements.earnedAt,
      })
      .from(userAchievements)
      .innerJoin(
        achievements,
        eq(userAchievements.achievementId, achievements.id)
      )
      .where(eq(userAchievements.userId, session.userId));

    // Recommended courses (not started)
    const startedCourseIds = await db
      .select({ courseId: userProgress.courseId })
      .from(userProgress)
      .where(eq(userProgress.userId, session.userId));

    const startedIds = startedCourseIds.map((s) => s.courseId);

    const recommended = await db
      .select()
      .from(courses)
      .where(eq(courses.published, true))
      .orderBy(courses.order)
      .limit(8);

    const filteredRecommended = recommended
      .filter((c) => !startedIds.includes(c.id))
      .slice(0, 3);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        role: user.role,
      },
      stats: {
        totalCourses: totalCourses.count,
        totalLabs: totalLabs.count,
        completedLabs: completedLabs.count,
        totalSubmissions: totalSubmissions.count,
      },
      recentProgress: enrichedProgress,
      earnedAchievements,
      recommendedCourses: filteredRecommended,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}

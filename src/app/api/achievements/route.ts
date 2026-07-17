import { NextResponse } from "next/server";
import { db } from "@/db";
import { achievements, userAchievements } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();

    const allAchievements = await db.select().from(achievements);

    let earned: number[] = [];
    if (session) {
      const userEarned = await db
        .select({ achievementId: userAchievements.achievementId })
        .from(userAchievements)
        .where(eq(userAchievements.userId, session.userId));
      earned = userEarned.map((e) => e.achievementId);
    }

    const result = allAchievements.map((a) => ({
      ...a,
      earned: earned.includes(a.id),
    }));

    return NextResponse.json({ achievements: result });
  } catch (error) {
    console.error("Achievements error:", error);
    return NextResponse.json(
      { error: "Failed to fetch achievements" },
      { status: 500 }
    );
  }
}

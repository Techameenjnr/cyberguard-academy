import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, bio } = await req.json();

    const [updated] = await db
      .update(users)
      .set({ name, bio, updatedAt: new Date() })
      .where(eq(users.id, session.userId))
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        bio: users.bio,
        xp: users.xp,
        level: users.level,
        streak: users.streak,
      });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { bookmarks, courses, labs } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userBookmarks = await db
      .select({
        id: bookmarks.id,
        courseId: bookmarks.courseId,
        labId: bookmarks.labId,
        createdAt: bookmarks.createdAt,
      })
      .from(bookmarks)
      .where(eq(bookmarks.userId, session.userId))
      .orderBy(sql`${bookmarks.createdAt} DESC`);

    // Enrich with course/lab details
    const enriched = await Promise.all(
      userBookmarks.map(async (bm) => {
        let title = "";
        let slug = "";
        let type = "";
        if (bm.courseId) {
          const [course] = await db
            .select({ title: courses.title, slug: courses.slug })
            .from(courses)
            .where(eq(courses.id, bm.courseId))
            .limit(1);
          title = course?.title || "Unknown Course";
          slug = `/dashboard/courses/${course?.slug}`;
          type = "course";
        } else if (bm.labId) {
          const [lab] = await db
            .select({ title: labs.title, slug: labs.slug })
            .from(labs)
            .where(eq(labs.id, bm.labId))
            .limit(1);
          title = lab?.title || "Unknown Lab";
          slug = `/dashboard/labs/${lab?.slug}`;
          type = "lab";
        }
        return { ...bm, title, slug, type };
      })
    );

    return NextResponse.json({ bookmarks: enriched });
  } catch (error) {
    console.error("Bookmarks error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookmarks" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { courseId, labId } = await req.json();

    const [bm] = await db
      .insert(bookmarks)
      .values({
        userId: session.userId,
        courseId: courseId || null,
        labId: labId || null,
      })
      .returning();

    return NextResponse.json({ bookmark: bm });
  } catch (error) {
    console.error("Create bookmark error:", error);
    return NextResponse.json(
      { error: "Failed to create bookmark" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { courseId, labId } = await req.json();

    if (courseId) {
      await db
        .delete(bookmarks)
        .where(
          and(
            eq(bookmarks.userId, session.userId),
            eq(bookmarks.courseId, courseId)
          )
        );
    } else if (labId) {
      await db
        .delete(bookmarks)
        .where(
          and(
            eq(bookmarks.userId, session.userId),
            eq(bookmarks.labId, labId)
          )
        );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete bookmark error:", error);
    return NextResponse.json(
      { error: "Failed to delete bookmark" },
      { status: 500 }
    );
  }
}

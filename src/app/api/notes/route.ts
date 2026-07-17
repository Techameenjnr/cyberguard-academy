import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { notes, courses, labs } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userNotes = await db
      .select({
        id: notes.id,
        title: notes.title,
        content: notes.content,
        courseId: notes.courseId,
        labId: notes.labId,
        createdAt: notes.createdAt,
        updatedAt: notes.updatedAt,
      })
      .from(notes)
      .where(eq(notes.userId, session.userId))
      .orderBy(sql`${notes.updatedAt} DESC`);

    return NextResponse.json({ notes: userNotes });
  } catch (error) {
    console.error("Notes error:", error);
    return NextResponse.json(
      { error: "Failed to fetch notes" },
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

    const { title, content, courseId, labId } = await req.json();

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    const [note] = await db
      .insert(notes)
      .values({
        userId: session.userId,
        title,
        content,
        courseId: courseId || null,
        labId: labId || null,
      })
      .returning();

    return NextResponse.json({ note });
  } catch (error) {
    console.error("Create note error:", error);
    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}

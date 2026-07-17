"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatDate } from "@/lib/utils";

interface Bookmark {
  id: number;
  courseId: number | null;
  labId: number | null;
  createdAt: string;
  title: string;
  slug: string;
  type: string;
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/bookmarks")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d) setBookmarks(d.bookmarks);
      })
      .finally(() => setLoading(false));
  }, [router]);

  async function removeBookmark(bm: Bookmark) {
    const prev = bookmarks;
    setBookmarks(bookmarks.filter((b) => b.id !== bm.id));

    try {
      await fetch("/api/bookmarks", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: bm.courseId,
          labId: bm.labId,
        }),
      });
    } catch {
      setBookmarks(prev);
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="skeleton h-10 w-48 rounded-lg" />
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton h-20 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Bookmarks</h1>
        <p className="text-dark-400 text-sm mt-1">
          Your saved courses and labs for quick access
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-20 bg-dark-900 border border-dark-800 rounded-xl">
          <div className="text-4xl mb-3">🔖</div>
          <p className="text-dark-400 mb-4">No bookmarks yet.</p>
          <p className="text-dark-500 text-sm">
            Bookmark courses and labs as you explore to find them quickly later.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarks.map((bm) => (
            <div
              key={bm.id}
              className="bg-dark-900 border border-dark-800 rounded-xl p-5 flex items-center justify-between hover:border-dark-700 transition-all"
            >
              <Link href={bm.slug} className="flex items-center gap-4 flex-1">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${
                    bm.type === "course"
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-purple-500/10 text-purple-400"
                  }`}
                >
                  {bm.type === "course" ? "📚" : "🔬"}
                </div>
                <div>
                  <p className="text-sm font-medium text-white hover:text-cyber-400 transition-colors">
                    {bm.title}
                  </p>
                  <p className="text-xs text-dark-500">
                    {bm.type === "course" ? "Course" : "Lab"} · Saved{" "}
                    {formatDate(bm.createdAt)}
                  </p>
                </div>
              </Link>
              <button
                onClick={() => removeBookmark(bm)}
                className="p-2 text-dark-400 hover:text-red-400 transition-colors"
                title="Remove bookmark"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon: string | null;
  difficulty: string;
  category: string;
  estimatedHours: number;
  labPercentage: number;
  prerequisites: string | null;
  labCount: number;
  moduleCount: number;
  progress: number;
}

const difficultyColors: Record<string, string> = {
  beginner: "bg-cyber-500/20 text-cyber-400",
  intermediate: "bg-amber-500/20 text-amber-400",
  advanced: "bg-red-500/20 text-red-400",
};

const categoryIcons: Record<string, string> = {
  Foundations: "🛡️",
  "Operating Systems": "🖥️",
  Networking: "🌐",
  "Application Security": "🔓",
  "Offensive Security": "⚔️",
  Cryptography: "🔐",
  "Blue Team": "👁️",
  Programming: "🐍",
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/courses")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d) setCourses(d.courses);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const categories = ["all", ...new Set(courses.map((c) => c.category))];
  const filtered =
    filter === "all" ? courses : courses.filter((c) => c.category === filter);

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="skeleton h-10 w-48 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton h-64 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Courses</h1>
        <p className="text-dark-400 text-sm mt-1">
          Project-based learning paths with {">"}80% hands-on labs
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              filter === cat
                ? "bg-cyber-500/20 text-cyber-400 border border-cyber-500/30"
                : "text-dark-400 bg-dark-800 border border-dark-700 hover:border-dark-600"
            }`}
          >
            {cat === "all" ? "All Courses" : cat}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-dark-900 border border-dark-800 rounded-xl">
          <div className="text-4xl mb-3">📚</div>
          <p className="text-dark-400">No courses found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <Link
              key={course.id}
              href={`/dashboard/courses/${course.slug}`}
              className="bg-dark-900 border border-dark-800 rounded-xl overflow-hidden hover:border-cyber-500/30 transition-all group flex flex-col"
            >
              {/* Header accent */}
              <div className="h-1.5 bg-gradient-to-r from-cyber-400 to-cyber-600" />

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">
                    {categoryIcons[course.category] || "📖"}
                  </span>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      difficultyColors[course.difficulty]
                    }`}
                  >
                    {course.difficulty}
                  </span>
                  <span className="text-xs text-dark-500">
                    {course.category}
                  </span>
                </div>

                <h3 className="font-semibold text-white text-lg group-hover:text-cyber-400 transition-colors mb-2">
                  {course.title}
                </h3>

                <p className="text-sm text-dark-400 line-clamp-3 mb-4 flex-1">
                  {course.description}
                </p>

                <div className="space-y-3">
                  {/* Lab percentage bar */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-dark-400">
                        🔬 {course.labPercentage}% Hands-On
                      </span>
                      <span className="text-dark-500">
                        {course.labCount} labs
                      </span>
                    </div>
                    <div className="w-full bg-dark-800 rounded-full h-1.5">
                      <div
                        className="bg-purple-500 h-1.5 rounded-full"
                        style={{ width: `${course.labPercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Progress bar */}
                  {course.progress > 0 && (
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-dark-400">Your progress</span>
                        <span className="text-cyber-400">
                          {course.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-dark-800 rounded-full h-1.5">
                        <div
                          className="bg-cyber-500 h-1.5 rounded-full transition-all"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-xs text-dark-500 pt-1">
                    <span>📦 {course.moduleCount} modules</span>
                    <span>⏱️ {course.estimatedHours}h</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

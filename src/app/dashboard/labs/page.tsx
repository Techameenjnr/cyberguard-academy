"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Lab {
  id: number;
  title: string;
  slug: string;
  description: string;
  labType: string;
  difficulty: string;
  xpReward: number;
  estimatedMinutes: number;
  tools: string[] | null;
  courseTitle: string;
  courseSlug: string;
  completed: boolean;
}

const typeFilters = ["all", "guided", "challenge", "sandbox", "ctf"];
const diffFilters = ["all", "beginner", "intermediate", "advanced"];

export default function LabsPage() {
  const [labs, setLabs] = useState<Lab[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("all");
  const [diffFilter, setDiffFilter] = useState("all");
  const [showCompleted, setShowCompleted] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/labs")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d) setLabs(d.labs);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const filtered = labs.filter((lab) => {
    if (typeFilter !== "all" && lab.labType !== typeFilter) return false;
    if (diffFilter !== "all" && lab.difficulty !== diffFilter) return false;
    if (!showCompleted && lab.completed) return false;
    return true;
  });

  const completedCount = labs.filter((l) => l.completed).length;

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="skeleton h-10 w-48 rounded-lg" />
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Hands-On Labs</h1>
          <p className="text-dark-400 text-sm mt-1">
            {completedCount}/{labs.length} labs completed · Practice real
            security skills
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-sm text-dark-400 cursor-pointer">
            <input
              type="checkbox"
              checked={showCompleted}
              onChange={(e) => setShowCompleted(e.target.checked)}
              className="rounded border-dark-600 bg-dark-800 text-cyber-500 focus:ring-cyber-500"
            />
            Show completed
          </label>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-dark-500 self-center mr-1">Type:</span>
          {typeFilters.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                typeFilter === t
                  ? "bg-cyber-500/20 text-cyber-400 border border-cyber-500/30"
                  : "text-dark-400 bg-dark-800 border border-dark-700"
              }`}
            >
              {t === "all" ? "All" : t}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-dark-500 self-center mr-1">Level:</span>
          {diffFilters.map((d) => (
            <button
              key={d}
              onClick={() => setDiffFilter(d)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                diffFilter === d
                  ? "bg-cyber-500/20 text-cyber-400 border border-cyber-500/30"
                  : "text-dark-400 bg-dark-800 border border-dark-700"
              }`}
            >
              {d === "all" ? "All" : d}
            </button>
          ))}
        </div>
      </div>

      {/* Lab List */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-dark-900 border border-dark-800 rounded-xl">
          <div className="text-4xl mb-3">🔬</div>
          <p className="text-dark-400 mb-2">No labs match your filters.</p>
          <button
            onClick={() => {
              setTypeFilter("all");
              setDiffFilter("all");
              setShowCompleted(true);
            }}
            className="text-sm text-cyber-400 hover:text-cyber-300"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lab) => (
            <Link
              key={lab.id}
              href={`/dashboard/labs/${lab.slug}`}
              className={`block bg-dark-900 border rounded-xl p-5 transition-all group ${
                lab.completed
                  ? "border-cyber-500/20 hover:border-cyber-500/40"
                  : "border-dark-800 hover:border-dark-600"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        lab.labType === "guided"
                          ? "bg-blue-500/10 text-blue-400"
                          : lab.labType === "challenge"
                          ? "bg-amber-500/10 text-amber-400"
                          : lab.labType === "ctf"
                          ? "bg-red-500/10 text-red-400"
                          : "bg-purple-500/10 text-purple-400"
                      }`}
                    >
                      {lab.labType}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        lab.difficulty === "beginner"
                          ? "bg-cyber-500/10 text-cyber-400"
                          : lab.difficulty === "intermediate"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {lab.difficulty}
                    </span>
                    {lab.completed && (
                      <span className="text-xs bg-cyber-500/10 text-cyber-400 px-2 py-0.5 rounded-full flex items-center gap-1">
                        ✓ Completed
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-white group-hover:text-cyber-400 transition-colors mb-1">
                    {lab.title}
                  </h3>
                  <p className="text-sm text-dark-400 line-clamp-2 mb-3">
                    {lab.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-dark-500">
                    <span>📚 {lab.courseTitle}</span>
                    <span>⏱️ {lab.estimatedMinutes}m</span>
                    <span className="text-cyber-400">+{lab.xpReward} XP</span>
                    {lab.tools &&
                      lab.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="bg-dark-800 px-2 py-0.5 rounded text-dark-400"
                        >
                          {tool}
                        </span>
                      ))}
                  </div>
                </div>
                <div className="text-dark-600 group-hover:text-cyber-400 transition-colors shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

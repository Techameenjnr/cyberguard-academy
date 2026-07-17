"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface CourseDetail {
  course: {
    id: number;
    title: string;
    slug: string;
    description: string;
    longDescription: string | null;
    difficulty: string;
    category: string;
    estimatedHours: number;
    labPercentage: number;
    prerequisites: string | null;
  };
  modules: {
    id: number;
    title: string;
    description: string | null;
    order: number;
    lessons: {
      id: number;
      title: string;
      type: string;
      estimatedMinutes: number;
      xpReward: number;
    }[];
  }[];
  labs: {
    id: number;
    title: string;
    slug: string;
    description: string;
    labType: string;
    difficulty: string;
    xpReward: number;
    estimatedMinutes: number;
    tools: string[] | null;
  }[];
  progress: {
    labId: number | null;
    completed: boolean;
  }[];
}

const labTypeStyles: Record<string, string> = {
  guided: "bg-blue-500/10 text-blue-400",
  challenge: "bg-amber-500/10 text-amber-400",
  sandbox: "bg-purple-500/10 text-purple-400",
  ctf: "bg-red-500/10 text-red-400",
};

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [data, setData] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "curriculum" | "labs">("overview");
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/courses/${slug}`)
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        if (res.status === 404) {
          router.push("/dashboard/courses");
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d) setData(d);
      })
      .finally(() => setLoading(false));
  }, [slug, router]);

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="skeleton h-8 w-96 rounded-lg" />
        <div className="skeleton h-48 rounded-xl" />
        <div className="skeleton h-96 rounded-xl" />
      </div>
    );
  }

  if (!data) return null;

  const { course, modules, labs, progress } = data;
  const completedLabs = progress.filter((p) => p.completed).length;
  const totalLabs = labs.length;
  const progressPercent = totalLabs > 0 ? Math.round((completedLabs / totalLabs) * 100) : 0;

  const isLabCompleted = (labId: number) =>
    progress.some((p) => p.labId === labId && p.completed);

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-dark-400">
        <Link href="/dashboard/courses" className="hover:text-white transition-colors">
          Courses
        </Link>
        <span>/</span>
        <span className="text-white">{course.title}</span>
      </div>

      {/* Header */}
      <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  course.difficulty === "beginner"
                    ? "bg-cyber-500/20 text-cyber-400"
                    : course.difficulty === "intermediate"
                    ? "bg-amber-500/20 text-amber-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {course.difficulty}
              </span>
              <span className="text-xs text-dark-500">{course.category}</span>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">
              {course.title}
            </h1>
            <p className="text-dark-400 text-sm leading-relaxed">
              {course.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-dark-400">
              <span>📦 {modules.length} modules</span>
              <span>🔬 {labs.length} labs</span>
              <span>⏱️ {course.estimatedHours}h</span>
              <span className="text-purple-400">
                {course.labPercentage}% hands-on
              </span>
            </div>
          </div>

          <div className="md:w-48">
            <div className="text-center bg-dark-800 rounded-xl p-4">
              <div className="text-3xl font-bold text-white mb-1">
                {progressPercent}%
              </div>
              <p className="text-xs text-dark-400 mb-2">Complete</p>
              <div className="w-full bg-dark-700 rounded-full h-2">
                <div
                  className="bg-cyber-500 h-2 rounded-full transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-xs text-dark-500 mt-2">
                {completedLabs}/{totalLabs} labs
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-dark-900 border border-dark-800 rounded-xl p-1">
        {(["overview", "curriculum", "labs"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-dark-800 text-white"
                : "text-dark-400 hover:text-white"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {course.longDescription && (
            <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
              <h2 className="font-semibold text-white mb-3">About This Course</h2>
              <p className="text-sm text-dark-400 leading-relaxed whitespace-pre-line">
                {course.longDescription}
              </p>
            </div>
          )}
          {course.prerequisites && (
            <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
              <h2 className="font-semibold text-white mb-3">Prerequisites</h2>
              <p className="text-sm text-dark-400">{course.prerequisites}</p>
            </div>
          )}
        </div>
      )}

      {activeTab === "curriculum" && (
        <div className="space-y-4">
          {modules.length === 0 ? (
            <div className="text-center py-12 bg-dark-900 border border-dark-800 rounded-xl">
              <div className="text-3xl mb-2">📚</div>
              <p className="text-dark-400 text-sm">
                Curriculum content coming soon!
              </p>
            </div>
          ) : (
            modules.map((mod) => (
              <div
                key={mod.id}
                className="bg-dark-900 border border-dark-800 rounded-xl overflow-hidden"
              >
                <div className="px-5 py-4 border-b border-dark-800">
                  <h3 className="font-semibold text-white">
                    Module {mod.order}: {mod.title}
                  </h3>
                  {mod.description && (
                    <p className="text-sm text-dark-400 mt-1">
                      {mod.description}
                    </p>
                  )}
                </div>
                <div className="divide-y divide-dark-800">
                  {mod.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="px-5 py-3 flex items-center justify-between hover:bg-dark-800/50"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            lesson.type === "lab"
                              ? "bg-purple-500/10 text-purple-400"
                              : "bg-blue-500/10 text-blue-400"
                          }`}
                        >
                          {lesson.type}
                        </span>
                        <span className="text-sm text-dark-300">
                          {lesson.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-dark-500">
                        <span>{lesson.estimatedMinutes}m</span>
                        <span className="text-cyber-400">
                          +{lesson.xpReward} XP
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === "labs" && (
        <div className="space-y-4">
          {labs.length === 0 ? (
            <div className="text-center py-12 bg-dark-900 border border-dark-800 rounded-xl">
              <div className="text-3xl mb-2">🔬</div>
              <p className="text-dark-400 text-sm">Labs coming soon!</p>
            </div>
          ) : (
            labs.map((lab) => (
              <Link
                key={lab.id}
                href={`/dashboard/labs/${lab.slug}`}
                className="block bg-dark-900 border border-dark-800 rounded-xl p-5 hover:border-cyber-500/30 transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          labTypeStyles[lab.labType] || labTypeStyles.guided
                        }`}
                      >
                        {lab.labType}
                      </span>
                      {isLabCompleted(lab.id) && (
                        <span className="text-xs bg-cyber-500/10 text-cyber-400 px-2 py-0.5 rounded-full">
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
                      <span>⏱️ {lab.estimatedMinutes}m</span>
                      <span className="text-cyber-400">
                        +{lab.xpReward} XP
                      </span>
                      {lab.tools &&
                        lab.tools.slice(0, 3).map((tool) => (
                          <span
                            key={tool}
                            className="bg-dark-800 px-2 py-0.5 rounded"
                          >
                            {tool}
                          </span>
                        ))}
                    </div>
                  </div>
                  <div className="text-dark-600 group-hover:text-cyber-400 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}

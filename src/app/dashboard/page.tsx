"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getXpProgress } from "@/lib/utils";

interface DashboardData {
  user: {
    id: number;
    name: string;
    email: string;
    xp: number;
    level: number;
    streak: number;
    role: string;
  };
  stats: {
    totalCourses: number;
    totalLabs: number;
    completedLabs: number;
    totalSubmissions: number;
  };
  recentProgress: {
    id: number;
    courseTitle: string;
    courseSlug: string;
    labTitle: string | null;
    labSlug: string | null;
    completed: boolean;
    completedAt: string | null;
  }[];
  earnedAchievements: {
    id: number;
    title: string;
    icon: string;
    earnedAt: string;
  }[];
  recommendedCourses: {
    id: number;
    title: string;
    slug: string;
    description: string;
    difficulty: string;
    category: string;
    estimatedHours: number;
    icon: string | null;
  }[];
}

function SkeletonCard() {
  return (
    <div className="skeleton h-32 rounded-xl" />
  );
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d) setData(d);
      })
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="skeleton h-10 w-64 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 skeleton h-64 rounded-xl" />
          <div className="skeleton h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { user, stats, recentProgress, earnedAchievements, recommendedCourses } = data;
  const xpProgress = getXpProgress(user.xp);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Welcome back, {user.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-dark-400 text-sm mt-1">
            Keep going — you&apos;re making great progress.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5 text-sm">
            <span>🔥</span>
            <span className="text-amber-400 font-semibold">
              {user.streak} day streak
            </span>
          </div>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyber-400 to-cyber-600 rounded-lg flex items-center justify-center text-sm font-bold text-dark-950">
              {user.level}
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                Level {user.level}
              </p>
              <p className="text-xs text-dark-400">{user.xp} XP total</p>
            </div>
          </div>
          <p className="text-xs text-dark-400">
            {(user.level * 500) - user.xp} XP to Level {user.level + 1}
          </p>
        </div>
        <div className="w-full bg-dark-800 rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-cyber-400 to-cyber-600 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${xpProgress}%` }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{stats.totalCourses}</p>
          <p className="text-xs text-dark-400">Available Courses</p>
        </div>
        <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{stats.totalLabs}</p>
          <p className="text-xs text-dark-400">Hands-On Labs</p>
        </div>
        <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-cyber-500/10 rounded-lg flex items-center justify-center text-cyber-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{stats.completedLabs}</p>
          <p className="text-xs text-dark-400">Labs Completed</p>
        </div>
        <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{stats.totalSubmissions}</p>
          <p className="text-xs text-dark-400">Submissions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-dark-900 border border-dark-800 rounded-xl">
          <div className="px-5 py-4 border-b border-dark-800 flex items-center justify-between">
            <h2 className="font-semibold text-white">Recent Activity</h2>
            <Link
              href="/dashboard/labs"
              className="text-xs text-cyber-400 hover:text-cyber-300"
            >
              View all →
            </Link>
          </div>
          {recentProgress.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-4xl mb-3">🚀</div>
              <p className="text-dark-400 text-sm mb-4">
                No activity yet. Start your first course!
              </p>
              <Link
                href="/dashboard/courses"
                className="inline-flex items-center gap-2 bg-cyber-500 hover:bg-cyber-600 text-dark-950 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-dark-800">
              {recentProgress.map((p) => (
                <div
                  key={p.id}
                  className="px-5 py-3 flex items-center justify-between hover:bg-dark-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${
                        p.completed
                          ? "bg-cyber-500/10 text-cyber-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {p.completed ? "✓" : "⏳"}
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">
                        {p.labTitle || p.courseTitle}
                      </p>
                      <p className="text-xs text-dark-400">{p.courseTitle}</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      p.completed
                        ? "bg-cyber-500/10 text-cyber-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {p.completed ? "Completed" : "In Progress"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Achievements */}
        <div className="bg-dark-900 border border-dark-800 rounded-xl">
          <div className="px-5 py-4 border-b border-dark-800 flex items-center justify-between">
            <h2 className="font-semibold text-white">Achievements</h2>
            <Link
              href="/dashboard/achievements"
              className="text-xs text-cyber-400 hover:text-cyber-300"
            >
              View all →
            </Link>
          </div>
          {earnedAchievements.length === 0 ? (
            <div className="p-8 text-center">
              <div className="text-3xl mb-2">🏆</div>
              <p className="text-dark-400 text-sm">
                Complete labs to earn achievements!
              </p>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {earnedAchievements.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-3 bg-dark-800/50 rounded-lg p-3"
                >
                  <span className="text-2xl">{a.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{a.title}</p>
                    <p className="text-xs text-dark-400">
                      Earned {new Date(a.earnedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommended Courses */}
      {recommendedCourses.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Recommended For You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedCourses.map((c) => (
              <Link
                key={c.id}
                href={`/dashboard/courses/${c.slug}`}
                className="bg-dark-900 border border-dark-800 rounded-xl p-5 hover:border-cyber-500/30 transition-all group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      c.difficulty === "beginner"
                        ? "bg-cyber-500/20 text-cyber-400"
                        : c.difficulty === "intermediate"
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {c.difficulty}
                  </span>
                  <span className="text-xs text-dark-500">{c.category}</span>
                </div>
                <h3 className="font-semibold text-white group-hover:text-cyber-400 transition-colors mb-2">
                  {c.title}
                </h3>
                <p className="text-sm text-dark-400 line-clamp-2 mb-3">
                  {c.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-dark-500">
                  <span>⏱️ {c.estimatedHours}h</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

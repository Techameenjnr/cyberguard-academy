"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  earned: boolean;
}

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/achievements")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d) setAchievements(d.achievements);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const earned = achievements.filter((a) => a.earned);
  const locked = achievements.filter((a) => !a.earned);

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="skeleton h-10 w-48 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Achievements</h1>
        <p className="text-dark-400 text-sm mt-1">
          {earned.length}/{achievements.length} achievements unlocked
        </p>
      </div>

      {/* Progress */}
      <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-dark-400">Overall Progress</span>
          <span className="text-sm text-cyber-400 font-medium">
            {achievements.length > 0
              ? Math.round((earned.length / achievements.length) * 100)
              : 0}
            %
          </span>
        </div>
        <div className="w-full bg-dark-800 rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-cyber-400 to-cyber-600 h-2.5 rounded-full transition-all"
            style={{
              width: `${
                achievements.length > 0
                  ? (earned.length / achievements.length) * 100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>

      {/* Earned */}
      {earned.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">
            🏆 Unlocked
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {earned.map((a) => (
              <div
                key={a.id}
                className="bg-dark-900 border border-cyber-500/20 rounded-xl p-5 animate-pulse-glow"
              >
                <div className="text-3xl mb-3">{a.icon}</div>
                <h3 className="font-semibold text-white mb-1">{a.title}</h3>
                <p className="text-sm text-dark-400 mb-2">{a.description}</p>
                <span className="text-xs text-cyber-400 font-medium">
                  +{a.xpReward} XP
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">🔒 Locked</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {locked.map((a) => (
              <div
                key={a.id}
                className="bg-dark-900 border border-dark-800 rounded-xl p-5 opacity-60"
              >
                <div className="text-3xl mb-3 grayscale">{a.icon}</div>
                <h3 className="font-semibold text-dark-300 mb-1">{a.title}</h3>
                <p className="text-sm text-dark-500 mb-2">{a.description}</p>
                <span className="text-xs text-dark-500 font-medium">
                  +{a.xpReward} XP
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

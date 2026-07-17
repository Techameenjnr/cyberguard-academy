"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getXpProgress } from "@/lib/utils";

interface User {
  id: number;
  email: string;
  name: string;
  bio: string | null;
  xp: number;
  level: number;
  streak: number;
  role: string;
  createdAt: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d?.user) {
          setUser(d.user);
          setName(d.user.name);
          setBio(d.user.bio || "");
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  async function handleSave() {
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, bio }),
      });

      if (res.ok) {
        const data = await res.json();
        setUser({ ...user!, ...data.user });
        setEditing(false);
        setMessage("Profile updated!");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch {
      setMessage("Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in max-w-2xl">
        <div className="skeleton h-48 rounded-xl" />
        <div className="skeleton h-64 rounded-xl" />
      </div>
    );
  }

  if (!user) return null;

  const xpProgress = getXpProgress(user.xp);

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Profile</h1>
        <p className="text-dark-400 text-sm mt-1">
          Manage your account and view your progress
        </p>
      </div>

      {message && (
        <div className="bg-cyber-500/10 border border-cyber-500/20 text-cyber-400 text-sm rounded-lg p-3">
          {message}
        </div>
      )}

      {/* Stats Card */}
      <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-cyber-400 to-cyber-600 rounded-xl flex items-center justify-center text-2xl font-bold text-dark-950">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{user.name}</h2>
            <p className="text-sm text-dark-400">{user.email}</p>
            {user.role === "admin" && (
              <span className="inline-block mt-1 text-xs bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full">
                Admin
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center bg-dark-800 rounded-lg p-4">
            <p className="text-2xl font-bold text-cyber-400">{user.level}</p>
            <p className="text-xs text-dark-400">Level</p>
          </div>
          <div className="text-center bg-dark-800 rounded-lg p-4">
            <p className="text-2xl font-bold text-white">{user.xp}</p>
            <p className="text-xs text-dark-400">Total XP</p>
          </div>
          <div className="text-center bg-dark-800 rounded-lg p-4">
            <p className="text-2xl font-bold text-amber-400">{user.streak}</p>
            <p className="text-xs text-dark-400">Day Streak</p>
          </div>
        </div>

        {/* XP Progress */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-dark-400">Level {user.level}</span>
            <span className="text-dark-400">Level {user.level + 1}</span>
          </div>
          <div className="w-full bg-dark-800 rounded-full h-2.5">
            <div
              className="bg-gradient-to-r from-cyber-400 to-cyber-600 h-2.5 rounded-full transition-all"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
          <p className="text-xs text-dark-500 mt-1 text-center">
            {(user.level * 500) - user.xp} XP to next level
          </p>
        </div>
      </div>

      {/* Edit Profile */}
      <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-white">Profile Details</h2>
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="text-sm text-cyber-400 hover:text-cyber-300 font-medium"
            >
              Edit
            </button>
          )}
        </div>

        {editing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-1.5">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-cyber-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-1.5">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-cyber-500 text-sm resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-cyber-500 hover:bg-cyber-600 disabled:opacity-50 text-dark-950 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={() => {
                  setEditing(false);
                  setName(user.name);
                  setBio(user.bio || "");
                }}
                className="text-dark-400 hover:text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-xs text-dark-500 mb-1">Name</p>
              <p className="text-sm text-white">{user.name}</p>
            </div>
            <div>
              <p className="text-xs text-dark-500 mb-1">Email</p>
              <p className="text-sm text-white">{user.email}</p>
            </div>
            <div>
              <p className="text-xs text-dark-500 mb-1">Bio</p>
              <p className="text-sm text-dark-300">
                {user.bio || "No bio yet."}
              </p>
            </div>
            <div>
              <p className="text-xs text-dark-500 mb-1">Member Since</p>
              <p className="text-sm text-dark-300">
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

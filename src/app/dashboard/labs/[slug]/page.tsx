"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface LabDetail {
  lab: {
    id: number;
    title: string;
    slug: string;
    description: string;
    instructions: string;
    labType: string;
    difficulty: string;
    xpReward: number;
    estimatedMinutes: number;
    hints: string[] | null;
    objectives: string[] | null;
    tools: string[] | null;
    flag: boolean;
    courseTitle: string;
    courseSlug: string;
  };
  progress: {
    completed: boolean;
    completedAt: string | null;
  } | null;
  submissions: {
    id: number;
    answer: string | null;
    correct: boolean;
    xpAwarded: number;
    submittedAt: string;
  }[];
}

function renderMarkdown(text: string): string {
  let html = text;
  // Code blocks
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>');
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Headers
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Lists
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>');
  // Blockquotes
  html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
  // Checkboxes
  html = html.replace(/^- \[x\] (.+)$/gm, '<li>✅ $1</li>');
  html = html.replace(/^- \[ \] (.+)$/gm, '<li>☐ $1</li>');
  // Warning
  html = html.replace(/⚠️/g, '⚠️');
  // Paragraphs
  html = html.replace(/\n\n/g, '</p><p>');
  html = '<p>' + html + '</p>';
  // Clean up
  html = html.replace(/<p><\/p>/g, '');
  html = html.replace(/<p>(<h[1-3]>)/g, '$1');
  html = html.replace(/(<\/h[1-3]>)<\/p>/g, '$1');
  html = html.replace(/<p>(<pre>)/g, '$1');
  html = html.replace(/(<\/pre>)<\/p>/g, '$1');
  html = html.replace(/<p>(<blockquote>)/g, '$1');
  html = html.replace(/(<\/blockquote>)<\/p>/g, '$1');
  html = html.replace(/<p>(<li>)/g, '<ul>$1');
  html = html.replace(/(<\/li>)<\/p>/g, '$1</ul>');
  return html;
}

export default function LabDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [data, setData] = useState<LabDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [flag, setFlag] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ correct: boolean; xpAwarded: number } | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/labs/${slug}`)
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        if (res.status === 404) {
          router.push("/dashboard/labs");
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d) setData(d);
      })
      .finally(() => setLoading(false));
  }, [slug, router]);

  async function handleSubmit() {
    if (!data) return;
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch(`/api/labs/${slug}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answer: flag || "Completed" }),
      });

      const r = await res.json();
      setResult(r);

      if (r.correct && data.progress) {
        setData({
          ...data,
          progress: { ...data.progress, completed: true },
        });
      } else if (r.correct) {
        setData({
          ...data,
          progress: { completed: true, completedAt: new Date().toISOString() },
        });
      }
    } catch {
      // ignore
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in max-w-4xl">
        <div className="skeleton h-8 w-96 rounded-lg" />
        <div className="skeleton h-96 rounded-xl" />
      </div>
    );
  }

  if (!data) return null;

  const { lab, progress, submissions } = data;
  const isCompleted = progress?.completed;

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-dark-400">
        <Link href="/dashboard/labs" className="hover:text-white transition-colors">
          Labs
        </Link>
        <span>/</span>
        <Link
          href={`/dashboard/courses/${lab.courseSlug}`}
          className="hover:text-white transition-colors"
        >
          {lab.courseTitle}
        </Link>
        <span>/</span>
        <span className="text-white truncate">{lab.title}</span>
      </div>

      {/* Header */}
      <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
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
          {isCompleted && (
            <span className="text-xs bg-cyber-500/10 text-cyber-400 px-2 py-0.5 rounded-full">
              ✓ Completed
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">{lab.title}</h1>
        <p className="text-dark-400 text-sm">{lab.description}</p>

        <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-dark-500">
          <span>⏱️ {lab.estimatedMinutes} minutes</span>
          <span className="text-cyber-400">+{lab.xpReward} XP</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Objectives */}
          {lab.objectives && lab.objectives.length > 0 && (
            <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
              <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
                🎯 Objectives
              </h2>
              <ul className="space-y-2">
                {lab.objectives.map((obj, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-dark-400"
                  >
                    <span className="text-dark-500 mt-0.5">•</span>
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
            <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
              📋 Instructions
            </h2>
            <div
              className="prose-cyber"
              dangerouslySetInnerHTML={{
                __html: renderMarkdown(lab.instructions),
              }}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Tools */}
          {lab.tools && lab.tools.length > 0 && (
            <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
              <h3 className="font-semibold text-white mb-3 text-sm">
                🔧 Tools Required
              </h3>
              <div className="space-y-2">
                {lab.tools.map((tool) => (
                  <div
                    key={tool}
                    className="bg-dark-800 px-3 py-2 rounded-lg text-sm text-dark-300"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hints */}
          {lab.hints && lab.hints.length > 0 && (
            <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
              <button
                onClick={() => setShowHints(!showHints)}
                className="w-full flex items-center justify-between text-sm font-semibold text-white"
              >
                <span>💡 Hints ({lab.hints.length})</span>
                <svg
                  className={`w-4 h-4 transition-transform ${showHints ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {showHints && (
                <div className="mt-3 space-y-2">
                  {lab.hints.map((hint, i) => (
                    <div key={i}>
                      {revealedHints.includes(i) ? (
                        <p className="text-sm text-amber-400 bg-amber-500/10 p-3 rounded-lg">
                          {hint}
                        </p>
                      ) : (
                        <button
                          onClick={() =>
                            setRevealedHints([...revealedHints, i])
                          }
                          className="w-full text-left text-sm text-dark-400 hover:text-dark-300 bg-dark-800 p-3 rounded-lg transition-colors"
                        >
                          Click to reveal hint {i + 1}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Submit */}
          <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
            <h3 className="font-semibold text-white mb-3 text-sm">
              {lab.flag ? "🚩 Submit Flag" : "✅ Mark Complete"}
            </h3>
            {isCompleted ? (
              <div className="bg-cyber-500/10 border border-cyber-500/20 rounded-lg p-4 text-center">
                <div className="text-2xl mb-1">🎉</div>
                <p className="text-cyber-400 font-medium text-sm">
                  Lab Completed!
                </p>
                <p className="text-dark-500 text-xs mt-1">
                  +{lab.xpReward} XP earned
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {lab.flag && (
                  <input
                    type="text"
                    value={flag}
                    onChange={(e) => setFlag(e.target.value)}
                    placeholder="CTF{your_flag_here}"
                    className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-sm text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-cyber-500 font-mono"
                  />
                )}
                <button
                  onClick={handleSubmit}
                  disabled={submitting || (lab.flag && !flag)}
                  className="w-full bg-cyber-500 hover:bg-cyber-600 disabled:opacity-50 disabled:cursor-not-allowed text-dark-950 font-semibold py-2.5 rounded-lg transition-all text-sm"
                >
                  {submitting ? "Submitting..." : lab.flag ? "Submit Flag" : "Mark as Complete"}
                </button>
                {result && (
                  <div
                    className={`p-3 rounded-lg text-sm text-center ${
                      result.correct
                        ? "bg-cyber-500/10 text-cyber-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {result.correct
                      ? `🎉 Correct! +${result.xpAwarded} XP`
                      : "❌ Incorrect. Try again!"}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Past Submissions */}
          {submissions.length > 0 && (
            <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
              <h3 className="font-semibold text-white mb-3 text-sm">
                📝 Submissions
              </h3>
              <div className="space-y-2">
                {submissions.slice(-5).map((s) => (
                  <div
                    key={s.id}
                    className={`flex items-center justify-between text-xs p-2 rounded-lg ${
                      s.correct ? "bg-cyber-500/5" : "bg-red-500/5"
                    }`}
                  >
                    <span
                      className={
                        s.correct ? "text-cyber-400" : "text-red-400"
                      }
                    >
                      {s.correct ? "✓ Correct" : "✗ Incorrect"}
                    </span>
                    <span className="text-dark-500">
                      {new Date(s.submittedAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

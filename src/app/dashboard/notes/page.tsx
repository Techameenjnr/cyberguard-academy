"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { formatDate } from "@/lib/utils";

interface Note {
  id: number;
  title: string;
  content: string;
  courseId: number | null;
  labId: number | null;
  createdAt: string;
  updatedAt: string;
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Note | null>(null);
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    try {
      const res = await fetch("/api/notes");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const data = await res.json();
      setNotes(data.notes);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate() {
    if (!title || !content) return;
    setSaving(true);

    // Optimistic update
    const tempNote: Note = {
      id: Date.now(),
      title,
      content,
      courseId: null,
      labId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes([tempNote, ...notes]);
    setCreating(false);
    setTitle("");
    setContent("");

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      if (res.ok) {
        await fetchNotes();
      }
    } catch {
      // rollback
      setNotes(notes);
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate() {
    if (!editing || !title || !content) return;
    setSaving(true);

    // Optimistic
    setNotes(
      notes.map((n) =>
        n.id === editing.id
          ? { ...n, title, content, updatedAt: new Date().toISOString() }
          : n
      )
    );
    setEditing(null);

    try {
      await fetch(`/api/notes/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      await fetchNotes();
    } catch {
      // rollback
      await fetchNotes();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    // Optimistic
    const prev = notes;
    setNotes(notes.filter((n) => n.id !== id));

    try {
      await fetch(`/api/notes/${id}`, { method: "DELETE" });
    } catch {
      setNotes(prev);
    }
  }

  function startEdit(note: Note) {
    setEditing(note);
    setTitle(note.title);
    setContent(note.content);
    setCreating(false);
  }

  function startCreate() {
    setCreating(true);
    setEditing(null);
    setTitle("");
    setContent("");
  }

  function cancel() {
    setCreating(false);
    setEditing(null);
    setTitle("");
    setContent("");
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="skeleton h-10 w-48 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-40 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Notes</h1>
          <p className="text-dark-400 text-sm mt-1">
            Your personal study notes and references
          </p>
        </div>
        <button
          onClick={startCreate}
          className="bg-cyber-500 hover:bg-cyber-600 text-dark-950 px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Note
        </button>
      </div>

      {/* Create / Edit Form */}
      {(creating || editing) && (
        <div className="bg-dark-900 border border-cyber-500/30 rounded-xl p-5">
          <h2 className="font-semibold text-white mb-4">
            {editing ? "Edit Note" : "New Note"}
          </h2>
          <div className="space-y-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note title..."
              className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-2.5 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-cyber-500 text-sm"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your notes here..."
              rows={6}
              className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-2.5 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-cyber-500 text-sm resize-none font-mono"
            />
            <div className="flex gap-3">
              <button
                onClick={editing ? handleUpdate : handleCreate}
                disabled={saving || !title || !content}
                className="bg-cyber-500 hover:bg-cyber-600 disabled:opacity-50 text-dark-950 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              >
                {saving ? "Saving..." : editing ? "Update Note" : "Save Note"}
              </button>
              <button
                onClick={cancel}
                className="text-dark-400 hover:text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notes Grid */}
      {notes.length === 0 && !creating ? (
        <div className="text-center py-20 bg-dark-900 border border-dark-800 rounded-xl">
          <div className="text-4xl mb-3">📝</div>
          <p className="text-dark-400 mb-4">
            No notes yet. Start taking notes as you learn!
          </p>
          <button
            onClick={startCreate}
            className="inline-flex items-center gap-2 bg-cyber-500 hover:bg-cyber-600 text-dark-950 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
          >
            Create First Note
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-dark-900 border border-dark-800 rounded-xl p-5 hover:border-dark-700 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-white">{note.title}</h3>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => startEdit(note)}
                    className="p-1.5 text-dark-400 hover:text-white rounded transition-colors"
                    title="Edit"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(note.id)}
                    className="p-1.5 text-dark-400 hover:text-red-400 rounded transition-colors"
                    title="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
              <p className="text-sm text-dark-400 whitespace-pre-line line-clamp-4 font-mono">
                {note.content}
              </p>
              <p className="text-xs text-dark-500 mt-3">
                Updated {formatDate(note.updatedAt)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const API_URL = "https://6b21308d8adfc6ddf4fc82e6.mockapi.io/anime";

const emptyForm = {
  title: "",
  genre: "",
  status: "Watching",
  rating: "",
  episodes: "",
  review: "",
};

function ManageAnimeContent() {
  const searchParams = useSearchParams();
  const editIdFromQuery = searchParams.get("edit");

  const [animeList, setAnimeList] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadAnime() {
    try {
      setError("");
      const res = await fetch(API_URL, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load anime list");
      const data = await res.json();
      setAnimeList(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAnime();
  }, []);

  useEffect(() => {
    if (!editIdFromQuery || animeList.length === 0) return;
    const target = animeList.find((item) => String(item.id) === String(editIdFromQuery));
    if (target) {
      startEdit(target);
    }
  }, [editIdFromQuery, animeList]);

  function startEdit(anime) {
    setEditingId(anime.id);
    setFormData({
      title: anime.title || "",
      genre: anime.genre || "",
      status: anime.status || "Watching",
      rating: anime.rating ?? "",
      episodes: anime.episodes ?? "",
      review: anime.review || "",
    });
    setMessage(`Editing "${anime.title}"`);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setFormData(emptyForm);
    setMessage("");
    setError("");
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    const payload = {
      title: formData.title.trim(),
      genre: formData.genre.trim(),
      status: formData.status,
      rating: formData.rating === "" ? "" : Number(formData.rating),
      episodes: formData.episodes === "" ? "" : Number(formData.episodes),
      review: formData.review.trim(),
    };

    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(editingId ? "Failed to update anime" : "Failed to add anime");
      }

      await loadAnime();
      setMessage(editingId ? "Anime updated!" : "Anime added to watchlist!");
      setEditingId(null);
      setFormData(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(anime) {
    setError("");
    setMessage("");

    try {
      const res = await fetch(`${API_URL}/${anime.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete anime");
      }

      if (editingId === anime.id) {
        cancelEdit();
      }

      await loadAnime();
      setMessage(`Removed "${anime.title}".`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950/75 backdrop-blur-md border border-slate-700/60">
        <div>
          <h1 className="text-3xl font-bold text-white">Manage Watchlist</h1>
          <p className="text-slate-300 text-sm">
            Add new series, update ratings or status, or delete entries.
          </p>
        </div>

        <Link
          href="/watchlist"
          className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          ← Back to Watchlist
        </Link>
      </div>

      {/* Create / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-slate-700/60 space-y-5"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-white">
            {editingId ? `Edit Anime (#${editingId})` : "Add New Anime"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {message && (
          <p className="text-sm px-4 py-2.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            {message}
          </p>
        )}

        {error && (
          <p className="text-sm px-4 py-2.5 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300">
              Title *
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Attack on Titan"
              className="w-full px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300">
              Genre
            </label>
            <input
              type="text"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              placeholder="e.g., Action, Dark Fantasy"
              className="w-full px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="Watching">Watching</option>
              <option value="Completed">Completed</option>
              <option value="Plan to Watch">Plan to Watch</option>
              <option value="On Hold">On Hold</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                Rating (1–10)
              </label>
              <input
                type="number"
                name="rating"
                min="1"
                max="10"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                placeholder="9.5"
                className="w-full px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                Episodes
              </label>
              <input
                type="number"
                name="episodes"
                min="1"
                value={formData.episodes}
                onChange={handleChange}
                placeholder="24"
                className="w-full px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-300">
            Review / Notes
          </label>
          <textarea
            name="review"
            rows={3}
            value={formData.review}
            onChange={handleChange}
            placeholder="Write your thoughts, favorite arcs, or watch notes..."
            className="w-full px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 disabled:opacity-50 transition-colors"
        >
          {submitting
            ? "Saving..."
            : editingId
            ? "Save Changes"
            : "Add to Watchlist"}
        </button>
      </form>

      {/* Existing Entries List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white px-1">
          Existing Entries ({animeList.length})
        </h2>

        {loading ? (
          <p className="text-slate-300 px-1">Loading anime entries...</p>
        ) : animeList.length === 0 ? (
          <p className="text-slate-300 px-1">No entries yet. Use the form above to add one.</p>
        ) : (
          <div className="space-y-3">
            {animeList.map((anime) => (
              <div
                key={anime.id}
                className="p-4 rounded-xl bg-slate-950/75 backdrop-blur-md border border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-white">{anime.title}</span>
                    {anime.status && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                        {anime.status}
                      </span>
                    )}
                    {anime.rating && (
                      <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                        ★ {anime.rating}
                      </span>
                    )}
                  </div>
                  {anime.genre && (
                    <p className="text-xs text-slate-400">{anime.genre}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/watchlist/${anime.id}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium hover:bg-slate-700 transition-colors"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    onClick={() => startEdit(anime)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600/80 text-white text-xs font-medium hover:bg-indigo-600 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(anime)}
                    className="px-3 py-1.5 rounded-lg bg-rose-600/80 text-white text-xs font-medium hover:bg-rose-600 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ManagePage() {
  return (
    <Suspense fallback={<p className="text-slate-300">Loading manager...</p>}>
      <ManageAnimeContent />
    </Suspense>
  );
}

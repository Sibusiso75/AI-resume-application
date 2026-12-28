
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  History as HistoryIcon,
  Trash2,
  Eye,
  ArrowLeft,
  RefreshCw,
  FileText,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { getAnalysisHistory, deleteAnalysis } from "../services/analysisService";
import ScoreRing from "../components/ScoreRing";

export default function History() {
  const { token } = useAuth();

  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAnalysisHistory(token);
      setAnalyses(data || []);
    } catch (err) {
      setError(err.message || "Unable to load your history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchHistory();
    } else {
      setLoading(false);
    }
  }, [token]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this analysis?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await deleteAnalysis(id, token);

      setAnalyses((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (err) {
      setError(err.message || "Unable to delete analysis.");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-ZA", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-950 px-4 py-20 text-center">
        <AlertCircle className="mx-auto mb-4 text-amber-400" size={40} />

        <h2 className="text-2xl font-bold text-white">
          Login Required
        </h2>

        <p className="mt-3 text-slate-400">
          Please log in to view your analysis history.
        </p>

        <Link
          to="/login"
          className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-500"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to Analyzer
            </Link>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <HistoryIcon size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
                  Analysis History
                </h1>

                <p className="mt-1 text-sm text-slate-400">
                  Review your previous resume analyses.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={fetchHistory}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-indigo-500 hover:text-white disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Summary */}
        {!loading && !error && (
          <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">
              Total saved analyses
            </p>

            <p className="mt-2 text-3xl font-extrabold text-white">
              {analyses.length}
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="grid gap-5 md:grid-cols-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl border border-slate-800 bg-slate-900"
              />
            ))}
          </div>
        ) : analyses.length === 0 ? (
          /* Empty State */
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-16 text-center">
            <FileText
              size={45}
              className="mx-auto mb-4 text-slate-600"
            />

            <h2 className="text-xl font-bold text-white">
              No analyses yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Your saved resume analyses will appear here after
              you analyze a resume while logged in.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
            >
              Analyze a Resume
            </Link>
          </div>
        ) : (
          /* Analysis Cards */
          <div className="grid gap-5 md:grid-cols-2">

            {analyses.map((analysis) => (
              <div
                key={analysis._id}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 transition hover:border-indigo-500/40"
              >
                <div className="grid gap-5 p-5 sm:grid-cols-[180px_1fr] sm:items-center">

                  {/* Score */}
                  <div className="mx-auto w-full max-w-[190px]">
                    <ScoreRing score={analysis.matchScore} />
                  </div>

                  {/* Details */}
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">
                      ANALYSIS DATE
                    </p>

                    <p className="mt-1 font-semibold text-white">
                      {formatDate(analysis.createdAt)}
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold text-emerald-400">
                        MATCHED SKILLS ({analysis.matchedSkills?.length || 0})
                      </p>

                      <div className="mt-2 flex flex-wrap gap-2">
                        {(analysis.matchedSkills || [])
                          .slice(0, 4)
                          .map((skill, index) => (
                            <span
                              key={index}
                              className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300"
                            >
                              {skill}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-semibold text-amber-400">
                        MISSING KEYWORDS ({analysis.missingKeywords?.length || 0})
                      </p>

                      <div className="mt-2 flex flex-wrap gap-2">
                        {(analysis.missingKeywords || [])
                          .slice(0, 4)
                          .map((keyword, index) => (
                            <span
                              key={index}
                              className="rounded-lg bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300"
                            >
                              {keyword}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-3 border-t border-slate-800 px-5 py-4">

                  <Link
                    to={`/history/${analysis._id}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    <Eye size={16} />
                    View Analysis
                  </Link>

                  <button
                    onClick={() => handleDelete(analysis._id)}
                    disabled={deletingId === analysis._id}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                    {deletingId === analysis._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </main>
  );
}

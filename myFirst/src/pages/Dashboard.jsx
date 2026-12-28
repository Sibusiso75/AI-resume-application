
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Sparkles,
  FileSearch,
  TrendingUp,
  ArrowRight,
  History,
  Plus,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { getAnalysisHistory } from "../services/analysisService";
import ScoreRing from "../components/ScoreRing";

export default function Dashboard() {
  const { token, user } = useAuth();

  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalyses = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAnalysisHistory(token);
      setAnalyses(data || []);
    } catch (err) {
      setError(err.message || "Unable to load your dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchAnalyses();
    } else {
      setLoading(false);
    }
  }, [token]);

  const averageScore =
    analyses.length > 0
      ? Math.round(
          analyses.reduce(
            (total, item) => total + (item.matchScore || 0),
            0
          ) / analyses.length
        )
      : 0;

  const recentAnalyses = analyses.slice(0, 3);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-ZA", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Welcome section */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 p-6 sm:p-10">

          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-[100px]" />

          <div className="relative">

            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-300">
              <Sparkles size={15} />
              Your personal workspace
            </div>

            <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Welcome back, {firstName}!
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Ready for your next career opportunity? Analyse your
              resume against a job description and discover how
              you can improve your chances.
            </p>

            <Link
              to="/analyze"
              className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-500"
            >
              <Plus size={18} />
              Start New Analysis

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>
        </section>

        {/* Dashboard heading */}
        <div className="mb-6 mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Your Overview
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Track your resume analysis activity.
            </p>
          </div>

          <button
            onClick={fetchAnalyses}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-indigo-500 hover:text-white disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Statistics */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">

            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <FileSearch size={22} />
              </div>

              <span className="text-xs text-slate-500">
                ALL TIME
              </span>
            </div>

            <p className="mt-5 text-3xl font-extrabold">
              {loading ? "..." : analyses.length}
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Total Analyses
            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">

            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <TrendingUp size={22} />
              </div>

              <span className="text-xs text-slate-500">
                AVERAGE
              </span>
            </div>

            <p className="mt-5 text-3xl font-extrabold">
              {loading ? "..." : `${averageScore}%`}
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Average Match Score
            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">

            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <History size={22} />
              </div>

              <span className="text-xs text-slate-500">
                RECENT
              </span>
            </div>

            <p className="mt-5 text-3xl font-extrabold">
              {loading ? "..." : recentAnalyses.length}
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Recent Analyses
            </p>

          </div>

        </section>

        {/* Recent activity */}
        <section className="mt-12">

          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                Recent Activity
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Your latest resume analyses.
              </p>
            </div>

            <Link
              to="/history"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 transition hover:text-indigo-300"
            >
              View All History
              <ArrowRight size={16} />
            </Link>

          </div>

          {loading ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-64 animate-pulse rounded-2xl border border-slate-800 bg-slate-900"
                />
              ))}
            </div>
          ) : analyses.length === 0 ? (

            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-14 text-center">

              <FileSearch
                size={42}
                className="mx-auto mb-4 text-slate-600"
              />

              <h3 className="text-lg font-bold">
                Your workspace is ready!
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-400">
                You haven't saved any analyses yet. Start by
                comparing your resume with a job description.
              </p>

              <Link
                to="/analyze"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold transition hover:bg-indigo-500"
              >
                <Plus size={17} />
                Analyse Your First Resume
              </Link>

            </div>

          ) : (

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {recentAnalyses.map((analysis) => (

                <div
                  key={analysis._id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-indigo-500/40"
                >

                  <div className="mx-auto mb-5 max-w-[170px]">
                    <ScoreRing score={analysis.matchScore} />
                  </div>

                  <div className="border-t border-slate-800 pt-4">

                    <p className="text-xs text-slate-500">
                      ANALYSIS DATE
                    </p>

                    <p className="mt-1 text-sm font-semibold text-white">
                      {formatDate(analysis.createdAt)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">

                      <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300">
                        {analysis.matchedSkills?.length || 0} Matched Skills
                      </span>

                      <span className="rounded-lg bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300">
                        {analysis.missingKeywords?.length || 0} Missing Keywords
                      </span>

                    </div>

                    <Link
                      to={`/history/${analysis._id}`}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
                    >
                      View Analysis
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                </div>

              ))}

            </div>
          )}

        </section>

      </div>
    </main>
  );
}

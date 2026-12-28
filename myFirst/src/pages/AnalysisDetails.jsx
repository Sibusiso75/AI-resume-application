
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  FileText,
  BriefcaseBusiness,
  Copy,
  Check,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { getAnalysisById } from "../services/analysisService";
import ScoreRing from "../components/ScoreRing";

export default function AnalysisDetails() {
  const { id } = useParams();
  const { token } = useAuth();

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAnalysisById(id, token);
        setAnalysis(data);
      } catch (err) {
        setError(err.message || "Unable to load analysis.");
      } finally {
        setLoading(false);
      }
    };

    if (token && id) {
      fetchAnalysis();
    } else {
      setLoading(false);
    }
  }, [id, token]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-ZA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);

      setTimeout(() => {
        setCopiedIndex(null);
      }, 2000);
    } catch {
      setError("Unable to copy suggestion.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
        <LoaderCircle className="animate-spin" size={32} />
        <span className="ml-3">Loading analysis...</span>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
        <div className="max-w-md text-center">
          <AlertCircle
            size={42}
            className="mx-auto mb-4 text-amber-400"
          />

          <h1 className="text-2xl font-bold text-white">
            Unable to load analysis
          </h1>

          <p className="mt-3 text-sm text-slate-400">
            {error || "This analysis could not be found."}
          </p>

          <Link
            to="/history"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-500"
          >
            <ArrowLeft size={16} />
            Back to History
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <Link
            to="/history"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to History
          </Link>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
                Analysis Details
              </h1>

              <p className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                <CalendarDays size={15} />
                {formatDate(analysis.createdAt)}
              </p>
            </div>

            <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-xs font-semibold text-indigo-300">
              Saved Analysis
            </span>
          </div>
        </div>

        {/* Score and Summary */}
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">

          <div className="min-w-0">
            <ScoreRing score={analysis.matchScore} />
          </div>

          <div className="panel rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white">
              Analysis Overview
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Your resume achieved a{" "}
              <strong className="text-white">
                {analysis.matchScore}% match
              </strong>{" "}
              against the job description.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-emerald-500/10 p-4">
                <p className="text-xs text-emerald-400">
                  Matched Skills
                </p>

                <p className="mt-2 text-2xl font-extrabold text-white">
                  {analysis.matchedSkills?.length || 0}
                </p>
              </div>

              <div className="rounded-xl bg-amber-500/10 p-4">
                <p className="text-xs text-amber-400">
                  Missing Keywords
                </p>

                <p className="mt-2 text-2xl font-extrabold text-white">
                  {analysis.missingKeywords?.length || 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div className="panel rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-bold text-white">
              <CheckCircle2 className="text-emerald-400" size={20} />
              Matched Skills
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {(analysis.matchedSkills || []).map((skill, index) => (
                <span
                  key={index}
                  className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300"
                >
                  {skill}
                </span>
              ))}

              {!analysis.matchedSkills?.length && (
                <p className="text-sm text-slate-500">
                  No matched skills found.
                </p>
              )}
            </div>
          </div>

          <div className="panel rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-bold text-white">
              <AlertCircle className="text-amber-400" size={20} />
              Missing Keywords
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {(analysis.missingKeywords || []).map((keyword, index) => (
                <span
                  key={index}
                  className="rounded-lg bg-amber-500/10 px-3 py-2 text-sm text-amber-300"
                >
                  {keyword}
                </span>
              ))}

              {!analysis.missingKeywords?.length && (
                <p className="text-sm text-slate-500">
                  No missing keywords found.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <section className="panel mt-8 rounded-2xl p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Lightbulb className="text-indigo-400" size={21} />
            AI Resume Improvement Suggestions
          </h2>

          <div className="mt-6 space-y-5">
            {(analysis.suggestions || []).map((suggestion, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-800 bg-slate-950/60 p-5"
              >
                <h3 className="font-bold text-white">
                  {suggestion.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {suggestion.description}
                </p>

                <div className="mt-4 grid gap-4 lg:grid-cols-2">

                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                      Before
                    </p>

                    <div className="rounded-lg bg-amber-500/5 p-4 text-sm leading-6 text-slate-300">
                      {suggestion.before}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Suggested Version
                    </p>

                    <div className="rounded-lg bg-emerald-500/5 p-4 text-sm leading-6 text-slate-300">
                      {suggestion.after}
                    </div>
                  </div>
                </div>

                {suggestion.reason && (
                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    <strong className="text-slate-400">
                      Why this helps:
                    </strong>{" "}
                    {suggestion.reason}
                  </p>
                )}

                <button
                  onClick={() => handleCopy(suggestion.after, index)}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-indigo-500 hover:text-white"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check size={14} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copy Suggestion
                    </>
                  )}
                </button>
              </div>
            ))}

            {!analysis.suggestions?.length && (
              <p className="text-sm text-slate-500">
                No improvement suggestions available.
              </p>
            )}
          </div>
        </section>

        {/* Original Documents */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">

          <div className="panel min-w-0 rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-bold text-white">
              <FileText size={19} className="text-indigo-400" />
              Original Resume
            </h2>

            <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-slate-950 p-4 text-xs leading-6 text-slate-400">
              {analysis.resumeText}
            </pre>
          </div>

          <div className="panel min-w-0 rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-bold text-white">
              <BriefcaseBusiness size={19} className="text-indigo-400" />
              Job Description
            </h2>

            <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-slate-950 p-4 text-xs leading-6 text-slate-400">
              {analysis.jobDescription}
            </pre>
          </div>
        </section>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
          >
            Analyze Another Resume
          </Link>
        </div>
      </div>
    </main>
  );
}

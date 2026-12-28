
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useAuth } from "./hooks/useAuth";

import History from "./pages/History";
import AnalysisDetails from "./pages/AnalysisDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";

import {
  Sparkles,
  FileText,
  BriefcaseBusiness,
  AlertCircle,
  LoaderCircle,
  ShieldCheck,
  TrendingUp,
  Target,
  Award,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

import FAQ from "./components/FAQ";
import Navbar from "./components/Navbar";
import InputPanel from "./components/InputPanel";
import ResultsDashboard from "./components/ResultsDashboard";
import HeroSection from "./components/HeroSection";

import { analyzeResume } from "./services/analyzeService";
import { getAnalysisHistory } from "./services/analysisService";

// Career Growth Hub
function CareerGrowthHub() {
  const { token, user } = useAuth();

  const [analyses, setAnalyses] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getAnalysisHistory(token);
        setAnalyses(data || []);
      } catch (error) {
        console.error("Career Growth Hub error:", error);
      } finally {
        setLoadingHistory(false);
      }
    };

    if (token) {
      fetchHistory();
    }
  }, [token]);

  const totalAnalyses = analyses.length;

  const averageScore =
    totalAnalyses > 0
      ? Math.round(
          analyses.reduce(
            (total, item) => total + Number(item.matchScore || 0),
            0
          ) / totalAnalyses
        )
      : 0;

  const bestScore =
    totalAnalyses > 0
      ? Math.max(
          ...analyses.map((item) => Number(item.matchScore || 0))
        )
      : 0;

  let careerTip = {
    title: "Start building your career momentum",
    description:
      "Analyse your first resume against a job description. Use the results to discover which skills you should highlight or improve.",
  };

  if (totalAnalyses > 0 && averageScore < 50) {
    careerTip = {
      title: "Focus on the missing skills",
      description:
        "Your analyses show room for improvement. Pay attention to missing keywords and relevant skills, then update your resume honestly.",
    };
  } else if (averageScore >= 50 && averageScore < 75) {
    careerTip = {
      title: "You're making progress",
      description:
        "Your resume has a foundation to build on. Strengthen your work experience with measurable achievements and relevant keywords.",
    };
  } else if (averageScore >= 75) {
    careerTip = {
      title: "Keep your momentum going",
      description:
        "Your average match score is looking strong. Continue tailoring your resume to each role and make sure your experience supports your claims.",
    };
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-slate-900 to-slate-900 p-5 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300">
                <Sparkles size={14} />
                YOUR CAREER GROWTH HUB
              </div>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Keep moving forward
                {user?.name ? `, ${user.name.split(" ")[0]}` : ""}.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Every analysis is an opportunity to make your resume
                stronger and get closer to your next career move.
              </p>
            </div>

            <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10 sm:flex">
              <TrendingUp size={32} className="text-indigo-400" />
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-700/70 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between">
                <FileText size={19} className="text-indigo-400" />
                <span className="text-xs text-slate-500">Total</span>
              </div>

              <p className="mt-3 text-3xl font-bold text-white">
                {loadingHistory ? "—" : totalAnalyses}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Resumes analysed
              </p>
            </div>

            <div className="rounded-xl border border-slate-700/70 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between">
                <Target size={19} className="text-emerald-400" />
                <span className="text-xs text-slate-500">Average</span>
              </div>

              <p className="mt-3 text-3xl font-bold text-white">
                {loadingHistory ? "—" : `${averageScore}%`}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Match score
              </p>
            </div>

            <div className="rounded-xl border border-slate-700/70 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between">
                <Award size={19} className="text-amber-400" />
                <span className="text-xs text-slate-500">Personal best</span>
              </div>

              <p className="mt-3 text-3xl font-bold text-white">
                {loadingHistory ? "—" : `${bestScore}%`}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Highest match score
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5">
              <div className="flex items-center gap-2">
                <Lightbulb size={19} className="text-amber-400" />
                <h3 className="font-semibold text-white">
                  Your career tip
                </h3>
              </div>

              <h4 className="mt-4 font-semibold text-indigo-300">
                {loadingHistory
                  ? "Preparing your career insight..."
                  : careerTip.title}
              </h4>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                {loadingHistory
                  ? "We're looking at your saved analyses."
                  : careerTip.description}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-700/70 bg-slate-950/50 p-5">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles size={19} className="text-indigo-400" />
                  <h3 className="font-semibold text-white">
                    Your next move
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-400">
                  Found another interesting job? Compare your resume
                  against its requirements and discover what you can
                  improve before applying.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  document.getElementById("analyzer")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-indigo-400 transition hover:text-indigo-300"
              >
                Analyse another job
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Loading Skeleton
function LoadingSkeleton() {
  return (
    <div
      className="mt-10 animate-pulse space-y-6"
      aria-label="Loading analysis results"
    >
      <div className="h-8 w-56 rounded-lg bg-slate-800" />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="h-64 rounded-2xl bg-slate-900" />
        <div className="h-64 rounded-2xl bg-slate-900" />
      </div>

      <div className="h-48 rounded-2xl bg-slate-900" />

      <div className="space-y-3">
        <div className="h-20 rounded-xl bg-slate-900" />
        <div className="h-20 rounded-xl bg-slate-900" />
        <div className="h-20 rounded-xl bg-slate-900" />
      </div>
    </div>
  );
}

// Main Homepage and Analyzer
function AnalyzerPage() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedKeyword, setSelectedKeyword] = useState("");

  const { token } = useAuth();

  const wordCount = jobDescription.trim()
    ? jobDescription.trim().split(/\s+/).length
    : 0;

  const resetAnalysis = () => {
    setResults(null);
    setSelectedKeyword("");
    setError("");
  };

  const handleAnalyze = async () => {
    if (loading) return;

    if (!resume.trim() || !jobDescription.trim()) {
      setError(
        "Please add your resume and a job description before analyzing."
      );
      return;
    }

    setError("");
    setLoading(true);
    setResults(null);
    setSelectedKeyword("");

    try {
      const data = await analyzeResume(
        resume,
        jobDescription,
        token
      );

      setResults(data);

      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (err) {
      setError(
        err?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950">
      <Navbar />

      <HeroSection />

      <main
        id="analyzer"
        className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8"
        aria-busy={loading}
      >
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-white sm:text-xl">
              Analysis Workspace
            </h2>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Add your resume and target job description.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck
              size={16}
              className="shrink-0 text-emerald-400"
            />
            AI-powered secure server processing
          </div>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-2">
          <InputPanel
            type="resume"
            value={resume}
            onChange={(value) => {
              setResume(value);
              resetAnalysis();
            }}
          />

          <InputPanel
            type="job"
            value={jobDescription}
            onChange={(value) => {
              setJobDescription(value);
              resetAnalysis();
            }}
            wordCount={wordCount}
          />
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-sm text-rose-400"
          >
            <AlertCircle
              size={18}
              className="mt-0.5 shrink-0"
            />
            <p>{error}</p>
          </div>
        )}

        <div className="mt-6 flex flex-col items-center">
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading}
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-8 py-4 font-bold text-white shadow-xl shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:shadow-indigo-600/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loading ? (
              <>
                <LoaderCircle
                  size={19}
                  className="animate-spin"
                />
                Analyzing your resume...
              </>
            ) : (
              <>
                <Sparkles size={19} />
                Analyze My Match
                <span className="transition group-hover:translate-x-1">
                  →
                </span>
              </>
            )}
          </button>

          <p className="mt-3 text-center text-xs text-slate-600">
            Get your compatibility score and personalized improvement tips.
          </p>
        </div>

        {loading && <LoadingSkeleton />}

        {results && !loading && (
          <div
            id="results"
            className="scroll-mt-24"
            aria-live="polite"
          >
            <ResultsDashboard
              results={results}
              resume={resume}
              jobDescription={jobDescription}
              selectedKeyword={selectedKeyword}
              onSelectKeyword={setSelectedKeyword}
            />
          </div>
        )}

        {!results && !loading && (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 px-5 py-10 text-center sm:py-14">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 text-indigo-400">
              <FileText size={25} />
            </div>

            <h3 className="font-bold text-slate-300">
              Your analysis will appear here
            </h3>

            <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-slate-500 sm:text-sm">
              Upload your resume and paste a job description to
              discover your match score, missing keywords and
              opportunities for improvement.
            </p>
          </div>
        )}
      </main>

      {/* Logged-in users see Career Growth Hub.
          Guests continue seeing the FAQ. */}
      {token ? <CareerGrowthHub /> : <FAQ />}

      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-slate-600 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} MatchLens.
            Built for smarter careers.
          </p>

          <div className="flex items-center gap-2">
            <BriefcaseBusiness size={14} />
            <span>
              Resume intelligence, simplified.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Application Routes
export default function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-indigo-500" />

          <p className="mt-4 text-sm text-slate-400">
            Loading MatchLens...
          </p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<AnalyzerPage />} />

      <Route
        path="/analyze"
        element={<Navigate to="/" replace />}
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/history" element={<History />} />
        <Route
          path="/history/:id"
          element={<AnalysisDetails />}
        />
      </Route>
    </Routes>
  );
}

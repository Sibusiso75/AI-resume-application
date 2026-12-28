
import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  ScanSearch,
  Menu,
  X,
  History,
  LogIn,
  UserPlus,
  LogOut,
  UserRound,
  ChevronDown,
  FileText,
  Clock,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { getAnalysisHistory } from "../services/analysisService";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [analyses, setAnalyses] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const { token, user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setHistoryOpen(false);
  };

  const handleLogout = () => {
    logout();
    setAnalyses([]);
    closeMenu();
    navigate("/");
  };

  // Fetch the latest five analyses
  const fetchRecentAnalyses = async () => {
    if (!token) {
      setAnalyses([]);
      return;
    }

    try {
      setHistoryLoading(true);

      const data = await getAnalysisHistory(token);

      setAnalyses(
        Array.isArray(data) ? data.slice(0, 5) : []
      );
    } catch (error) {
      console.error(
        "Unable to load recent analyses:",
        error
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  // Toggle history and refresh whenever it opens
  const toggleHistory = () => {
    const nextOpen = !historyOpen;

    setHistoryOpen(nextOpen);

    if (nextOpen) {
      fetchRecentAnalyses();
    }
  };

  // Close dropdown when navigating
  useEffect(() => {
    setHistoryOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-ZA", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const navButtonClass =
    "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-400 transition hover:bg-slate-900 hover:text-white";

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-600/20">
            <ScanSearch size={23} className="text-white" />
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-white">
              Match<span className="text-indigo-400">Lens</span>
            </h1>

            <p className="hidden text-[10px] tracking-widest text-slate-500 sm:block">
              RESUME INTELLIGENCE
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-2 sm:flex">

          {token ? (
            <>
              {/* History Dropdown */}
              <div className="relative">

                <button
                  type="button"
                  onClick={toggleHistory}
                  aria-expanded={historyOpen}
                  aria-label="Toggle analysis history"
                  className={`${navButtonClass} ${
                    historyOpen ||
                    location.pathname.startsWith("/history")
                      ? "bg-indigo-500/10 text-indigo-300"
                      : ""
                  }`}
                >
                  <History size={17} />

                  History

                  <ChevronDown
                    size={15}
                    className={`transition-transform ${
                      historyOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {historyOpen && (
                  <div className="absolute right-0 top-full z-50 mt-3 w-80 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/40">

                    <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          Recent analyses
                        </h3>

                        <p className="mt-0.5 text-xs text-slate-500">
                          Your previous resume matches
                        </p>
                      </div>

                      <History size={18} className="text-indigo-400" />
                    </div>

                    {historyLoading ? (
                      <div className="flex items-center justify-center gap-2 px-4 py-8 text-sm text-slate-400">
                        <LoaderCircle
                          size={17}
                          className="animate-spin"
                        />
                        Loading history...
                      </div>
                    ) : analyses.length === 0 ? (
                      <div className="px-4 py-8 text-center">
                        <FileText
                          size={28}
                          className="mx-auto mb-3 text-slate-600"
                        />

                        <p className="text-sm font-semibold text-white">
                          No analyses yet
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          Your saved analyses will appear here.
                        </p>
                      </div>
                    ) : (
                      <div className="max-h-80 overflow-y-auto p-2">

                        {analyses.map((analysis) => (
                          <Link
                            key={analysis._id}
                            to={`/history/${analysis._id}`}
                            onClick={closeMenu}
                            className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-800"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-200">
                                Resume Analysis
                              </p>

                              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                <Clock size={12} />
                                {formatDate(analysis.createdAt)}
                              </p>
                            </div>

                            <span className="shrink-0 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-sm font-bold text-emerald-400">
                              {analysis.matchScore}%
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="border-t border-slate-800 p-2">
                      <Link
                        to="/history"
                        onClick={closeMenu}
                        className="flex items-center justify-center rounded-xl px-3 py-2.5 text-sm font-semibold text-indigo-400 transition hover:bg-indigo-500/10"
                      >
                        View all history →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Account */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2">
                <UserRound
                  size={17}
                  className="text-indigo-400"
                />

                <span className="max-w-28 truncate text-sm font-medium text-slate-300">
                  {user?.name || "My Account"}
                </span>
              </div>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl border border-red-500/20 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={navButtonClass}
              >
                <LogIn size={16} />
                Login
              </Link>

              <Link
                to="/register"
                className="flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-2.5 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
              >
                <UserPlus size={16} />
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition hover:border-indigo-500 hover:text-white sm:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 sm:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">

            {token ? (
              <>
                {/* Account */}
                <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
                  <UserRound
                    size={18}
                    className="text-indigo-400"
                  />

                  <span className="text-sm font-semibold text-white">
                    {user?.name || "My Account"}
                  </span>
                </div>

                {/* Mobile History */}
                <div className="overflow-hidden rounded-xl border border-slate-800">

                  <button
                    type="button"
                    onClick={toggleHistory}
                    aria-expanded={historyOpen}
                    className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-900"
                  >
                    <span className="flex items-center gap-2">
                      <History size={17} />
                      Recent analyses
                    </span>

                    <ChevronDown
                      size={17}
                      className={`transition-transform ${
                        historyOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {historyOpen && (
                    <div className="border-t border-slate-800 p-2">

                      {historyLoading ? (
                        <div className="flex justify-center gap-2 py-5 text-sm text-slate-400">
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                          Loading...
                        </div>
                      ) : analyses.length === 0 ? (
                        <p className="py-5 text-center text-xs text-slate-500">
                          No saved analyses yet.
                        </p>
                      ) : (
                        analyses.map((analysis) => (
                          <Link
                            key={analysis._id}
                            to={`/history/${analysis._id}`}
                            onClick={closeMenu}
                            className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 transition hover:bg-slate-800"
                          >
                            <div>
                              <p className="text-sm font-semibold text-slate-200">
                                Resume Analysis
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {formatDate(analysis.createdAt)}
                              </p>
                            </div>

                            <span className="text-sm font-bold text-emerald-400">
                              {analysis.matchScore}%
                            </span>
                          </Link>
                        ))
                      )}

                      <Link
                        to="/history"
                        onClick={closeMenu}
                        className="mt-2 block rounded-lg bg-indigo-500/10 px-3 py-3 text-center text-sm font-semibold text-indigo-400"
                      >
                        View all history →
                      </Link>
                    </div>
                  )}
                </div>

                {/* Logout */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-indigo-500 hover:text-white"
                >
                  <LogIn size={17} />
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-3 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
                >
                  <UserPlus size={17} />
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
